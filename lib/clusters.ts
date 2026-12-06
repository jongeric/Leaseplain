// SEO plan P8: topic clusters. Each cluster lists its pages once, with the
// descriptive anchor text other pages in the cluster should use to link to it.
// <ClusterRelated> renders the cluster on every member page (minus the page
// itself), so the hub, province pages, tool and clause page all link to each
// other with consistent, non-competing anchors. See docs/cluster-map.md.

export type ClusterRole = "hub" | "guide" | "province" | "tool" | "clause";

export interface ClusterLink {
  href: string;
  label: string;
  role: ClusterRole;
}

export interface ClusterDef {
  title: string;
  links: ClusterLink[];
}

export const CLUSTERS = {
  "breaking-a-lease": {
    title: "Related: breaking a lease",
    links: [
      { href: "/breaking-a-lease-canada", label: "Breaking a lease in Canada: rules in every province", role: "hub" },
      { href: "/tenant-rights/breaking-a-lease", label: "How to break a lease in Ontario (assignment, N11, N15)", role: "province" },
      { href: "/blog/bc-breaking-a-lease", label: "Ending a fixed-term lease early in BC", role: "province" },
      { href: "/blog/alberta-breaking-a-lease", label: "Ending a fixed-term lease early in Alberta", role: "province" },
      { href: "/blog/quebec-ending-your-lease", label: "Ending or not renewing a lease in Quebec", role: "province" },
      { href: "/tools/lease-break-calculator", label: "Lease break cost calculator: estimate what you'd owe", role: "tool" },
      { href: "/lease-clause/early-termination", label: "What an early termination clause in your lease means", role: "clause" },
    ],
  },
  repairs: {
    title: "Related: repairs and maintenance",
    links: [
      { href: "/tenant-rights/repairs-maintenance", label: "Ontario tenant repair rights: requests, T6 and rent abatement", role: "hub" },
      { href: "/blog/landlord-repair-obligations-canada", label: "How to get your landlord to fix something: escalation steps", role: "guide" },
      { href: "/tenant-rights/landlord-responsibilities", label: "Everything an Ontario landlord must do by law", role: "province" },
      { href: "/blog/withholding-rent-repairs-ontario", label: "Can you withhold rent over repairs in Ontario?", role: "province" },
      { href: "/blog/tenant-maintenance-duties-ontario", label: "Tenant maintenance duties under Ontario law", role: "province" },
      { href: "/blog/bc-landlord-repairs-maintenance", label: "BC landlord repair and maintenance duties", role: "province" },
      { href: "/blog/alberta-landlord-repairs-maintenance", label: "Alberta landlord repairs and minimum housing standards", role: "province" },
      { href: "/blog/quebec-landlord-repairs", label: "Quebec landlord repair duties", role: "province" },
      { href: "/blog/tenant-repair-responsibilities-canada", label: "Which repairs tenants pay for in Canada", role: "guide" },
      { href: "/letters/repair-request-letter", label: "Repair request letter generator", role: "tool" },
      { href: "/lease-clause/repairs", label: "Repairs clause wording: which terms are void", role: "clause" },
      { href: "/lease-clause/maintenance", label: "Maintenance clause wording: upkeep duties and red flags", role: "clause" },
    ],
  },
} satisfies Record<string, ClusterDef>;

export type ClusterKey = keyof typeof CLUSTERS;
