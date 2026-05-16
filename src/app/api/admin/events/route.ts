import { NextResponse } from "next/server";

import { loadEvents } from "@/lib/data/museum";
import { upsertEvent } from "@/lib/data/admin";
import { eventSchema } from "@/lib/domain/types";
import { slugify } from "@/lib/files/storage";

export async function GET() {
  const events = await loadEvents();
  return NextResponse.json({ events });
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const eventType = String(form.get("eventType") ?? "").trim();
    const subjectId = String(form.get("subjectId") ?? "").trim();
    const id = slugify(
      String(form.get("id") ?? "").trim() || `${eventType}-${subjectId}-${Date.now()}`
    );

    const event = eventSchema.parse({
      id,
      actorHostId: String(form.get("actorHostId") ?? "").trim() || "ghost-museum-local",
      eventType,
      subjectType: String(form.get("subjectType") ?? "").trim(),
      subjectId,
      note: String(form.get("note") ?? "").trim(),
      signature: String(form.get("signature") ?? "").trim() || undefined,
      createdAt: new Date().toISOString(),
    });

    await upsertEvent(event);
    return NextResponse.json({ ok: true, eventId: event.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
