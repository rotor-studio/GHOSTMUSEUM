import { z } from "zod";

import {
  eventSchema,
  hostSchema,
  manifestSchema,
  relationSchema,
  roomSchema,
  seedSchema,
  artworkSchema,
} from "@/lib/domain/types";

export const bundleMediaSchema = z.object({
  key: z.string().min(1),
  sourcePath: z.string().min(1),
  bundlePath: z.string().min(1),
  importPath: z.string().min(1),
});

export const bundleSnapshotSchema = z.object({
  artworks: z.array(artworkSchema),
  seeds: z.array(seedSchema),
  hosts: z.array(hostSchema),
  rooms: z.array(roomSchema),
  relations: z.array(relationSchema),
  events: z.array(eventSchema),
});

export const ghostBundleSchema = z.object({
  spec: z.literal("ghost-bundle/v1"),
  bundleId: z.string().min(2),
  bundleType: z.enum(["museum", "room"]),
  exportedAt: z.string().datetime(),
  origin: z.object({
    manifestId: z.string().min(2),
    internalName: z.string().min(1),
    title: z.string().min(1),
    version: z.string().min(1),
  }),
  manifest: manifestSchema,
  rootRoomId: z.string().min(2).optional(),
  media: z.array(bundleMediaSchema),
  snapshot: bundleSnapshotSchema,
});

export type GhostBundle = z.infer<typeof ghostBundleSchema>;
export type BundleMedia = z.infer<typeof bundleMediaSchema>;
