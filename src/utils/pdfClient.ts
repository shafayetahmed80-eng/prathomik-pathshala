"use client";

import type {
  PDFDataRangeTransport as PDFDataRangeTransportType,
  PDFDocumentLoadingTask,
  PDFDocumentProxy,
  PDFWorker as PDFWorkerType,
} from "pdfjs-dist";

export const INITIAL_RANGE_BYTES = 512 * 1024;
export const RANGE_CHUNK_SIZE = 256 * 1024;

const PREFETCH_TTL_MS = 90_000;
const MAX_PREFETCH_BOOKS = 4;
const MAX_BOOK_CHUNK_CACHE_BYTES = 8 * 1024 * 1024;

export type PdfJsModule = typeof import("pdfjs-dist");

export type InitialPdfPayload =
  | {
      kind: "range";
      totalLength: number;
      initialData: Uint8Array;
      sourceUrl: string;
    }
  | {
      kind: "full";
      data: Uint8Array;
      sourceUrl: string;
    };

export class PdfFetchError extends Error {
  code: string | null;
  status: number;

  constructor(code: string | null, status: number, message?: string) {
    super(message || code || `PDF request failed (${status})`);
    this.code = code;
    this.status = status;
  }
}

interface CachedChunkEntry {
  start: number;
  end: number; // exclusive
  data: Uint8Array;
}

interface CachedInitialBookEntry {
  expiresAt: number;
  promise: Promise<InitialPdfPayload>;
}

let pdfjsPromise: Promise<PdfJsModule> | null = null;
let sharedWorker: PDFWorkerType | null = null;
let workerWarmupPromise: Promise<PDFWorkerType | null> | null = null;
let r2NeedsProxy = false;

const initialBookCache = new Map<string, CachedInitialBookEntry>();

export function buildPdfApiUrl(
  classId: string,
  type: "textbook" | "teachers_guide",
  bookName: string
): string {
  return `/api/pdf?class=${encodeURIComponent(classId)}&type=${encodeURIComponent(type)}&file=${encodeURIComponent(bookName)}`;
}

/**
 * Loads `pdfjs-dist` once per browser tab and configures the Web Worker URL.
 */
export function getPdfJs(): Promise<PdfJsModule> {
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist/legacy/build/pdf.mjs").then((mod) => {
      const pdfjs = mod as unknown as PdfJsModule;
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs?v=20261130";
      return pdfjs;
    });
  }
  return pdfjsPromise;
}

/**
 * Returns a persistent shared PDFWorker so closing/reopening the reader modal
 * does not tear down and re-fetch/re-parse the 1.38 MB worker thread every time.
 */
export async function getSharedPdfWorker(pdfjs?: PdfJsModule): Promise<PDFWorkerType | null> {
  if (typeof window === "undefined") return null;
  if (sharedWorker && !sharedWorker.destroyed) return sharedWorker;

  const mod = pdfjs ?? (await getPdfJs());
  if (!sharedWorker || sharedWorker.destroyed) {
    sharedWorker = new mod.PDFWorker();
    // Prevent unhandled rejection if worker initialization falls back internally
    sharedWorker.promise.catch(() => {});
  }
  return sharedWorker;
}

export interface PdfStorageStatus {
  available: boolean;
  source: "local" | "cloudflare-r2" | "none" | "unknown";
  code: string | null;
}

const STORAGE_STATUS_TTL_MS = 60_000;
let storageStatusCache: { value: PdfStorageStatus; expiresAt: number } | null = null;
let storageStatusInflight: Promise<PdfStorageStatus> | null = null;

/**
 * Checks whether local PDF files or Cloudflare R2 CDN are configured on this server
 * via a lightweight HTTP 200 status endpoint, avoiding noisy browser 404 console logs
 * on preview/local environments without PDF storage attached.
 */
export async function getPdfStorageStatus(options?: {
  forceFresh?: boolean;
  signal?: AbortSignal;
}): Promise<PdfStorageStatus> {
  if (typeof window === "undefined") {
    return { available: true, source: "unknown", code: null };
  }

  const now = Date.now();
  if (options?.forceFresh) {
    storageStatusCache = null;
  } else if (storageStatusCache && storageStatusCache.expiresAt > now) {
    return storageStatusCache.value;
  }

  if (!options?.forceFresh && storageStatusInflight) {
    return storageStatusInflight;
  }

  const requestPromise = fetch("/api/pdf?status=1", {
    cache: "no-store",
    signal: options?.signal,
  })
    .then(async (res): Promise<PdfStorageStatus> => {
      if (!res.ok) {
        return { available: true, source: "unknown", code: null };
      }
      const data = (await res.json()) as Partial<PdfStorageStatus>;
      const status: PdfStorageStatus = {
        available: Boolean(data.available),
        source:
          data.source === "local" ||
          data.source === "cloudflare-r2" ||
          data.source === "none"
            ? data.source
            : "unknown",
        code: typeof data.code === "string" ? data.code : null,
      };
      storageStatusCache = {
        value: status,
        expiresAt: Date.now() + STORAGE_STATUS_TTL_MS,
      };
      return status;
    })
    .catch((err): PdfStorageStatus => {
      if (err instanceof DOMException && err.name === "AbortError") {
        throw err;
      }
      // Fail open on transient network errors so offline/direct retries still run
      return { available: true, source: "unknown", code: null };
    })
    .finally(() => {
      if (storageStatusInflight === requestPromise) {
        storageStatusInflight = null;
      }
    });

  if (!options?.forceFresh) {
    storageStatusInflight = requestPromise;
  }

  return requestPromise;
}

/**
 * Warms up storage status check and (when PDF storage is configured) pdfjs-dist +
 * the shared PDF.js Web Worker during idle time on `/books`.
 */
export function prewarmPdfEngine(): void {
  if (typeof window === "undefined") return;
  if (workerWarmupPromise) return;

  workerWarmupPromise = getPdfStorageStatus()
    .then((status) => {
      if (!status.available) return null;
      return getPdfJs().then((pdfjs) => getSharedPdfWorker(pdfjs));
    })
    .catch(() => null);
}

function parseContentRangeHeader(
  header: string | null
): { start: number; end: number; totalLength: number } | null {
  if (!header) return null;
  const match = header.match(/bytes\s+(\d+)-(\d+)\/(\d+)/i);
  if (!match) return null;
  const start = Number.parseInt(match[1], 10);
  const end = Number.parseInt(match[2], 10);
  const totalLength = Number.parseInt(match[3], 10);
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    !Number.isFinite(totalLength) ||
    totalLength <= 0
  ) {
    return null;
  }
  return { start, end, totalLength };
}

function appendProxyParam(url: string): string {
  return url.includes("?") ? `${url}&proxy=1` : `${url}?proxy=1`;
}

function resolveCandidateSourceUrl(pdfUrl: string): string {
  return r2NeedsProxy ? appendProxyParam(pdfUrl) : pdfUrl;
}

function pruneInitialBookCache() {
  const now = Date.now();
  for (const [key, entry] of initialBookCache.entries()) {
    if (entry.expiresAt <= now) initialBookCache.delete(key);
  }
  while (initialBookCache.size > MAX_PREFETCH_BOOKS) {
    const oldestKey = initialBookCache.keys().next().value;
    if (oldestKey !== undefined) initialBookCache.delete(oldestKey);
    else break;
  }
}

async function fetchInitialRangeOnce(
  url: string,
  signal?: AbortSignal
): Promise<{
  status: number;
  responseUrl: string;
  contentRange: string | null;
  errorCode: string | null;
  bytes: Uint8Array;
}> {
  const res = await fetch(url, {
    headers: { Range: `bytes=0-${INITIAL_RANGE_BYTES - 1}` },
    signal,
  });

  const errorCode = res.headers.get("x-pdf-error-code");
  if (!res.ok && res.status !== 206) {
    throw new PdfFetchError(errorCode, res.status);
  }

  const contentRange = res.headers.get("content-range");
  const buffer = await res.arrayBuffer();
  return {
    status: res.status,
    responseUrl: res.url || url,
    contentRange,
    errorCode,
    bytes: new Uint8Array(buffer),
  };
}

async function loadInitialPdfPayloadUncached(
  pdfUrl: string,
  signal?: AbortSignal,
  forceFresh?: boolean
): Promise<InitialPdfPayload> {
  if (pdfUrl.startsWith("/api/pdf")) {
    const storageStatus = await getPdfStorageStatus({ forceFresh, signal });
    if (!storageStatus.available) {
      throw new PdfFetchError(
        storageStatus.code || "PDF_STORAGE_NOT_CONFIGURED",
        404
      );
    }
  }

  const firstUrl = resolveCandidateSourceUrl(pdfUrl);

  const tryFetch = async (targetUrl: string): Promise<InitialPdfPayload> => {
    const res = await fetchInitialRangeOnce(targetUrl, signal);

    if (res.status === 206) {
      const parsed = parseContentRangeHeader(res.contentRange);
      if (parsed) {
        if (parsed.end + 1 >= parsed.totalLength && parsed.start === 0) {
          return {
            kind: "full",
            data: res.bytes,
            sourceUrl: res.responseUrl,
          };
        }
        return {
          kind: "range",
          totalLength: parsed.totalLength,
          initialData: res.bytes,
          sourceUrl: res.responseUrl,
        };
      }
      // Cross-origin R2 206 without Content-Range exposed via CORS -> fall back to ?proxy=1
      throw new PdfFetchError("CORS_HEADER_MISSING", 206);
    }

    // Server returned HTTP 200 (full document)
    return {
      kind: "full",
      data: res.bytes,
      sourceUrl: res.responseUrl,
    };
  };

  try {
    return await tryFetch(firstUrl);
  } catch (err) {
    if (signal?.aborted) throw err;
    if (err instanceof PdfFetchError && err.status >= 400 && err.status !== 403 && err.status !== 416) {
      throw err;
    }

    if (!r2NeedsProxy && !firstUrl.includes("proxy=1")) {
      r2NeedsProxy = true;
      return await tryFetch(appendProxyParam(pdfUrl));
    }
    throw err;
  }
}

/**
 * Prefetches the first 512 KB linearized header + Page 1 chunk on hover/focus
 * and caches the in-flight/resolved payload for fast instant modal opens.
 */
export function prefetchPdfInitialChunk(
  pdfUrl: string,
  options?: { forceFresh?: boolean; refreshStatus?: boolean }
): Promise<InitialPdfPayload> {
  pruneInitialBookCache();
  const shouldRefreshStatus = options?.refreshStatus ?? Boolean(options?.forceFresh);

  if (options?.forceFresh) {
    initialBookCache.delete(pdfUrl);
  }

  if (
    !shouldRefreshStatus &&
    pdfUrl.startsWith("/api/pdf") &&
    storageStatusCache &&
    storageStatusCache.expiresAt > Date.now() &&
    !storageStatusCache.value.available
  ) {
    return Promise.reject(
      new PdfFetchError(
        storageStatusCache.value.code || "PDF_STORAGE_NOT_CONFIGURED",
        404
      )
    );
  }

  const existing = initialBookCache.get(pdfUrl);
  if (existing && existing.expiresAt > Date.now()) {
    // Move to MRU end
    initialBookCache.delete(pdfUrl);
    initialBookCache.set(pdfUrl, existing);
    return existing.promise;
  }

  const promise = loadInitialPdfPayloadUncached(
    pdfUrl,
    undefined,
    shouldRefreshStatus
  ).catch((err) => {
    // Don't poison cache with failed fetches
    const current = initialBookCache.get(pdfUrl);
    if (current?.promise === promise) {
      initialBookCache.delete(pdfUrl);
    }
    throw err;
  });

  initialBookCache.set(pdfUrl, {
    expiresAt: Date.now() + PREFETCH_TTL_MS,
    promise,
  });

  return promise;
}

/**
 * Custom PDF.js byte-range transport backed by initial 512 KB payload + bounded chunk cache.
 * Eliminates full-file downloads on Next.js chunked responses and satisfies PDF.js's
 * strict `_begin` matching on `onDataRange(begin, chunk)`.
 */
function createPdfRangeTransport(
  pdfjs: PdfJsModule,
  params: {
    pdfUrl: string;
    sourceUrl: string;
    totalLength: number;
    initialData: Uint8Array;
    signal?: AbortSignal;
  }
): PDFDataRangeTransportType {
  const { pdfUrl, totalLength, initialData, signal } = params;
  let activeSourceUrl = params.sourceUrl;
  let aborted = false;

  // Keep clean copies for local range cache so Worker buffer transfers never detach cache entries
  const cachedChunks: CachedChunkEntry[] = [
    { start: 0, end: initialData.byteLength, data: initialData.slice() },
  ];
  let cachedBytes = initialData.byteLength;
  const inflightFetches = new Map<string, Promise<Uint8Array>>();
  const activeControllers = new Set<AbortController>();

  function storeChunk(start: number, data: Uint8Array) {
    const end = start + data.byteLength;
    const isDuplicate = cachedChunks.some((c) => c.start <= start && c.end >= end);
    if (isDuplicate) return;

    cachedChunks.push({ start, end, data: data.slice() });
    cachedBytes += data.byteLength;

    // Preserve chunk 0 (linearized header + Page 1) while keeping memory bounded
    while (cachedBytes > MAX_BOOK_CHUNK_CACHE_BYTES && cachedChunks.length > 1) {
      const evicted = cachedChunks.splice(1, 1)[0];
      cachedBytes -= evicted.data.byteLength;
    }
  }

  function findCachedSlice(begin: number, end: number): Uint8Array | null {
    const clampedEnd = Math.min(end, totalLength);
    if (clampedEnd <= begin) return new Uint8Array(0);

    for (const chunk of cachedChunks) {
      if (chunk.start <= begin && chunk.end >= clampedEnd) {
        return chunk.data.slice(begin - chunk.start, clampedEnd - chunk.start);
      }
    }
    return null;
  }

  async function fetchRangeBytes(begin: number, end: number): Promise<Uint8Array> {
    const clampedEnd = Math.min(end, totalLength);
    const requestedLen = clampedEnd - begin;
    // Fetch at least RANGE_CHUNK_SIZE (clamped to EOF) to amortize tail/adjacent reads
    const fetchEnd = Math.min(totalLength, Math.max(clampedEnd, begin + RANGE_CHUNK_SIZE));
    const key = `${begin}-${fetchEnd}`;

    const existingFetch = inflightFetches.get(key);
    if (existingFetch) {
      const fullBuf = await existingFetch;
      return fullBuf.slice(0, Math.min(requestedLen, fullBuf.byteLength));
    }

    const runFetch = async (): Promise<Uint8Array> => {
      const controller = new AbortController();
      activeControllers.add(controller);

      const onOuterAbort = () => controller.abort();
      signal?.addEventListener("abort", onOuterAbort, { once: true });

      const doFetch = async (urlToFetch: string) => {
        const res = await fetch(urlToFetch, {
          headers: { Range: `bytes=${begin}-${fetchEnd - 1}` },
          signal: controller.signal,
        });

        if (!res.ok && res.status !== 206) {
          throw new PdfFetchError(res.headers.get("x-pdf-error-code"), res.status);
        }

        const arr = new Uint8Array(await res.arrayBuffer());
        if (res.status === 200 && begin > 0 && arr.byteLength === totalLength) {
          return arr.slice(begin, fetchEnd);
        }
        return arr;
      };

      try {
        try {
          const data = await doFetch(activeSourceUrl);
          storeChunk(begin, data);
          return data;
        } catch (err) {
          if (aborted || controller.signal.aborted) throw err;
          const fallbackUrl = appendProxyParam(pdfUrl);
          if (activeSourceUrl !== fallbackUrl) {
            r2NeedsProxy = true;
            activeSourceUrl = fallbackUrl;
            const data = await doFetch(fallbackUrl);
            storeChunk(begin, data);
            return data;
          }
          throw err;
        }
      } finally {
        signal?.removeEventListener("abort", onOuterAbort);
        activeControllers.delete(controller);
        inflightFetches.delete(key);
      }
    };

    const promise = runFetch();
    inflightFetches.set(key, promise);
    const fullBuf = await promise;
    return fullBuf.slice(0, Math.min(requestedLen, fullBuf.byteLength));
  }

  class FastPdfRangeTransport extends pdfjs.PDFDataRangeTransport {
    requestDataRange(begin: number, end: number) {
      if (aborted) return;

      const cached = findCachedSlice(begin, end);
      if (cached) {
        // Defer via microtask because PDFDataTransportStream pushes the rangeReader
        // immediately *after* invoking transport.requestDataRange(begin, end).
        queueMicrotask(() => {
          if (!aborted) {
            this.onDataRange(begin, cached);
          }
        });
        return;
      }

      fetchRangeBytes(begin, end)
        .then((chunk) => {
          if (!aborted) {
            this.onDataRange(begin, chunk);
          }
        })
        .catch(() => {
          // If aborted or failed, cancel active loading gracefully
          if (!aborted && !signal?.aborted) {
            aborted = true;
          }
        });
    }

    abort() {
      aborted = true;
      for (const controller of activeControllers) {
        controller.abort();
      }
      activeControllers.clear();
    }
  }

  return new FastPdfRangeTransport(totalLength, initialData, false);
}

/**
 * Opens a PDF document using parallel pdfjs/worker warmup + single-request 512 KB
 * linearized Range streaming (eliminating sequential HEAD + full-file downloads).
 */
export async function openFastPdfDocument(
  pdfUrl: string,
  options?: { signal?: AbortSignal; forceFresh?: boolean }
): Promise<{ doc: PDFDocumentProxy; loadingTask: PDFDocumentLoadingTask }> {
  const signal = options?.signal;

  if (pdfUrl.startsWith("/api/pdf")) {
    const storageStatus = await getPdfStorageStatus({
      forceFresh: options?.forceFresh,
      signal,
    });
    if (signal?.aborted) {
      throw new DOMException("Aborted", "AbortError");
    }
    if (!storageStatus.available) {
      throw new PdfFetchError(
        storageStatus.code || "PDF_STORAGE_NOT_CONFIGURED",
        404
      );
    }
  }

  const [pdfjs, initialPayload] = await Promise.all([
    getPdfJs(),
    prefetchPdfInitialChunk(pdfUrl, {
      forceFresh: options?.forceFresh,
      refreshStatus: false,
    }),
  ]);

  if (signal?.aborted) {
    throw new DOMException("Aborted", "AbortError");
  }

  const worker = await getSharedPdfWorker(pdfjs);
  if (signal?.aborted) {
    throw new DOMException("Aborted", "AbortError");
  }

  const baseDocParams = {
    cMapUrl: "/pdfjs/cmaps/",
    cMapPacked: true,
    standardFontDataUrl: "/pdfjs/standard_fonts/",
    useSystemFonts: true,
    disableAutoFetch: true,
    disableStream: true,
    rangeChunkSize: RANGE_CHUNK_SIZE,
    ...(worker ? { worker } : {}),
  };

  const loadingTask =
    initialPayload.kind === "full"
      ? pdfjs.getDocument({
          ...baseDocParams,
          data: initialPayload.data.slice(),
        })
      : pdfjs.getDocument({
          ...baseDocParams,
          length: initialPayload.totalLength,
          range: createPdfRangeTransport(pdfjs, {
            pdfUrl,
            sourceUrl: initialPayload.sourceUrl,
            totalLength: initialPayload.totalLength,
            initialData: initialPayload.initialData.slice(),
            signal,
          }),
        });

  const onAbort = () => {
    loadingTask.destroy().catch(() => {});
  };
  signal?.addEventListener("abort", onAbort, { once: true });

  try {
    const doc = await loadingTask.promise;
    return { doc, loadingTask };
  } finally {
    signal?.removeEventListener("abort", onAbort);
  }
}
