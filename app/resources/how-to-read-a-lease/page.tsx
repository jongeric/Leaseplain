import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookOpen, CheckCircle, ChevronRight, Upload, Clock } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import ArticleSchema from "@/components/ArticleSchema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { buildMetadata } from "@/lib/seo";
import ReviewedBy from "@/components/ReviewedBy";
import ReviewedByline from "@/components/ReviewedByline";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "How to Read a Lease Agreement – Step-by-Step Guide | LeasePlain",
  description: "How to read a residential lease in Canada in 8 steps: parties, term, rent, deposit, rules, repairs, ending the lease and added clauses, with what to check against your province's law.",
  path: "/resources/how-to-read-a-lease",
  keywords: ["how to read a lease", "lease agreement guide", "understanding lease clauses", "lease review steps", "residential lease explained"],
});

const steps = [
  {
    title: "Step 1: Are the parties and the rental unit described correctly?",
    content: "The first section identifies who the landlord and tenant are, and describes the rental unit. Verify every detail is correct: your full name, the full address (including unit number), and the landlord's name and contact information. Errors here can cause problems later.",
    checkpoints: [
      "Is your full legal name spelled correctly?",
      "Is the full property address correct, including unit number?",
      "Is the landlord's full name and contact info listed?",
    ],
  },
  {
    title: "Step 2: When does the lease start and end, and what happens after?",
    content: "This section sets when your lease starts and how long it runs. What happens at the end depends on your province: in Ontario, the official standard lease guide says you don't have to move out or sign a renewal when the term ends, and you can stay as a monthly tenant. In New Brunswick, the provincial government says a fixed-term lease ends automatically at the end of the agreed period. Check your province's rules before you rely on either.",
    checkpoints: [
      "Is the start date correct?",
      "Is the end date what you agreed on?",
      "What does your province say happens when the term ends?",
    ],
  },
  {
    title: "Step 3: What exactly will you pay, and when?",
    content: "Beyond the monthly amount, check: the due date, accepted payment methods, what happens if payment fails (NSF fees), and whether any utilities are included. Any fees buried in this section — parking, locker, appliance rental — should be itemized.",
    checkpoints: [
      "Is the rent amount exactly what was agreed?",
      "When is rent due, and is there a grace period?",
      "Are any utilities or services included in the rent?",
      "Is there a charge for a returned (NSF) payment, and how much?",
    ],
  },
  {
    title: "Step 4: Is the deposit within your province's limit?",
    content: "Deposit rules differ a lot by province, so compare the amount and type with your province's limit before you sign. In Ontario, for example, the standard lease guide says the law limits the rent deposit and key deposit and that a rent deposit can't be used as a damage deposit; in New Brunswick the maximum for most leases is one month's rent and the landlord must send it to the Tenant and Landlord Relations Office within 15 days. Our security deposit limits table covers every province.",
    checkpoints: [
      "What type of deposit is it (rent, damage, pet, key)?",
      "Is the amount within your province's limit?",
      "Does the lease say how and when it's returned?",
    ],
  },
  {
    title: "Step 5: What rules will you have to live by?",
    content: "This section covers guests, pets, smoking, alterations, and conduct. These are some of the most commonly disputed clauses. Know exactly what you are and are not permitted to do. Watch for vague language like 'excessive noise' without definition.",
    checkpoints: [
      "Are there pet restrictions — and do they apply to you?",
      "What are the rules around guests and occupants?",
      "Can you make any alterations? If so, what are the conditions?",
    ],
  },
  {
    title: "Step 6: Who is responsible for repairs?",
    content: "Identify who is responsible for what. Provincial tenancy laws put the duty to maintain the unit on the landlord, while tenants are responsible for damage they or their guests cause. In Ontario, for example, the standard lease's maintenance section can't be changed, and an additional term making the tenant pay for the landlord's repairs is void. Treat any clause shifting the landlord's repairs to you as a red flag.",
    checkpoints: [
      "Does the clause shift landlord maintenance duties to you?",
      "Who handles appliance maintenance?",
      "What is the process for submitting maintenance requests?",
    ],
  },
  {
    title: "Step 7: How can either side end the tenancy?",
    content: "Understand how either party can end the tenancy. Pay attention to notice periods, the form of notice required, and any early termination penalties. Notice periods are set by provincial law, so compare what the lease says with your province's rules.",
    checkpoints: [
      "What notice do you need to give to end the tenancy?",
      "Are there early termination penalties — and do they seem excessive?",
      "What grounds can the landlord use to terminate?",
    ],
  },
  {
    title: "Step 8: What has the landlord added at the end?",
    content: "Most leases end with additional terms added by the landlord. These are the riskiest section of any lease. Read each one carefully. In Ontario, any additional term that tries to take away a right or responsibility under the Residential Tenancies Act is void, and similar protections exist in other provinces — but you need to know a clause is there to push back on it.",
    checkpoints: [
      "Are there any prohibitions you weren't told about verbally?",
      "Do any clauses seem to remove your statutory rights?",
      "Is there anything here you don't understand?",
    ],
  },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Read a Lease Agreement",
  "description": "A step-by-step guide to reading and understanding a residential lease agreement before signing.",
  "step": [
    { "@type": "HowToStep", "position": 1, "name": "Check the parties and property details", "text": "Verify your full legal name, the landlord's name, and the exact address of the rental unit match what you were told." },
    { "@type": "HowToStep", "position": 2, "name": "Confirm the lease term and rent", "text": "Check whether the lease is fixed-term or month-to-month, and confirm the rent amount, due date, and accepted payment methods." },
    { "@type": "HowToStep", "position": 3, "name": "Review deposit and fee clauses", "text": "Find all clauses about security deposits, last month's rent, pet deposits, and any other upfront fees. Compare them to your province's legal limits." },
    { "@type": "HowToStep", "position": 4, "name": "Check maintenance and repair responsibilities", "text": "Identify who is responsible for repairs — many leases try to shift the landlord's legal repair obligation onto tenants, which is not enforceable." },
    { "@type": "HowToStep", "position": 5, "name": "Look for red flag clauses", "text": "Watch for clauses that waive your rights, give the landlord unlimited entry, allow rent increases 'at any time', or charge illegal fees." },
    { "@type": "HowToStep", "position": 6, "name": "Check the rules and schedule sections", "text": "Read any attached schedules or addenda carefully — these are where non-standard clauses are often buried." },
  ],
};

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", ".speakable-summary"],
  },
  "url": "https://leaseplain.com/resources/how-to-read-a-lease",
};

export default function HowToReadALeasePage() {
  return (
    <>
      <ArticleSchema
        headline="How to Read a Lease Agreement: A Step-by-Step Guide"
        description="Learn how to read a residential lease agreement. A step-by-step guide covering each section, what to look for, and the questions to ask before signing."
        url="https://leaseplain.com/resources/how-to-read-a-lease"
        datePublished="2026-05-06"
        dateModified="2026-12-26"
        keywords={["how to read a lease", "lease agreement guide", "understanding lease clauses", "lease review steps", "residential lease explained"]}
      />
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Resources", href: "https://leaseplain.com/resources" },
        { name: "How to Read a Lease", href: "https://leaseplain.com/resources/how-to-read-a-lease" },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema).replace(/</g, "\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema).replace(/</g, "\u003c") }} />
      <div className="flex flex-col min-h-full">
      <Navbar />

      <main id="main-content">
        <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
              <Link href="/resources" className="hover:underline">Resources</Link>
              <ChevronRight className="w-3 h-3" aria-hidden="true" />
              <span>How to Read a Lease</span>
            </nav>
            <div className="flex items-center gap-3 mb-5">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-100">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                Guide
              </div>
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <Clock className="w-3 h-3" aria-hidden="true" />
                8 min read
              </span>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              How to Read a Lease Agreement: A Step-by-Step Guide
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">
              Read a lease in order: confirm who and what it covers, the term, the rent and deposit, the rules, repairs and how it ends, then read every added clause, checking each against your province&apos;s tenancy law. A clause that takes away a right under that law generally can&apos;t be enforced, even if you signed it.
            </p>
          </div>
        </section>

        <section className="py-14 px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl">
                <p className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-2">Quick Answer</p>
                <p className="text-sm text-blue-900 leading-relaxed">To read a lease: check parties and property details → verify rent and term → review deposit amounts against provincial limits → look for illegal clauses → read all schedules. Any clause that violates your province&apos;s Residential Tenancies Act is unenforceable even if you signed it.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 leading-relaxed">
                <p className="font-semibold text-slate-900 mb-1">Which guide do you need?</p>
                This page is the step-by-step method for reading any lease. For what each common clause means, see{" "}
                <Link href="/resources/lease-agreement-explained" className="text-blue-600 hover:underline">lease agreement explained</Link>. Renting in Ontario? Your lease
                should be on the government form: see the{" "}
                <Link href="/resources/ontario-standard-lease-guide" className="text-blue-600 hover:underline">Ontario standard lease guide</Link>. New to leases? Start with{" "}
                <Link href="/resources/what-is-a-lease-agreement" className="text-blue-600 hover:underline">what a lease agreement is</Link>, and check deposits in the{" "}
                <Link href="/security-deposit-limits-canada" className="text-blue-600 hover:underline">security deposit limits by province</Link> table.
              </div>
              <p className="text-slate-700 leading-relaxed">
                Before you start reading, set aside at least 30–60 minutes. Read the entire lease
                — not just the highlighted parts your landlord points to. If something is unclear,
                note it. If something seems wrong, flag it. Never sign under pressure to decide
                immediately.
              </p>

              {steps.map((step, i) => (
                <div key={step.title}>
                  <div className="flex items-start gap-4 mb-4">
                    <span className="w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <h2 className="text-xl font-bold text-slate-900 leading-snug pt-0.5">{step.title}</h2>
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-4 ml-12">{step.content}</p>
                  <div className="ml-12 bg-slate-50 border border-slate-100 rounded-xl p-4">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">Checkpoints</p>
                    <ul className="flex flex-col gap-2">
                      {step.checkpoints.map((cp) => (
                        <li key={cp} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                          {cp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-2">After You&apos;ve Read It</h3>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Once you&apos;ve read the full lease, make a list of anything unclear, anything that
                  concerns you, or anything that differs from what you were told verbally. Put those
                  questions in writing to your landlord before signing. If the landlord cannot explain
                  a clause satisfactorily, consider getting legal advice before you proceed.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                <FAQAccordion items={[
                  { q: "What are the main sections of a Canadian lease?", a: "Most leases include: parties and property description, lease term and rent amount, deposit terms, rules (pets, guests, smoking), maintenance obligations, termination and notice procedures, and any schedules or addenda for additional rules." },
                  { q: "What lease language is a red flag?", a: "Watch for: waiver-of-rights clauses, blanket liability for all damage, landlord entry without notice, penalties for breaking the lease beyond actual losses, automatic rent increases without proper notice, and fees for things beyond rent and legal deposits." },
                  { q: "What does 'joint and several liability' mean in a lease?", a: "'Joint and several' means each co-tenant is individually responsible for the entire rent amount. If one roommate doesn't pay, the landlord can pursue any or all remaining tenants for the full amount — not just their share." },
                  { q: "What is an addendum or schedule in a lease?", a: "An addendum is an attachment to the main lease containing additional rules (e.g., pet policy, parking rules, condo rules). Addenda are legally binding if properly incorporated into the lease — read them as carefully as the main document." },
                  { q: "Can I use LeasePlain to help me understand my lease?", a: "Yes. Paste your lease text or upload a PDF and LeasePlain will explain the key terms, flag unusual or potentially illegal clauses, and give you specific questions to ask and negotiation suggestions." }
                ]} />
              </div>
            </div>

            <aside className="flex flex-col gap-5">
              <div className="bg-blue-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Let AI read your lease first</h3>
                <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                  Upload your lease and get a plain-English breakdown in under a minute. A great
                  first step before reading every page yourself.
                </p>
                <Link
                  href="/upload"
                  className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Analyze My Lease
                </Link>
                <p className="text-xs text-blue-200 mt-3 text-center">Not legal advice</p>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Guides</h3>
                <ul className="flex flex-col gap-2">
                  {[
                    { label: "Lease Red Flags", href: "/resources/lease-red-flags" },
                    { label: "What to Check Before Signing", href: "/resources/check-before-signing-lease" },
                    { label: "Lease Agreement Explained", href: "/resources/lease-agreement-explained" },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                        <ChevronRight className="w-3 h-3" aria-hidden="true" />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>
        <ReviewedBy path="/resources/how-to-read-a-lease" />
              <div className="max-w-4xl mx-auto px-4 pb-10">
          <ReviewedByline updated="December 2026" jurisdiction="Canadian and U.S. residential tenancy law" />
        </div>
      </main>

      <Footer />
    </div>
    </>
  );
}
