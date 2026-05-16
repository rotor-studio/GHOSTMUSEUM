import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  validateArtworks,
  validateEvents,
  validateHosts,
  validateRelations,
  validateRooms,
  validateSeeds,
} from "@/lib/domain/validation";
import type {
  Artwork,
  CareEvent,
  HostProfile,
  Relation,
  Room,
  Seed,
} from "@/lib/domain/types";

export const dataDir = path.join(process.cwd(), "museum-data");
export const artworksPath = path.join(dataDir, "artworks.json");
export const roomsPath = path.join(dataDir, "rooms.json");
export const seedsPath = path.join(dataDir, "seeds.json");
export const hostsPath = path.join(dataDir, "hosts.json");
export const relationsPath = path.join(dataDir, "relations.json");
export const eventsPath = path.join(dataDir, "events.json");
export const exportsDir = path.join(process.cwd(), "exports");
export const torrentsDir = path.join(exportsDir, "torrents");

export async function readArtworksForWrite(): Promise<Artwork[]> {
  const raw = await readFile(artworksPath, "utf8");
  return validateArtworks(JSON.parse(raw));
}

export async function writeArtworks(artworks: Artwork[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(artworksPath, `${JSON.stringify(validateArtworks(artworks), null, 2)}\n`, "utf8");
}

export async function upsertArtwork(nextArtwork: Artwork) {
  const artworks = await readArtworksForWrite();
  const existingIndex = artworks.findIndex((item) => item.id === nextArtwork.id);
  const next =
    existingIndex >= 0
      ? artworks.map((item, index) => (index === existingIndex ? nextArtwork : item))
      : [...artworks, nextArtwork];
  await writeArtworks(next);
  return nextArtwork;
}

export async function readRoomsForWrite(): Promise<Room[]> {
  const raw = await readFile(roomsPath, "utf8");
  return validateRooms(JSON.parse(raw));
}

export async function writeRooms(rooms: Room[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(roomsPath, `${JSON.stringify(validateRooms(rooms), null, 2)}\n`, "utf8");
}

export async function upsertRoom(nextRoom: Room) {
  const rooms = await readRoomsForWrite();
  const existingIndex = rooms.findIndex((item) => item.id === nextRoom.id);
  const next =
    existingIndex >= 0
      ? rooms.map((item, index) => (index === existingIndex ? nextRoom : item))
      : [...rooms, nextRoom];
  await writeRooms(next);
  return nextRoom;
}

export async function readSeedsForWrite(): Promise<Seed[]> {
  const raw = await readFile(seedsPath, "utf8");
  return validateSeeds(JSON.parse(raw));
}

export async function writeSeeds(seeds: Seed[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(seedsPath, `${JSON.stringify(validateSeeds(seeds), null, 2)}\n`, "utf8");
}

export async function upsertSeed(nextSeed: Seed) {
  const seeds = await readSeedsForWrite();
  const existingIndex = seeds.findIndex((item) => item.id === nextSeed.id);
  const next =
    existingIndex >= 0
      ? seeds.map((item, index) => (index === existingIndex ? nextSeed : item))
      : [...seeds, nextSeed];
  await writeSeeds(next);
  return nextSeed;
}

export async function readHostsForWrite(): Promise<HostProfile[]> {
  const raw = await readFile(hostsPath, "utf8");
  return validateHosts(JSON.parse(raw));
}

export async function writeHosts(hosts: HostProfile[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(hostsPath, `${JSON.stringify(validateHosts(hosts), null, 2)}\n`, "utf8");
}

export async function upsertHost(nextHost: HostProfile) {
  const hosts = await readHostsForWrite();
  const existingIndex = hosts.findIndex((item) => item.id === nextHost.id);
  const next =
    existingIndex >= 0
      ? hosts.map((item, index) => (index === existingIndex ? nextHost : item))
      : [...hosts, nextHost];
  await writeHosts(next);
  return nextHost;
}

export async function readRelationsForWrite(): Promise<Relation[]> {
  const raw = await readFile(relationsPath, "utf8");
  return validateRelations(JSON.parse(raw));
}

export async function writeRelations(relations: Relation[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(
    relationsPath,
    `${JSON.stringify(validateRelations(relations), null, 2)}\n`,
    "utf8"
  );
}

export async function upsertRelation(nextRelation: Relation) {
  const relations = await readRelationsForWrite();
  const existingIndex = relations.findIndex((item) => item.id === nextRelation.id);
  const next =
    existingIndex >= 0
      ? relations.map((item, index) => (index === existingIndex ? nextRelation : item))
      : [...relations, nextRelation];
  await writeRelations(next);
  return nextRelation;
}

export async function readEventsForWrite(): Promise<CareEvent[]> {
  const raw = await readFile(eventsPath, "utf8");
  return validateEvents(JSON.parse(raw));
}

export async function writeEvents(events: CareEvent[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(eventsPath, `${JSON.stringify(validateEvents(events), null, 2)}\n`, "utf8");
}

export async function upsertEvent(nextEvent: CareEvent) {
  const events = await readEventsForWrite();
  const existingIndex = events.findIndex((item) => item.id === nextEvent.id);
  const next =
    existingIndex >= 0
      ? events.map((item, index) => (index === existingIndex ? nextEvent : item))
      : [...events, nextEvent];
  await writeEvents(next);
  return nextEvent;
}
