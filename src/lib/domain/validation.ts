import { z } from "zod";

import {
  artworkSchema,
  eventSchema,
  hostSchema,
  manifestSchema,
  nodeSchema,
  relationSchema,
  roomSchema,
  seedSchema,
  survivalStateSchema,
  type Artwork,
  type CareEvent,
  type HostProfile,
  type Manifest,
  type NodeHost,
  type Relation,
  type Room,
  type Seed,
  type SurvivalState,
} from "@/lib/domain/types";

export function validateManifest(input: unknown): Manifest {
  return manifestSchema.parse(input);
}

export function validateArtworks(input: unknown): Artwork[] {
  const artworks = z.array(artworkSchema).parse(input);
  const ids = new Set<string>();

  for (const artwork of artworks) {
    if (ids.has(artwork.id)) {
      throw new Error(`Duplicate artwork id: ${artwork.id}`);
    }
    ids.add(artwork.id);
  }

  return artworks;
}

export function validateNodes(input: unknown): NodeHost[] {
  return z.array(nodeSchema).parse(input);
}

export function validateSurvivalState(input: unknown): SurvivalState {
  return survivalStateSchema.parse(input);
}

function validateUniqueIds<T extends { id: string }>(items: T[], label: string): T[] {
  const ids = new Set<string>();
  for (const item of items) {
    if (ids.has(item.id)) {
      throw new Error(`Duplicate ${label} id: ${item.id}`);
    }
    ids.add(item.id);
  }
  return items;
}

export function validateSeeds(input: unknown): Seed[] {
  return validateUniqueIds(z.array(seedSchema).parse(input), "seed");
}

export function validateHosts(input: unknown): HostProfile[] {
  return validateUniqueIds(z.array(hostSchema).parse(input), "host");
}

export function validateRooms(input: unknown): Room[] {
  return validateUniqueIds(z.array(roomSchema).parse(input), "room");
}

export function validateRelations(input: unknown): Relation[] {
  return validateUniqueIds(z.array(relationSchema).parse(input), "relation");
}

export function validateEvents(input: unknown): CareEvent[] {
  return validateUniqueIds(z.array(eventSchema).parse(input), "event");
}
