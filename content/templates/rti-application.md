---
{
  "title": "RTI application",
  "category": "Applications",
  "summary": "Request for information from a central public authority under the Right to Information Act.",
  "aliases": [
    "right to information",
    "ask government for records",
    "public information officer",
    "information request",
    "get information from a government office"
  ],
  "country": "IN",
  "state": "All",
  "version": 1,
  "status": "current",
  "verified": null,
  "basis": "Our own wording. The central rules do not prescribe an application form, but some states do.",
  "law": [
    {
      "act": "rti-2005",
      "sections": "3, 6, 7"
    }
  ],
  "links": [
    {
      "label": "Central Information Commission: appeal format",
      "url": "https://cic.gov.in/node/1150"
    },
    {
      "label": "RTI Online (central authorities)",
      "url": "https://rtionline.gov.in/"
    }
  ],
  "checklist": [
    "For a state authority, check the state's own form and fee.",
    "The central fee is Rs. 10. Applicants below the poverty line attach their certificate instead.",
    "Keep it to about 500 words, not counting annexures.",
    "Ask for records and information, not opinions."
  ],
  "fields": [
    {
      "key": "authority",
      "label": "Public authority",
      "group": "Recipient"
    },
    {
      "key": "authority_address",
      "label": "Address",
      "group": "Recipient",
      "type": "textarea"
    },
    {
      "key": "applicant_name",
      "label": "Applicant's name",
      "group": "Applicant"
    },
    {
      "key": "applicant_address",
      "label": "Postal address",
      "group": "Applicant",
      "type": "textarea"
    },
    {
      "key": "applicant_contact",
      "label": "Phone or email",
      "group": "Applicant"
    },
    {
      "key": "subject",
      "label": "Subject of the request",
      "group": "Request"
    },
    {
      "key": "period",
      "label": "Period it relates to",
      "group": "Request",
      "hint": "For example: April 2024 to March 2025"
    },
    {
      "key": "information",
      "label": "Information requested",
      "group": "Request",
      "type": "textarea",
      "hint": "Start a new line for each item."
    },
    {
      "key": "format",
      "label": "Format wanted",
      "group": "Request",
      "hint": "For example: photocopies by post"
    },
    {
      "key": "fee_details",
      "label": "Fee payment details",
      "group": "Request",
      "hint": "For example: Indian Postal Order no. … for Rs. 10"
    },
    {
      "key": "place",
      "label": "Place",
      "group": "Signing"
    },
    {
      "key": "application_date",
      "label": "Date",
      "group": "Signing",
      "type": "date"
    }
  ]
}
---
To,
The Central Public Information Officer
{{authority}}
{{authority_address}}

## Subject: Application under Section 6(1) of the Right to Information Act, 2005, regarding {{subject}}

Sir/Madam,

I am a citizen of India and request the following information under the Right to Information Act, 2005.

1. Period to which the information relates: {{period}}

2. Information requested:
{{information}}

3. Format in which I want the information: {{format}}

4. Application fee: {{fee_details}}

If any part of this information is held by another public authority, please transfer that part under Section 6(3) of the Act and inform me.

If any part is refused, please give the reasons, the period for appeal and the details of the First Appellate Authority.

Place: {{place}}
Date: {{application_date}}

Yours faithfully,

{{applicant_name}}
{{applicant_address}}
{{applicant_contact}}
