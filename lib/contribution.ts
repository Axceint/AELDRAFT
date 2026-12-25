export const REPO_URL = "https://github.com/Axceint/AELDRAFT";

export const KINDS = {
  document: "I have a document to add",
  missing: "A document is missing",
  update: "A document needs updating",
} as const;
export type Kind = keyof typeof KINDS;

export type Contribution = {
  kind: Kind;
  title: string;
  state: string;
  details: string;
  text: string;
  source: string;
};

export const LIMITS = { title: 120, state: 60, details: 4000, text: 40000, source: 500 };

export function parseContribution(input: unknown): { value: Contribution } | { error: string } {
  if (typeof input !== "object" || input === null) return { error: "The form was empty." };
  const raw = input as Record<string, unknown>;
  const str = (key: string) => (typeof raw[key] === "string" ? raw[key].trim() : "");
  const value = {
    kind: str("kind") as Kind,
    title: str("title").replace(/\s+/g, " "),
    state: str("state").replace(/\s+/g, " ") || "All India",
    details: str("details"),
    text: str("text"),
    source: str("source"),
  };
  if (!Object.hasOwn(KINDS, value.kind)) return { error: "Choose what you want to do." };
  if (!value.title) return { error: "Enter the document name." };
  if (value.kind === "document" && !value.text) return { error: "Paste the document text." };
  if (value.kind === "update" && !value.details) return { error: "Say what needs to change." };
  for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    if (value[key].length > LIMITS[key]) return { error: `Shorten the ${key} to ${LIMITS[key]} characters.` };
  }
  if (value.source && !/^https?:\/\/\S+$/i.test(value.source)) {
    return { error: "The source link must start with http:// or https://." };
  }
  if (raw.confirmed !== true) return { error: "Confirm the statement above the send button." };
  return { value };
}

/** Fence user text so it cannot mention people or inject markup into the issue. */
function fence(text: string) {
  const longest = Math.max(2, ...[...text.matchAll(/`+/g)].map((m) => m[0].length));
  const ticks = "`".repeat(longest + 1);
  return `${ticks}text\n${text}\n${ticks}`;
}

export function toIssue(c: Contribution) {
  const part = (heading: string, text: string) => (text ? `### ${heading}\n\n${fence(text)}\n` : "");
  return {
    title: `[${c.kind}] ${c.title.replace(/@/g, "(at)")}`,
    body: [
      part("Applies to", c.state),
      part("Details", c.details),
      part("Source", c.source),
      part("Document text", c.text),
      "Unreviewed contribution. Check the law, the source and the right to reuse it before adding it.",
    ]
      .filter(Boolean)
      .join("\n"),
  };
}
