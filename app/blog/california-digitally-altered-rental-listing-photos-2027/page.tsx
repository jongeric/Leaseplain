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
  "title": "California Rental Listing Photos 2027: AI and Edited Image Rules | LeasePlain",
  "description": "Starting January 1, 2027, California rental ads must disclose AI-generated and digitally altered images. Learn what renters can ask to see before signing.",
  "path": "/blog/california-digitally-altered-rental-listing-photos-2027",
  "ogDescription": "Starting January 1, 2027, California rental advertisements must disclose digitally altered and AI-generated images and, in most cases, provide access to the original photo.",
  "type": "article",
  "publishedTime": "2026-12-31T00:00:00Z",
  "modifiedTime": "2026-12-31T00:00:00Z",
  "image": "/blog/california-digitally-altered-rental-listing-photos-2027/opengraph-image.png",
  "keywords": [
    "california rental listings ai photos",
    "california ab 2025",
    "digitally altered rental images california",
    "california civil code 1940.11"
  ]
});

const faqItems = [
  {
    "q": "When does California's law on edited rental listing photos take effect?",
    "a": "January 1, 2027. AB 2025 adds section 1940.11 to the California Civil Code."
  },
  {
    "q": "Can California landlords use AI-generated images in rental ads?",
    "a": "Yes, but starting January 1, 2027, the advertisement must include a reasonably conspicuous disclosure on or next to the image saying that it has been altered."
  },
  {
    "q": "Does changing the brightness of a rental photo require disclosure?",
    "a": "Not if only common adjustments, such as lighting, exposure, white balance, or cropping, are made and they don't change the representation of the property."
  },
  {
    "q": "Does a virtual staging photo require the original picture?",
    "a": "Generally, yes. If an existing photo was edited to add furniture, the ad must include the original or a publicly accessible link or QR code to it, along with the required disclosure."
  }
];

export default function Page() {
  return (
    <>
      <ArticleSchema
        headline={"California Rental Listing Photos 2027: AI and Edited Image Rules"}
        description={"Starting January 1, 2027, California rental ads must disclose AI-generated and digitally altered images. Learn what renters can ask to see before signing."}
        url="https://leaseplain.com/blog/california-digitally-altered-rental-listing-photos-2027"
        datePublished="2026-12-31"
        dateModified="2026-12-31"
        keywords={["california rental listings ai photos","california ab 2025","digitally altered rental images california"]}
      />
      <BreadcrumbSchema items={[{"name":"Home","href":"https://leaseplain.com"},{"name":"Blog","href":"https://leaseplain.com/blog"},{"name":"California Rental Listing Photos 2027","href":"https://leaseplain.com/blog/california-digitally-altered-rental-listing-photos-2027"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://leaseplain.com/blog/california-digitally-altered-rental-listing-photos-2027",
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
                <span>California Rental Listing Photos 2027</span>
</nav>
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
                  <Tag className="w-3 h-3" aria-hidden="true" />United States</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  December 31, 2026
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  5 min read
                </span>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
California Rental Listing Photos 2027: AI and Edited Image Rules
</h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed speakable-summary">A bright, spacious listing photo doesn't always show the apartment you'll actually move into. Starting <strong>January 1, 2027</strong>, California Assembly Bill 2025 adds <a href="https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB2025" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Civil Code section 1940.11</a>, requiring disclosures when rental advertisements use digitally altered images. The governor approved the bill on September 27, 2026. As a non-urgency law from a regular session, it takes effect on the following January 1 under <a href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&amp;sectionNum=9600." className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Government Code section 9600</a>.</p>
            </div>
          </section>

          <section className="py-14 px-4">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <KeyTakeaways items={["<strong>New rules on January 1, 2027:</strong> California rental ads and promotional materials must disclose digitally altered images.","<strong>Originals must be available:</strong> if an existing captured image was edited, the ad must include the original or a public link or QR code to it.","<strong>Fully AI-generated images still need a disclosure:</strong> they don't require an original image if no capture device was used to create them."]} />
                <ContextCta variant="lease-check" ctaId="blog_california_digitally_altered_rental_listing_photos_2027_after_takeaways" />
                <ReviewedByline updated="December 2026" jurisdiction={"California Civil Code section 1940.11"} />
                <TableOfContents />

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Which Rental Images Count as Digitally Altered?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The new law applies to a person who includes a digitally altered image in an advertisement or other promotional material for the rental of real property. It covers two types of images:</p>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Fully AI-generated images:</strong> an image created entirely through artificial intelligence software by or at the direction of a person.</li>
  <li><strong>Edited existing images:</strong> an image changed with photo editing software or AI to add, remove, or change elements.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3">Examples named in the law include fixtures, furniture, appliances, flooring, walls, paint color, landscaping, the building's facade, and floor plans. It also covers things outside or visible from the property, such as streetlights, utility poles, views through windows, and neighboring properties.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Which Edits Don't Need a Disclosure?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Common photo adjustments are excluded if they don't change how the property is represented. These include changes to lighting, sharpening, white balance, color correction, angle, straightening, cropping, and exposure.</p>
  <p className="text-slate-700 leading-relaxed mb-3">For example, brightening a dark kitchen photo generally wouldn't require a disclosure. Removing a water stain from the same kitchen ceiling, or digitally adding new countertops, would generally require one.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What Must the Rental Ad Show?</h2>
  <p className="text-slate-700 leading-relaxed mb-3">The disclosure must say that the image has been altered. It must be <strong>reasonably conspicuous</strong> and located <strong>on or next to the image</strong>.</p>
  <p className="text-slate-700 leading-relaxed mb-3">The advertisement must also include the unaltered version of each edited image. The advertiser can do this by adding a link, URL, or QR code to a <strong>publicly accessible</strong> website that includes and clearly identifies the original image. If it uses a link or QR code, the disclosure must explain that the unaltered images can be accessed that way.</p>
  <p className="text-slate-700 leading-relaxed mb-3">There's an exception to providing an original: it doesn't apply to an image, architectural rendering, or artistic rendering that wasn't originally created using a capture device. A fully AI-generated rendering still needs the disclosure, but there's no original camera image to show.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Earlier Rules and Existing False Advertising Laws</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Before AB 2025, Business and Professions Code section 10140.8 required real estate licensees to disclose altered images in advertisements for the sale of real property, a definition that included leases longer than one year. AB 2025 removes leases longer than one year from that sales provision, bringing rental advertising under the new Civil Code rule.</p>
  <p className="text-slate-700 leading-relaxed mb-3">If a licensed real estate professional violates the new section, the violation is also treated as a violation of their licensing law. The new section doesn't change or limit other laws about false or misleading advertising.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">What to Do If a Listing Photo Looks Misleading</h2>
  <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li><strong>Save the listing.</strong> Take dated screenshots showing the photos, disclosures, address, rent, and the name of the person advertising it. Save the listing URL too.</li>
  <li><strong>Look for the original.</strong> Follow any link or QR code and compare the original with the edited version.</li>
  <li><strong>Ask in writing.</strong> If a disclosure or original is missing, ask the landlord or agent to send unaltered photos and confirm whether the images show the exact unit available.</li>
  <li><strong>View the actual unit if possible.</strong> If you can't visit in person, ask for a live video walkthrough. Compare the unit number, appliances, windows, and finishes.</li>
  <li><strong>Put promises in the lease.</strong> If the landlord says furniture, appliances, or planned renovations will be included or completed, get that commitment written into the lease before paying.</li>
  <li><strong>Document move-in condition.</strong> Take your own photos and send the landlord a written record of any differences.</li>
  </ol>
  <p className="text-slate-700 leading-relaxed mb-3">If a real estate licensee posted a misleading image, you can contact the California Department of Real Estate. Its <a href="https://dre.ca.gov/Consumers/ComplaintResolutionProgram.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Complaint Resolution Program</a> helps consumers try to resolve some disputes and concerns involving licensees.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Red Flags Before You Sign</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>The listing refuses or avoids requests for original photos or a walkthrough of the specific unit.</li>
  <li>The disclosure is hidden far from the image, or the link to the original doesn't work or requires a login.</li>
  <li>The ad shows furniture or appliances, but the lease doesn't say whether they'll be provided.</li>
  <li>A rendering of a new building is presented without a clear explanation of what stage construction is in.</li>
  <li>The person advertising the unit pressures you to pay before seeing it or won't provide a consistent address.</li>
  <li>The lease says you accept the unit "as is," but it doesn't match the condition shown or promised in the listing.</li>
  </ul>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">Pre-Signing Checklist</h2>
  <ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
  <li>Compare each important listing photo with the actual unit.</li>
  <li>Confirm which appliances, fixtures, and furniture are included.</li>
  <li>Check that the lease identifies the correct unit.</li>
  <li>Add any promised repairs or upgrades, with completion dates, to the lease.</li>
  <li>Keep copies of the listing and all messages with your signed lease.</li>
  </ul>
  <p className="text-slate-700 leading-relaxed mb-3"><Link href="/upload" className="text-blue-600 hover:underline">LeasePlain's free lease review</Link> can help you find clauses about what's included with the unit and whether the lease limits what you can rely on from earlier promises.</p>
</div>

<div>
  <h2 className="text-2xl font-bold text-slate-900 mb-3">When to Talk to a Tenant Attorney</h2>
  <p className="text-slate-700 leading-relaxed mb-3">Consider speaking with a tenant attorney or legal aid before signing if the landlord won't clarify a major difference between the listing and the unit. Get advice promptly if you've already paid or moved in and the apartment is substantially different from what was advertised, or if you're being asked to give up claims related to the listing.</p>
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
                    href="/for-attorneys"
                    className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 transition-colors"
                  >
                    Join the U.S. Attorney Directory
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">Official Sources</h2>
<ul className="list-disc list-inside space-y-2 text-slate-700 leading-relaxed mb-3">
<li><a href="https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB2025" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">California Legislature: AB 2025 (2025–2026), digitally altered images in rental advertising</a></li>
<li><a href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&amp;sectionNum=9600." className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">California Legislature: Government Code section 9600</a></li>
<li><a href="https://dre.ca.gov/Consumers/ComplaintResolutionProgram.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">California Department of Real Estate: Complaint Resolution Program</a></li>
</ul>
<p className="text-slate-700 leading-relaxed mb-3">This article provides general educational information as of December 31, 2026. It is not legal advice.</p>
</div>

                <ContextCta variant="lease-check" ctaId="blog_california_digitally_altered_rental_listing_photos_2027_before_faq" />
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
                    { [{"label":"Renting in California","href":"/united-states/california"},{"label":"California Security Deposit Rules","href":"/blog/california-security-deposit-rules"},{"label":"Lease Red Flags to Watch For","href":"/blog/lease-red-flags-to-watch-for"},{"label":"Lease Clause Checker","href":"/tools/clause-checker"}] .map((l) => (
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
          <ReviewedBy path="/blog/california-digitally-altered-rental-listing-photos-2027" />
        </main>
        <Footer />
      </div>
    </>
  );
}
