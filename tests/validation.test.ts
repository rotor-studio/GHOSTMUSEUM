import { readFile } from "node:fs/promises";
import path from "node:path";

import {
  validateArtworks,
  validateEvents,
  validateHosts,
  validateManifest,
  validateRelations,
  validateRooms,
  validateSeeds,
} from "@/lib/domain/validation";
import { exportGhostBundle } from "@/lib/bundles";
import { ghostBundleSchema } from "@/lib/bundles/schema";
import { calculateSurvivalIndex } from "@/lib/survival/calculate";

async function readJson(filename: string) {
  const fullPath = path.join(process.cwd(), "museum-data", filename);
  return JSON.parse(await readFile(fullPath, "utf8"));
}

test("loads and validates manifest", async () => {
  const manifest = validateManifest(await readJson("manifest.json"));
  expect(manifest.internalName).toBe("museo-huesped");
});

test("validates artworks and rejects duplicate ids", async () => {
  const artworks = validateArtworks(await readJson("artworks.json"));
  expect(artworks).toHaveLength(0);
  expect(() =>
    validateArtworks([
      {
        id: "duplicate-artwork",
        title: "Duplicated",
        author: "Tester",
        year: 2026,
        description: "Descripcion de prueba suficientemente larga.",
        mediaType: "text",
        localPath: "public/uploads/test.txt",
        tags: ["test"],
        status: "fragile",
      },
      {
        id: "duplicate-artwork",
        title: "Duplicated again",
        author: "Tester",
        year: 2026,
        description: "Otra descripcion de prueba suficientemente larga.",
        mediaType: "text",
        localPath: "public/uploads/test-2.txt",
        tags: ["test"],
        status: "fragile",
      },
    ])
  ).toThrow(/Duplicate artwork id/);
});

test("calculates a bounded survival score", async () => {
  const artworks = validateArtworks(await readJson("artworks.json"));
  const nodes = await readJson("nodes.example.json");
  const seeds = validateSeeds(await readJson("seeds.json"));
  const hosts = validateHosts(await readJson("hosts.json"));
  const rooms = validateRooms(await readJson("rooms.json"));
  const relations = validateRelations(await readJson("relations.json"));
  const events = validateEvents(await readJson("events.json"));
  const score = calculateSurvivalIndex({ artworks, nodes, seeds, hosts, rooms, relations, events });
  expect(score.score).toBeGreaterThanOrEqual(0);
  expect(score.score).toBeLessThanOrEqual(100);
  expect(score.details.knownNodes).toBe(0);
  expect(score.details.activeHosts).toBe(0);
  expect(score.endangeredArtworkIds).toHaveLength(0);
});

test("validates curatorial layer files", async () => {
  const seeds = validateSeeds(await readJson("seeds.json"));
  const hosts = validateHosts(await readJson("hosts.json"));
  const rooms = validateRooms(await readJson("rooms.json"));
  const relations = validateRelations(await readJson("relations.json"));
  const events = validateEvents(await readJson("events.json"));

  expect(seeds).toHaveLength(0);
  expect(hosts).toHaveLength(0);
  expect(rooms).toHaveLength(0);
  expect(relations).toHaveLength(0);
  expect(events).toHaveLength(0);
});

test("exports a valid ghost bundle", async () => {
  const result = await exportGhostBundle({ bundleId: "test-bundle" });
  const parsed = ghostBundleSchema.parse(JSON.parse(await readFile(result.bundlePath, "utf8")));

  expect(parsed.spec).toBe("ghost-bundle/v1");
  expect(parsed.bundleId).toBe("test-bundle");
  expect(parsed.bundleType).toBe("museum");
});
