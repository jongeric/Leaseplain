// Province-level tenant legal-help content shared by /tenant-legal-help/[province].
// Moved off the per-city pages (batch 7) because it was identical across the
// cities of a province; the city pages now link here instead of repeating it.
import { PROVINCE_META, type Province } from "@/lib/legalHelp";
import { TRIBUNAL_INFO, PROVINCE_HUB } from "@/lib/lawyerCities";

export const PROVINCE_SLUG: Record<Province, string> = Object.fromEntries(
  (Object.keys(PROVINCE_HUB) as Province[]).map((k) => [k, PROVINCE_HUB[k].split("/").pop() as string]),
) as Record<Province, string>;

export function provinceFromSlug(slug: string): Province | undefined {
  return (Object.keys(PROVINCE_SLUG) as Province[]).find((k) => PROVINCE_SLUG[k] === slug);
}

export const provinceHelpPath = (p: Province) => `/tenant-legal-help/${PROVINCE_SLUG[p]}`;

function buildFaqs(name: string, province: Province) {
  const p = PROVINCE_META[province];
  if (province === "ON") {
    return [
      {
        q: `Do I need a lawyer for a Landlord and Tenant Board hearing in ${name}?`,
        a: `Not necessarily. In Ontario, licensed paralegals can represent tenants at the LTB, often at a lower cost than a lawyer, and community legal clinics can represent eligible lower-income tenants for free. Free Tenant Duty Counsel is also available on your hearing day. Many ${name} tenants resolve their case without hiring a private lawyer.`,
      },
      {
        q: `How much does a tenant paralegal or lawyer cost in ${name}?`,
        a: `Fees vary by the professional and the complexity of your case. Licensed paralegals are generally more affordable than lawyers for LTB matters. Before paying anyone, check whether you qualify for a free community legal clinic, and use the Law Society Referral Service for a free initial consultation.`,
      },
      {
        q: `Where can I get free tenant legal help in ${name}?`,
        a: `Start with your local community legal clinic (funded by Legal Aid Ontario, income-tested) and the Tenant Duty Counsel Program at the LTB. Legal Aid Ontario can direct you to the right clinic at 1-800-668-8258. Steps to Justice and ACTO also offer free self-help information.`,
      },
      {
        q: `Can a paralegal represent me at the LTB in ${name}?`,
        a: `Yes. Ontario is one of the few places where licensed paralegals — regulated by the Law Society of Ontario — can represent tenants at the Landlord and Tenant Board. For most residential tenancy disputes, an experienced landlord-tenant paralegal is a common, cost-effective choice.`,
      },
    ];
  }
  const rep = province === "BC"
    ? "You don't need a lawyer for the Residential Tenancy Branch (RTB) — its process is designed to be used without one, and you can bring an agent or advocate to help."
    : province === "AB"
    ? "You don't need a lawyer for the Residential Tenancy Dispute Resolution Service (RTDRS) — it's built to be accessible, and you can bring an agent or advocate to help."
    : province === "MB"
    ? "You don't need a lawyer for the Residential Tenancies Branch (RTB) — it's designed to be accessible, and tenant advocates can help you prepare."
    : province === "NS"
    ? "You don't need a lawyer for the Residential Tenancies Program — it's designed to be accessible, and community legal services can help you prepare."
    : province === "SK"
    ? "You don't need a lawyer for the Office of Residential Tenancies (ORT) — it's built to be accessible, and free clinics can help you prepare."
    : province === "NB"
    ? "Start with the Tenant and Landlord Relations Office: its staff can explain the process, and PLEIS-NB and community services can help you prepare."
    : province === "PE"
    ? "You don't need a lawyer for the Residential Tenancy Office (IRAC) — it's designed to be accessible, and community legal information can help you prepare."
    : province === "NL"
    ? "You don't need a lawyer for Residential Tenancies (Service NL) — it's designed to be accessible, and PLIAN can help you understand your rights."
    : "You don't need a lawyer for the Tribunal administratif du logement (TAL) — many tenants present their own case, often with help from a local housing committee (comité logement).";
  const freeHelp = province === "BC"
    ? `Start with TRAC (the Tenant Resource & Advisory Centre) for information and templates, and Access Pro Bono for a free legal advice clinic. Local tenant advocates and Legal Aid BC can help eligible lower-income renters in ${name}.`
    : province === "AB"
    ? `Start with CPLEA's plain-language guides, and free clinics like Student Legal Services (Edmonton), Student Legal Assistance (Calgary), Calgary Legal Guidance, or the Edmonton Community Legal Centre. Legal Aid Alberta can help eligible lower-income renters in ${name}.`
    : province === "MB"
    ? `Start with the Residential Tenancies Branch for information and dispute resolution, and tenant advocates such as the Community Unemployed Help Centre. Legal Aid Manitoba can help eligible lower-income renters in ${name}.`
    : province === "NS"
    ? `Start with the Residential Tenancies Program for information, and Dalhousie Legal Aid Service and Nova Scotia Legal Aid for advice. Community services can help eligible renters in ${name} prepare their case.`
    : province === "SK"
    ? `Start with the Office of Residential Tenancies (ORT) for information and forms, and free clinics like CLASSIC and Pro Bono Law Saskatchewan. Legal Aid Saskatchewan can help eligible lower-income renters in ${name}.`
    : province === "NB"
    ? `Start with the Tenant and Landlord Relations Office and PLEIS-NB's plain-language guides. Legal Aid New Brunswick can help eligible lower-income renters in ${name}.`
    : province === "PE"
    ? `Start with the Residential Tenancy Office (IRAC) for forms and information, and Community Legal Information PEI. Legal Aid and community services can help eligible renters in ${name}.`
    : province === "NL"
    ? `Start with Residential Tenancies (Service NL) and PLIAN's legal information line. Newfoundland and Labrador Legal Aid can help eligible lower-income renters in ${name}.`
    : `Start with your local comité logement (housing committee) and Éducaloi's plain-language guides. Quebec's legal aid (aide juridique) can help eligible lower-income renters in ${name}, and housing committees can help you prepare for the TAL.`;
  return [
    {
      q: `Do I need a lawyer to deal with a tenancy dispute in ${name}?`,
      a: `${rep} Free tenant advocates and clinics can also assist eligible ${name} renters. Many tenants resolve their case without hiring a private lawyer.`,
    },
    {
      q: `Where can I get free tenant legal help in ${name}?`,
      a: freeHelp,
    },
    {
      q: `How much does it cost to file a tenancy dispute in ${name}?`,
      a: `${TRIBUNAL_INFO[province].fee} Free advice from advocates and clinics can help you prepare, so many ${name} tenants spend little or nothing on representation.`,
    },
  ];
}

/** FAQs worded for the whole province (same facts as the old per-city copies). */
export function provinceFaqs(province: Province) {
  return buildFaqs(PROVINCE_META[province].name, province);
}
