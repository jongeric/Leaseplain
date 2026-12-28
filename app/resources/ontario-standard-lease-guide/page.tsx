import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import FAQAccordion from "@/components/FAQAccordion";
import ArticleSchema from "@/components/ArticleSchema";
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import ReviewedBy from "@/components/ReviewedBy";
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "Ontario Standard Lease Guide: All 17 Sections Explained",
  description: "Ontario's Standard Form of Lease is mandatory for most tenancies since April 2018. All 17 sections explained plus which extra landlord terms are void.",
  path: "/resources/ontario-standard-lease-guide",
});

const sections = [
  {
    number: "Section 1",
    title: "Parties to the agreement",
    content:
      "Lists the names of the landlord(s) and tenant(s) agreeing to the tenancy. Everyone listed here must sign section 17.",
    tip: "Make sure every adult who is meant to be a tenant is named; each tenant is responsible for all tenant obligations, including the full rent.",
  },
  {
    number: "Section 2",
    title: "Rental unit",
    content:
      "Describes the unit and its address, and the number and location of any parking spaces. If the unit is in a condominium, it should say so, and the tenant agrees to follow the condo declaration, bylaws and rules the landlord provides.",
    tip: "Get parking spaces written in, and ask for a copy of the condo rules before you sign.",
  },
  {
    number: "Section 3",
    title: "Contact information",
    content:
      "Gives the landlord's address for formal notices, and lets the landlord and tenant agree to receive formal notices by email. Formal notices can only be given by email where the Landlord and Tenant Board's rules allow it.",
    tip: "Note the notice address: if you need to give the landlord a formal notice, deliver it there.",
  },
  {
    number: "Section 4",
    title: "Term of tenancy agreement",
    content:
      "Sets the move-in date and the length (term) of the tenancy. When the agreement ends, the tenant doesn't have to move out or sign a renewal to stay: the rules still apply and the tenant can stay as a monthly tenant (after a fixed term or monthly tenancy), a weekly tenant, or a daily tenant.",
    tip: "Don't feel pressured to sign a new lease when your term ends; the tenancy continues.",
  },
  {
    number: "Section 5",
    title: "Rent",
    content:
      "Sets out the total rent (the lawful rent): base rent plus any separate charges for parking or other services such as a storage locker or air conditioning. Future rent increases are based on this total. It also covers when and to whom rent is paid, payment methods, and any charge for returned cheques.",
    tip: "Check that every separate charge is listed in 5(b), because the total is what future increases are based on.",
  },
  {
    number: "Section 6",
    title: "Services and utilities",
    content:
      "Lists the services included or not included in the rent, and who is responsible for electricity, heat and water. A landlord and tenant can later agree to add services in exchange for a rent increase.",
    tip: "If utilities aren't included, find out what they typically cost before you commit.",
  },
  {
    number: "Section 7",
    title: "Rent discounts",
    content:
      "Lets the landlord offer a rent discount. When the discount ends, the tenant pays the total rent in section 5 plus any lawful increases.",
    tip: "Read the discount terms so you know the full rent you'll owe afterward.",
  },
  {
    number: "Section 8",
    title: "Rent deposit",
    content:
      "Records whether a rent deposit is required and the amount. The law limits the amount and how it's treated, and a rent deposit can't be used as a damage deposit.",
    tip: "A request for a damage deposit isn't a rent deposit; see our last month's rent guide.",
  },
  {
    number: "Section 9",
    title: "Key deposit",
    content:
      "Records whether a key deposit is required and the amount. The law limits the amount and how it's treated.",
    tip: "Ask what the key deposit covers and how it's refunded.",
  },
  {
    number: "Section 10",
    title: "Smoking",
    content:
      "Smoking isn't allowed in indoor common areas outside the unit under provincial law. Here the landlord and tenant can agree to rules about smoking in the unit.",
    tip: "Confirm the smoking rules for the unit, balcony and grounds before you sign.",
  },
  {
    number: "Section 11",
    title: "Tenant's insurance",
    content:
      "The landlord and tenant can agree that the tenant must have liability insurance; if the landlord asks for proof, the tenant must provide it. Contents insurance is up to the tenant.",
    tip: "Price liability insurance before you sign if the lease requires it.",
  },
  {
    number: "Section 12",
    title: "Changes to the rental unit",
    content:
      "The tenant can install decorative items such as pictures or window coverings, but needs the landlord's permission for other changes. This section can't be changed; extra details go in section 15.",
    tip: "Get permission in writing before painting or making other changes.",
  },
  {
    number: "Section 13",
    title: "Maintenance and repairs",
    content:
      "The landlord must maintain the unit and property; the tenant must repair or pay for undue damage caused by the tenant or their guests, and keep the unit clean unless the landlord agreed to do it. This section can't be changed.",
    tip: "A clause in section 15 that shifts the landlord's repairs onto you is void.",
  },
  {
    number: "Section 14",
    title: "Assignment and subletting",
    content:
      "The tenant needs the landlord's permission to assign or sublet, and the landlord can't arbitrarily or unreasonably withhold consent. This section can't be changed.",
    tip: "See our Ontario subletting and assignment guide for how to ask.",
  },
  {
    number: "Section 15",
    title: "Additional terms",
    content:
      "The landlord and tenant can agree to extra terms specific to the tenancy, attached to the lease, in plain language (typed in at least 10-point font). Any extra term that tries to take away a right or responsibility under the Residential Tenancies Act is void and can't be enforced.",
    tip: "Read every additional term; the examples below are void under the official guide.",
    isImportant: true,
  },
  {
    number: "Section 16",
    title: "Changes to this agreement",
    content:
      "Any changes to the agreement must be agreed to in writing.",
    tip: "Don't rely on verbal changes; get them in writing.",
  },
  {
    number: "Section 17",
    title: "Signatures",
    content:
      "Everyone listed in section 1 must sign; signing can be electronic if both agree. With more than one tenant, each is responsible for all tenant obligations, including the full rent. The landlord must give the tenant a copy within 21 days after the tenant signs.",
    tip: "Keep your signed copy; if you don't get one within 21 days, ask for it in writing.",
  },
];

const illegalClauses = [
  "Clauses that don't allow pets (a landlord can still require you to follow condominium rules, which may prohibit certain pets)",
  "Clauses that don't allow guests, roommates or any additional occupants",
  "Clauses requiring deposits, fees or penalties the Act doesn't permit, such as damage or pet deposits or interest on rent arrears",
  "Clauses making the tenant pay for all or part of repairs that are the landlord's responsibility",
];

const faqs = [
  {
    q: "Is Ontario's standard lease mandatory?",
    a: "It's required for most residential tenancy agreements signed on or after April 30, 2018. It doesn't apply to care homes, sites in mobile home parks and land lease communities, most social and supportive housing, certain other special tenancies, and co-operative housing.",
  },
  {
    q: "What happens to an additional term that breaks the Residential Tenancies Act?",
    a: "Any extra term that attempts to take away a right or responsibility under the Act is void, meaning it isn't legally binding and can't be enforced. A lease can't take away a right or responsibility under the Act.",
  },
  {
    q: "Do I have to move out or sign a new lease when my Ontario lease ends?",
    a: "No. According to the official guide, the end of an agreement doesn't mean you have to move out or sign a renewal. The rules still apply and you can stay as a monthly tenant after a fixed-term or monthly tenancy.",
  },
  {
    q: "How long does a landlord have to give me a copy of the lease?",
    a: "The landlord must give the tenant a copy of the agreement within 21 days after the tenant signs it.",
  },
  {
    q: "Can a lease ban pets in Ontario?",
    a: "A no-pets term is one of the official guide's examples of a void, unenforceable term. The landlord can still require you to follow condominium rules, which may prohibit certain pets.",
  },
  {
    q: "Who can I ask about the standard lease?",
    a: "The Landlord and Tenant Board provides information about rights and responsibilities under the Act, Monday to Friday, 8:30 a.m. to 5 p.m., at 1-888-332-3234 (toll-free) or 416-645-8080.",
  },
];

export default function OntarioStandardLeaseGuidePage() {
  return (
    <>
      <ArticleSchema
        headline="Ontario Standard Lease Guide: What Every Tenant Needs to Know"
        description="Ontario's standard lease is required for most tenancies signed since April 30, 2018. All 17 sections explained from ontario.ca's official guide, and which additional terms are void."
        url="https://leaseplain.com/resources/ontario-standard-lease-guide"
        datePublished="2026-05-19"
        dateModified="2026-12-26"
        keywords={["Ontario standard lease", "standard form of lease Ontario", "Ontario RTA lease", "standard lease additional terms", "Ontario lease section 15"]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/resources/ontario-standard-lease-guide",
            "speakable": {
              "@type": "SpeakableSpecification",
              "cssSelector": ["h1", ".speakable-summary"]
            }
          }).replace(/</g, "\u003c")
        }}
      />
      <div className="flex flex-col min-h-full">
        <Navbar />

        <main id="main-content">
          {/* Hero */}
          <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <BreadcrumbNav
                items={[
                  { label: "Home", href: "/" },
                  { label: "Resources", href: "/resources" },
                  { label: "Ontario Standard Lease Guide" },
                ]}
                className="text-indigo-300 mb-6 [&_a]:text-indigo-300 [&_a:hover]:text-white [&_span.text-slate-900]:text-white"
              />
              <h1 className="text-4xl font-bold mb-4">Ontario Standard Lease Guide: All 17 Sections Explained</h1>
              <p className="text-xl text-slate-300 max-w-2xl speakable-summary">
                Ontario&apos;s standard lease (the Standard Form of Lease) is required for most residential tenancy agreements signed on or after April 30, 2018. It has 17 sections; sections 12 to 14 can&apos;t be changed, and any additional term in section 15 that takes away a right under the Residential Tenancies Act is void.
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">

            {/* Key fact banner */}
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-indigo-900 leading-relaxed">
                <strong>Required since April 30, 2018:</strong> most residential tenancy agreements signed on or after that date must use the standard lease. It doesn&apos;t apply to care homes, mobile home park and land lease community sites, most social and supportive housing, certain other special tenancies, and co-operative housing. Source: <a href="https://www.ontario.ca/page/guide-ontarios-standard-lease" className="underline" target="_blank" rel="noopener noreferrer">ontario.ca, Guide to Ontario&apos;s standard lease</a>.
              </p>
            </div>

            {/* Intro */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4">What is the Ontario standard lease?</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                The standard lease (Standard Form of Lease) is the Ontario government&apos;s form for residential
                tenancy agreements. When complete, it creates a contract between the landlord and tenant, also
                called a residential tenancy agreement. The government publishes the form and a guide, in many
                languages, explaining each section.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                A lease can&apos;t take away a right or responsibility under the <em>Residential Tenancies Act</em>, and
                under the Ontario <em>Human Rights Code</em> everyone has the right to equal treatment in housing
                without discrimination or harassment.
              </p>
              <p className="text-slate-600 leading-relaxed">
                This page walks through the 17 sections using the official guide. For a general method to read any
                lease, see <Link href="/resources/how-to-read-a-lease" className="text-indigo-600 hover:underline">how to read a lease</Link>;
                for what common lease clauses mean across Canada, see <Link href="/resources/lease-agreement-explained" className="text-indigo-600 hover:underline">lease agreement explained</Link>.
              </p>
            </section>

            {/* Sections walkthrough */}
            {sections.map((sec, i) => (
              <section
                key={i}
                className={`rounded-2xl border shadow-sm p-8 ${
                  sec.isImportant
                    ? "bg-amber-50 border-amber-200"
                    : "bg-white border-slate-100"
                }`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    sec.isImportant
                      ? "bg-amber-200 text-amber-900"
                      : "bg-slate-100 text-slate-600"
                  }`}>
                    {sec.number}
                  </span>
                  <h2 className={`text-xl font-bold ${sec.isImportant ? "text-amber-900" : "text-slate-900"}`}>
                    {sec.title}
                  </h2>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4 text-sm">{sec.content}</p>
                <div className={`rounded-xl p-4 text-sm flex items-start gap-2 ${
                  sec.isImportant
                    ? "bg-amber-100 text-amber-900"
                    : "bg-slate-50 text-slate-700"
                }`}>
                  <AlertTriangle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${sec.isImportant ? "text-amber-600" : "text-slate-400"}`} />
                  <p><span className="font-semibold">Practical tip: </span>{sec.tip}</p>
                </div>
              </section>
            ))}

            {/* Illegal clauses */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Which additional terms are void in Ontario?</h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                The official guide gives these examples of additional terms that are void and can&apos;t be enforced, even if you signed the lease:
              </p>
              <ul className="space-y-3">
                {illegalClauses.map((clause, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                    {clause}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-500 mt-5 leading-relaxed">
                If a term in section 15 tries to take away a right or responsibility under the Act, it isn&apos;t legally binding. Consider getting legal advice before agreeing to additional terms.
              </p>
            </section>

            {/* Disclaimer */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-start gap-3 text-sm text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <p>
                This guide is for educational purposes and does not constitute legal advice. For specific
                questions about your lease or a dispute with your landlord, consult a licensed lawyer,
                paralegal, or your local community legal clinic. See our{" "}
                <Link href="/disclaimer" className="underline">Legal Disclaimer</Link>.
              </p>
            </div>

            {/* FAQ */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
              <FAQAccordion items={faqs} />
            </section>

            {/* Related links */}
            <div className="text-sm text-slate-600">
              <p className="font-medium text-slate-900 mb-2">Related reading:</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/canada/ontario" className="text-indigo-600 hover:underline">
                  Ontario tenant rights overview
                </Link>
                <span className="text-slate-300">·</span>
                <Link href="/tools/rent-increase-calculator" className="text-indigo-600 hover:underline">
                  Ontario rent increase calculator
                </Link>
                <span className="text-slate-300">·</span>
                <Link href="/lease-clause/security-deposit" className="text-indigo-600 hover:underline">
                  Security deposit rules in Ontario
                </Link>
                <span className="text-slate-300">·</span>
                <Link href="/lease-clause/pets" className="text-indigo-600 hover:underline">
                  Pet clauses in Ontario leases
                </Link>
              </div>
            </div>
          </div>
          <ReviewedBy path="/resources/ontario-standard-lease-guide" />
                <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian and U.S. residential tenancy law" />
        </div>
      </main>

        <Footer />
      </div>
    </>
  );
}
