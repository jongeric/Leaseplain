import type { Metadata } from "next";
import LeaseBreakClient from "./LeaseBreakClient";
import ToolGuide from "@/components/ToolGuide";
import ClusterRelated from "@/components/ClusterRelated";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title: "How Much Does It Cost to Break a Lease? Free Estimator | LeasePlain",
  description: "Estimate your cost exposure when breaking a lease early in Canada. See province-specific rules, landlord duty to mitigate, and action steps for Ontario, BC, Alberta, and all provinces.",
  path: "/tools/lease-break-calculator",
  ogDescription: "How much will it cost to break your lease? Enter your province, rent, and months remaining to see your estimated exposure and province-specific rules.",
});

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Estimate the Cost of Breaking Your Lease",
  "description": "Use LeasePlain's Lease Break Cost Estimator to estimate your financial exposure if you need to end a fixed-term lease early, province by province.",
  "step": [
    { "@type": "HowToStep", "position": 1, "name": "Select your province", "text": "Choose your province so the estimator can apply the correct rules for early termination and a landlord's duty to re-rent." },
    { "@type": "HowToStep", "position": 2, "name": "Enter your lease details", "text": "Provide your monthly rent and how many months remain on your fixed-term lease." },
    { "@type": "HowToStep", "position": 3, "name": "Review your estimated exposure", "text": "See an estimate of what you may owe if you break your lease early, along with your rights — such as your landlord's legal duty to find a new tenant and minimize your costs." }
  ],
};

const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Canada Lease Break Cost Estimator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web",
  url: "https://leaseplain.com/tools/lease-break-calculator",
  description:
    "Free tool that estimates the cost of breaking a lease early in any Canadian province, including landlord duty to mitigate and province-specific action steps.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" },
  provider: { "@type": "Organization", name: "LeasePlain", url: "https://leaseplain.com" },
  featureList: [
    "Province-specific lease break rules for all 10 Canadian provinces",
    "Maximum theoretical and realistic cost exposure estimates",
    "Landlord duty to mitigate explained by province",
    "Step-by-step action guidance",
  ],
};

export default function LeaseBreakCalculatorPage() {
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home", href: "https://leaseplain.com" },
        { name: "Tools", href: "https://leaseplain.com/tools" },
        { name: "Lease Break Calculator", href: "https://leaseplain.com/tools/lease-break-calculator" },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema).replace(/</g, "\u003c") }} />
      <LeaseBreakClient>
        <ToolGuide tool="lease-break-calculator" />
        <div className="mt-8"><ClusterRelated cluster="breaking-a-lease" current="/tools/lease-break-calculator" /></div>
      </LeaseBreakClient>
    </>
  );
}
