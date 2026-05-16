import { NextResponse } from "next/server";

import { loadArtworks } from "@/lib/data/museum";
import { saveUploadedFile, slugify } from "@/lib/files/storage";
import { generateTorrentForArtwork } from "@/lib/connectors/torrent";
import { upsertArtwork } from "@/lib/data/admin";
import { artworkSchema, type Artwork } from "@/lib/domain/types";

export async function GET() {
  const artworks = await loadArtworks();
  return NextResponse.json({ artworks });
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const title = String(form.get("title") ?? "").trim();
    const id = slugify(String(form.get("id") ?? "").trim() || title);
    const author = String(form.get("author") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();
    const mediaType = String(form.get("mediaType") ?? "").trim();
    const tags = String(form.get("tags") ?? "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
    const status = String(form.get("status") ?? "fragile") as Artwork["status"];
    const year = Number(form.get("year") ?? new Date().getFullYear());
    const uploadedFile = form.get("file");
    const explicitLocalPath = String(form.get("localPath") ?? "").trim();
    const coverImage = String(form.get("coverImage") ?? "").trim() || undefined;
    const ipfsCid = String(form.get("ipfsCid") ?? "").trim() || undefined;
    const arweaveTx = String(form.get("arweaveTx") ?? "").trim() || undefined;
    const generateTorrent = String(form.get("generateTorrent") ?? "") === "on";

    let localPath = explicitLocalPath;
    if (uploadedFile instanceof File && uploadedFile.size > 0) {
      localPath = await saveUploadedFile(uploadedFile, id || title);
    }

    const artwork = artworkSchema.parse({
      id,
      title,
      author,
      year,
      description,
      mediaType,
      localPath,
      coverImage,
      ipfsCid,
      arweaveTx,
      tags,
      status,
    });

    await upsertArtwork(artwork);

    let torrentMagnet = artwork.torrentMagnet;
    if (generateTorrent && artwork.localPath.startsWith("public/")) {
      const torrent = await generateTorrentForArtwork(artwork);
      torrentMagnet = torrent.magnetUri;
    }

    return NextResponse.json({
      ok: true,
      artworkId: artwork.id,
      localPath: artwork.localPath,
      torrentMagnet,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
