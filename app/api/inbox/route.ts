import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const accessToken = req.cookies.get("access_token")?.value;
  if (!accessToken) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const folder = req.nextUrl.searchParams.get("folder") || "INBOX";
  const limit = req.nextUrl.searchParams.get("limit") || "20";

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001";
  const url = `${baseUrl}/api/v1/auth/messages?access_token=${encodeURIComponent(accessToken)}&folder=${encodeURIComponent(folder)}&limit=${encodeURIComponent(limit)}`;

  const res = await fetch(url, { method: "GET" });
  if (!res.ok) {
    return NextResponse.json({ error: "Failed to load inbox" }, { status: 500 });
  }
  const data = await res.json();
  const threads = Array.isArray(data.messages)
    ? data.messages.map((m: any) => ({
        id: m.id,
        from: m.sender || m.from || "",
        subject: m.subject || "",
        timestamp: m.date || "",
      }))
    : [];
  return NextResponse.json({ threads, folder: data.folder, total: data.total_count });
}


