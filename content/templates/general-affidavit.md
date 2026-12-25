---
{
  "title": "General affidavit",
  "category": "Court papers",
  "summary": "Sworn statement of facts with a verification clause.",
  "aliases": [
    "sworn statement",
    "declaration on oath",
    "self declaration",
    "notary affidavit",
    "name change affidavit"
  ],
  "country": "IN",
  "state": "All",
  "version": 1,
  "status": "current",
  "verified": null,
  "basis": "Our own wording, following common practice. We found no general-purpose official form.",
  "law": [
    {
      "act": "oaths-1969",
      "sections": "3, 4, 6"
    },
    {
      "act": "cpc-1908",
      "sections": "Order XIX"
    }
  ],
  "links": [],
  "checklist": [
    "Use the court's or authority's own form if it has one.",
    "Check the stamp paper value for the state.",
    "The deponent must sign before a notary, oath commissioner or other authorised person.",
    "Separate facts known personally from facts based on information or belief."
  ],
  "fields": [
    {
      "key": "deponent_name",
      "label": "Name of person making the affidavit",
      "group": "Deponent"
    },
    {
      "key": "parent_spouse",
      "label": "Son, daughter or spouse of",
      "group": "Deponent",
      "hint": "For example: S/o Ramesh Kumar"
    },
    {
      "key": "age",
      "label": "Age",
      "group": "Deponent"
    },
    {
      "key": "deponent_address",
      "label": "Address",
      "group": "Deponent",
      "type": "textarea"
    },
    {
      "key": "purpose",
      "label": "What the affidavit is for",
      "group": "Statement",
      "hint": "Completes: 'I make this affidavit for…'"
    },
    {
      "key": "statements",
      "label": "Facts being sworn",
      "group": "Statement",
      "type": "textarea",
      "hint": "Start a new line for each fact."
    },
    {
      "key": "place",
      "label": "Place",
      "group": "Verification"
    },
    {
      "key": "affidavit_date",
      "label": "Date",
      "group": "Verification",
      "type": "date"
    }
  ]
}
---
# AFFIDAVIT

I, {{deponent_name}}, {{parent_spouse}}, aged {{age}} years, resident of {{deponent_address}}, solemnly affirm and state as follows:

1. I am the deponent. I know the facts stated in this affidavit and am competent to swear it.

2. I make this affidavit for {{purpose}}.

3. I state that:
{{statements}}

:: DEPONENT

# VERIFICATION

Verified at {{place}} on {{affidavit_date}} that the contents of this affidavit are true to my knowledge, that no part of it is false, and that nothing material has been concealed.

:: DEPONENT
