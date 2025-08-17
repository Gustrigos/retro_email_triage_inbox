import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.clusterId !== "string") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Placeholder no-op. In a real app, call backend to archive emails by cluster id.
  await new Promise((r) => setTimeout(r, 400));
  return NextResponse.json({ ok: true });
}


