/**
 * Surgical, idempotent patch for `public/pdfjs/pdf.worker.min.mjs` (pdfjs-dist 4.10.38):
 * 1. Skip `checkLastPage()` eager fetch when a valid `/Linearized` dictionary is present
 *    so 30-70 MB books don't walk to the last page during initial document open.
 * 2. Guard `Catalog.getPageDict()`'s `toplevelPagesDict` eager kid-prefetch loop to
 *    balanced trees (`kids.length <= 24`), preventing 150-226 flat `/Page` refs from
 *    triggering full-file byte-range storms on Page 1 / Page 2.
 */
import fs from "fs";
import path from "path";

const workerPath = path.resolve(process.cwd(), "public/pdfjs/pdf.worker.min.mjs");
let content = fs.readFileSync(workerPath, "utf8");

const patches = [
  {
    name: "skip-linearized-checkLastPage",
    search:
      'a=this.linearization?this.linearization.numPages:t.numPages;if(!Number.isInteger(a))throw new FormatError("Page count is not an integer.");if(a<=1)return;await this.getPage(a-1)',
    replace:
      'a=this.linearization?this.linearization.numPages:t.numPages;if(!Number.isInteger(a))throw new FormatError("Page count is not an integer.");if(a<=1||this.linearization)return;await this.getPage(a-1)',
  },
  {
    name: "guard-flat-pages-eager-prefetch",
    search:
      "for(let e=h.length-1;e>=0;e--){const i=h[e];t.push(i);a===this.toplevelPagesDict&&i instanceof Ref&&!o.has(i)&&o.put(i,r.fetchAsync(i))}",
    replace:
      "for(let e=h.length-1;e>=0;e--){const i=h[e];t.push(i);a===this.toplevelPagesDict&&h.length<=24&&i instanceof Ref&&!o.has(i)&&o.put(i,r.fetchAsync(i))}",
  },
];

let changed = 0;
for (const patch of patches) {
  if (content.includes(patch.replace)) {
    console.log(`[ok] ${patch.name} already applied`);
    continue;
  }
  const occurrences = content.split(patch.search).length - 1;
  if (occurrences !== 1) {
    throw new Error(
      `Patch "${patch.name}" expected 1 occurrence in ${workerPath}, found ${occurrences}`
    );
  }
  content = content.replace(patch.search, patch.replace);
  changed++;
  console.log(`[patched] ${patch.name}`);
}

if (changed > 0) {
  fs.writeFileSync(workerPath, content, "utf8");
  console.log(`Saved ${workerPath} (${changed} patch(es) applied)`);
}
