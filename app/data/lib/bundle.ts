import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  decompressSliceInBundle,
  getFileInfo,
  readIndexBundle,
} from "pathofexile-dat/bundles.js";
import { isPoE2 } from "../../frontend/lib/patch.js";

const BUNDLE_DIR = "Bundles2";
const MAX_RETRIES = 5;
const BASE_DELAY = 2000;
const CACHE_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../../../.cache/bundles",
);

// The CDN answers 403 when rate limiting, so every failure is retried.
async function fetchWithRetry(url: string): Promise<ArrayBuffer> {
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    const res = await fetch(url);
    if (res.ok) return res.arrayBuffer();
    if (attempt === MAX_RETRIES - 1) {
      throw new Error(`CDN fetch failed: ${url} (${res.status})`);
    }
    await new Promise((r) => setTimeout(r, BASE_DELAY * 2 ** attempt));
  }
  throw new Error("Unreachable");
}

function readDiskCache(path: string): ArrayBuffer | undefined {
  if (!existsSync(path)) return undefined;
  const file = readFileSync(path);
  return file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength);
}

function writeDiskCache(path: string, buffer: ArrayBuffer): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, new Uint8Array(buffer));
}

export class NodeBundleManager {
  private index?: { bundlesInfo: Uint8Array; filesInfo: Uint8Array };
  private cache = new Map<string, ArrayBuffer>();

  async init(patch: string): Promise<void> {
    console.log("Loading bundles index...");
    const indexBin = await this.fetchFile(patch, "_.index.bin");
    const indexBundle = decompressSliceInBundle(new Uint8Array(indexBin));
    const idx = readIndexBundle(indexBundle);
    this.index = {
      bundlesInfo: idx.bundlesInfo,
      filesInfo: idx.filesInfo,
    };
  }

  async fetchFile(patch: string, name: string): Promise<ArrayBuffer> {
    const cacheKey = `${patch}/${name}`;
    const cached = this.cache.get(cacheKey);
    if (cached) return cached;

    const cdnUrl = isPoE2(patch)
      ? "https://patch-poe2.poecdn.com"
      : "https://patch.poecdn.com";

    const diskPath = resolve(CACHE_DIR, patch, name);
    const onDisk = readDiskCache(diskPath);
    if (onDisk) {
      this.cache.set(cacheKey, onDisk);
      return onDisk;
    }

    console.log(`Downloading: ${name}`);
    const buffer = await fetchWithRetry(
      `${cdnUrl}/${patch}/${BUNDLE_DIR}/${name}`,
    );
    writeDiskCache(diskPath, buffer);
    this.cache.set(cacheKey, buffer);
    return buffer;
  }

  async getFileContents(patch: string, fullPath: string): Promise<Uint8Array> {
    const contents = await this.tryGetFileContents(patch, fullPath);
    if (!contents) {
      throw new Error(`File not found in bundles: ${fullPath}`);
    }
    return contents;
  }

  async tryGetFileContents(
    patch: string,
    fullPath: string,
  ): Promise<Uint8Array | null> {
    if (!this.index) {
      throw new Error("BundleManager not initialized. Call init() first.");
    }

    const location = getFileInfo(
      fullPath,
      this.index.bundlesInfo,
      this.index.filesInfo,
    );
    if (!location) return null;

    const bundleBin = await this.fetchFile(patch, location.bundle);
    return decompressSliceInBundle(
      new Uint8Array(bundleBin),
      location.offset,
      location.size,
    );
  }
}
