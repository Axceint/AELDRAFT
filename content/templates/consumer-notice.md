---
{
  "title": "Consumer notice",
  "category": "Notices",
  "summary": "Notice to a seller or service provider about defective goods or poor service, before a consumer complaint.",
  "aliases": [
    "defective product",
    "refund refused",
    "deficiency in service",
    "consumer court",
    "consumer complaint",
    "warranty",
    "shop sold a broken product",
    "seller will not repair or replace"
  ],
  "country": "IN",
  "state": "All",
  "version": 1,
  "status": "current",
  "verified": null,
  "basis": "Our own wording, following common practice. We found no official form for this notice.",
  "law": [
    {
      "act": "cpa-2019",
      "sections": "2, 35, 69"
    }
  ],
  "links": [],
  "checklist": [
    "Check the two-year limitation period in section 69. A notice does not extend it.",
    "Attach the bill, warranty and earlier complaints.",
    "For the complaint itself, use the format on the e-Jagriti portal."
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
      "key": "business_name",
      "label": "Seller or service provider",
      "group": "Recipient"
    },
    {
      "key": "business_address",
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
      "key": "purchase",
      "label": "Goods or service bought",
      "group": "Purchase"
    },
    {
      "key": "purchase_date",
      "label": "Date of purchase",
      "group": "Purchase",
      "type": "date"
    },
    {
      "key": "bill_no",
      "label": "Bill or order number",
      "group": "Purchase"
    },
    {
      "key": "amount_paid",
      "label": "Amount paid (Rs.)",
      "group": "Purchase",
      "type": "amount"
    },
    {
      "key": "problem",
      "label": "What went wrong",
      "group": "Complaint",
      "type": "textarea",
      "hint": "End without a full stop."
    },
    {
      "key": "earlier_complaints",
      "label": "Earlier complaints and the response",
      "group": "Complaint",
      "type": "textarea",
      "hint": "End without a full stop."
    },
    {
      "key": "relief",
      "label": "What the client wants",
      "group": "Demand",
      "type": "textarea",
      "hint": "For example: refund the amount paid"
    },
    {
      "key": "days_to_respond",
      "label": "Days given to comply",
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
{{business_name}}
{{business_address}}

## Subject: Legal notice regarding {{purchase}}, bill/order no. {{bill_no}}

Sir/Madam,

On the instructions and on behalf of my client, {{client_name}}, of {{client_address}} ("my client"), I serve you with the following notice:

1. On {{purchase_date}}, my client bought {{purchase}} from you for Rs. {{amount_paid}}/- under bill/order no. {{bill_no}}. My client is a consumer within the meaning of the Consumer Protection Act, 2019.

2. My client's grievance is as follows: {{problem}}.

3. My client raised the matter with you as follows: {{earlier_complaints}}. The grievance remains unresolved.

4. These facts amount to a defect in goods, deficiency in service or unfair trade practice, as the case may be, for which you are liable under the Act.

5. I therefore call upon you to do the following within {{days_to_respond}} days of receiving this notice: {{relief}}.

6. If you fail to do so, my client will file a complaint before the appropriate Consumer Commission for this relief, with compensation and costs, at your risk as to consequences.

A copy of this notice is retained in my office for further action.

Yours faithfully,

{{advocate_name}}
Advocate
Enrolment No. {{enrolment_no}}
{{advocate_address}}
{{advocate_contact}}
