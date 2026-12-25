---
{
  "title": "Cheque bounce notice",
  "category": "Notices",
  "summary": "Demand for payment after a cheque is returned unpaid, under section 138 of the Negotiable Instruments Act.",
  "aliases": [
    "dishonoured cheque",
    "cheque returned insufficient funds",
    "138 notice",
    "NI Act demand notice",
    "bank returned my cheque"
  ],
  "country": "IN",
  "state": "All",
  "version": 1,
  "status": "current",
  "verified": null,
  "basis": "Our own wording, written to meet the demand notice requirements in section 138. The Act does not prescribe a form.",
  "law": [
    {
      "act": "ni-1881",
      "sections": "138, 141, 142"
    }
  ],
  "links": [
    {
      "label": "Supreme Court: Central Bank of India v. Saxons Farms (1999)",
      "url": "https://webapi.sci.gov.in/jonew/judis/29742.pdf"
    }
  ],
  "checklist": [
    "Send it within 30 days of the client learning from the bank that the cheque was returned.",
    "Demand the cheque amount itself. List any interest or costs separately.",
    "The drawer has 15 days from receiving the notice to pay.",
    "If the drawer is a company, address the notice to the company and consider section 141 for the people in charge.",
    "Keep the postal receipt, tracking report, cheque and bank memo."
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
      "key": "drawer_name",
      "label": "Cheque issued by",
      "group": "Recipient"
    },
    {
      "key": "drawer_address",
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
      "key": "liability_facts",
      "label": "What the money was owed for",
      "group": "Facts",
      "type": "textarea",
      "hint": "A sentence or two, ending without a full stop."
    },
    {
      "key": "cheque_no",
      "label": "Cheque number",
      "group": "Cheque"
    },
    {
      "key": "cheque_date",
      "label": "Cheque date",
      "group": "Cheque",
      "type": "date"
    },
    {
      "key": "amount",
      "label": "Cheque amount (Rs.)",
      "group": "Cheque",
      "type": "amount"
    },
    {
      "key": "drawer_bank",
      "label": "Drawn on (bank and branch)",
      "group": "Cheque"
    },
    {
      "key": "payee_bank",
      "label": "Deposited at (bank and branch)",
      "group": "Cheque"
    },
    {
      "key": "memo_date",
      "label": "Date of bank return memo",
      "group": "Dishonour",
      "type": "date"
    },
    {
      "key": "return_reason",
      "label": "Reason on the memo",
      "group": "Dishonour",
      "hint": "For example: Funds Insufficient"
    },
    {
      "key": "info_date",
      "label": "Date client was told by the bank",
      "group": "Dishonour",
      "type": "date"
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
{{drawer_name}}
{{drawer_address}}

## Subject: Demand notice under Section 138 of the Negotiable Instruments Act, 1881, for dishonour of cheque no. {{cheque_no}} for Rs. {{amount}}/-

Sir/Madam,

On the instructions and on behalf of my client, {{client_name}}, of {{client_address}} ("my client"), I serve you with the following notice:

1. You owe my client a legally enforceable debt or liability, which arose as follows: {{liability_facts}}.

2. Towards the discharge of that debt or liability, you issued cheque no. {{cheque_no}} dated {{cheque_date}} for Rs. {{amount}}/- drawn on {{drawer_bank}} in favour of my client.

3. My client presented the cheque for payment through {{payee_bank}}. It was returned unpaid under a memo dated {{memo_date}} with the remark "{{return_reason}}". My client received this information from the bank on {{info_date}}.

4. I therefore call upon you to pay my client the cheque amount of Rs. {{amount}}/- within fifteen days of receiving this notice.

5. If you fail to do so, my client will take proceedings against you under Section 138 read with Section 142 of the Negotiable Instruments Act, 1881, along with any other civil or criminal remedy available in law, at your risk as to costs and consequences.

A copy of this notice is retained in my office for further action.

Yours faithfully,

{{advocate_name}}
Advocate
Enrolment No. {{enrolment_no}}
{{advocate_address}}
{{advocate_contact}}
