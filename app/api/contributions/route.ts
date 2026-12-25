import { parseContribution, toIssue } from "@/lib/contribution.ts";

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const MAX_BYTES = 200_000;
// shortcut: per-instance memory only, move to a shared store if spam gets through.
const recent = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...hits, now]);
  return false;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) {
    return Response.json({ error: "Send this from the AELDRAFT site." }, { status: 403 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return Response.json({ error: "That is too long to send." }, { status: 413 });
  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return Response.json({ error: "The form could not be read." }, { status: 400 });
  }

  // Hidden field that only bots fill in. Report success so they move on.
  if ((input as { website?: unknown } | null)?.website) return Response.json({ ok: true });

  const result = parseContribution(input);
  if ("error" in result) return Response.json(result, { status: 400 });

  const { GITHUB_TOKEN, GITHUB_REPO } = process.env;
  if (!GITHUB_TOKEN || !GITHUB_REPO) {
    return Response.json({ error: "Direct sending is not set up yet.", fallback: true }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) {
    return Response.json({ error: "Too many sent from here. Try again in 10 minutes." }, { status: 429 });
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/issues`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${GITHUB_TOKEN}`,
        accept: "application/vnd.github+json",
        "user-agent": "aeldraft",
      },
      body: JSON.stringify(toIssue(result.value)),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
  } catch (error) {
    console.error("Contribution failed:", error);
    return Response.json({ error: "It could not be sent.", fallback: true }, { status: 502 });
  }
  return Response.json({ ok: true }, { status: 201 });
}
