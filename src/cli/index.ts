import { appendFile, access, mkdir, readFile, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";

import { exportGhostBundle, importGhostBundle } from "@/lib/bundles";
import { generateTorrentForArtwork } from "@/lib/connectors/torrent";
import { loadArtworkById, loadArtworks, loadManifest, loadNodesExample } from "@/lib/data/museum";
import { validateArtworks } from "@/lib/domain/validation";
import type { Artwork } from "@/lib/domain/types";
import { calculateSurvivalIndex } from "@/lib/survival/calculate";

const dataDir = path.join(process.cwd(), "museum-data");
const artworksPath = path.join(dataDir, "artworks.json");
const exportDir = path.join(process.cwd(), "exports");

function getFlag(name: string): string | undefined {
  const args = process.argv.slice(3);
  const index = args.indexOf(`--${name}`);
  return index >= 0 ? args[index + 1] : undefined;
}

async function commandValidate() {
  const manifest = await loadManifest();
  const artworks = await loadArtworks();
  const nodes = await loadNodesExample();
  const warnings: string[] = [];

  for (const artwork of artworks) {
    if (artwork.localPath.startsWith("public/")) {
      const absolutePath = path.join(process.cwd(), artwork.localPath);
      try {
        await access(absolutePath, constants.R_OK);
      } catch {
        warnings.push(`Missing local file for ${artwork.id}: ${artwork.localPath}`);
      }
    }
  }

  console.log(`Manifest: ${manifest.title} (${manifest.version})`);
  console.log(`Artworks: ${artworks.length}`);
  console.log(`Known nodes: ${nodes.length}`);
  if (warnings.length) {
    console.log("Warnings:");
    for (const warning of warnings) {
      console.log(`- ${warning}`);
    }
  }
  console.log("Validation: OK");
}

async function commandAddArtwork() {
  const raw = await readFile(artworksPath, "utf8");
  const artworks = validateArtworks(JSON.parse(raw));

  const newArtwork: Artwork = {
    id: getFlag("id") ?? `artwork-${Date.now()}`,
    title: getFlag("title") ?? "Untitled Guest Work",
    author: getFlag("author") ?? "Unknown Host",
    year: Number(getFlag("year") ?? new Date().getFullYear()),
    description:
      getFlag("description") ??
      "Placeholder entry created from the local museum CLI. Complete the metadata before publishing.",
    mediaType: getFlag("mediaType") ?? "mixed-media",
    localPath: getFlag("localPath") ?? "public/media/untitled.txt",
    ipfsCid: getFlag("ipfsCid"),
    torrentMagnet: getFlag("torrentMagnet"),
    arweaveTx: getFlag("arweaveTx"),
    tags: (getFlag("tags") ?? "draft,guest").split(",").map((tag) => tag.trim()),
    status: (getFlag("status") as Artwork["status"] | undefined) ?? "fragile",
  };

  const next = validateArtworks([...artworks, newArtwork]);
  await writeFile(artworksPath, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  console.log(`Artwork added: ${newArtwork.id}`);
}

async function commandExportStatic() {
  const [manifest, artworks, nodes] = await Promise.all([
    loadManifest(),
    loadArtworks(),
    loadNodesExample(),
  ]);

  const survival = calculateSurvivalIndex({ artworks, nodes });
  await mkdir(exportDir, { recursive: true });
  await writeFile(
    path.join(exportDir, "museum-snapshot.json"),
    `${JSON.stringify({ manifest, artworks, nodes, survival }, null, 2)}\n`,
    "utf8"
  );
  console.log(`Static snapshot exported to ${path.relative(process.cwd(), exportDir)}`);
}

async function commandSurvivalReport() {
  const [artworks, nodes] = await Promise.all([loadArtworks(), loadNodesExample()]);
  const survival = calculateSurvivalIndex({ artworks, nodes });

  console.log(`Survival score: ${survival.score}/100`);
  console.log(`Label: ${survival.label}`);
  console.log(`Pulse: ${survival.pulse}`);
  console.log(JSON.stringify(survival.details, null, 2));
}

async function commandGenerateTorrent() {
  const id = getFlag("id");
  if (!id) {
    console.error("Usage: museum generate-torrent --id <artwork-id>");
    process.exitCode = 1;
    return;
  }

  const artwork = await loadArtworkById(id);
  if (!artwork) {
    console.error(`Artwork not found: ${id}`);
    process.exitCode = 1;
    return;
  }

  if (!artwork.localPath.startsWith("public/")) {
    console.error("Torrent generation currently requires a local file inside public/.");
    process.exitCode = 1;
    return;
  }

  const result = await generateTorrentForArtwork(artwork);
  console.log(`Torrent generated: ${result.torrentPath}`);
  console.log(`Magnet: ${result.magnetUri}`);
}

async function commandExportBundle() {
  const roomId = getFlag("room");
  const bundleId = getFlag("id");
  const result = await exportGhostBundle({ roomId, bundleId });

  console.log(`Bundle exported: ${result.bundle.bundleId}`);
  console.log(`Type: ${result.bundle.bundleType}`);
  if (result.bundle.rootRoomId) {
    console.log(`Root room: ${result.bundle.rootRoomId}`);
  }
  console.log(`Path: ${result.bundlePath}`);
  console.log(`Media files: ${result.bundle.media.length}`);
}

async function commandImportBundle() {
  const bundlePath = getFlag("path");
  if (!bundlePath) {
    console.error("Usage: museum import-bundle --path <bundle-json-path>");
    process.exitCode = 1;
    return;
  }

  const result = await importGhostBundle(bundlePath);
  console.log(`Bundle imported: ${result.bundle.bundleId}`);
  console.log(JSON.stringify(result.importedCounts, null, 2));
}

async function main() {
  const command = process.argv[2];

  switch (command) {
    case "validate":
      await commandValidate();
      break;
    case "add-artwork":
      await commandAddArtwork();
      break;
    case "export-static":
      await commandExportStatic();
      break;
    case "survival-report":
      await commandSurvivalReport();
      break;
    case "generate-torrent":
      await commandGenerateTorrent();
      break;
    case "export-bundle":
      await commandExportBundle();
      break;
    case "import-bundle":
      await commandImportBundle();
      break;
    case undefined:
      console.log(
        "Usage: museum <validate|add-artwork|export-static|survival-report|generate-torrent|export-bundle|import-bundle>"
      );
      break;
    default:
      await mkdir(exportDir, { recursive: true });
      await appendFile(
        path.join(exportDir, "unknown-command.log"),
        `${new Date().toISOString()} ${command}\n`,
        "utf8"
      );
      console.error(`Unknown command: ${command}`);
      process.exitCode = 1;
  }
}

void main();
