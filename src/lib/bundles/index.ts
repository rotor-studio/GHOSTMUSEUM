import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  readArtworksForWrite,
  readEventsForWrite,
  readHostsForWrite,
  readRelationsForWrite,
  readRoomsForWrite,
  readSeedsForWrite,
  writeArtworks,
  writeEvents,
  writeHosts,
  writeRelations,
  writeRooms,
  writeSeeds,
} from "@/lib/data/admin";
import { getMuseumSnapshot, loadManifest } from "@/lib/data/museum";
import type {
  Artwork,
  CareEvent,
  HostProfile,
  Relation,
  Room,
  Seed,
} from "@/lib/domain/types";

import { ghostBundleSchema, type BundleMedia, type GhostBundle } from "./schema";

const exportsDir = path.join(process.cwd(), "exports", "bundles");
function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function ensureUniqueById<T extends { id: string }>(items: T[]): T[] {
  return Array.from(new Map(items.map((item) => [item.id, item])).values());
}

function isPublicAsset(input?: string): input is string {
  return Boolean(input && input.startsWith("public/"));
}

function mediaImportPath(bundleId: string, originalPath: string) {
  return path.posix.join("public", "bundles", bundleId, path.basename(originalPath));
}

async function copyBundledMedia(bundleDir: string, media: BundleMedia[]) {
  for (const item of media) {
    const sourceAbsolute = path.join(process.cwd(), item.sourcePath);
    const bundleAbsolute = path.join(bundleDir, item.bundlePath);
    await mkdir(path.dirname(bundleAbsolute), { recursive: true });
    await copyFile(sourceAbsolute, bundleAbsolute);
  }
}

function collectMediaForArtwork(artwork: Artwork, bundleId: string, media: BundleMedia[]) {
  if (isPublicAsset(artwork.localPath)) {
    media.push({
      key: `artwork:${artwork.id}:localPath`,
      sourcePath: artwork.localPath,
      bundlePath: path.posix.join("media", "artworks", `${artwork.id}-${path.basename(artwork.localPath)}`),
      importPath: mediaImportPath(bundleId, artwork.localPath),
    });
  }

  if (isPublicAsset(artwork.coverImage)) {
    media.push({
      key: `artwork:${artwork.id}:coverImage`,
      sourcePath: artwork.coverImage,
      bundlePath: path.posix.join("media", "artworks", `${artwork.id}-cover-${path.basename(artwork.coverImage)}`),
      importPath: mediaImportPath(bundleId, artwork.coverImage),
    });
  }
}

function collectMediaForSeed(seed: Seed, bundleId: string, media: BundleMedia[]) {
  if (isPublicAsset(seed.localPath)) {
    media.push({
      key: `seed:${seed.id}:localPath`,
      sourcePath: seed.localPath,
      bundlePath: path.posix.join("media", "seeds", `${seed.id}-${path.basename(seed.localPath)}`),
      importPath: mediaImportPath(bundleId, seed.localPath),
    });
  }

  if (isPublicAsset(seed.coverImage)) {
    media.push({
      key: `seed:${seed.id}:coverImage`,
      sourcePath: seed.coverImage,
      bundlePath: path.posix.join("media", "seeds", `${seed.id}-cover-${path.basename(seed.coverImage)}`),
      importPath: mediaImportPath(bundleId, seed.coverImage),
    });
  }
}

function collectMediaForRoom(room: Room, bundleId: string, media: BundleMedia[]) {
  if (isPublicAsset(room.coverImage)) {
    media.push({
      key: `room:${room.id}:coverImage`,
      sourcePath: room.coverImage,
      bundlePath: path.posix.join("media", "rooms", `${room.id}-cover-${path.basename(room.coverImage)}`),
      importPath: mediaImportPath(bundleId, room.coverImage),
    });
  }
}

function selectRoomBundleData(
  roomId: string,
  artworks: Artwork[],
  seeds: Seed[],
  hosts: HostProfile[],
  rooms: Room[],
  relations: Relation[],
  events: CareEvent[]
) {
  const rootRoom = rooms.find((room) => room.id === roomId);
  if (!rootRoom) {
    throw new Error(`Room not found: ${roomId}`);
  }

  const selectedRooms = ensureUniqueById(
    rooms.filter((room) => room.id === roomId || room.parentRoomId === roomId)
  );

  const selectedArtworks = ensureUniqueById(
    artworks.filter((artwork) => selectedRooms.some((room) => room.artworkIds.includes(artwork.id)))
  );
  const selectedSeeds = ensureUniqueById(
    seeds.filter(
      (seed) =>
        selectedRooms.some((room) => room.seedIds.includes(seed.id)) ||
        selectedArtworks.some((artwork) => artwork.id === seed.artworkId)
    )
  );

  const selectedHosts = ensureUniqueById(
    hosts.filter(
      (host) =>
        selectedRooms.some((room) => room.hostId === host.id) ||
        selectedSeeds.some((seed) => seed.proposerHostId === host.id)
    )
  );

  const selectedRelations = ensureUniqueById(
    relations.filter((relation) => {
      const ids = new Set([
        ...selectedArtworks.map((item) => item.id),
        ...selectedSeeds.map((item) => item.id),
        ...selectedRooms.map((item) => item.id),
      ]);
      return ids.has(relation.fromId) && ids.has(relation.toId);
    })
  );

  const selectedEvents = ensureUniqueById(
    events.filter((event) => {
      const ids = new Set([
        ...selectedArtworks.map((item) => item.id),
        ...selectedSeeds.map((item) => item.id),
        ...selectedRooms.map((item) => item.id),
        ...selectedHosts.map((item) => item.id),
      ]);
      return ids.has(event.subjectId) || selectedHosts.some((host) => host.id === event.actorHostId);
    })
  );

  return {
    rootRoomId: rootRoom.id,
    artworks: selectedArtworks,
    seeds: selectedSeeds,
    hosts: selectedHosts,
    rooms: selectedRooms,
    relations: selectedRelations,
    events: selectedEvents,
  };
}

export async function exportGhostBundle(options?: { roomId?: string; bundleId?: string }) {
  const manifest = await loadManifest();
  const bundleId =
    options?.bundleId ??
    `${manifest.internalName}-${options?.roomId ? `room-${slugify(options.roomId)}` : "museum"}-${Date.now()}`;

  const snapshot = await getMuseumSnapshot();
  const baseData =
    options?.roomId === undefined
      ? {
          bundleType: "museum" as const,
          rootRoomId: undefined,
          snapshot: {
            artworks: snapshot.artworks,
            seeds: snapshot.seeds,
            hosts: snapshot.hosts,
            rooms: snapshot.rooms,
            relations: snapshot.relations,
            events: snapshot.events,
          },
        }
      : {
          bundleType: "room" as const,
          ...{
            rootRoomId: options.roomId,
            snapshot: selectRoomBundleData(
              options.roomId,
              snapshot.artworks,
              snapshot.seeds,
              snapshot.hosts,
              snapshot.rooms,
              snapshot.relations,
              snapshot.events
            ),
          },
        };

  const media: BundleMedia[] = [];
  for (const artwork of baseData.snapshot.artworks) {
    collectMediaForArtwork(artwork, bundleId, media);
  }
  for (const seed of baseData.snapshot.seeds) {
    collectMediaForSeed(seed, bundleId, media);
  }
  for (const room of baseData.snapshot.rooms) {
    collectMediaForRoom(room, bundleId, media);
  }

  const uniqueMedia = Array.from(new Map(media.map((item) => [item.key, item])).values());
  const bundleDir = path.join(exportsDir, bundleId);
  await mkdir(bundleDir, { recursive: true });
  await copyBundledMedia(bundleDir, uniqueMedia);

  const bundle = ghostBundleSchema.parse({
    spec: "ghost-bundle/v1",
    bundleId,
    bundleType: baseData.bundleType,
    exportedAt: new Date().toISOString(),
    origin: {
      manifestId: manifest.id,
      internalName: manifest.internalName,
      title: manifest.title,
      version: manifest.version,
    },
    manifest,
    rootRoomId: baseData.rootRoomId,
    media: uniqueMedia,
    snapshot: {
      artworks: baseData.snapshot.artworks,
      seeds: baseData.snapshot.seeds,
      hosts: baseData.snapshot.hosts,
      rooms: baseData.snapshot.rooms,
      relations: baseData.snapshot.relations,
      events: baseData.snapshot.events,
    },
  });

  const bundlePath = path.join(bundleDir, "bundle.json");
  await writeFile(bundlePath, `${JSON.stringify(bundle, null, 2)}\n`, "utf8");

  return {
    bundle,
    bundleDir,
    bundlePath,
  };
}

function rewriteArtworkMedia(artwork: Artwork, bundle: GhostBundle) {
  const next = { ...artwork };
  const localMedia = bundle.media.find((item) => item.key === `artwork:${artwork.id}:localPath`);
  const coverMedia = bundle.media.find((item) => item.key === `artwork:${artwork.id}:coverImage`);
  if (localMedia) next.localPath = localMedia.importPath;
  if (coverMedia) next.coverImage = coverMedia.importPath;
  return next;
}

function rewriteSeedMedia(seed: Seed, bundle: GhostBundle) {
  const next = { ...seed };
  const localMedia = bundle.media.find((item) => item.key === `seed:${seed.id}:localPath`);
  const coverMedia = bundle.media.find((item) => item.key === `seed:${seed.id}:coverImage`);
  if (localMedia) next.localPath = localMedia.importPath;
  if (coverMedia) next.coverImage = coverMedia.importPath;
  return next;
}

function rewriteRoomMedia(room: Room, bundle: GhostBundle) {
  const next = { ...room };
  const coverMedia = bundle.media.find((item) => item.key === `room:${room.id}:coverImage`);
  if (coverMedia) next.coverImage = coverMedia.importPath;
  return next;
}

async function importBundleMedia(bundleDir: string, bundle: GhostBundle) {
  for (const item of bundle.media) {
    const sourceAbsolute = path.join(bundleDir, item.bundlePath);
    const targetAbsolute = path.join(process.cwd(), item.importPath);
    await mkdir(path.dirname(targetAbsolute), { recursive: true });
    await copyFile(sourceAbsolute, targetAbsolute);
  }
}

export async function importGhostBundle(bundleJsonPath: string) {
  const absoluteBundlePath = path.isAbsolute(bundleJsonPath)
    ? bundleJsonPath
    : path.join(process.cwd(), bundleJsonPath);
  const bundleDir = path.dirname(absoluteBundlePath);
  const raw = await readFile(absoluteBundlePath, "utf8");
  const bundle = ghostBundleSchema.parse(JSON.parse(raw));

  await importBundleMedia(bundleDir, bundle);

  const currentArtworks = await readArtworksForWrite();
  const currentSeeds = await readSeedsForWrite();
  const currentHosts = await readHostsForWrite();
  const currentRooms = await readRoomsForWrite();
  const currentRelations = await readRelationsForWrite();
  const currentEvents = await readEventsForWrite();

  await writeArtworks(
    ensureUniqueById([
      ...currentArtworks,
      ...bundle.snapshot.artworks.map((item) => rewriteArtworkMedia(item, bundle)),
    ])
  );
  await writeSeeds(
    ensureUniqueById([
      ...currentSeeds,
      ...bundle.snapshot.seeds.map((item) => rewriteSeedMedia(item, bundle)),
    ])
  );
  await writeHosts(ensureUniqueById([...currentHosts, ...bundle.snapshot.hosts]));
  await writeRooms(
    ensureUniqueById([
      ...currentRooms,
      ...bundle.snapshot.rooms.map((item) => rewriteRoomMedia(item, bundle)),
    ])
  );
  await writeRelations(ensureUniqueById([...currentRelations, ...bundle.snapshot.relations]));
  await writeEvents(ensureUniqueById([...currentEvents, ...bundle.snapshot.events]));

  return {
    bundle,
    importedCounts: {
      artworks: bundle.snapshot.artworks.length,
      seeds: bundle.snapshot.seeds.length,
      hosts: bundle.snapshot.hosts.length,
      rooms: bundle.snapshot.rooms.length,
      relations: bundle.snapshot.relations.length,
      events: bundle.snapshot.events.length,
      media: bundle.media.length,
    },
  };
}
