import fs from "fs/promises";
import path from "path";
import type { WordTimingItem } from "./ttsProviders";

const DEFAULT_CUSTOM_AUDIO_DIR = path.join(process.cwd(), "public", "audio", "custom");

export interface CustomAudioAsset {
  buffer: Uint8Array;
  contentType: string;
  durationMs: number;
  words: WordTimingItem[];
  provider: "custom-human";
}

interface CustomAudioManifestEntry {
  file: string;
  words?: WordTimingItem[];
  durationMs?: number;
}

function resolveContainedPath(baseDir: string, relativeFile: string): string | null {
  if (
    !relativeFile ||
    relativeFile.startsWith("/") ||
    relativeFile.startsWith("\\") ||
    relativeFile.includes("..") ||
    path.isAbsolute(relativeFile)
  ) {
    return null;
  }
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(resolvedBase, relativeFile);
  if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
    return null;
  }
  return resolvedTarget;
}

async function readManifest(
  baseDir: string
): Promise<Record<string, CustomAudioManifestEntry> | null> {
  try {
    const raw = await fs.readFile(path.join(baseDir, "manifest.json"), "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, CustomAudioManifestEntry>;
  } catch {
    return null;
  }
}

/**
 * Loads an optional human-recorded MP3/WAV asset from `public/audio/custom/`
 * with strict assetKey path-traversal validation.
 */
export async function readCustomAudioAsset(
  assetKey: string,
  baseDir: string = DEFAULT_CUSTOM_AUDIO_DIR
): Promise<CustomAudioAsset | null> {
  if (
    !assetKey ||
    !/^[a-z0-9/_-]+$/i.test(assetKey) ||
    assetKey.startsWith("/") ||
    assetKey.endsWith("/") ||
    assetKey.includes("..") ||
    assetKey.includes("//")
  ) {
    return null;
  }

  const manifest = await readManifest(baseDir);
  const manifestEntry =
    manifest && Object.hasOwn(manifest, assetKey) ? manifest[assetKey] : undefined;

  let targetRelPath = `${assetKey}.mp3`;
  let words: WordTimingItem[] = [];
  let durationMs: number | undefined;

  if (manifestEntry) {
    if (typeof manifestEntry.file !== "string") {
      return null;
    }
    targetRelPath = manifestEntry.file;
    if (Array.isArray(manifestEntry.words)) {
      words = manifestEntry.words;
    }
    if (
      typeof manifestEntry.durationMs === "number" &&
      Number.isFinite(manifestEntry.durationMs) &&
      manifestEntry.durationMs > 0
    ) {
      durationMs = manifestEntry.durationMs;
    }
  }

  const resolvedFile = resolveContainedPath(baseDir, targetRelPath);
  if (!resolvedFile) {
    return null;
  }

  try {
    const buf = await fs.readFile(resolvedFile);
    if (buf.length === 0) {
      return null;
    }
    const contentType = resolvedFile.toLowerCase().endsWith(".wav") ? "audio/wav" : "audio/mpeg";
    return {
      buffer: new Uint8Array(buf),
      contentType,
      durationMs: durationMs ?? Math.round(buf.length / 6),
      words,
      provider: "custom-human",
    };
  } catch {
    return null;
  }
}
