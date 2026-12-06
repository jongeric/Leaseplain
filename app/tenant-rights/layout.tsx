// Each child page emits its own Article (or hub WebPage) schema, so this
// layout no longer adds a section-wide Article that duplicated it.
export default function TenantRightsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
