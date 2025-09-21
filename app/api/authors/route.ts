import { NextResponse } from "next/server";

const BACKEND = "http://127.0.0.1:8080"; 

export async function GET() {
  const r = await fetch(`${BACKEND}/api/authors`, { cache: "no-store" });
  const t = await r.text();
  try { return NextResponse.json(JSON.parse(t), { status: r.status }); }
  catch { return new NextResponse(t, { status: r.status }); }
}

export async function POST(req: Request) {
  const payload = await req.json();
  const r = await fetch(`${BACKEND}/api/authors`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const t = await r.text();
  try { return NextResponse.json(JSON.parse(t), { status: r.status }); }
  catch { return new NextResponse(t, { status: r.status }); }
}

