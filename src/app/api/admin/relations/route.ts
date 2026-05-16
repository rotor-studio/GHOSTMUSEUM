import { NextResponse } from "next/server";

import { loadRelations } from "@/lib/data/museum";
import { upsertRelation } from "@/lib/data/admin";
import { relationSchema } from "@/lib/domain/types";
import { slugify } from "@/lib/files/storage";

export async function GET() {
  const relations = await loadRelations();
  return NextResponse.json({ relations });
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const fromId = String(form.get("fromId") ?? "").trim();
    const toId = String(form.get("toId") ?? "").trim();
    const relationType = String(form.get("relationType") ?? "").trim();
    const id = slugify(String(form.get("id") ?? "").trim() || `${fromId}-${relationType}-${toId}`);

    const relation = relationSchema.parse({
      id,
      fromId,
      toId,
      fromType: String(form.get("fromType") ?? "").trim(),
      toType: String(form.get("toType") ?? "").trim(),
      relationType,
      createdByHostId: String(form.get("createdByHostId") ?? "").trim() || "ghost-museum-local",
      note: String(form.get("note") ?? "").trim(),
      createdAt: new Date().toISOString(),
    });

    await upsertRelation(relation);
    return NextResponse.json({ ok: true, relationId: relation.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
