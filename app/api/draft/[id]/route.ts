import { NextResponse } from "next/server";
import { getDraft } from "@/lib/db";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const draft = await getDraft(params.id);
  if (!draft) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(draft);
}
