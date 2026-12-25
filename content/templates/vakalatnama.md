---
{
  "title": "Vakalatnama",
  "category": "Court papers",
  "summary": "Authority from a client appointing an advocate to appear in a case.",
  "aliases": [
    "appoint lawyer",
    "advocate authorisation",
    "wakalatnama",
    "authority to appear in court"
  ],
  "country": "IN",
  "state": "All",
  "version": 1,
  "status": "current",
  "verified": null,
  "basis": "Our own wording, for courts that do not insist on their own form. Many courts publish one, and it should be used where available.",
  "law": [
    {
      "act": "cpc-1908",
      "sections": "Order III, rule 4"
    }
  ],
  "links": [
    {
      "label": "Delhi High Court forms",
      "url": "https://www.delhihighcourt.nic.in/web/online-forms-downloadable-forms?page=2"
    },
    {
      "label": "Pune District Court forms",
      "url": "https://pune.dcourts.gov.in/?p=6176"
    },
    {
      "label": "Khammam District Court forms",
      "url": "https://khammam.dcourts.gov.in/forms"
    }
  ],
  "checklist": [
    "Check whether the court has its own form, and use that if it does.",
    "Add the court fee stamp and advocates' welfare stamp the state requires.",
    "The client must sign, and the advocate must accept."
  ],
  "fields": [
    {
      "key": "court",
      "label": "Name of the court",
      "group": "Case"
    },
    {
      "key": "case_no",
      "label": "Case type and number",
      "group": "Case"
    },
    {
      "key": "first_party",
      "label": "Plaintiff or petitioner",
      "group": "Case"
    },
    {
      "key": "second_party",
      "label": "Defendant or respondent",
      "group": "Case"
    },
    {
      "key": "client_name",
      "label": "Client's name",
      "group": "Client"
    },
    {
      "key": "client_role",
      "label": "Client's role in the case",
      "group": "Client",
      "hint": "For example: Plaintiff"
    },
    {
      "key": "client_address",
      "label": "Client's address",
      "group": "Client",
      "type": "textarea"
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
      "key": "place",
      "label": "Place",
      "group": "Signing"
    },
    {
      "key": "sign_date",
      "label": "Date",
      "group": "Signing",
      "type": "date"
    }
  ]
}
---
# IN THE COURT OF {{court}}

# {{case_no}}

{{first_party}}

:: … Plaintiff/Petitioner

# VERSUS

{{second_party}}

:: … Defendant/Respondent

# VAKALATNAMA

I, {{client_name}}, of {{client_address}}, the {{client_role}} in this case, appoint {{advocate_name}}, Advocate, Enrolment No. {{enrolment_no}}, of {{advocate_address}}, to act, appear and plead for me in this case, and authorise the advocate to:

1. appear and plead in this court, and in any court where the case is transferred or taken in appeal, revision, review or execution, subject to payment of the agreed fee;

2. sign, verify where permitted, file and receive back pleadings, applications, affidavits and documents;

3. deposit and withdraw money and give receipts in connection with this case, on my written instructions;

4. withdraw or compromise this case, or refer it to arbitration or mediation, on my written instructions; and

5. engage another advocate to assist or appear when needed.

I agree to be bound by acts lawfully done under this authority. It stays in force until the case ends or it is withdrawn in accordance with law.

Signed at {{place}} on {{sign_date}}.

:: Signature of client
{{client_name}}

Accepted:

{{advocate_name}}
Advocate
