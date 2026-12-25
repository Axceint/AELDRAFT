import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BLANK, formatValue, render, reviewState } from "../lib/template.ts";
import { rank } from "../lib/search.ts";
import { allTemplates } from "../lib/templates.ts";
import { parseItem } from "../lib/sources.ts";
import { parseContribution, toIssue } from "../lib/contribution.ts";

test("values are formatted for Indian documents", () => {
  assert.equal(formatValue("1234567.5", "amount"), "12,34,567.50");
  assert.equal(formatValue("1,00,000", "amount"), "1,00,000");
  assert.equal(formatValue("about 500", "amount"), "about 500");
  assert.equal(formatValue("2026-03-01", "date"), "1 March 2026");
});

test("render fills values, shows blanks and keeps unknown names", () => {
  const fields = [{ key: "a", label: "A", group: "G" }, { key: "b", label: "B", group: "G" }];
  const blocks = render("# T {{a}}\n\n:: {{b}}\n\nx {{nope}}", fields, { a: "{{b}} $&" });
  assert.deepEqual(blocks.map((b) => b.kind), ["title", "right", "para"]);
  assert.equal(blocks[0].runs[1].text, "{{b}} $&");
  assert.equal(blocks[1].runs[0].text, BLANK);
  assert.equal(blocks[2].runs[0].text, "x {{nope}}");
});

test("no template leaves layout marks in its text", () => {
  for (const t of allTemplates()) {
    const text = render(t.body, t.fields, {}).flatMap((b) => b.runs.map((r) => r.text)).join("");
    assert.doesNotMatch(text, /^(#|::)/m, t.slug);
  }
});

test("verification lapses after six months", () => {
  const verified = { by: "X", on: "2026-01-10" };
  assert.equal(reviewState({ verified: null }), "unverified");
  assert.equal(reviewState({ verified }, new Date("2026-07-09T12:00:00")), "verified");
  assert.equal(reviewState({ verified }, new Date("2026-07-10T12:00:00")), "overdue");
});

test("keyword search works without the model", () => {
  const vectors = JSON.parse(readFileSync("content/embeddings.json", "utf8"));
  const first = (q: string) => rank(q, allTemplates(), vectors)[0]?.slug;
  assert.equal(first("cheque bounce"), "cheque-bounce-notice");
  assert.equal(first("evict"), "tenancy-termination-notice");
  assert.equal(first("zebra"), undefined);
});

test("India Code records are read defensively", () => {
  const item = {
    name: "Act",
    lastModified: "2026-07-10T23:30:18Z",
    metadata: { "dc.title": [{ value: "The X Act" }], "dc.identifier.repealed": [{ value: "false" }] },
  };
  assert.equal(parseItem(item).title, "The X Act");
  assert.equal(parseItem(item).repealed, false);
  assert.throws(() => parseItem({}));
});

test("contributions are validated and cannot inject markup", () => {
  const ok = { kind: "document", title: "Will", text: "a ``` b @someone", confirmed: true };
  const result = parseContribution(ok);
  assert.ok("value" in result);
  assert.match(toIssue(result.value).body, /````text\na ``` b @someone\n````/);
  assert.ok("error" in parseContribution({ ...ok, confirmed: false }));
  assert.ok("error" in parseContribution({ ...ok, text: "" }));
  assert.ok("error" in parseContribution({ ...ok, kind: "constructor" }));
  assert.ok("error" in parseContribution({ ...ok, source: "javascript:alert(1)" }));
  assert.ok("error" in parseContribution(null));
});
