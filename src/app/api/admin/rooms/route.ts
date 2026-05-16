import { NextResponse } from "next/server";

import { loadRooms } from "@/lib/data/museum";
import { upsertRoom } from "@/lib/data/admin";
import { roomSchema } from "@/lib/domain/types";
import { slugify } from "@/lib/files/storage";

export async function GET() {
  const rooms = await loadRooms();
  return NextResponse.json({ rooms });
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const title = String(form.get("title") ?? "").trim();
    const id = slugify(String(form.get("id") ?? "").trim() || title);
    const manifesto = String(form.get("manifesto") ?? "").trim();
    const tags = String(form.get("tags") ?? "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
    const artworkIds = String(form.get("artworkIds") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const seedIds = String(form.get("seedIds") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const hostId = String(form.get("hostId") ?? "").trim() || "ghost-museum-local";
    const status = String(form.get("status") ?? "active").trim();
    const parentRoomId = String(form.get("parentRoomId") ?? "").trim() || undefined;
    const coverImage = String(form.get("coverImage") ?? "").trim() || undefined;
    const ipfsCid = String(form.get("ipfsCid") ?? "").trim() || undefined;

    const room = roomSchema.parse({
      id,
      title,
      hostId,
      manifesto,
      artworkIds,
      seedIds,
      coverImage,
      parentRoomId,
      ipfsCid,
      status,
      tags,
      createdAt: new Date().toISOString(),
    });

    await upsertRoom(room);
    return NextResponse.json({ ok: true, roomId: room.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
