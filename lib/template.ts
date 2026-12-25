export type Field = {
  key: string;
  label: string;
  group: string;
  type?: "text" | "textarea" | "date" | "amount";
  hint?: string;
};

export type Template = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  /** Other words people use for this document; feeds search. */
  aliases: string[];
  country: string;
  state: string;
  version: number;
  status: "current" | "superseded";
  effectiveFrom?: string;
  supersededBy?: string;
  /** Null until an advocate has checked the wording. */
  verified: { by: string; on: string } | null;
  basis: string;
  law: { act: string; sections: string }[];
  links: { label: string; url: string }[];
  checklist: string[];
  fields: Field[];
  body: string;
};

export type Values = Record<string, string>;

export type Block = {
  kind: "title" | "heading" | "right" | "para";
  runs: { text: string; key?: string; blank?: boolean }[];
};

export const BLANK = "____________";
const PLACEHOLDER = /\{\{([a-z0-9_]+)\}\}/g;
const REVIEW_MONTHS = 6;

/** Template files are a JSON header between `---` lines, then the wording. */
export function parseTemplate(source: string, slug: string): Template {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`${slug}: missing --- header`);
  return {
    ...JSON.parse(match[1]),
    slug,
    body: match[2].replace(/\r\n/g, "\n").trim(),
  };
}

export function placeholders(body: string): string[] {
  return [...new Set([...body.matchAll(PLACEHOLDER)].map((m) => m[1]))];
}

export function formatValue(value: string, type: Field["type"]): string {
  const text = value.trim();
  if (type === "date" && /^\d{4}-\d{2}-\d{2}$/.test(text)) {
    return new Date(`${text}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
  // Only reformat plain numbers; anything else is kept exactly as typed.
  if (type === "amount" && /^\d{1,15}(\.\d{1,2})?$/.test(text.replace(/,/g, ""))) {
    const [whole, paise] = text.replace(/,/g, "").split(".");
    return Number(whole).toLocaleString("en-IN") + (paise ? `.${paise.padEnd(2, "0")}` : "");
  }
  return text;
}

/** `# ` centred title, `## ` heading, `:: ` right-aligned, blank line = new paragraph. */
export function render(body: string, fields: Field[], values: Values): Block[] {
  const byKey = new Map(fields.map((f) => [f.key, f]));
  return body
    .split(/\n\s*\n/)
    .filter((chunk) => chunk.trim())
    .map((chunk) => {
      const text = chunk.replace(/^\n+|\s+$/g, "");
      const [, mark = "", rest = ""] = /^(# |## |:: )?([\s\S]*)$/.exec(text)!;
      const kind = ({ "# ": "title", "## ": "heading", ":: ": "right" } as const)[mark] ?? "para";
      const runs: Block["runs"] = [];
      let end = 0;
      for (const m of rest.matchAll(PLACEHOLDER)) {
        const field = byKey.get(m[1]);
        // An unknown name typed while editing stays visible as plain text.
        if (!field) continue;
        if (m.index > end) runs.push({ text: rest.slice(end, m.index) });
        const value = formatValue(values[field.key] ?? "", field.type);
        runs.push({ text: value || BLANK, key: field.key, blank: !value });
        end = m.index + m[0].length;
      }
      if (end < rest.length) runs.push({ text: rest.slice(end) });
      return { kind, runs };
    });
}

export function reviewState(t: Pick<Template, "verified">, today = new Date()) {
  if (!t.verified) return "unverified" as const;
  const due = new Date(`${t.verified.on}T00:00:00`);
  due.setMonth(due.getMonth() + REVIEW_MONTHS);
  return today >= due ? ("overdue" as const) : ("verified" as const);
}

/** The text that search matches against. */
export function searchText(t: Template): string {
  return [t.title, t.summary, ...t.aliases].join(". ");
}
