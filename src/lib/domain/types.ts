import { z } from "zod";

export const artworkStatusSchema = z.enum(["alive", "fragile", "missing", "archived"]);
export const seedStatusSchema = z.enum([
  "seed",
  "alive",
  "fragile",
  "controversial",
  "orphaned",
  "ghost",
  "lost",
  "invoked",
]);
export const roomStatusSchema = z.enum(["active", "forked", "archived"]);
export const relationTypeSchema = z.enum([
  "responds_to",
  "contradicts",
  "documents",
  "derives_from",
  "restores",
  "recalls",
  "buries",
  "forks",
]);
export const eventTypeSchema = z.enum([
  "proposed",
  "hosted",
  "restored",
  "annotated",
  "forked",
  "translated",
  "linked",
  "adopted",
  "invoked",
]);

export const artworkSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(1),
  author: z.string().min(1),
  year: z.number().int().gte(1900).lte(2100),
  description: z.string().min(10),
  mediaType: z.string().min(2),
  localPath: z.string().min(1),
  coverImage: z.string().min(1).optional(),
  ipfsCid: z.string().min(10).optional(),
  torrentMagnet: z.string().startsWith("magnet:?").optional(),
  arweaveTx: z.string().min(10).optional(),
  tags: z.array(z.string().min(1)).min(1),
  status: artworkStatusSchema,
});

export const manifestSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(1),
  internalName: z.string().min(1),
  tagline: z.string().min(1),
  version: z.string().min(1),
  manifesto: z.array(z.string().min(1)).min(1),
  curatorialIntent: z.string().min(1),
  baseUrl: z.string().url(),
  updatedAt: z.string().datetime(),
});

export const nodeSchema = z.object({
  id: z.string().min(2),
  name: z.string().min(1),
  location: z.string().min(1),
  storageModes: z.array(z.string().min(1)).min(1),
  artworkIds: z.array(z.string().min(1)),
  lastSeen: z.string().datetime(),
  isVolunteer: z.boolean(),
});

export const survivalStateSchema = z.object({
  checkedAt: z.string().datetime(),
  notes: z.string().min(1),
  knownNodeCount: z.number().int().nonnegative(),
  permanentCopies: z.number().int().nonnegative(),
  ipfsBackedArtworks: z.number().int().nonnegative(),
  fragileCount: z.number().int().nonnegative(),
  missingCount: z.number().int().nonnegative(),
});

export const seedSchema = z.object({
  id: z.string().min(2),
  artworkId: z.string().min(2).optional(),
  title: z.string().min(1),
  proposerHostId: z.string().min(2),
  author: z.string().min(1),
  license: z.string().min(1),
  legalStatus: z.string().min(1),
  declaration: z.string().min(10),
  localPath: z.string().min(1).optional(),
  coverImage: z.string().min(1).optional(),
  ipfsCid: z.string().min(10).optional(),
  torrentMagnet: z.string().startsWith("magnet:?").optional(),
  tags: z.array(z.string().min(1)).min(1),
  status: seedStatusSchema,
  relatedArtworkIds: z.array(z.string().min(1)).default([]),
  createdAt: z.string().datetime(),
});

export const hostSchema = z.object({
  id: z.string().min(2),
  alias: z.string().min(1),
  publicKey: z.string().min(8),
  location: z.string().min(1),
  statement: z.string().min(10),
  storageModes: z.array(z.string().min(1)).min(1),
  hostedArtworkIds: z.array(z.string().min(1)).default([]),
  hostedSeedIds: z.array(z.string().min(1)).default([]),
  adoptedRoomIds: z.array(z.string().min(1)).default([]),
  careScore: z.number().int().nonnegative(),
  lastSeen: z.string().datetime(),
});

export const roomSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(1),
  hostId: z.string().min(2),
  manifesto: z.string().min(10),
  artworkIds: z.array(z.string().min(1)).default([]),
  seedIds: z.array(z.string().min(1)).default([]),
  coverImage: z.string().min(1).optional(),
  parentRoomId: z.string().min(2).optional(),
  ipfsCid: z.string().min(10).optional(),
  status: roomStatusSchema,
  tags: z.array(z.string().min(1)).min(1),
  createdAt: z.string().datetime(),
});

export const relationSchema = z.object({
  id: z.string().min(2),
  fromId: z.string().min(2),
  toId: z.string().min(2),
  fromType: z.enum(["artwork", "seed", "room"]),
  toType: z.enum(["artwork", "seed", "room"]),
  relationType: relationTypeSchema,
  createdByHostId: z.string().min(2),
  note: z.string().min(4),
  createdAt: z.string().datetime(),
});

export const eventSchema = z.object({
  id: z.string().min(2),
  actorHostId: z.string().min(2),
  eventType: eventTypeSchema,
  subjectType: z.enum(["artwork", "seed", "room", "host"]),
  subjectId: z.string().min(2),
  note: z.string().min(4),
  signature: z.string().min(8).optional(),
  createdAt: z.string().datetime(),
});

export type Artwork = z.infer<typeof artworkSchema>;
export type ArtworkStatus = z.infer<typeof artworkStatusSchema>;
export type Manifest = z.infer<typeof manifestSchema>;
export type NodeHost = z.infer<typeof nodeSchema>;
export type SurvivalState = z.infer<typeof survivalStateSchema>;
export type Seed = z.infer<typeof seedSchema>;
export type SeedStatus = z.infer<typeof seedStatusSchema>;
export type HostProfile = z.infer<typeof hostSchema>;
export type Room = z.infer<typeof roomSchema>;
export type Relation = z.infer<typeof relationSchema>;
export type RelationType = z.infer<typeof relationTypeSchema>;
export type CareEvent = z.infer<typeof eventSchema>;
