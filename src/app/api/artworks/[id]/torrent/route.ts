import { access } from "node:fs/promises";
import { constants } from "node:fs";

import { NextResponse } from "next/server";

import { loadArtworkById } from "@/lib/data/museum";
import { generateTorrentForArtwork, readTorrentFile } from "@/lib/connectors/torrent";
import { torrentsDir } from "@/lib/data/admin";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const artwork = await loadArtworkById(id);

  if (!artwork) {
    return NextResponse.json({ ok: false, error: "Artwork not found" }, { status: 404 });
  }

  try {
    await access(`${torrentsDir}/${id}.torrent`, constants.R_OK);
  } catch {
    if (!artwork.localPath.startsWith("public/")) {
      return NextResponse.json(
        { ok: false, error: "Torrent generation currently requires a file inside public/" },
        { status: 400 }
      );
    }
    await generateTorrentForArtwork(artwork);
  }

  const buffer = await readTorrentFile(id);
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "content-type": "application/x-bittorrent",
      "content-disposition": `attachment; filename="${id}.torrent"`,
    },
  });
}
