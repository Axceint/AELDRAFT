---
{
  "title": "Money recovery notice",
  "category": "Notices",
  "summary": "Demand for repayment of a loan, unpaid invoice or other money due.",
  "aliases": [
    "unpaid invoice",
    "loan not returned",
    "outstanding dues",
    "payment demand letter",
    "friend borrowed money",
    "recovery of dues",
    "someone owes me money"
  ],
  "country": "IN",
  "state": "All",
  "version": 1,
  "status": "current",
  "verified": null,
  "basis": "Our own wording, following common practice. We found no official form for this notice.",
  "law": [
    {
      "act": "contract-1872",
      "sections": "73, 74"
    }
  ],
  "links": [],
  "checklist": [
    "Check the limitation period before sending. A notice does not extend it.",
    "State only interest that the contract or the law allows.",
    "For commercial disputes, check whether pre-institution mediation applies.",
    "Attach or list the invoices, agreement or transfer records relied on."
  ],
  "fields": [
    {
      "key": "notice_date",
      "label": "Date of notice",
      "group": "Notice",
      "type": "date"
    },
    {
      "key": "dispatch_mode",
      "label": "Sent by",
      "group": "Notice",
      "hint": "For example: Registered Post A.D."
    },
    {
      "key": "recipient_name",
      "label": "Name of person who owes the money",
      "group": "Recipient"
    },
    {
      "key": "recipient_address",
      "label": "Address",
      "group": "Recipient",
      "type": "textarea"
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
      "key": "transaction_date",
      "label": "Date of the transaction",
      "group": "Facts",
      "type": "date"
    },
    {
      "key": "transaction_facts",
      "label": "How the money became due",
      "group": "Facts",
      "type": "textarea",
      "hint": "Start with 'my client…' and end without a full stop."
    },
    {
      "key": "due_date",
      "label": "Date payment was due",
      "group": "Facts",
      "type": "date"
    },
    {
      "key": "amount",
      "label": "Amount outstanding (Rs.)",
      "group": "Demand",
      "type": "amount"
    },
    {
      "key": "interest_terms",
      "label": "Interest claimed",
      "group": "Demand",
      "hint": "For example: 12% per annum from the due date, under the agreement; or 'nil'"
    },
    {
      "key": "days_to_pay",
      "label": "Days given to pay",
      "group": "Demand"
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
{{recipient_name}}
{{recipient_address}}

## Subject: Legal notice for recovery of Rs. {{amount}}/-

Sir/Madam,

On the instructions and on behalf of my client, {{client_name}}, of {{client_address}} ("my client"), I serve you with the following notice:

1. On {{transaction_date}}, {{transaction_facts}}.

2. Payment was due on {{due_date}}. A sum of Rs. {{amount}}/- remains outstanding from you to my client.

3. Despite my client's requests, you have not paid this sum.

4. Interest claimed on the outstanding sum: {{interest_terms}}.

5. I therefore call upon you to pay my client Rs. {{amount}}/-, with the interest stated above, within {{days_to_pay}} days of receiving this notice.

6. If you fail to do so, my client will take appropriate legal proceedings against you for recovery of the sum with interest and costs, at your risk as to consequences.

This notice is issued without prejudice to my client's other rights and remedies. A copy is retained in my office for further action.

Yours faithfully,

{{advocate_name}}
Advocate
Enrolment No. {{enrolment_no}}
{{advocate_address}}
{{advocate_contact}}
