import { NextResponse } from "next/server";

import { loadHosts } from "@/lib/data/museum";
import { upsertHost } from "@/lib/data/admin";
import { hostSchema } from "@/lib/domain/types";
import { slugify } from "@/lib/files/storage";

function parseList(raw: FormDataEntryValue | null) {
  return String(raw ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function GET() {
  const hosts = await loadHosts();
  return NextResponse.json({ hosts });
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const alias = String(form.get("alias") ?? "").trim();
    const id = slugify(String(form.get("id") ?? "").trim() || alias);
    const host = hostSchema.parse({
      id,
      alias,
      publicKey: String(form.get("publicKey") ?? "").trim(),
      location: String(form.get("location") ?? "").trim(),
      statement: String(form.get("statement") ?? "").trim(),
      storageModes: parseList(form.get("storageModes")),
      hostedArtworkIds: parseList(form.get("hostedArtworkIds")),
      hostedSeedIds: parseList(form.get("hostedSeedIds")),
      adoptedRoomIds: parseList(form.get("adoptedRoomIds")),
      careScore: Number(form.get("careScore") ?? 0),
      lastSeen: new Date().toISOString(),
    });

    await upsertHost(host);
    return NextResponse.json({ ok: true, hostId: host.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
