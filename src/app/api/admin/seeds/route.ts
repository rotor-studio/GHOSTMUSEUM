import { NextResponse } from "next/server";

import { loadSeeds } from "@/lib/data/museum";
import { upsertSeed } from "@/lib/data/admin";
import { seedSchema } from "@/lib/domain/types";
import { slugify } from "@/lib/files/storage";

export async function GET() {
  const seeds = await loadSeeds();
  return NextResponse.json({ seeds });
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const title = String(form.get("title") ?? "").trim();
    const id = slugify(String(form.get("id") ?? "").trim() || title);
    const artworkId = String(form.get("artworkId") ?? "").trim() || undefined;
    const proposerHostId = String(form.get("proposerHostId") ?? "").trim() || "ghost-museum-local";
    const author = String(form.get("author") ?? "").trim() || "Ghost Museum";
    const license = String(form.get("license") ?? "").trim() || "pending";
    const legalStatus = String(form.get("legalStatus") ?? "").trim() || "unknown";
    const declaration = String(form.get("declaration") ?? "").trim();
    const localPath = String(form.get("localPath") ?? "").trim() || undefined;
    const coverImage = String(form.get("coverImage") ?? "").trim() || undefined;
    const ipfsCid = String(form.get("ipfsCid") ?? "").trim() || undefined;
    const torrentMagnet = String(form.get("torrentMagnet") ?? "").trim() || undefined;
    const tags = String(form.get("tags") ?? "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
    const relatedArtworkIds = String(form.get("relatedArtworkIds") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const status = String(form.get("status") ?? "seed").trim();

    const seed = seedSchema.parse({
      id,
      artworkId,
      title,
      proposerHostId,
      author,
      license,
      legalStatus,
      declaration,
      localPath,
      coverImage,
      ipfsCid,
      torrentMagnet,
      tags,
      status,
      relatedArtworkIds,
      createdAt: new Date().toISOString(),
    });

    await upsertSeed(seed);
    return NextResponse.json({ ok: true, seedId: seed.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
