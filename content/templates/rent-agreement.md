---
{
  "title": "Residential rent agreement",
  "category": "Agreements and deeds",
  "summary": "Agreement between a landlord and tenant for a home, for a fixed number of months.",
  "aliases": [
    "lease",
    "11 month agreement",
    "house rent",
    "flat rental",
    "tenancy agreement",
    "leave and licence"
  ],
  "country": "IN",
  "state": "All",
  "version": 1,
  "status": "current",
  "verified": null,
  "basis": "Our own wording. Delhi and Odisha publish model lease formats, linked below.",
  "law": [
    {
      "act": "tpa-1882",
      "sections": "105 to 108"
    },
    {
      "act": "registration-1908",
      "sections": "17, 49"
    },
    {
      "act": "stamp-1899",
      "sections": "Schedule I, or the state schedule"
    }
  ],
  "links": [
    {
      "label": "Odisha model deeds",
      "url": "https://igrodisha.gov.in/ModelDeed.aspx"
    },
    {
      "label": "Delhi model deeds",
      "url": "https://dmeast.delhi.gov.in/model-deed-page/"
    }
  ],
  "checklist": [
    "Check state tenancy law for registration, deposit limits and notice periods.",
    "Check stamp duty for the state.",
    "Check whether the term makes registration compulsory. Some states require it for every tenancy.",
    "In Maharashtra, a leave and licence agreement is common and needs different wording.",
    "Complete police verification of the tenant where required."
  ],
  "fields": [
    {
      "key": "landlord_name",
      "label": "Landlord's name",
      "group": "Landlord"
    },
    {
      "key": "landlord_address",
      "label": "Landlord's address",
      "group": "Landlord",
      "type": "textarea"
    },
    {
      "key": "tenant_name",
      "label": "Tenant's name",
      "group": "Tenant"
    },
    {
      "key": "tenant_address",
      "label": "Tenant's permanent address",
      "group": "Tenant",
      "type": "textarea"
    },
    {
      "key": "premises",
      "label": "Address and description of the home",
      "group": "Premises",
      "type": "textarea"
    },
    {
      "key": "start_date",
      "label": "Start date",
      "group": "Terms",
      "type": "date"
    },
    {
      "key": "term_months",
      "label": "Number of months",
      "group": "Terms"
    },
    {
      "key": "monthly_rent",
      "label": "Monthly rent (Rs.)",
      "group": "Terms",
      "type": "amount"
    },
    {
      "key": "rent_day",
      "label": "Rent due by day of month",
      "group": "Terms",
      "hint": "For example: 5th"
    },
    {
      "key": "deposit",
      "label": "Security deposit (Rs.)",
      "group": "Terms",
      "type": "amount"
    },
    {
      "key": "notice_period",
      "label": "Notice period to end early",
      "group": "Terms",
      "hint": "For example: one month"
    },
    {
      "key": "utilities",
      "label": "Bills the tenant pays",
      "group": "Terms",
      "hint": "For example: electricity, water and gas"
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
# RENT AGREEMENT

This agreement is made at {{place}} on {{sign_date}} between {{landlord_name}}, of {{landlord_address}} ("the Landlord"), and {{tenant_name}}, of {{tenant_address}} ("the Tenant").

The Landlord lets the following home to the Tenant for residential use: {{premises}} ("the Premises"). The parties agree as follows:

1. Term. The tenancy starts on {{start_date}} and runs for {{term_months}} months. It may be renewed only by a written agreement.

2. Rent. The Tenant will pay Rs. {{monthly_rent}}/- each month, on or before the {{rent_day}} day of the month.

3. Security deposit. The Tenant has paid or will pay a refundable, interest-free deposit of Rs. {{deposit}}/- before moving in. The Landlord will return it when the Tenant vacates, after deducting unpaid dues and the cost of damage beyond normal wear and tear.

4. Bills. The Tenant will pay for {{utilities}} according to use. The Landlord will pay property tax.

5. Use. The Tenant will use the Premises only as a home, will not sublet or part with possession, and will not make structural changes without the Landlord's written consent.

6. Repairs. The Tenant will keep the Premises in good condition and carry out minor day-to-day repairs. The Landlord will carry out structural and major repairs not caused by the Tenant.

7. Entry. The Landlord may inspect the Premises at a reasonable time after giving prior notice.

8. Ending early. Either party may end this agreement by giving {{notice_period}} written notice, subject to the law that applies to the Premises.

9. Handing back. When the tenancy ends, the Tenant will return vacant possession of the Premises with its fittings in the condition received, except for normal wear and tear.

Signed by the parties on the date stated above.

{{landlord_name}}
Landlord

{{tenant_name}}
Tenant

Witnesses:

1. {{witness_1}}

2. {{witness_2}}
