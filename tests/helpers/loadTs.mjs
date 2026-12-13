import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const DEFAULT_ROOT = process.cwd();

function resolveTsFile(baseDir, spec) {
  let candidate;
  if (spec.startsWith("@/")) {
    candidate = path.join(DEFAULT_ROOT, "src", spec.slice(2));
  } else if (spec.startsWith("./") || spec.startsWith("../")) {
    candidate = path.resolve(baseDir, spec);
  } else {
    return null;
  }

  const attempts = [
    candidate,
    `${candidate}.ts`,
    `${candidate}.tsx`,
    path.join(candidate, "index.ts"),
    path.join(candidate, "index.tsx"),
  ];

  for (const attempt of attempts) {
    if (fs.existsSync(attempt) && fs.statSync(attempt).isFile()) {
      return attempt;
    }
  }
  return null;
}

export function loadTsModule(relPath, mocks = {}, cache = new Map()) {
  const fullPath = path.isAbsolute(relPath) ? relPath : path.join(DEFAULT_ROOT, relPath);
  if (cache.has(fullPath)) {
    return cache.get(fullPath).exports;
  }

  const src = fs.readFileSync(fullPath, "utf8");
  const out = ts.transpileModule(src, {
    fileName: fullPath,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;

  const mod = { exports: {} };
  cache.set(fullPath, mod);

  const dir = path.dirname(fullPath);
  const customReq = (id) => {
    if (Object.prototype.hasOwnProperty.call(mocks, id)) {
      return mocks[id];
    }
    const resolved = resolveTsFile(dir, id);
    if (resolved) {
      if (resolved.endsWith(".ts") || resolved.endsWith(".tsx")) {
        return loadTsModule(resolved, mocks, cache);
      }
      return require(resolved);
    }
    return require(id);
  };

  new Function("exports", "module", "require", "__filename", "__dirname", out)(
    mod.exports,
    mod,
    customReq,
    fullPath,
    dir
  );
  return mod.exports;
}
