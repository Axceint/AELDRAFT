"use client";

import { useEffect, useState } from "react";
import { KINDS, LIMITS, parseContribution, REPO_URL, toIssue, type Kind } from "@/lib/contribution.ts";

const EMPTY = { kind: "document" as Kind, title: "", state: "", details: "", text: "", source: "", website: "", confirmed: false };

export function ContributeForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [fallback, setFallback] = useState(false);
  const [copied, setCopied] = useState("");
  const set = (patch: Partial<typeof EMPTY>) => setForm((old) => ({ ...old, ...patch }));

  // Read here, not on the server, so the page stays static.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const kind = params.get("kind");
    set({
      ...(kind && Object.hasOwn(KINDS, kind) ? { kind: kind as Kind } : {}),
      title: (params.get("title") ?? "").slice(0, LIMITS.title),
    });
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setFallback(false);
    const checked = parseContribution(form);
    if ("error" in checked) return setError(checked.error);
    setStatus("sending");
    try {
      const res = await fetch("/api/contributions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) return setStatus("sent");
      const data = await res.json();
      setError(data.error);
      setFallback(Boolean(data.fallback));
    } catch {
      setError("It could not be sent. Check your connection and try again.");
    }
    setStatus("idle");
  }

  async function copy() {
    const checked = parseContribution(form);
    if ("error" in checked) return setCopied(checked.error);
    try {
      await navigator.clipboard.writeText(toIssue(checked.value).body);
      setCopied("Copied.");
    } catch {
      setCopied("Copying was blocked by the browser. Copy the text from the form instead.");
    }
  }

  if (status === "sent") {
    return (
      <div className="mt-8 rounded border border-rule bg-panel p-6" role="status">
        <h2 className="text-xl font-bold">Thank you. It has been sent for review.</h2>
        <button type="button" className="btn mt-4" onClick={() => { setForm(EMPTY); setStatus("idle"); }}>Send another</button>
      </div>
    );
  }

  return (
    <form className="mt-8 space-y-6" onSubmit={submit} noValidate>
      <fieldset>
        <legend className="font-medium">What would you like to do?</legend>
        <div className="mt-1 flex flex-wrap gap-x-6">
          {(Object.keys(KINDS) as Kind[]).map((kind) => (
            <label key={kind} className="flex min-h-11 items-center gap-2">
              <input type="radio" name="kind" className="size-4 accent-ledger" checked={form.kind === kind} onChange={() => set({ kind })} />
              {KINDS[kind]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className="font-medium">Document name</label>
          <input id="title" className="control mt-1" maxLength={LIMITS.title} value={form.title} onChange={(e) => set({ title: e.target.value })} />
        </div>
        <div>
          <label htmlFor="state" className="font-medium">State it applies to</label>
          <input id="state" className="control mt-1" maxLength={LIMITS.state} placeholder="All India" value={form.state} onChange={(e) => set({ state: e.target.value })} />
        </div>
      </div>
      {form.kind === "document" && (
        <div>
          <label htmlFor="text" className="font-medium">Document text</label>
          <p id="text-hint" className="text-sm text-soft">Replace every name, address, number and case detail with a blank.</p>
          <textarea id="text" aria-describedby="text-hint" className="control mt-1" rows={12} maxLength={LIMITS.text} value={form.text} onChange={(e) => set({ text: e.target.value })} />
        </div>
      )}
      <div>
        <label htmlFor="details" className="font-medium">
          {{ document: "When is it used? (optional)", missing: "What is it used for? (optional)", update: "What needs to change, and why?" }[form.kind]}
        </label>
        <textarea id="details" className="control mt-1" rows={4} maxLength={LIMITS.details} value={form.details} onChange={(e) => set({ details: e.target.value })} />
      </div>
      <div>
        <label htmlFor="source" className="font-medium">Link to the law or official source (optional)</label>
        <input id="source" type="url" className="control mt-1" maxLength={LIMITS.source} placeholder="https://" value={form.source} onChange={(e) => set({ source: e.target.value })} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set({ website: e.target.value })} />
      </div>
      <label className="flex items-start gap-3">
        <input type="checkbox" className="mt-1 size-5 shrink-0 accent-ledger" checked={form.confirmed} onChange={(e) => set({ confirmed: e.target.checked })} />
        <span className="max-w-[65ch]">This contains no client or personal details. I have the right to share it, and it may be published, changed and reused here for free.</span>
      </label>
      <div role="alert">
        {error && <p className="font-medium text-error">{error}</p>}
      </div>
      {fallback && (
        <div className="rounded border border-rule bg-panel p-4">
          <p>You can post it on GitHub yourself. You need a GitHub account, and the post will be public.</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" className="btn" onClick={copy}>Copy the text</button>
            <a className="btn" href={`${REPO_URL}/issues/new`} target="_blank" rel="noreferrer">Open GitHub</a>
            <span role="status" className="text-sm text-soft">{copied}</span>
          </div>
        </div>
      )}
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send for review"}</button>
    </form>
  );
}
