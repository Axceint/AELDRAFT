import { apiEnabled, fetchAct, knownAct } from "@/lib/sources.ts";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!apiEnabled() || !knownAct(id)) return Response.json({ error: "Not available." }, { status: 404 });
  try {
    return Response.json(await fetchAct(id), { headers: { "cache-control": "no-store" } });
  } catch (error) {
    console.error("India Code lookup failed:", error);
    return Response.json({ error: "India Code did not respond." }, { status: 502 });
  }
}
