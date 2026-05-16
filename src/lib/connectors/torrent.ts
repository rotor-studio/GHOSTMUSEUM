import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { promisify } from "node:util";

import bencode from "bencode";
import createTorrentCallback from "create-torrent";

import type { Artwork } from "@/lib/domain/types";
import { torrentsDir, upsertArtwork } from "@/lib/data/admin";
import type { ConnectorResult, ReplicationTarget, TorrentConnector } from "@/lib/connectors/types";

const createTorrent = promisify(createTorrentCallback);

function resolveLocalPath(localPath: string): string {
  const normalized = localPath.startsWith("public/")
    ? localPath.slice("public/".length)
    : localPath.replace(/^\//, "");
  return path.join(process.cwd(), "public", normalized);
}

function torrentOutputPath(artworkId: string) {
  return path.join(torrentsDir, `${artworkId}.torrent`);
}

function pending(message: string): ConnectorResult {
  return { ok: false, message };
}

function buildMagnetUri(torrentBuffer: Buffer, artworkId: string) {
  const decoded = bencode.decode(torrentBuffer) as { info?: unknown };
  const info = decoded.info;
  if (!info) {
    throw new Error(`Missing info dictionary while generating torrent for ${artworkId}`);
  }
  const infoHash = createHash("sha1").update(bencode.encode(info)).digest("hex");
  return `magnet:?xt=urn:btih:${infoHash}&dn=${encodeURIComponent(artworkId)}`;
}

export async function generateTorrentForArtwork(artwork: Artwork): Promise<{
  torrentPath: string;
  magnetUri: string;
}> {
  const filePath = resolveLocalPath(artwork.localPath);
  const buffer = (await createTorrent(filePath, {
    name: artwork.id,
    comment: `Museo Huesped artwork: ${artwork.title}`,
    createdBy: "museo-huesped",
    private: false,
  })) as Buffer;

  await mkdir(torrentsDir, { recursive: true });
  const outputPath = torrentOutputPath(artwork.id);
  await writeFile(outputPath, buffer);
  const magnetUri = buildMagnetUri(buffer, artwork.id);

  await upsertArtwork({
    ...artwork,
    torrentMagnet: magnetUri,
  });

  return {
    torrentPath: outputPath,
    magnetUri,
  };
}

export async function readTorrentFile(artworkId: string): Promise<Buffer> {
  return readFile(torrentOutputPath(artworkId));
}

export const torrentConnector: TorrentConnector = {
  name: "torrent-export",
  capabilities: ["export", "status"],
  async status() {
    return {
      ok: true,
      message: "Local torrent export is available. Distribution still requires an operator to seed files explicitly.",
    };
  },
  async exportTorrent(target: ReplicationTarget) {
    if (!target.localPath.startsWith("public/")) {
      return pending("Torrent export currently expects files inside public/ so they remain auditable.");
    }
    return {
      ok: true,
      message: `Local torrent export can be generated for ${target.artworkId}.`,
      reference: target.localPath,
    };
  },
};
