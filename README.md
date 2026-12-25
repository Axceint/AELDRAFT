# AELDRAFT

Free legal drafting for India. Describe the document you need, fill in the details, then print it or save it to Word. No accounts, ads or fees.

AELDRAFT provides templates, not legal advice. Every template is marked "Not verified yet" until an advocate has checked it.

## Run it

Needs Node 22.18 or later.

```
npm install
npm run dev
```

`npm test` checks the templates and logic. `npm run build` runs the tests first.

## How it works

- **Templates** are files in `content/templates`. Git keeps their history.
- **Search** compares the query with a prebuilt index, using a small model that runs in the browser. Keyword search covers for it while it loads. The model files come from Hugging Face; the query is never sent anywhere.
- **Drafts** stay in the visitor's browser. The server never receives them.
- **Contributions** become GitHub issues for review. Nothing is published automatically.

## Add or change a template

Each file has a JSON header, then the wording.

- `{{name}}` is a blank, and needs a matching entry in `fields`.
- `# ` is a centred title, `## ` a bold heading and `:: ` right-aligned text. A blank line starts a new paragraph.
- `law` refers to Acts listed in `content/acts.json`.

Then:

1. Raise `version` if the wording or fields changed.
2. Run `npm run embed` if the title, summary or aliases changed.
3. Run `npm test`.

After an advocate checks the wording, set `verified` to `{ "by": "Name", "on": "YYYY-MM-DD" }`. It shows as overdue after six months.

When the law changes, keep the old file. Set its `status` to `superseded` and its `supersededBy` to the new file's name. It leaves search, but its page still works.

Only add wording you wrote or have the right to reuse.

## Law sources

`lib/sources.ts` looks for Act details in this order:

1. **A copy in this repository:** `content/snapshots/<act key>.json`.
2. **The India Code API:** a live lookup, used only when `INDIACODE_API=on`.
3. **A link** to the Act on India Code.

India Code's [copyright policy](https://indiacode.gov.in/info/copyright-policy) requires written permission to use its API data, and forbids storing or republishing it without permission. The API is therefore off by default, and its responses are never cached. Add a snapshot only from a source that allows it:

```json
{
  "title": "The Example Act, 2000",
  "repealed": false,
  "lastModified": "2026-01-31",
  "sections": { "1": "Text of the section" }
}
```

## Deploy on Vercel

Import the repository. No settings are required. To receive contributions directly, set the variables described in `.env.example`. Without them, the form helps people post on GitHub themselves.

## Expanding beyond India

Templates already carry `country` and `state`. Only India is supported for now.
