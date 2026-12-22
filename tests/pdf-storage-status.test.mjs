import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loadTsModule } from "./helpers/loadTs.mjs";

test("self-hosted Kalpurush and SolaimanLipi WOFF2 fonts exist and globals.css has no broken jsDelivr URLs", () => {
  const root = process.cwd();
  const kalpurushPath = path.join(root, "public", "fonts", "kalpurush.woff2");
  const solaimanPath = path.join(root, "public", "fonts", "solaimanlipi.woff2");

  assert.ok(fs.existsSync(kalpurushPath), "public/fonts/kalpurush.woff2 should exist");
  assert.ok(fs.existsSync(solaimanPath), "public/fonts/solaimanlipi.woff2 should exist");
  assert.equal(fs.readFileSync(kalpurushPath).subarray(0, 4).toString("ascii"), "wOF2");
  assert.equal(fs.readFileSync(solaimanPath).subarray(0, 4).toString("ascii"), "wOF2");

  const globalsCss = fs.readFileSync(path.join(root, "src", "app", "globals.css"), "utf8");
  assert.ok(globalsCss.includes("url('/fonts/kalpurush.woff2')"));
  assert.ok(globalsCss.includes("url('/fonts/solaimanlipi.woff2')"));
  assert.ok(!globalsCss.includes("Shahriar-Rafi"));
});

test("pdfClient skips /api/pdf book fetches when /api/pdf?status=1 reports storage unconfigured and refreshes on forceFresh", async () => {
  const originalWindow = globalThis.window;
  const originalFetch = globalThis.fetch;

  const requestedUrls = [];
  let storageAvailable = false;

  globalThis.window = {};
  globalThis.fetch = async (input) => {
    const url = String(input);
    requestedUrls.push(url);

    if (url === "/api/pdf?status=1") {
      return new Response(
        JSON.stringify(
          storageAvailable
            ? { available: true, source: "cloudflare-r2", code: null }
            : { available: false, source: "none", code: "PDF_STORAGE_NOT_CONFIGURED" }
        ),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    if (url.startsWith("/api/pdf?class=")) {
      const payload = new Uint8Array([37, 80, 68, 70]); // "%PDF"
      return new Response(payload, {
        status: 200,
        headers: { "Content-Type": "application/pdf" },
      });
    }

    return new Response("Not Found", { status: 404 });
  };

  try {
    const {
      buildPdfApiUrl,
      getPdfStorageStatus,
      prefetchPdfInitialChunk,
      PdfFetchError,
    } = loadTsModule("src/utils/pdfClient.ts");

    const bookUrl = buildPdfApiUrl("class-1", "textbook", "আমার বাংলা বই");

    // 1. Initial status check reports unavailable
    const status1 = await getPdfStorageStatus();
    assert.equal(status1.available, false);
    assert.equal(status1.code, "PDF_STORAGE_NOT_CONFIGURED");
    assert.deepEqual(requestedUrls, ["/api/pdf?status=1"]);

    // 2. Hover/click prefetch rejects cleanly WITHOUT firing any 404 book request
    await assert.rejects(
      () => prefetchPdfInitialChunk(bookUrl),
      (err) => err instanceof PdfFetchError && err.code === "PDF_STORAGE_NOT_CONFIGURED"
    );
    assert.deepEqual(requestedUrls, ["/api/pdf?status=1"]);

    // 3. When storage becomes available and user clicks Retry (forceFresh: true), status refreshes and book loads
    storageAvailable = true;
    const payload = await prefetchPdfInitialChunk(bookUrl, { forceFresh: true });
    assert.equal(payload.kind, "full");
    assert.deepEqual(Array.from(payload.data), [37, 80, 68, 70]);
    assert.deepEqual(requestedUrls, ["/api/pdf?status=1", "/api/pdf?status=1", bookUrl]);
  } finally {
    globalThis.window = originalWindow;
    globalThis.fetch = originalFetch;
  }
});
