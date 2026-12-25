import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { allTemplates } from "../lib/templates.ts";
import { knownAct } from "../lib/sources.ts";
import { placeholders, searchText } from "../lib/template.ts";

const index = JSON.parse(readFileSync("content/embeddings.json", "utf8"));

for (const t of allTemplates()) {
  test(`template: ${t.slug}`, () => {
    const keys = t.fields.map((f) => f.key);
    assert.equal(new Set(keys).size, keys.length, "duplicate field keys");
    assert.deepEqual([...keys].sort(), placeholders(t.body).sort(), "fields and placeholders differ");
    for (const l of t.law) assert.ok(knownAct(l.act), `unknown act ${l.act}`);
    for (const l of t.links) assert.equal(new URL(l.url).protocol, "https:");
    assert.ok(t.title && t.summary && t.category && t.basis && t.country && t.state);
    if (t.verified) assert.match(t.verified.on, /^\d{4}-\d{2}-\d{2}$/);
    const hash = createHash("sha256").update(searchText(t)).digest("hex");
    assert.equal(index[t.slug]?.hash, hash, "search index is stale: run `npm run embed`");
  });
}
