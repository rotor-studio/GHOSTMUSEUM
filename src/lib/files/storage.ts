import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export const uploadsDir = path.join(process.cwd(), "public", "uploads");

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function ensureUploadsDir() {
  await mkdir(uploadsDir, { recursive: true });
}

export async function saveUploadedFile(file: File, preferredName: string): Promise<string> {
  await ensureUploadsDir();
  const ext = path.extname(file.name || "") || ".bin";
  const safeBase = slugify(preferredName) || `upload-${Date.now()}`;
  const finalName = `${safeBase}${ext.toLowerCase()}`;
  const targetPath = path.join(uploadsDir, finalName);
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(targetPath, buffer);
  return path.posix.join("public", "uploads", finalName);
}
