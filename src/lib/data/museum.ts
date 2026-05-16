import { readFile } from "node:fs/promises";
import path from "node:path";

import {
  validateArtworks,
  validateEvents,
  validateHosts,
  validateManifest,
  validateNodes,
  validateRelations,
  validateRooms,
  validateSeeds,
  validateSurvivalState,
} from "@/lib/domain/validation";
import type {
  Artwork,
  CareEvent,
  HostProfile,
  Manifest,
  NodeHost,
  Relation,
  Room,
  Seed,
  SurvivalState,
} from "@/lib/domain/types";
import { calculateSurvivalIndex, type SurvivalScore } from "@/lib/survival/calculate";

const dataDir = path.join(process.cwd(), "museum-data");

async function readJsonFile<T>(filename: string): Promise<T> {
  const raw = await readFile(path.join(dataDir, filename), "utf8");
  return JSON.parse(raw) as T;
}

export async function loadManifest(): Promise<Manifest> {
  return validateManifest(await readJsonFile("manifest.json"));
}

export async function loadArtworks(): Promise<Artwork[]> {
  return validateArtworks(await readJsonFile("artworks.json"));
}

export async function loadArtworkById(id: string): Promise<Artwork | undefined> {
  const artworks = await loadArtworks();
  return artworks.find((artwork) => artwork.id === id);
}

export async function loadNodesExample(): Promise<NodeHost[]> {
  return validateNodes(await readJsonFile("nodes.example.json"));
}

export async function loadSeeds(): Promise<Seed[]> {
  return validateSeeds(await readJsonFile("seeds.json"));
}

export async function loadHosts(): Promise<HostProfile[]> {
  return validateHosts(await readJsonFile("hosts.json"));
}

export async function loadRooms(): Promise<Room[]> {
  return validateRooms(await readJsonFile("rooms.json"));
}

export async function loadRelations(): Promise<Relation[]> {
  return validateRelations(await readJsonFile("relations.json"));
}

export async function loadEvents(): Promise<CareEvent[]> {
  return validateEvents(await readJsonFile("events.json"));
}

export async function loadSurvivalStateExample(): Promise<SurvivalState> {
  return validateSurvivalState(await readJsonFile("survival-state.example.json"));
}

export async function getMuseumSnapshot(): Promise<{
  manifest: Manifest;
  artworks: Artwork[];
  nodes: NodeHost[];
  seeds: Seed[];
  hosts: HostProfile[];
  rooms: Room[];
  relations: Relation[];
  events: CareEvent[];
  survival: SurvivalScore;
  sampleState: SurvivalState;
}> {
  const [manifest, artworks, nodes, seeds, hosts, rooms, relations, events, sampleState] =
    await Promise.all([
    loadManifest(),
    loadArtworks(),
    loadNodesExample(),
    loadSeeds(),
    loadHosts(),
    loadRooms(),
    loadRelations(),
    loadEvents(),
    loadSurvivalStateExample(),
  ]);

  return {
    manifest,
    artworks,
    nodes,
    seeds,
    hosts,
    rooms,
    relations,
    events,
    survival: calculateSurvivalIndex({ artworks, nodes, seeds, hosts, rooms, relations, events }),
    sampleState,
  };
}
