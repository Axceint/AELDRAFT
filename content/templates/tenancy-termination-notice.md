---
{
  "title": "Tenancy termination notice",
  "category": "Notices",
  "summary": "Landlord's notice ending a month-to-month tenancy and asking the tenant to vacate.",
  "aliases": [
    "eviction notice",
    "notice to quit",
    "vacate premises",
    "tenant not leaving",
    "remove tenant",
    "landlord notice"
  ],
  "country": "IN",
  "state": "All",
  "version": 1,
  "status": "current",
  "verified": null,
  "basis": "Our own wording, written to meet the notice requirements in section 106 of the Transfer of Property Act.",
  "law": [
    {
      "act": "tpa-1882",
      "sections": "106, 111"
    }
  ],
  "links": [],
  "checklist": [
    "Check the rent agreement first. Its notice period applies if it has one.",
    "Check state rent control or tenancy law. It can override section 106 and limit the grounds for eviction.",
    "Section 106 gives 15 days for month-to-month leases, and six months for agricultural or manufacturing leases.",
    "The notice must be signed by or on behalf of the landlord and be posted or delivered in the ways section 106 allows."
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
      "key": "tenant_name",
      "label": "Tenant's name",
      "group": "Recipient"
    },
    {
      "key": "tenant_address",
      "label": "Tenant's address",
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
      "key": "premises",
      "label": "Description of the premises",
      "group": "Tenancy",
      "type": "textarea"
    },
    {
      "key": "tenancy_start",
      "label": "Tenancy began on",
      "group": "Tenancy",
      "type": "date"
    },
    {
      "key": "monthly_rent",
      "label": "Monthly rent (Rs.)",
      "group": "Tenancy",
      "type": "amount"
    },
    {
      "key": "termination_date",
      "label": "Tenancy ends on",
      "group": "Termination",
      "type": "date",
      "hint": "At least 15 days after the tenant receives this notice, unless the agreement says otherwise."
    },
    {
      "key": "arrears",
      "label": "Rent arrears (Rs.)",
      "group": "Termination",
      "type": "amount",
      "hint": "Enter 0 if none."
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
{{tenant_name}}
{{tenant_address}}

## Subject: Notice terminating the tenancy of {{premises}}

Sir/Madam,

On the instructions and on behalf of my client, {{client_name}}, of {{client_address}} ("my client"), I serve you with the following notice:

1. My client is the landlord of {{premises}} ("the premises"). You have occupied the premises as a tenant since {{tenancy_start}} at a monthly rent of Rs. {{monthly_rent}}/-.

2. My client no longer wishes to continue the tenancy. Your tenancy is terminated with effect from the end of {{termination_date}} by this notice under Section 106 of the Transfer of Property Act, 1882.

3. I call upon you to hand over vacant and peaceful possession of the premises to my client on or before {{termination_date}}.

4. I also call upon you to pay rent arrears of Rs. {{arrears}}/-, together with rent and other charges falling due until you hand over possession.

5. If you fail to do so, my client will take legal proceedings against you for possession, arrears, and damages for use and occupation after the termination date, at your risk as to costs.

Any rent accepted after this notice is accepted without prejudice to it and does not waive it. A copy of this notice is retained in my office for further action.

Yours faithfully,

{{advocate_name}}
Advocate
Enrolment No. {{enrolment_no}}
{{advocate_address}}
{{advocate_contact}}
