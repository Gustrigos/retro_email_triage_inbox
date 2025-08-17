import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const accessToken = req.cookies.get("access_token")?.value;
  if (!accessToken) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const folder = body?.folder || "INBOX";
  const limit = typeof body?.limit === "number" ? body.limit : 50;
  const num_clusters = typeof body?.num_clusters === "number" ? body.num_clusters : 3;
  const use_llm = typeof body?.use_llm === "boolean" ? body.use_llm : false;

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001";
  const res = await fetch(`${baseUrl}/api/v1/auth/cluster`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ access_token: accessToken, folder, limit, num_clusters, use_llm }),
  });
  if (!res.ok) {
    return NextResponse.json({ error: "Failed to cluster emails" }, { status: 500 });
  }
  const data = await res.json();
  return NextResponse.json(data);
}


