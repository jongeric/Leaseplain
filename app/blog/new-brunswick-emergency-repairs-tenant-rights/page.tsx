import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronRight, Tag, Calendar, Clock } from "lucide-react";
import ReviewedByline from "@/components/ReviewedByline";
import ReviewedBy from "@/components/ReviewedBy";
import TableOfContents from "@/components/TableOfContents";
import ReadingProgress from "@/components/ReadingProgress";
import FAQAccordion from "@/components/FAQAccordion";
import ArticleSchema from "@/components/ArticleSchema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import KeyTakeaways from "@/components/KeyTakeaways";
import { buildMetadata } from "@/lib/seo";
import ContextCta from "@/components/ContextCta";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  "title": "New Brunswick Emergency Repairs: What Tenants Can Do | LeasePlain",
  "description": "New Brunswick landlords must make emergency repairs without delay. Learn what counts as an emergency, when landlords can enter, and how to get help.",
  "path": "/blog/new-brunswick-emergency-repairs-tenant-rights",
  "ogDescription": "What counts as an emergency repair in a New Brunswick rental, how quickly landlords must act, when they can enter to make repairs, and how to contact the Tenant and Landlord Relations Office.",
  "type": "article",
  "publishedTime": "2026-12-30T00:00:00Z",
  "modifiedTime": "2026-12-30T00:00:00Z",
  "image": "/blog/new-brunswick-emergency-repairs-tenant-rights/opengraph-image.png",
  "keywords": [
    "new brunswick emergency repairs tenant",
    "new brunswick landlord won't make repairs",
    "tenant and landlord relations office new brunswick",
    "no heat rental new brunswick",
    "new brunswick repair entry notice"
  ]
});

const faqItems = [
  {
    "q": "How quickly must a New Brunswick landlord fix no heat?",
    "a": "New Brunswick says landlords must make emergency repairs without delay. Problems with the primary heating system are listed as emergencies."
  },
  {
    "q": "Can a New Brunswick landlord enter without notice for repairs?",
    "a": "Yes, in an emergency. A landlord may also enter without notice within two working days after receiving a tenant's written repair request. After that, at least 24 hours' written notice is required."
  },
  {
    "q": "How long should I give my landlord to fix a non-urgent problem?",
    "a": "For non-urgent matters, the written complaint must give the landlord at least seven days to resolve the problem before you apply for assistance."
  },
  {
    "q": "Who do New Brunswick tenants contact about repairs?",
    "a": "Contact the Tenant and Landlord Relations Office at 1-888-762-8600."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"New Brunswick Emergency Repairs: What Tenants Can Do"}
        description={"New Brunswick landlords must make emergency repairs without delay. Learn what counts as an emergency, when landlords can enter, and how to get help."}
        url="https://leaseplain.com/blog/new-brunswick-emergency-repairs-tenant-rights"
        datePublished="2026-12-30"
        dateModified="2026-12-30"
        keywords={["new brunswick emergency repairs tenant", "new brunswick landlord won't make repairs", "tenant and landlord relations office new brunswick"]}
      />
      <BreadcrumbSchema items={[{"name": "Home", "href": "https://leaseplain.com"}, {"name": "Blog", "href": "https://leaseplain.com/blog"}, {"name": "New Brunswick Emergency Repairs: What Tenants Can Do", "href": "https://leaseplain.com/blog/new-brunswick-emergency-repairs-tenant-rights"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/new-brunswick-emergency-repairs-tenant-rights",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] },
          }).replace(/</g, "\u003c"),
        }}
      />
      <div className="flex flex-col min-h-full">
        <Navbar />
        <ReadingProgress />
        <main id="main-content">
          <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-4">
                <Link href="/" className="hover:underline">Home</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <Link href="/blog" className="hover:underline">Blog</Link>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                <span>New Brunswick Emergency Repairs: What Tenants Can Do</span>
</nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />Canada</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 30, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  6 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
New Brunswick Emergency Repairs: What Tenants Can Do
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">When a furnace stops working during a New Brunswick winter, you need to know who to call and how long you should wait. New Brunswick requires landlords to make emergency repairs without delay. For less urgent repairs, there's a separate written complaint process through the Tenant and Landlord Relations Office.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>Emergencies can't wait:</strong> landlords must make emergency repairs without delay, including repairs needed to keep heat, water, and electricity working.", "<strong>Call for help:</strong> the Tenant and Landlord Relations Office can be reached at 1-888-762-8600.", "<strong>Entry rules differ:</strong> the notice a landlord must give depends on whether the repair is an emergency, tenant-requested, or routine.", "<strong>Non-urgent problems:</strong> give the landlord a written complaint and at least seven days to resolve the problem.", "<strong>Act quickly after a decision:</strong> the province describes a seven-day period to seek court review."]} />
                <ContextCta variant="lease-check" province="NB" ctaId="blog_new_brunswick_emergency_repairs_tenant_rights_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction={"New Brunswick Residential Tenancies Act and Tenant and Landlord Relations Office guidance"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Counts as an Emergency Repair in New Brunswick?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The Government of New Brunswick's <a href="https://www.gnb.ca/en/topic/family-home-community/renting/emergencies.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">emergencies and repairs guidance</a> says emergency repairs are the work required to ensure a tenant has heat, water, and electrical services. Examples of emergencies listed by the province include:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Fire or flooding</li>
  <li>Active destruction of the premises</li>
  <li>Major leaks in pipes or the roof</li>
  <li>Disconnected, damaged, or blocked water pipes, sewer pipes, or plumbing fixtures</li>
  <li>Disconnection of, or problems with, the primary heating system or electrical system</li>
  <li>Damaged or defective locks, or a lock change by the landlord that wasn't authorized</li>
  <li>A threat of eviction on the same day or the next day, especially when children are involved</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">The last item isn't a repair, but the province still treats it as an emergency. If someone is locking you out or trying to remove you immediately, contact the Tenant and Landlord Relations Office right away.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Who Is Responsible for Repairs and Maintenance?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">New Brunswick's <a href="https://www.gnb.ca/en/topic/family-home-community/renting/renters.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">rights and responsibilities for renters</a>, under the Residential Tenancies Act, give tenants the right to a unit that is safe, clean, and fit to live in, and to have requested maintenance and repairs completed within a reasonable time. Tenants are also protected from a deliberate interruption of heat, water, or electric power, except in an emergency.</p>
  <div className="overflow-x-auto border border-slate-200 rounded-xl mb-3">
  <table className="w-full text-sm text-left">
  <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
  <tr><th className="py-3 px-4">Responsible party</th><th className="py-3 px-4">Duties</th></tr>
  </thead>
  <tbody className="divide-y divide-slate-100 text-slate-700">
  <tr><td className="py-3 px-4 font-medium">Landlord</td><td className="py-3 px-4">Maintain the rental unit in good repair and fit to live in; keep common areas clean and safe; comply with health, safety, housing, and building standards</td></tr>
  <tr><td className="py-3 px-4 font-medium">Tenant</td><td className="py-3 px-4">Keep the unit and the landlord's items reasonably clean; repair damage caused by the tenant or the tenant's guests within a reasonable time</td></tr>
  </tbody>
  </table>
  </div>
  <p className="text-slate-700 leading-relaxed mb-3">You aren't responsible for <strong>reasonable wear and tear</strong>, meaning the natural wear that happens when a unit is used normally. For more examples, see our guide to <Link href="/blog/normal-wear-and-tear-vs-damage-canada" className="text-blue-600 hover:underline">normal wear and tear versus damage in Canada</Link>.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do During a Rental Emergency</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Get to safety first.</strong> If there's a fire or immediate danger to anyone, leave the area and call emergency services.</li>
  <li><strong>Contact your landlord immediately.</strong> Call the number or after-hours line in your lease. Describe the problem, when it started, and whether you still have heat, water, or electricity.</li>
  <li><strong>Follow up in writing.</strong> Send a text or email confirming the time and what you reported.</li>
  <li><strong>Collect evidence if it's safe.</strong> Take photos or videos, and write down the names of anyone who witnessed the problem.</li>
  <li><strong>Contact the province if the problem isn't being addressed.</strong> The Tenant and Landlord Relations Office is available at <strong>1-888-762-8600</strong>.</li>
  </ol>
  <p className="text-slate-700 leading-relaxed mb-3">A Residential Tenancies Officer may work with other organizations, such as NB Power, the fire marshal, or police, to resolve an emergency quickly. The office lists regular contact hours of Monday to Friday, 8:30 a.m. to 4 p.m., excluding holidays, so don't rely only on office hours if you're in immediate danger.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Keep paying your rent on time while the dispute is open. New Brunswick lists paying rent on time as a tenant responsibility. If you're considering any change to your rent payments, get legal advice first.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When Can a New Brunswick Landlord Enter to Make Repairs?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">A landlord can enter without notice in an emergency. Otherwise, entry for repairs and maintenance is generally limited to <strong>8 a.m. to 8 p.m., excluding Sundays and holidays</strong>, unless the tenant requests the visit.</p>
  <div className="overflow-x-auto border border-slate-200 rounded-xl mb-3">
  <table className="w-full text-sm text-left">
  <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
  <tr><th className="py-3 px-4">Type of entry</th><th className="py-3 px-4">Notice required</th></tr>
  </thead>
  <tbody className="divide-y divide-slate-100 text-slate-700">
  <tr><td className="py-3 px-4 font-medium">Emergency</td><td className="py-3 px-4">The landlord may enter without notice</td></tr>
  <tr><td className="py-3 px-4 font-medium">Tenant asked in writing for repairs</td><td className="py-3 px-4">The landlord may enter without notice within two working days after receiving the request</td></tr>
  <tr><td className="py-3 px-4 font-medium">Requested repairs not completed within those two working days</td><td className="py-3 px-4">At least 24 hours' written notice</td></tr>
  <tr><td className="py-3 px-4 font-medium">Routine maintenance or normal repairs</td><td className="py-3 px-4">At least seven days' written notice</td></tr>
  </tbody>
  </table>
  </div>
  <p className="text-slate-700 leading-relaxed mb-3">This means a written repair request also affects when your landlord can enter during the next two working days. If you have pets or need privacy at certain times, mention that in your request and suggest times when someone can come in.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">How to Resolve a Non-Urgent Repair Problem</h2>
  <p className="text-slate-700 leading-relaxed mb-3">For a dripping faucet, a slow repair, or another problem that isn't an emergency, the province's <a href="https://www.gnb.ca/en/topic/family-home-community/renting/solve-problem.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">dispute process</a> sets out these steps:</p>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Talk to your landlord.</strong> Explain the problem and try to agree on when it will be fixed.</li>
  <li><strong>Make a written complaint.</strong> Include the date, the rental address, and a description of the problem. You can write your own letter, printed or handwritten, or use the province's Notice of Complaint form. Give the landlord at least <strong>seven days</strong> to resolve a non-urgent issue.</li>
  <li><strong>Apply for assistance.</strong> If the landlord doesn't address it by the date in your notice, submit a Tenant Application for Assistance online, by email, fax, or mail, or through a Service New Brunswick service centre.</li>
  <li><strong>Take part in mediation.</strong> The Tenant and Landlord Relations Office will try to help both sides reach a solution.</li>
  <li><strong>Wait for a decision if mediation fails.</strong> A Residential Tenancies Officer makes the decision if you can't agree.</li>
  </ol>
  <p className="text-slate-700 leading-relaxed mb-3">The province says you'll receive confirmation within one business day after it receives your application, along with a case number. Urgent cases are handled first.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Keep copies of the complaint and all related emails, texts, and letters. A simple sample complaint could read:</p>
  <p className="text-slate-700 leading-relaxed mb-3 border-l-4 border-slate-200 pl-4 italic">December 30, 2026. [Rental address]. The kitchen faucet has been leaking since December 27. I told you by phone on December 28. Please complete the repair by January 7, 2027, and let me know when you will attend. Photos are attached.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Adjust the dates when you use it, and make sure the landlord actually receives the complaint in time to have at least seven full days.</p>
  <p className="text-slate-700 leading-relaxed mb-3">### If you disagree with the decision</p>
  <p className="text-slate-700 leading-relaxed mb-3">New Brunswick says a landlord or tenant may, <strong>within seven days after being notified</strong> of a decision or order, contact the Court of King's Bench of New Brunswick to review and set it aside on the ground that it was made without jurisdiction or based on an error of law. Because that period is short, get legal advice as soon as you receive a decision you want to challenge.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags to Check Before Signing</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>The landlord won't fix or explain a heating problem, water stain, or broken lock you noticed during the viewing.</li>
  <li>The lease tries to make you responsible for all repairs, including normal wear and tear.</li>
  <li>There's no after-hours contact for heating, plumbing, or electrical emergencies.</li>
  <li>You haven't received a copy of the signed lease. Tenants have a right to a copy.</li>
  <li>The lease doesn't say who pays for heating or other utilities.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">Walk through the unit with your landlord before moving in and photograph existing damage. Our <Link href="/blog/move-in-inspection-report-canada" className="text-blue-600 hover:underline">move-in inspection guide</Link> explains what to record.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Checklist</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Save your landlord's regular and emergency contact numbers.</li>
  <li>Find out how your unit is heated and who is responsible for the heating bill.</li>
  <li>Report emergencies by phone and confirm them in writing.</li>
  <li>Keep a dated record of problems, photos, and responses.</li>
  <li>Use a dated written complaint for non-urgent repairs.</li>
  <li>Contact the Tenant and Landlord Relations Office if repairs aren't completed.</li>
  <li>Review repair clauses with <Link href="/upload" className="text-blue-600 hover:underline">LeasePlain's free lease review</Link> before signing.</li>
  </ol>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Lawyer or Paralegal</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Consider speaking with a tenant lawyer, a licensed paralegal, or a legal clinic if you've lost heat, water, or electricity and the problem continues, your landlord threatens to evict or lock you out after a repair complaint, you've suffered losses from an unrepaired problem, or you want to challenge a Residential Tenancies Officer's decision.</p>
  <p className="text-slate-700 leading-relaxed mb-3">Find help through LeasePlain's <Link href="/tenant-lawyer" className="text-blue-600 hover:underline">tenant lawyer directory</Link>. This guide is general information, not legal advice.</p>
</div>

<div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Help Renters Through the LeasePlain Directory</h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    Canadian tenant lawyers and licensed paralegals can join our{" "}
                    <Link href="/for-lawyers" className="text-blue-600 hover:underline">Canadian lawyer directory</Link>.
                    U.S. tenant attorneys can join our{" "}
                    <Link href="/for-attorneys" className="text-blue-600 hover:underline">U.S. attorney directory</Link>{" "}
                    to connect with renters looking for legal help.
                  </p>
                  <Link
                    href="/for-lawyers"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Join the Canadian Lawyer Directory
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Official Sources</h2>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
<li><a href="https://www.gnb.ca/en/topic/family-home-community/renting/emergencies.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Government of New Brunswick: Emergencies and repairs</a></li>
<li><a href="https://www.gnb.ca/en/topic/family-home-community/renting/renters.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Government of New Brunswick: Rights and responsibilities of renters</a></li>
<li><a href="https://www.gnb.ca/en/topic/family-home-community/renting/solve-problem.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Government of New Brunswick: Solve a problem</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of December 30, 2026. It is not legal advice.</p>
</div>

                <ContextCta variant="lease-check" province="QC" ctaId="blog_new_brunswick_emergency_repairs_tenant_rights_before_faq" />
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <FAQAccordion items={faqItems} />
                </div>
              </div>

              <aside className="flex flex-col gap-5">
                <div className="bg-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Check your lease before you sign</h3>
                  <p className="text-blue-100 text-sm mb-5 leading-relaxed">
                    Upload your PDF or paste a clause to flag fees, restrictions, and lease terms in seconds.
                  </p>
                  <Link
                    href="/upload"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm w-full justify-center"
                  >
                    Free Lease Review
                  </Link>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-3 text-sm">Related Guides</h3>
                  <ul className="flex flex-col gap-2">
                    { [{"label": "New Brunswick Notice to End Tenancy", "href": "/blog/new-brunswick-notice-to-end-tenancy"}, {"label": "New Brunswick Security Deposit Rules", "href": "/blog/new-brunswick-security-deposit-rules"}, {"label": "Heat Requirements in Canadian Rentals", "href": "/blog/landlord-must-provide-heat-canada"}, {"label": "Renting in New Brunswick", "href": "/canada/new-brunswick"}].map((l) => (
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
          <ReviewedBy path="/blog/new-brunswick-emergency-repairs-tenant-rights" />
        </main>
        <Footer />
      </div>
    </>
  );
}
