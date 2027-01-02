import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { buildMetadata } from "@/lib/seo";

import BreadcrumbNav from "@/components/BreadcrumbNav";
export const dynamic = "force-static";

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://leaseplain.com/privacy",
  "name": "Privacy Policy | LeasePlain",
  "description": "LeasePlain's privacy policy — how we handle your data, your lease documents, and your personal information.",
  "url": "https://leaseplain.com/privacy",
};

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | LeasePlain",
  description: "LeasePlain's privacy policy — how we handle your data, your lease documents, and your personal information.",
  path: "/privacy",
});

const lastUpdated = "January 2, 2027";

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\u003c") }} />
      <Navbar />

      <main id="main-content">
        <section className="bg-slate-50 border-b border-slate-100 py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <BreadcrumbNav className="mb-4" items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
            <h1 className="text-4xl font-bold text-slate-900 mb-3">Privacy Policy</h1>
            <p className="text-sm text-slate-400">Last updated: {lastUpdated}</p>
          </div>
        </section>

        <section className="py-14 px-4 bg-white">
          <div className="max-w-3xl mx-auto space-y-10 text-sm text-slate-700 leading-relaxed">

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">1. Who We Are</h2>
              <p>
                LeasePlain (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates the website leaseplain.com and the lease
                analysis service available through it. We are committed to protecting your personal
                information and being transparent about how we use it.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">2. Information We Collect</h2>
              <p className="mb-3"><strong>Account information:</strong> When you create an account, we collect your email address and a password (stored as a secure hash). We do not collect your name unless you provide it.</p>
              <p className="mb-3"><strong>Lease content:</strong> When you submit a lease for analysis, it is sent to our servers and to our AI provider (see section 5) to generate your report. If you paste lease text, or upload a text-based PDF that your browser converts to text, we save that text in our database together with the report. If a PDF is sent as a file, we save the file name and the report in our database, and the PDF file itself may be kept in our file storage.</p>
              <p className="mb-3"><strong>Analysis reports:</strong> We save each generated report so it can be opened from its link. If you are signed in, the report is also linked to your account history. To ask us to delete your reports or lease content, contact us (see section 6).</p>
              <p><strong>Usage data:</strong> We collect basic usage information (pages visited, features used, error logs) for product improvement. This data is not linked to your lease content.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">3. How We Use Your Information</h2>
              <ul className="list-disc list-inside space-y-2 text-slate-700">
                <li>To provide the lease analysis service</li>
                <li>To maintain your account and report history</li>
                <li>To improve our product through aggregated, anonymized usage data</li>
                <li>To respond to support requests</li>
              </ul>
              <p className="mt-3">We do not sell your personal information. We do not use your lease documents to train AI models.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">4. Lease Document Privacy</h2>
              <p className="mb-3">
                Your lease document is handled with care. When you upload a lease:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-700">
                <li>The document is transmitted using encrypted HTTPS.</li>
                <li>Your lease text is sent to our AI provider, Cloudflare Workers AI, to generate your analysis report.</li>
                <li>The lease text and the report are saved in our database; a PDF sent as a file may be kept in our file storage.</li>
                <li>We do not sell your lease or share it with third parties other than the service providers listed in section 5.</li>
                <li>We do not use your lease to train machine learning models.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">5. Third-Party Services</h2>
              <p className="mb-3">We use the following third-party services:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-700">
                <li><strong>Cloudflare (Cloudflare Workers AI):</strong> Our AI analysis is powered by Cloudflare Workers AI. Lease text is sent to Cloudflare Workers AI to generate your report. If this service is unavailable, we use a rule-based analysis instead.</li>
                <li><strong>Google Tag Manager / Analytics:</strong> Aggregated, anonymized traffic and usage analytics.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">6. Your Rights</h2>
              <p className="mb-3">Depending on your jurisdiction, you may have rights including:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-700">
                <li>The right to access your personal information</li>
                <li>The right to delete your account and associated data</li>
                <li>The right to correct inaccurate information</li>
                <li>The right to data portability</li>
              </ul>
              <p className="mt-3">To exercise any of these rights, contact us at <a href="mailto:legal@leaseplain.com" className="text-blue-600 hover:underline">legal@leaseplain.com</a>. We respond within 30 days.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">7. Data Retention</h2>
              <p>
                Account data is kept while your account is active. To ask us to delete your account and its analysis reports, contact us (see section 6).
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">8. Security</h2>
              <p>
                We use industry-standard security measures including encryption in transit (TLS),
                encrypted storage for sensitive data, and access controls. No system is perfectly
                secure — but we take reasonable steps to protect your information.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">9. Changes to This Policy</h2>
              <p>
                We may update this policy from time to time. We will notify registered users of
                material changes by email. The &ldquo;last updated&rdquo; date at the top of this page reflects
                the most recent revision.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">10. Contact</h2>
              <p>
                For privacy-related questions or requests, contact us at{" "}
                <a href="mailto:legal@leaseplain.com" className="text-blue-600 hover:underline">
                  legal@leaseplain.com
                </a>.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
