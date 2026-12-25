---
{
  "title": "Special power of attorney",
  "category": "Agreements and deeds",
  "summary": "Authority for another person to carry out specific acts for the principal.",
  "aliases": [
    "poa",
    "authorise someone to act",
    "mukhtarnama",
    "attorney for property matter",
    "authority letter",
    "let a relative sell or manage my property while I am abroad"
  ],
  "country": "IN",
  "state": "All",
  "version": 1,
  "status": "current",
  "verified": null,
  "basis": "Our own wording. Delhi publishes a model format for a general power of attorney, linked below.",
  "law": [
    {
      "act": "poa-1882",
      "sections": "1A, 2"
    },
    {
      "act": "registration-1908",
      "sections": "32, 33"
    },
    {
      "act": "stamp-1899",
      "sections": "Schedule I, or the state schedule"
    }
  ],
  "links": [
    {
      "label": "Delhi model deeds",
      "url": "https://dmeast.delhi.gov.in/model-deed-page/"
    },
    {
      "label": "Supreme Court: Suraj Lamp v. State of Haryana (2011)",
      "url": "https://main.sci.gov.in/jonew/judis/38729.pdf"
    }
  ],
  "checklist": [
    "A power of attorney does not transfer ownership of property.",
    "Check stamp duty and whether registration is needed in the state.",
    "List each power specifically. Powers not listed may not be implied.",
    "If signed abroad, check the attestation and stamping rules."
  ],
  "fields": [
    {
      "key": "principal_name",
      "label": "Name of person giving authority",
      "group": "Principal"
    },
    {
      "key": "principal_parent",
      "label": "Son, daughter or spouse of",
      "group": "Principal"
    },
    {
      "key": "principal_address",
      "label": "Address",
      "group": "Principal",
      "type": "textarea"
    },
    {
      "key": "attorney_name",
      "label": "Name of person receiving authority",
      "group": "Attorney"
    },
    {
      "key": "attorney_parent",
      "label": "Son, daughter or spouse of",
      "group": "Attorney"
    },
    {
      "key": "attorney_address",
      "label": "Address",
      "group": "Attorney",
      "type": "textarea"
    },
    {
      "key": "matter",
      "label": "The matter this covers",
      "group": "Authority",
      "type": "textarea",
      "hint": "End without a full stop."
    },
    {
      "key": "powers",
      "label": "Powers given",
      "group": "Authority",
      "type": "textarea",
      "hint": "Start a new line for each power."
    },
    {
      "key": "end_condition",
      "label": "Authority ends when",
      "group": "Authority",
      "hint": "For example: the matter is completed"
    },
    {
      "key": "place",
      "label": "Place",
      "group": "Signing"
    },
    {
      "key": "sign_date",
      "label": "Date",
      "group": "Signing",
      "type": "date"
    },
    {
      "key": "witness_1",
      "label": "First witness: name and address",
      "group": "Signing",
      "type": "textarea"
    },
    {
      "key": "witness_2",
      "label": "Second witness: name and address",
      "group": "Signing",
      "type": "textarea"
    }
  ]
}
---
# SPECIAL POWER OF ATTORNEY

This Special Power of Attorney is made at {{place}} on {{sign_date}} by {{principal_name}}, {{principal_parent}}, resident of {{principal_address}} ("the Principal").

The Principal appoints {{attorney_name}}, {{attorney_parent}}, resident of {{attorney_address}} ("the Attorney"), to act for the Principal in the following matter: {{matter}}.

The Attorney may do the following in the Principal's name and on the Principal's behalf:
{{powers}}

The Attorney may also do acts that are necessary and incidental to these powers, but has no authority beyond this matter.

The Principal agrees to ratify acts lawfully done by the Attorney under this deed.

This authority ends when {{end_condition}}, or earlier if the Principal revokes it in writing, subject to law.

This deed does not transfer any ownership, title or interest in any property to the Attorney.

:: {{principal_name}}
Principal

Accepted by:
{{attorney_name}}
Attorney

Witnesses:

1. {{witness_1}}

2. {{witness_2}}
