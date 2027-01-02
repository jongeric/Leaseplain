import Link from "next/link";

// First-screen internal links for the US section (P9). Server component, no JS.

export const US_STATE_TABLES = [
  { label: "Security deposits by state", href: "/united-states/security-deposit-limits-by-state" },
  { label: "Rent control by state", href: "/united-states/rent-control-by-state" },
  { label: "Eviction notice by state", href: "/united-states/eviction-notice-periods-by-state" },
  { label: "Landlord entry by state", href: "/united-states/landlord-entry-rules-by-state" },
];

export const US_CITY_GUIDES = [
  { label: "Los Angeles", href: "/united-states/california/los-angeles" },
  { label: "San Francisco", href: "/united-states/california/san-francisco" },
  { label: "San Diego", href: "/united-states/california/san-diego" },
  { label: "New York City", href: "/united-states/new-york/new-york-city" },
  { label: "Chicago", href: "/united-states/illinois/chicago" },
  { label: "Houston", href: "/united-states/texas/houston" },
  { label: "Dallas", href: "/united-states/texas/dallas" },
  { label: "Austin", href: "/united-states/texas/austin" },
  { label: "Seattle", href: "/united-states/washington/seattle" },
  { label: "Atlanta", href: "/united-states/georgia/atlanta" },
  { label: "Philadelphia", href: "/united-states/pennsylvania/philadelphia" },
  { label: "Miami", href: "/united-states/florida/miami" },
  { label: "Orlando", href: "/united-states/florida/orlando" },
  { label: "Tampa", href: "/united-states/florida/tampa" },
  { label: "Jacksonville", href: "/united-states/florida/jacksonville" },
  { label: "Oakland", href: "/united-states/california/oakland" },
  { label: "San Jose", href: "/united-states/california/san-jose" },
  { label: "Sacramento", href: "/united-states/california/sacramento" },
  { label: "San Antonio", href: "/united-states/texas/san-antonio" },
  { label: "Fort Worth", href: "/united-states/texas/fort-worth" },
  { label: "Tacoma", href: "/united-states/washington/tacoma" },
  { label: "Pittsburgh", href: "/united-states/pennsylvania/pittsburgh" },
  { label: "Berkeley", href: "/united-states/california/berkeley" },
  { label: "Santa Monica", href: "/united-states/california/santa-monica" },
  { label: "Long Beach", href: "/united-states/california/long-beach" },
  { label: "Fresno", href: "/united-states/california/fresno" },
  { label: "Buffalo", href: "/united-states/new-york/buffalo" },
  { label: "Rochester", href: "/united-states/new-york/rochester" },
  { label: "Spokane", href: "/united-states/washington/spokane" },
  { label: "El Paso", href: "/united-states/texas/el-paso" },
  { label: "Arlington", href: "/united-states/texas/arlington" },
  { label: "Fort Lauderdale", href: "/united-states/florida/fort-lauderdale" },
  { label: "Mountain View", href: "/united-states/california/mountain-view" },
  { label: "Richmond", href: "/united-states/california/richmond" },
  { label: "Hayward", href: "/united-states/california/hayward" },
  { label: "Pasadena", href: "/united-states/california/pasadena" },
  { label: "Inglewood", href: "/united-states/california/inglewood" },
  { label: "West Hollywood", href: "/united-states/california/west-hollywood" },
  { label: "Albany", href: "/united-states/new-york/albany" },
  { label: "Yonkers", href: "/united-states/new-york/yonkers" },
  { label: "Bellevue", href: "/united-states/washington/bellevue" },
  { label: "Vancouver", href: "/united-states/washington/vancouver" },
  { label: "Santa Ana", href: "/united-states/california/santa-ana" },
  { label: "East Palo Alto", href: "/united-states/california/east-palo-alto" },
  { label: "Culver City", href: "/united-states/california/culver-city" },
  { label: "Beverly Hills", href: "/united-states/california/beverly-hills" },
  { label: "Concord", href: "/united-states/california/concord" },
  { label: "Kingston", href: "/united-states/new-york/kingston" },
  { label: "Ithaca", href: "/united-states/new-york/ithaca" },
  { label: "Savannah", href: "/united-states/georgia/savannah" },
  { label: "St. Petersburg", href: "/united-states/florida/st-petersburg" },
  { label: "Plano", href: "/united-states/texas/plano" },
  { label: "Alameda", href: "/united-states/california/alameda" },
  { label: "Antioch", href: "/united-states/california/antioch" },
  { label: "Glendale", href: "/united-states/california/glendale" },
  { label: "San Rafael", href: "/united-states/california/san-rafael" },
  { label: "New Rochelle", href: "/united-states/new-york/new-rochelle" },
  { label: "Poughkeepsie", href: "/united-states/new-york/poughkeepsie" },
  { label: "Augusta", href: "/united-states/georgia/augusta" },
  { label: "Aurora", href: "/united-states/illinois/aurora" },
  { label: "Corpus Christi", href: "/united-states/texas/corpus-christi" },
  { label: "Hialeah", href: "/united-states/florida/hialeah" },
  { label: "Baldwin Park", href: "/united-states/california/baldwin-park" },
  { label: "Bell Gardens", href: "/united-states/california/bell-gardens" },
  { label: "Bakersfield", href: "/united-states/california/bakersfield" },
  { label: "Anaheim", href: "/united-states/california/anaheim" },
  { label: "Riverside", href: "/united-states/california/riverside" },
  { label: "Beacon", href: "/united-states/new-york/beacon" },
  { label: "Newburgh", href: "/united-states/new-york/newburgh" },
  { label: "Everett", href: "/united-states/washington/everett" },
  { label: "Bellingham", href: "/united-states/washington/bellingham" },
  { label: "Tallahassee", href: "/united-states/florida/tallahassee" },
  { label: "Portland", href: "/united-states/oregon/portland" },
  { label: "Eugene", href: "/united-states/oregon/eugene" },
  { label: "Salem", href: "/united-states/oregon/salem" },
  { label: "Gresham", href: "/united-states/oregon/gresham" },
  { label: "Hillsboro", href: "/united-states/oregon/hillsboro" },
  { label: "Beaverton", href: "/united-states/oregon/beaverton" },
  { label: "Bend", href: "/united-states/oregon/bend" },
  { label: "Medford", href: "/united-states/oregon/medford" },
  { label: "Corvallis", href: "/united-states/oregon/corvallis" },
  { label: "Newark", href: "/united-states/new-jersey/newark" },
  { label: "Jersey City", href: "/united-states/new-jersey/jersey-city" },
  { label: "Hoboken", href: "/united-states/new-jersey/hoboken" },
  { label: "Paterson", href: "/united-states/new-jersey/paterson" },
  { label: "Elizabeth", href: "/united-states/new-jersey/elizabeth" },
  { label: "Passaic", href: "/united-states/new-jersey/passaic" },
  { label: "Union City", href: "/united-states/new-jersey/union-city" },
  { label: "East Orange", href: "/united-states/new-jersey/east-orange" },
  { label: "Trenton", href: "/united-states/new-jersey/trenton" },
  { label: "Montgomery County", href: "/united-states/maryland/montgomery-county" },
  { label: "Prince George's County", href: "/united-states/maryland/prince-georges-county" },
  { label: "Takoma Park", href: "/united-states/maryland/takoma-park" },
  { label: "Silver Spring", href: "/united-states/maryland/silver-spring" },
  { label: "Bethesda", href: "/united-states/maryland/bethesda" },
  { label: "Rockville", href: "/united-states/maryland/rockville" },
  { label: "Hyattsville", href: "/united-states/maryland/hyattsville" },
  { label: "Baltimore", href: "/united-states/maryland/baltimore" },
  { label: "Annapolis", href: "/united-states/maryland/annapolis" },
  { label: "Hartford", href: "/united-states/connecticut/hartford" },
  { label: "New Haven", href: "/united-states/connecticut/new-haven" },
  { label: "Bridgeport", href: "/united-states/connecticut/bridgeport" },
  { label: "Stamford", href: "/united-states/connecticut/stamford" },
  { label: "Waterbury", href: "/united-states/connecticut/waterbury" },
  { label: "Norwalk", href: "/united-states/connecticut/norwalk" },
  { label: "New Britain", href: "/united-states/connecticut/new-britain" },
  { label: "West Haven", href: "/united-states/connecticut/west-haven" },
  { label: "Danbury", href: "/united-states/connecticut/danbury" },
  { label: "Denver", href: "/united-states/colorado/denver" },
  { label: "Colorado Springs", href: "/united-states/colorado/colorado-springs" },
  { label: "Aurora", href: "/united-states/colorado/aurora" },
  { label: "Fort Collins", href: "/united-states/colorado/fort-collins" },
  { label: "Boulder", href: "/united-states/colorado/boulder" },
  { label: "Lakewood", href: "/united-states/colorado/lakewood" },
  { label: "Arvada", href: "/united-states/colorado/arvada" },
  { label: "Pueblo", href: "/united-states/colorado/pueblo" },
  { label: "Greeley", href: "/united-states/colorado/greeley" },
  { label: "Minneapolis", href: "/united-states/minnesota/minneapolis" },
  { label: "St. Paul", href: "/united-states/minnesota/st-paul" },
  { label: "Rochester, MN", href: "/united-states/minnesota/rochester" },
  { label: "Duluth", href: "/united-states/minnesota/duluth" },
  { label: "Bloomington, MN", href: "/united-states/minnesota/bloomington" },
  { label: "Brooklyn Park", href: "/united-states/minnesota/brooklyn-park" },
  { label: "Plymouth, MN", href: "/united-states/minnesota/plymouth" },
  { label: "St. Cloud", href: "/united-states/minnesota/st-cloud" },
  { label: "Woodbury", href: "/united-states/minnesota/woodbury" },
  { label: "Portland, ME", href: "/united-states/maine/portland" },
  { label: "South Portland", href: "/united-states/maine/south-portland" },
  { label: "Lewiston", href: "/united-states/maine/lewiston" },
  { label: "Bangor", href: "/united-states/maine/bangor" },
  { label: "Auburn, ME", href: "/united-states/maine/auburn" },
  { label: "Biddeford", href: "/united-states/maine/biddeford" },
  { label: "Augusta, ME", href: "/united-states/maine/augusta" },
  { label: "Sanford", href: "/united-states/maine/sanford" },
  { label: "Brunswick", href: "/united-states/maine/brunswick" },
  { label: "Boston", href: "/united-states/massachusetts/boston" },
  { label: "Worcester", href: "/united-states/massachusetts/worcester" },
  { label: "Springfield, MA", href: "/united-states/massachusetts/springfield" },
  { label: "Cambridge", href: "/united-states/massachusetts/cambridge" },
  { label: "Lowell", href: "/united-states/massachusetts/lowell" },
  { label: "Brockton", href: "/united-states/massachusetts/brockton" },
  { label: "Quincy", href: "/united-states/massachusetts/quincy" },
  { label: "New Bedford", href: "/united-states/massachusetts/new-bedford" },
  { label: "Somerville", href: "/united-states/massachusetts/somerville" },
  { label: "Virginia Beach", href: "/united-states/virginia/virginia-beach" },
  { label: "Norfolk", href: "/united-states/virginia/norfolk" },
  { label: "Chesapeake", href: "/united-states/virginia/chesapeake" },
  { label: "Richmond, VA", href: "/united-states/virginia/richmond" },
  { label: "Newport News", href: "/united-states/virginia/newport-news" },
  { label: "Alexandria", href: "/united-states/virginia/alexandria" },
  { label: "Hampton", href: "/united-states/virginia/hampton" },
  { label: "Roanoke", href: "/united-states/virginia/roanoke" },
  { label: "Arlington, VA", href: "/united-states/virginia/arlington" },
  { label: "Las Vegas", href: "/united-states/nevada/las-vegas" },
  { label: "Henderson", href: "/united-states/nevada/henderson" },
  { label: "Reno", href: "/united-states/nevada/reno" },
  { label: "North Las Vegas", href: "/united-states/nevada/north-las-vegas" },
  { label: "Sparks", href: "/united-states/nevada/sparks" },
  { label: "Carson City", href: "/united-states/nevada/carson-city" },
  { label: "Mesquite, NV", href: "/united-states/nevada/mesquite" },
  { label: "Elko", href: "/united-states/nevada/elko" },
  { label: "Boulder City", href: "/united-states/nevada/boulder-city" },
  { label: "Phoenix", href: "/united-states/arizona/phoenix" },
  { label: "Tucson", href: "/united-states/arizona/tucson" },
  { label: "Mesa", href: "/united-states/arizona/mesa" },
  { label: "Chandler", href: "/united-states/arizona/chandler" },
  { label: "Scottsdale", href: "/united-states/arizona/scottsdale" },
  { label: "Gilbert", href: "/united-states/arizona/gilbert" },
  { label: "Glendale, AZ", href: "/united-states/arizona/glendale" },
  { label: "Tempe", href: "/united-states/arizona/tempe" },
  { label: "Peoria, AZ", href: "/united-states/arizona/peoria" },
  { label: "Charlotte", href: "/united-states/north-carolina/charlotte" },
  { label: "Raleigh", href: "/united-states/north-carolina/raleigh" },
  { label: "Greensboro", href: "/united-states/north-carolina/greensboro" },
  { label: "Durham", href: "/united-states/north-carolina/durham" },
  { label: "Winston-Salem", href: "/united-states/north-carolina/winston-salem" },
  { label: "Fayetteville, NC", href: "/united-states/north-carolina/fayetteville" },
  { label: "Cary", href: "/united-states/north-carolina/cary" },
  { label: "Wilmington, NC", href: "/united-states/north-carolina/wilmington" },
  { label: "High Point", href: "/united-states/north-carolina/high-point" },
  { label: "Detroit", href: "/united-states/michigan/detroit" },
  { label: "Grand Rapids", href: "/united-states/michigan/grand-rapids" },
  { label: "Warren, MI", href: "/united-states/michigan/warren" },
  { label: "Sterling Heights", href: "/united-states/michigan/sterling-heights" },
  { label: "Ann Arbor", href: "/united-states/michigan/ann-arbor" },
  { label: "Lansing", href: "/united-states/michigan/lansing" },
  { label: "Dearborn", href: "/united-states/michigan/dearborn" },
  { label: "Livonia", href: "/united-states/michigan/livonia" },
  { label: "Flint", href: "/united-states/michigan/flint" },
  { label: "Columbus", href: "/united-states/ohio/columbus" },
  { label: "Cleveland", href: "/united-states/ohio/cleveland" },
  { label: "Cincinnati", href: "/united-states/ohio/cincinnati" },
  { label: "Toledo", href: "/united-states/ohio/toledo" },
  { label: "Akron", href: "/united-states/ohio/akron" },
  { label: "Dayton", href: "/united-states/ohio/dayton" },
  { label: "Parma", href: "/united-states/ohio/parma" },
  { label: "Canton", href: "/united-states/ohio/canton" },
  { label: "Youngstown", href: "/united-states/ohio/youngstown" },
];

interface LinkItem {
  label: string;
  href: string;
}

const pill =
  "inline-block text-xs font-medium bg-white border border-slate-200 text-blue-700 px-2.5 py-1 rounded-full hover:border-blue-300 hover:bg-blue-50 transition-colors";

function Row({ title, links }: { title: string; links: LinkItem[] }) {
  if (links.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 mr-1">{title}</span>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={pill}>
          {l.label}
        </Link>
      ))}
    </div>
  );
}

/** Hero link block for a US state page: its city guide(s) + the by-state tables. */
export function UsStateQuickLinks({ cities = [] }: { cities?: LinkItem[] }) {
  return (
    <nav aria-label="Related U.S. guides" className="mt-6 flex flex-col gap-2.5">
      <Row title={cities.length > 1 ? "City guides" : "City guide"} links={cities} />
      <Row title="Compare states" links={US_STATE_TABLES} />
    </nav>
  );
}

/** Hero link block for a US city page: back to its state and the US hub, plus other cities. */
export function UsCityQuickLinks({ state, stateHref, currentHref }: { state: string; stateHref: string; currentHref: string }) {
  return (
    <nav aria-label="Related U.S. guides" className="mt-6 flex flex-col gap-2.5">
      <Row
        title="See also"
        links={[
          { label: `${state} tenant rights`, href: stateHref },
          { label: "All U.S. states", href: "/united-states" },
        ]}
      />
      <Row title={`Other ${state} cities`} links={US_CITY_GUIDES.filter((c) => c.href !== currentHref && c.href.startsWith(stateHref + "/"))} />
    </nav>
  );
}

/** Hero link block for a US by-state comparison table: city guides + the other tables. */
export function UsTableQuickLinks({ currentHref }: { currentHref: string }) {
  return (
    <nav aria-label="Related U.S. guides" className="mt-6 flex flex-col gap-2.5">
      <Row title="City guides" links={US_CITY_GUIDES.map((c) => ({ label: `${c.label} tenant rights`, href: c.href }))} />
      <Row title="Other tables" links={US_STATE_TABLES.filter((t) => t.href !== currentHref)} />
    </nav>
  );
}
