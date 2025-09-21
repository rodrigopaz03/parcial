import { NextResponse } from "next/server";

const BACKEND = "http://127.0.0.1:8080"; 

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const payload = await req.json();
  const r = await fetch(`${BACKEND}/api/authors/${params.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const t = await r.text();
  try { return NextResponse.json(JSON.parse(t), { status: r.status }); }
  catch { return new NextResponse(t, { status: r.status }); }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const url = `${BACKEND}/api/authors/${params.id}`;
  console.log("[API] DELETE", url); // <- debe verse en la consola del server

  try {
    const r = await fetch(url, { method: "DELETE" });
    console.log("[API] backend status:", r.status);

    // Propaga EXACTAMENTE el status del backend (sin parsear cuerpo)
    return new NextResponse(null, { status: r.status });
  } catch (err: any) {
    console.error("[API] proxy error:", err?.message);
    return new NextResponse("Proxy error", { status: 500 });
  }
}

// GET de prueba: abrir /api/authors/123 debe mostrar este JSON
export function GET(_req: Request, { params }: { params: { id: string } }) {
  console.log("[API] GET test id:", params.id);
  return NextResponse.json({ ok: true, id: params.id });
}
