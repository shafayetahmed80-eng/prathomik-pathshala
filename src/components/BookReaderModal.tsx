"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  Download,
  Maximize2,
  Minimize2,
  Volume2,
  ExternalLink,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MoveHorizontal,
  Square,
} from "lucide-react";
import type { PDFDocumentProxy, PDFPageProxy, RenderTask } from "pdfjs-dist";
import { safeSpeak, stopSpeech } from "@/utils/mobileSpeech";
import { Button, IconButton, getButtonClasses } from "@/components/ui";
import { openFastPdfDocument, PdfFetchError } from "@/utils/pdfClient";

interface BookReaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookName: string;
  classNameTitle: string;
  classId: string;
  type: "textbook" | "teachers_guide";
  subject: string;
  icon: string;
}

type DocLoadState =
  | { key: string; status: "loading"; note?: string }
  | { key: string; status: "ready"; doc: PDFDocumentProxy; numPages: number }
  | { key: string; status: "error"; errorCode: string | null };

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;
const MAX_CACHED_CANVAS_PAGES = 6;

interface PageRenderGeometry {
  cssWidth: number;
  cssHeight: number;
  canvasWidth: number;
  canvasHeight: number;
  renderScale: number;
}

function computePageGeometry(
  page: PDFPageProxy,
  viewportSize: { width: number; height: number },
  fitMode: "width" | "page",
  zoom: number,
  isFullscreen: boolean
): PageRenderGeometry {
  const baseViewport = page.getViewport({ scale: 1 });
  const isCompact = typeof window !== "undefined" && window.innerWidth < 640;
  const horizontalPadding = isCompact ? 16 : 32;
  const verticalPadding = isCompact ? 16 : 28;
  const availWidth = Math.max(260, viewportSize.width - horizontalPadding);
  const availHeight = Math.max(260, viewportSize.height - verticalPadding);

  const widthScale = availWidth / baseViewport.width;
  const heightScale = availHeight / baseViewport.height;
  const fitScale =
    fitMode === "page"
      ? Math.min(widthScale, heightScale)
      : Math.min(widthScale, (isFullscreen ? 1120 : 960) / baseViewport.width);

  const cssScale = fitScale * zoom;
  const cssWidth = Math.max(1, Math.floor(baseViewport.width * cssScale));
  const cssHeight = Math.max(1, Math.floor(baseViewport.height * cssScale));

  const rawDpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
  let renderScale = cssScale * Math.min(rawDpr, 1.5);

  // Cap backing canvas pixels so main-thread rasterization stays crisp yet fast on laptop & mobile
  const maxPixels = zoom > 1.25 ? 3_200_000 : 1_850_000;
  const estViewport = page.getViewport({ scale: renderScale });
  const estArea = estViewport.width * estViewport.height;
  if (estArea > maxPixels && estArea > 0) {
    renderScale *= Math.sqrt(maxPixels / estArea);
  }

  const finalViewport = page.getViewport({ scale: renderScale });
  return {
    cssWidth,
    cssHeight,
    canvasWidth: Math.max(1, Math.floor(finalViewport.width)),
    canvasHeight: Math.max(1, Math.floor(finalViewport.height)),
    renderScale,
  };
}

export default function BookReaderModal({
  isOpen,
  onClose,
  bookName,
  classNameTitle,
  classId,
  type,
  subject,
  icon,
}: BookReaderModalProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fitMode, setFitMode] = useState<"width" | "page">("width");
  const [retryToken, setRetryToken] = useState(0);
  const [docState, setDocState] = useState<DocLoadState | null>(null);
  const [pageSelection, setPageSelection] = useState<{ key: string; page: number }>({
    key: "",
    page: 1,
  });
  const [pageInputDraft, setPageInputDraft] = useState<{ key: string; value: string } | null>(
    null
  );
  const [zoom, setZoom] = useState(1);
  const [viewportSize, setViewportSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [renderedPageKey, setRenderedPageKey] = useState("");
  const [isPageRendering, setIsPageRendering] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pageCanvasCacheRef = useRef<Map<string, HTMLCanvasElement>>(new Map());
  const inFlightPreRenderRef = useRef<{
    doc: PDFDocumentProxy;
    cacheKey: string;
    canvas: HTMLCanvasElement;
    task: RenderTask;
    promise: Promise<HTMLCanvasElement | null>;
  } | null>(null);
  const lastPaintedGeometryRef = useRef<{
    doc: PDFDocumentProxy;
    page: number;
    canvasWidth: number;
    canvasHeight: number;
    cssWidth: number;
    cssHeight: number;
  } | null>(null);

  const pdfUrl = `/api/pdf?class=${encodeURIComponent(classId)}&type=${encodeURIComponent(type)}&file=${encodeURIComponent(bookName)}`;
  const downloadUrl = `${pdfUrl}&download=1`;
  const requestKey = `${pdfUrl}::${retryToken}`;

  const activeDocState = docState?.key === requestKey ? docState : null;
  const hasError = activeDocState?.status === "error";
  const errorCode = activeDocState?.status === "error" ? activeDocState.errorCode : null;
  const isDocReady = activeDocState?.status === "ready";
  const activeDoc = activeDocState?.status === "ready" ? activeDocState.doc : null;
  const numPages = activeDocState?.status === "ready" ? activeDocState.numPages : 0;

  const rawPage = pageSelection.key === requestKey ? pageSelection.page : 1;
  const currentPage =
    numPages > 0 ? Math.min(Math.max(1, rawPage), numPages) : Math.max(1, rawPage);

  const activeInputValue =
    pageInputDraft?.key === `${requestKey}::${currentPage}`
      ? pageInputDraft.value
      : String(currentPage);

  const currentRenderId = `${requestKey}::${currentPage}::${fitMode}::${zoom}::${viewportSize.width}x${viewportSize.height}`;
  const isInitialLoading = !hasError && (!isDocReady || renderedPageKey === "");

  const goToPage = (target: number) => {
    if (numPages <= 0) return;
    const clamped = Math.min(Math.max(1, target), numPages);
    setPageSelection({ key: requestKey, page: clamped });
    setPageInputDraft(null);
    if (viewportRef.current) {
      viewportRef.current.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  // Load PDF document via prewarmed PDF.js worker + single-request 512 KB linearized Range transport
  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    const controller = new AbortController();
    let loadedDoc: PDFDocumentProxy | null = null;
    let activeLoadingTask: { destroy: () => Promise<void> } | null = null;
    const pageCache = pageCanvasCacheRef.current;

    document.body.style.overflow = "hidden";

    const loadBook = async () => {
      try {
        const { doc, loadingTask } = await openFastPdfDocument(pdfUrl, {
          signal: controller.signal,
          forceFresh: retryToken > 0,
        });
        activeLoadingTask = loadingTask;

        if (cancelled) {
          doc.destroy().catch(() => {});
          return;
        }

        loadedDoc = doc;
        setDocState({
          key: requestKey,
          status: "ready",
          doc,
          numPages: doc.numPages,
        });
      } catch (err: unknown) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === "AbortError") return;
        const code = err instanceof PdfFetchError ? err.code || "UNAVAILABLE" : "LOAD_FAILED";
        setDocState({
          key: requestKey,
          status: "error",
          errorCode: code,
        });
      }
    };

    loadBook();

    return () => {
      cancelled = true;
      controller.abort();
      document.body.style.overflow = "";
      stopSpeech();
      lastPaintedGeometryRef.current = null;
      if (inFlightPreRenderRef.current) {
        try {
          inFlightPreRenderRef.current.task.cancel();
        } catch {}
        inFlightPreRenderRef.current = null;
      }
      for (const cachedCanvas of pageCache.values()) {
        cachedCanvas.width = 0;
        cachedCanvas.height = 0;
      }
      pageCache.clear();
      activeLoadingTask?.destroy().catch(() => {});
      loadedDoc?.destroy().catch(() => {});
    };
  }, [isOpen, pdfUrl, requestKey, retryToken]);

  // Measure viewport dimensions cleanly (adapts to laptop/mobile resize & fullscreen toggle)
  useEffect(() => {
    if (!isOpen) return;
    const el = viewportRef.current;
    if (!el) return;

    const updateSize = () => {
      const nextW = Math.floor(el.clientWidth);
      const nextH = Math.floor(el.clientHeight);
      if (nextW > 0 && nextH > 0) {
        setViewportSize((prev) =>
          prev.width === nextW && prev.height === nextH ? prev : { width: nextW, height: nextH }
        );
      }
    };
    updateSize();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateSize);
      return () => window.removeEventListener("resize", updateSize);
    }

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        const nextW = Math.floor(rect.width);
        const nextH = Math.floor(rect.height);
        setViewportSize((prev) =>
          prev.width === nextW && prev.height === nextH ? prev : { width: nextW, height: nextH }
        );
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [isOpen, isFullscreen]);

  // Keyboard shortcuts: Escape to close, ArrowLeft/Right for pages
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";

      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (isInput) return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        if (numPages > 0 && currentPage < numPages) {
          e.preventDefault();
          setPageSelection({ key: requestKey, page: currentPage + 1 });
          setPageInputDraft(null);
        }
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        if (currentPage > 1) {
          e.preventDefault();
          setPageSelection({ key: requestKey, page: currentPage - 1 });
          setPageInputDraft(null);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, numPages, currentPage, requestKey]);

  // Render active PDF page into cached HiDPI canvas + idle-prerender adjacent pages
  useEffect(() => {
    if (!isOpen || !activeDoc || viewportSize.width <= 0 || viewportSize.height <= 0) return;

    let renderCancelled = false;
    let preRenderTimer: ReturnType<typeof setTimeout> | null = null;
    const startTimer = setTimeout(() => {
      if (!renderCancelled) setIsPageRendering(true);
    }, 120);

    const storeCachedCanvas = (cacheKey: string, sourceCanvas: HTMLCanvasElement) => {
      const cache = pageCanvasCacheRef.current;
      if (cache.has(cacheKey)) {
        cache.delete(cacheKey);
      } else {
        while (cache.size >= MAX_CACHED_CANVAS_PAGES) {
          const oldestKey = cache.keys().next().value;
          if (oldestKey === undefined) break;
          const oldestCanvas = cache.get(oldestKey);
          if (oldestCanvas) {
            oldestCanvas.width = 0;
            oldestCanvas.height = 0;
          }
          cache.delete(oldestKey);
        }
      }
      cache.set(cacheKey, sourceCanvas);
    };

    const preRenderNextPage = async () => {
      const targetPage = currentPage + 1;
      if (targetPage > activeDoc.numPages || renderCancelled) return;
      try {
        const adjPage = await activeDoc.getPage(targetPage);
        if (renderCancelled) return;

        const geom = computePageGeometry(adjPage, viewportSize, fitMode, zoom, isFullscreen);
        const adjKey = `${targetPage}::${geom.canvasWidth}x${geom.canvasHeight}`;
        if (
          pageCanvasCacheRef.current.has(adjKey) ||
          inFlightPreRenderRef.current?.cacheKey === adjKey
        ) {
          return;
        }

        const offscreen = document.createElement("canvas");
        offscreen.width = geom.canvasWidth;
        offscreen.height = geom.canvasHeight;
        const offCtx = offscreen.getContext("2d", { alpha: false });
        if (!offCtx) return;

        offCtx.fillStyle = "#ffffff";
        offCtx.fillRect(0, 0, geom.canvasWidth, geom.canvasHeight);

        const adjViewport = adjPage.getViewport({ scale: geom.renderScale });
        const task = adjPage.render({
          canvasContext: offCtx,
          viewport: adjViewport,
        });

        const promise = (async (): Promise<HTMLCanvasElement | null> => {
          try {
            await task.promise;
            storeCachedCanvas(adjKey, offscreen);
            return offscreen;
          } catch {
            offscreen.width = 0;
            offscreen.height = 0;
            return null;
          } finally {
            if (inFlightPreRenderRef.current?.task === task) {
              inFlightPreRenderRef.current = null;
            }
          }
        })();

        inFlightPreRenderRef.current = {
          doc: activeDoc,
          cacheKey: adjKey,
          canvas: offscreen,
          task,
          promise,
        };
        await promise;
      } catch {
        // Ignore pre-render failures cleanly
      }
    };

    const paintFromBitmap = (
      canvas: HTMLCanvasElement,
      ctx: CanvasRenderingContext2D,
      bitmap: HTMLCanvasElement,
      cacheKey: string,
      geom: PageRenderGeometry
    ) => {
      if (canvas.width !== geom.canvasWidth) canvas.width = geom.canvasWidth;
      if (canvas.height !== geom.canvasHeight) canvas.height = geom.canvasHeight;
      canvas.style.width = `${geom.cssWidth}px`;
      canvas.style.height = `${geom.cssHeight}px`;

      ctx.drawImage(bitmap, 0, 0);

      // Promote to MRU position
      pageCanvasCacheRef.current.delete(cacheKey);
      pageCanvasCacheRef.current.set(cacheKey, bitmap);
      lastPaintedGeometryRef.current = {
        doc: activeDoc,
        page: currentPage,
        canvasWidth: geom.canvasWidth,
        canvasHeight: geom.canvasHeight,
        cssWidth: geom.cssWidth,
        cssHeight: geom.cssHeight,
      };

      clearTimeout(startTimer);
      setIsPageRendering(false);
      setRenderedPageKey(currentRenderId);

      preRenderTimer = setTimeout(() => {
        if (!renderCancelled) preRenderNextPage().catch(() => {});
      }, 150);
    };

    const cancelMismatchedPreRender = (targetKey?: string) => {
      const inflight = inFlightPreRenderRef.current;
      if (!inflight) return;
      if (!targetKey || inflight.doc !== activeDoc || inflight.cacheKey !== targetKey) {
        try {
          inflight.task.cancel();
        } catch {}
        inFlightPreRenderRef.current = null;
      }
    };

    const renderPage = async () => {
      try {
        if (renderTaskRef.current) {
          try {
            renderTaskRef.current.cancel();
          } catch {}
          renderTaskRef.current = null;
        }

        const page = await activeDoc.getPage(currentPage);
        if (renderCancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        const geom = computePageGeometry(page, viewportSize, fitMode, zoom, isFullscreen);
        const cacheKey = `${currentPage}::${geom.canvasWidth}x${geom.canvasHeight}`;

        // Skip redundant re-paint if viewport height changed without altering target pixel dimensions
        const lastPainted = lastPaintedGeometryRef.current;
        if (
          lastPainted &&
          lastPainted.doc === activeDoc &&
          lastPainted.page === currentPage &&
          lastPainted.canvasWidth === geom.canvasWidth &&
          lastPainted.canvasHeight === geom.canvasHeight &&
          lastPainted.cssWidth === geom.cssWidth &&
          lastPainted.cssHeight === geom.cssHeight
        ) {
          clearTimeout(startTimer);
          setIsPageRendering(false);
          setRenderedPageKey(currentRenderId);
          return;
        }

        const cachedCanvas = pageCanvasCacheRef.current.get(cacheKey);
        if (
          cachedCanvas &&
          cachedCanvas.width === geom.canvasWidth &&
          cachedCanvas.height === geom.canvasHeight
        ) {
          cancelMismatchedPreRender();
          paintFromBitmap(canvas, ctx, cachedCanvas, cacheKey, geom);
          return;
        }

        // If background pre-render is already painting this exact page/size, reuse it instead of canceling!
        const inflight = inFlightPreRenderRef.current;
        if (inflight && inflight.doc === activeDoc && inflight.cacheKey === cacheKey) {
          const completed = await inflight.promise;
          if (renderCancelled) return;
          if (
            completed &&
            completed.width === geom.canvasWidth &&
            completed.height === geom.canvasHeight
          ) {
            paintFromBitmap(canvas, ctx, completed, cacheKey, geom);
            return;
          }
        } else {
          cancelMismatchedPreRender(cacheKey);
        }

        const renderViewport = page.getViewport({ scale: geom.renderScale });
        canvas.width = geom.canvasWidth;
        canvas.height = geom.canvasHeight;
        canvas.style.width = `${geom.cssWidth}px`;
        canvas.style.height = `${geom.cssHeight}px`;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const task = page.render({
          canvasContext: ctx,
          viewport: renderViewport,
        });
        renderTaskRef.current = task;
        await task.promise;
        if (renderTaskRef.current === task) {
          renderTaskRef.current = null;
        }

        if (renderCancelled) return;

        // Snapshot into LRU offscreen bitmap cache so back/forth page flips are instant
        const snapshot = document.createElement("canvas");
        snapshot.width = geom.canvasWidth;
        snapshot.height = geom.canvasHeight;
        const snapCtx = snapshot.getContext("2d", { alpha: false });
        if (snapCtx) {
          snapCtx.drawImage(canvas, 0, 0);
          storeCachedCanvas(cacheKey, snapshot);
        }

        lastPaintedGeometryRef.current = {
          doc: activeDoc,
          page: currentPage,
          canvasWidth: geom.canvasWidth,
          canvasHeight: geom.canvasHeight,
          cssWidth: geom.cssWidth,
          cssHeight: geom.cssHeight,
        };

        clearTimeout(startTimer);
        setIsPageRendering(false);
        setRenderedPageKey(currentRenderId);

        preRenderTimer = setTimeout(() => {
          if (!renderCancelled) preRenderNextPage().catch(() => {});
        }, 150);
      } catch (err: unknown) {
        clearTimeout(startTimer);
        if (renderCancelled) return;
        const errName = (err as { name?: string } | null)?.name;
        if (errName === "RenderingCancelledException") return;
        setIsPageRendering(false);
      }
    };

    renderPage();

    return () => {
      renderCancelled = true;
      clearTimeout(startTimer);
      if (preRenderTimer) clearTimeout(preRenderTimer);
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {}
        renderTaskRef.current = null;
      }
    };
  }, [isOpen, activeDoc, currentPage, fitMode, zoom, viewportSize, isFullscreen, currentRenderId]);

  if (!isOpen) return null;

  const handleSpeak = () => {
    const text = `${classNameTitle}-এর ${bookName}। বিষয়: ${subject}।`;
    safeSpeak(text, { lang: "bn-BD", rate: 0.9 });
  };

  const commitPageInput = () => {
    const parsed = parseInt(activeInputValue, 10);
    if (!Number.isNaN(parsed) && numPages > 0) {
      goToPage(parsed);
    } else {
      setPageInputDraft(null);
    }
  };

  const isStorageMissing =
    errorCode === "PDF_STORAGE_NOT_CONFIGURED" || errorCode === "CDN_FILE_MISSING";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-sm animate-fade-in w-full max-w-[100vw] overflow-x-hidden ${
        isFullscreen ? "p-0" : "p-1 sm:p-2"
      }`}
    >
      <div
        data-paper-card="true"
        className={`bg-white shadow-2xl flex flex-col overflow-hidden border border-slate-200 transition-all w-full ${
          isFullscreen
            ? "h-dvh max-w-none rounded-none border-0"
            : "max-w-[96vw] 2xl:max-w-7xl h-[96dvh] rounded-2xl sm:rounded-3xl"
        }`}
      >
        {/* Header Bar - Compact Eye-Friendly Soft Light Theme */}
        <header
          data-paper-inner="true"
          className="min-h-12 sm:min-h-13 py-1.5 px-3 sm:px-5 bg-white text-slate-900 flex items-center justify-between border-b border-slate-200 shrink-0 gap-2 shadow-xs transition-colors"
        >
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <span
              aria-hidden="true"
              className="hidden xs:inline-flex text-xl sm:text-2xl p-1.5 sm:p-2 bg-slate-100 rounded-xl shrink-0 border border-slate-200/60"
            >
              {icon}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2 min-w-0">
                <h3
                  id="reader-modal-title"
                  className="font-black text-xs sm:text-base lg:text-lg text-slate-900 truncate min-w-0"
                  title={bookName}
                >
                  {bookName}
                </h3>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                    {classNameTitle}
                  </span>
                  <span className="text-[11px] sm:text-xs px-2 py-0.5 rounded-full font-bold bg-sky-100 text-sky-800 border border-sky-200 hidden md:inline-block shrink-0">
                    {subject}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <IconButton
              icon={<Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />}
              ariaLabel="বইয়ের বিবরণ পড়ে শোনাও"
              tooltipPosition="bottom"
              variant="tonal"
              size="sm"
              onClick={handleSpeak}
            />

            {!isStorageMissing && (
              <>
                <a
                  href={downloadUrl}
                  download={`${bookName}.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={getButtonClasses({ variant: "secondary", size: "sm", iconOnly: true })}
                  title="পিডিএফ ডাউনলোড করুন"
                  aria-label="পিডিএফ ফাইল ডাউনলোড করুন"
                >
                  <Download className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </a>

                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${getButtonClasses({ variant: "secondary", size: "sm", iconOnly: true })} hidden xs:inline-flex`}
                  title="নতুন ট্যাবে মূল পিডিএফ খুলুন"
                  aria-label="নতুন ব্রাউজার ট্যাবে পিডিএফ খুলুন"
                >
                  <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </a>
              </>
            )}

            <IconButton
              icon={
                isFullscreen ? (
                  <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                )
              }
              ariaLabel={
                isFullscreen ? "উইন্ডো স্বাভাবিক আকারে ফিরিয়ে আনুন" : "ফুলস্ক্রিন মোডে দেখুন"
              }
              tooltip={isFullscreen ? "ছোট করুন" : "ফুলস্ক্রিন করুন"}
              tooltipPosition="bottom"
              variant="secondary"
              size="sm"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="hidden sm:inline-flex"
            />

            <IconButton
              icon={<X className="w-4 h-4 sm:w-5 sm:h-5" />}
              ariaLabel="রিডার বন্ধ করুন"
              tooltipPosition="bottom"
              variant="danger-tonal"
              size="sm"
              onClick={onClose}
              className="ml-0.5 shrink-0"
            />
          </div>
        </header>

        {/* PDF Canvas Viewport */}
        <div
          ref={viewportRef}
          onTouchStart={(e) => {
            if (e.touches.length === 1 && zoom <= 1.05) {
              touchStartRef.current = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY,
              };
            } else {
              touchStartRef.current = null;
            }
          }}
          onTouchEnd={(e) => {
            const start = touchStartRef.current;
            touchStartRef.current = null;
            if (!start || !isDocReady || e.changedTouches.length !== 1 || zoom > 1.05) return;
            const dx = e.changedTouches[0].clientX - start.x;
            const dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 65 && Math.abs(dy) < 45) {
              if (dx < 0 && currentPage < numPages) {
                goToPage(currentPage + 1);
              } else if (dx > 0 && currentPage > 1) {
                goToPage(currentPage - 1);
              }
            }
          }}
          style={{ scrollbarGutter: "stable" }}
          className="relative flex-1 min-h-0 bg-slate-200/80 overflow-auto p-2 sm:p-3 touch-pan-x touch-pan-y w-full"
        >
          {hasError ? (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50 gap-4 p-6 text-center animate-fade-in">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-3xl shadow-xs">
                {isStorageMissing ? "☁️" : "📖"}
              </div>
              <div className="space-y-1.5 max-w-md">
                <h4 className="font-extrabold text-base text-slate-900">
                  {isStorageMissing
                    ? "ডিজিটাল বইটি ক্লাউড লাইব্রেরিতে যুক্ত হচ্ছে"
                    : "বইটি লোড করতে সমস্যা হয়েছে"}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {isStorageMissing
                    ? "বড় সাইজের সরকারি পিডিএফ বইগুলো দ্রুত পড়ার জন্য ক্লাউড CDN-এ সংযুক্ত করা হচ্ছে। আপনি কিছুক্ষণ পর আবার চেষ্টা করতে পারেন অথবা সরকারি এনসিটিবি ওয়েবসাইট থেকে পড়তে পারেন।"
                    : "নেটওয়ার্ক সংযোগ বা ফাইল লোডে সাময়িক সমস্যা হয়েছে। আবার চেষ্টা করুন অথবা নতুন ট্যাবে মূল পিডিএফ খুলুন।"}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setRenderedPageKey("");
                    setRetryToken((t) => t + 1);
                  }}
                >
                  আবার চেষ্টা করুন
                </Button>
                {isStorageMissing ? (
                  <a
                    href="https://nctb.portal.gov.bd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={getButtonClasses({ variant: "secondary", size: "sm" })}
                  >
                    <span>এনসিটিবি ওয়েবসাইট</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={getButtonClasses({ variant: "secondary", size: "sm" })}
                  >
                    নতুন ট্যাবে খুলুন
                  </a>
                )}
              </div>
            </div>
          ) : (
            <>
              {(isInitialLoading || isPageRendering) && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-center justify-center gap-2.5 ${
                    isInitialLoading
                      ? "absolute inset-0 z-10 bg-slate-50 flex-col gap-3"
                      : "sticky top-2 ml-auto mr-1 z-20 w-fit bg-white/95 px-3.5 py-1.5 rounded-2xl shadow-lg border border-slate-200 flex-row"
                  }`}
                >
                  <Loader2
                    className={`${isInitialLoading ? "w-10 h-10" : "w-4 h-4"} text-emerald-600 animate-spin`}
                    aria-hidden="true"
                  />
                  <p className="text-xs sm:text-sm font-semibold text-slate-600">
                    {activeDocState?.status === "loading" && activeDocState.note
                      ? activeDocState.note
                      : isInitialLoading
                        ? "বইয়ের পাতা প্রস্তুত হচ্ছে, একটু অপেক্ষা করুন..."
                        : `পৃষ্ঠা ${currentPage} লোড হচ্ছে...`}
                  </p>
                </div>
              )}

              <div className="min-h-full min-w-full w-fit h-fit flex items-center justify-center">
                <div className="shrink-0 shadow-xl rounded-lg overflow-hidden bg-white border border-slate-300/80">
                  <canvas
                    ref={canvasRef}
                    aria-label={`${bookName} - পৃষ্ঠা ${currentPage}`}
                    className="block"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Bottom Page & Zoom Navigation Bar */}
        {!hasError && (
          <footer
            data-paper-inner="true"
            className="px-2.5 sm:px-5 py-2 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs"
          >
            {/* Prev / Page Input / Next */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mx-auto sm:mx-0 max-w-full">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<ChevronLeft className="w-4 h-4" />}
                onClick={() => goToPage(currentPage - 1)}
                disabled={!isDocReady || currentPage <= 1}
                aria-label="আগের পাতা"
                className="px-2 sm:px-3"
              >
                <span className="hidden xs:inline">আগের পাতা</span>
                <span className="xs:hidden">আগে</span>
              </Button>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  commitPageInput();
                }}
                className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-[10px] bg-slate-50 border border-slate-200 text-slate-700 font-semibold min-h-[36px]"
              >
                <span className="hidden sm:inline">পৃষ্ঠা</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={numPages || 1}
                  disabled={!isDocReady}
                  value={activeInputValue}
                  onChange={(e) =>
                    setPageInputDraft({
                      key: `${requestKey}::${currentPage}`,
                      value: e.target.value,
                    })
                  }
                  onBlur={commitPageInput}
                  aria-label="পৃষ্ঠা নম্বর"
                  className="w-12 text-center py-0.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-base sm:text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
                />
                <span className="text-slate-500 whitespace-nowrap">/ {numPages || "…"}</span>
              </form>

              <Button
                variant="primary"
                size="sm"
                rightIcon={<ChevronRight className="w-4 h-4 pp-arrow" />}
                onClick={() => goToPage(currentPage + 1)}
                disabled={!isDocReady || currentPage >= numPages}
                aria-label="পরের পাতা"
                className="px-2 sm:px-3"
              >
                <span className="hidden xs:inline">পরের পাতা</span>
                <span className="xs:hidden">পরে</span>
              </Button>
            </div>

            {/* Fit Mode & Zoom Controls */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mx-auto sm:mx-0 max-w-full" role="group" aria-label="বই জুম কন্ট্রোল">
              <Button
                variant={fitMode === "page" ? "tonal" : "secondary"}
                size="sm"
                leftIcon={
                  fitMode === "page" ? (
                    <MoveHorizontal className="w-3.5 h-3.5" />
                  ) : (
                    <Square className="w-3.5 h-3.5" />
                  )
                }
                onClick={() => {
                  setFitMode((m) => (m === "width" ? "page" : "width"));
                  setZoom(1);
                }}
                disabled={!isDocReady}
                title={
                  fitMode === "width"
                    ? "সম্পূর্ণ পাতা এক স্ক্রিনে দেখুন"
                    : "প্রস্থ অনুযায়ী বড় করে পড়ুন"
                }
              >
                <span className="hidden sm:inline">{fitMode === "width" ? "সম্পূর্ণ পাতা" : "প্রস্থ ফিট"}</span>
                <span className="sm:hidden">{fitMode === "width" ? "পাতা ফিট" : "প্রস্থ ফিট"}</span>
              </Button>

              <IconButton
                icon={<ZoomOut className="w-4 h-4" />}
                ariaLabel="জুম কমান"
                tooltip="ছোট করুন (Zoom Out)"
                variant="secondary"
                size="sm"
                onClick={() => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))}
                disabled={!isDocReady || zoom <= MIN_ZOOM}
              />

              <Button
                variant="secondary"
                size="sm"
                leftIcon={<RotateCcw className="w-3.5 h-3.5 text-slate-500" />}
                onClick={() => setZoom(1)}
                disabled={!isDocReady || zoom === 1}
                title="স্বাভাবিক আকার (১০০%)"
              >
                {Math.round(zoom * 100)}%
              </Button>

              <IconButton
                icon={<ZoomIn className="w-4 h-4" />}
                ariaLabel="জুম বাড়ান"
                tooltip="বড় করুন (Zoom In)"
                variant="secondary"
                size="sm"
                onClick={() => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))}
                disabled={!isDocReady || zoom >= MAX_ZOOM}
              />
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}
