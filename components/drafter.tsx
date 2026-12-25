"use client";

import { useEffect, useMemo, useState } from "react";
import { render, type Field, type reviewState, type Template, type Values } from "@/lib/template.ts";

type Saved = { version: number; values: Values; body?: string };

/** Keeps only the shapes we wrote, in case stored data is damaged. */
function load(key: string): Saved | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null");
    if (!saved || typeof saved.values !== "object" || saved.values === null) return null;
    const values = Object.fromEntries(Object.entries(saved.values).filter(([, v]) => typeof v === "string")) as Values;
    return { version: Number(saved.version), values, body: typeof saved.body === "string" ? saved.body : undefined };
  } catch {
    return null;
  }
}

function Input({ field, value, onChange }: { field: Field; value: string; onChange: (v: string) => void }) {
  const id = `f-${field.key}`;
  const hintId = field.hint && `${id}-hint`;
  const shared = {
    id, value, autoComplete: "off", className: "control mt-1", "aria-describedby": hintId,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
  };
  return (
    <div className={field.type === "textarea" ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="font-medium">{field.label}</label>
      {field.type === "textarea"
        ? <textarea {...shared} rows={3} />
        : <input {...shared} type={field.type === "date" ? "date" : "text"} inputMode={field.type === "amount" ? "decimal" : undefined} />}
      {field.hint && <p id={hintId} className="mt-1 text-sm text-soft">{field.hint}</p>}
    </div>
  );
}

export function Drafter({ template: t, state }: { template: Template; state: ReturnType<typeof reviewState> }) {
  // shortcut: one saved draft per document type, add a drafts list if several are needed at once.
  const storageKey = `aeldraft:${t.slug}`;
  const [values, setValues] = useState<Values>({});
  const [body, setBody] = useState(t.body);
  const [editing, setEditing] = useState(false);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [outdated, setOutdated] = useState(false);

  useEffect(() => {
    const saved = load(storageKey);
    if (saved) {
      setValues(saved.values);
      if (saved.body !== undefined) {
        setBody(saved.body);
        setOutdated(saved.version !== t.version);
      }
    }
    setReady(true);
  }, [storageKey, t.version]);

  useEffect(() => {
    if (!ready) return;
    const edited = body !== t.body;
    try {
      if (!edited && !Object.values(values).some(Boolean)) localStorage.removeItem(storageKey);
      // An edited draft from an older template keeps its old version, so the notice survives a reload.
      else localStorage.setItem(storageKey, JSON.stringify({ version: outdated ? t.version - 1 : t.version, values, body: edited ? body : undefined }));
    } catch {
      setMessage("This browser is not saving your draft. Download it before you leave.");
    }
  }, [ready, values, body, outdated, storageKey, t.body, t.version]);

  const blocks = useMemo(() => render(body, t.fields, values), [body, t.fields, values]);
  const blanks = new Set(blocks.flatMap((b) => b.runs.filter((r) => r.blank).map((r) => r.key))).size;
  const groups = [...new Set(t.fields.map((f) => f.group))];

  function resetWording() {
    if (!confirm("Replace your edited wording with the original template? Your form answers stay.")) return;
    setBody(t.body);
    setOutdated(false);
  }

  function clearAll() {
    if (!confirm("Delete this draft from this browser? This cannot be undone.")) return;
    setValues({});
    setBody(t.body);
    setOutdated(false);
    setEditing(false);
    setMessage("Draft deleted from this browser.");
  }

  async function download() {
    setMessage("Preparing the Word file…");
    try {
      const { toDocx } = await import("@/lib/docx.ts");
      const url = URL.createObjectURL(await toDocx(t.title, blocks));
      const a = Object.assign(document.createElement("a"), { href: url, download: `${t.slug}.docx` });
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setMessage("Word file downloaded.");
    } catch (error) {
      console.error(error);
      setMessage("The Word file could not be made. Use Print and choose Save as PDF instead.");
    }
  }

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] print:mt-0 print:block">
      <form className="no-print" onSubmit={(e) => e.preventDefault()} aria-label="Document details">
        {groups.map((group) => (
          <fieldset key={group} className="mb-7" disabled={!ready}>
            <legend className="mb-2 w-full border-b border-rule pb-1 text-lg font-bold">{group}</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              {t.fields.filter((f) => f.group === group).map((f) => (
                <Input key={f.key} field={f} value={values[f.key] ?? ""} onChange={(v) => setValues((old) => ({ ...old, [f.key]: v }))} />
              ))}
            </div>
          </fieldset>
        ))}
      </form>

      <section aria-label="Draft" className="min-w-0">
        <div className="no-print mb-4 space-y-3">
          {state !== "verified" && (
            <p className="rounded bg-warn-bg px-4 py-3 text-warn">
              {state === "unverified"
                ? "No advocate has verified this template yet. Check the wording and the law before using it."
                : "This template is overdue for review. Check that the law has not changed."}
            </p>
          )}
          {state === "verified" && t.verified && <p className="text-ledger">Last verified by {t.verified.by} on {t.verified.on}.</p>}
          {outdated && (
            <p className="rounded bg-warn-bg px-4 py-3 text-warn">
              The template has changed since you edited this wording. Use “Restore original wording” to get the new version.
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" onClick={() => window.print()}>Print or save as PDF</button>
            <button type="button" className="btn" onClick={download}>Download for Word</button>
            <button type="button" className="btn" aria-pressed={editing} onClick={() => setEditing(!editing)}>{editing ? "Done editing" : "Edit wording"}</button>
            <button type="button" className="btn border-transparent text-error" onClick={clearAll}>Delete draft</button>
          </div>
          <p className="text-sm text-soft">
            {blanks === 0 ? "All details filled in." : `${blanks} ${blanks === 1 ? "detail" : "details"} left to fill in. Blanks print as lines.`}{" "}
            <span role="status">{message}</span>
          </p>
        </div>

        {editing && (
          <div className="no-print mb-4">
            <label htmlFor="wording" className="font-medium">Wording</label>
            <p id="wording-hint" className="text-sm text-soft">Names in double braces, such as {`{{${t.fields[0].key}}}`}, are filled in from the form.</p>
            <textarea id="wording" aria-describedby="wording-hint" className="control mt-1 font-doc" rows={18} value={body} onChange={(e) => setBody(e.target.value)} />
            {body !== t.body && <button type="button" className="link mt-1" onClick={resetWording}>Restore original wording</button>}
          </div>
        )}

        <article className="paper px-6 py-8 sm:px-14 sm:py-16">
          {blocks.map((block, i) => (
            <p key={i} className={{ title: "keep text-center font-bold", heading: "keep font-bold", right: "text-right", para: "" }[block.kind]}>
              {block.runs.map((run, j) => run.blank ? <mark key={j} className="bg-warn-bg text-warn" title={t.fields.find((f) => f.key === run.key)?.label}>{run.text}</mark> : run.text)}
            </p>
          ))}
        </article>
      </section>
    </div>
  );
}
