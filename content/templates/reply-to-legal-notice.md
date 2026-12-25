---
{
  "title": "Reply to a legal notice",
  "category": "Notices",
  "summary": "Response on behalf of a client who has received a legal notice.",
  "aliases": [
    "respond to notice",
    "answer legal notice",
    "denial of allegations",
    "received a notice"
  ],
  "country": "IN",
  "state": "All",
  "version": 1,
  "status": "current",
  "verified": null,
  "basis": "Our own wording, following common practice. We found no official form for this reply.",
  "law": [],
  "links": [],
  "checklist": [
    "Check the deadline in the notice you are answering, and any deadline set by law.",
    "Answer each allegation. An unanswered one may be used against the client.",
    "Do not admit any fact the client has not confirmed.",
    "For a cheque bounce notice, take instructions on payment within the 15-day period."
  ],
  "fields": [
    {
      "key": "notice_date",
      "label": "Date of reply",
      "group": "Reply",
      "type": "date"
    },
    {
      "key": "dispatch_mode",
      "label": "Sent by",
      "group": "Reply",
      "hint": "For example: Registered Post A.D."
    },
    {
      "key": "opposite_advocate",
      "label": "Sender of the original notice",
      "group": "Original notice",
      "hint": "Usually the other side's advocate"
    },
    {
      "key": "opposite_address",
      "label": "Address",
      "group": "Original notice",
      "type": "textarea"
    },
    {
      "key": "opposite_client",
      "label": "Sent on behalf of",
      "group": "Original notice"
    },
    {
      "key": "original_date",
      "label": "Date of the original notice",
      "group": "Original notice",
      "type": "date"
    },
    {
      "key": "received_date",
      "label": "Date client received it",
      "group": "Original notice",
      "type": "date"
    },
    {
      "key": "client_name",
      "label": "Client's name",
      "group": "Client"
    },
    {
      "key": "client_address",
      "label": "Client's address",
      "group": "Client",
      "type": "textarea"
    },
    {
      "key": "true_facts",
      "label": "Client's version of the facts",
      "group": "Response",
      "type": "textarea",
      "hint": "End without a full stop."
    },
    {
      "key": "para_reply",
      "label": "Reply to each paragraph",
      "group": "Response",
      "type": "textarea",
      "hint": "For example: Paragraph 1 is admitted. Paragraph 2 is denied because…"
    },
    {
      "key": "position",
      "label": "What the client asks for",
      "group": "Response",
      "type": "textarea",
      "hint": "For example: withdraw the notice. End without a full stop."
    },
    {
      "key": "advocate_name",
      "label": "Advocate's name",
      "group": "Advocate"
    },
    {
      "key": "enrolment_no",
      "label": "Enrolment number",
      "group": "Advocate"
    },
    {
      "key": "advocate_address",
      "label": "Office address",
      "group": "Advocate",
      "type": "textarea"
    },
    {
      "key": "advocate_contact",
      "label": "Phone or email",
      "group": "Advocate"
    }
  ]
}
---
:: Date: {{notice_date}}

By {{dispatch_mode}}

To,
{{opposite_advocate}}
{{opposite_address}}

## Subject: Reply to your notice dated {{original_date}}, sent on behalf of {{opposite_client}}

Sir/Madam,

My client, {{client_name}}, of {{client_address}} ("my client"), received your notice dated {{original_date}} on {{received_date}}. On my client's instructions, I reply as follows:

1. Everything in your notice is denied except what is expressly admitted in this reply.

2. The correct facts are as follows: {{true_facts}}.

3. In reply to the individual paragraphs of your notice: {{para_reply}}

4. Your client's demands are therefore denied to the extent that they are inconsistent with this reply.

5. I call upon you to advise your client as follows: {{position}}.

6. If your client starts any proceedings despite this reply, my client will defend them at your client's risk as to costs.

This reply is issued without prejudice to my client's rights and remedies, all of which are reserved.

Yours faithfully,

{{advocate_name}}
Advocate
Enrolment No. {{enrolment_no}}
{{advocate_address}}
{{advocate_contact}}
