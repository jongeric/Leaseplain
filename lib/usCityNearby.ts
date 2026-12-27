// Contextual "nearby city guides" links for US city pages (G13).
// Each entry links back to the state hub and to neighbouring or comparable
// city guides in the same state, with a short factual note taken from that
// city guide's own summary. Notes describe the destination city only.

export interface NearbyCity {
  name: string;
  href: string;
  note: string;
}

export interface CityNearby {
  state: string;
  stateHref: string;
  city: string;
  nearby: NearbyCity[];
}

const N = {
  // California
  "los-angeles": { name: "Los Angeles", note: "LA Rent Stabilization Ordinance and citywide just-cause rules" },
  "san-francisco": { name: "San Francisco", note: "SF Rent Ordinance rent control and just cause" },
  "san-diego": { name: "San Diego", note: "just cause from day one under the Tenant Protection Ordinance" },
  "san-jose": { name: "San Jose", note: "Apartment Rent Ordinance 5% cap plus just cause" },
  "oakland": { name: "Oakland", note: "Rent Adjustment Program CPI increases and just cause" },
  "sacramento": { name: "Sacramento", note: "Tenant Protection and Relief Act rent cap and just cause" },
  "fresno": { name: "Fresno", note: "AB 1482 plus the city's Eviction Protection Program" },
  "long-beach": { name: "Long Beach", note: "AB 1482 plus a city just-cause ordinance with relocation pay" },
  "bakersfield": { name: "Bakersfield", note: "no local rent ordinance, so statewide AB 1482 applies" },
  "anaheim": { name: "Anaheim", note: "no local rent ordinance, so statewide AB 1482 applies" },
  "riverside": { name: "Riverside", note: "no local rent ordinance, so statewide AB 1482 applies" },
  "santa-ana": { name: "Santa Ana", note: "rent stabilization at the lower of 3% or 80% of CPI" },
  "glendale": { name: "Glendale", note: "Rental Rights Program with just cause and a 7% relocation trigger" },
  "pasadena": { name: "Pasadena", note: "Measure H rent control and just cause" },
  "berkeley": { name: "Berkeley", note: "elected Rent Stabilization Board and just cause" },
  "santa-monica": { name: "Santa Monica", note: "Rent Control Board and Maximum Allowable Rent" },
  "west-hollywood": { name: "West Hollywood", note: "Rent Stabilization Ordinance with registration" },
  "inglewood": { name: "Inglewood", note: "Housing Protection Ordinance with tiered rent caps" },
  "culver-city": { name: "Culver City", note: "permanent Rent Stabilization Ordinance, 2% to 5% CPI formula" },
  "beverly-hills": { name: "Beverly Hills", note: "Rent Stabilization Ordinance Chapters 5 and 6" },
  "baldwin-park": { name: "Baldwin Park", note: "Rent Stabilization Ordinance at the lower of 5% or CPI" },
  "bell-gardens": { name: "Bell Gardens", note: "Rent Stabilization Ordinance at the lower of 50% of CPI or 4%" },
  "alameda": { name: "Alameda", note: "city rent ordinance with a CPI-based annual adjustment" },
  "hayward": { name: "Hayward", note: "flat 5% yearly rent cap and just cause" },
  "richmond": { name: "Richmond", note: "Fair Rent and Just Cause ordinance run by the Rent Board" },
  "concord": { name: "Concord", note: "flat 5% yearly cap, just cause, and a rent registry" },
  "antioch": { name: "Antioch", note: "Rent Stabilization Ordinance at the lower of 3% or 60% of CPI" },
  "mountain-view": { name: "Mountain View", note: "CSFRA rent control run by the Rental Housing Committee" },
  "east-palo-alto": { name: "East Palo Alto", note: "elected Rent Stabilization Board and just cause" },
  "san-rafael": { name: "San Rafael", note: "city just cause plus Marin County mediation above 5%" },
  // Florida
  "miami": { name: "Miami", note: "Chapter 83 rules in a large condo rental market" },
  "tampa": { name: "Tampa", note: "Chapter 83 deposit deadlines in Hillsborough County" },
  "orlando": { name: "Orlando", note: "Chapter 83 rules in Central Florida" },
  "jacksonville": { name: "Jacksonville", note: "Chapter 83 rules and Duval County courts" },
  "st-petersburg": { name: "St. Petersburg", note: "Chapter 83 rules plus the city's eviction diversion program" },
  "fort-lauderdale": { name: "Fort Lauderdale", note: "Chapter 83 rules for Broward County renters" },
  "hialeah": { name: "Hialeah", note: "Chapter 83 rules for Miami-Dade renters" },
  "tallahassee": { name: "Tallahassee", note: "Chapter 83 rules in a large student rental market" },
  // Georgia
  "atlanta": { name: "Atlanta", note: "Safe at Home Act deposit cap and habitability duty" },
  "savannah": { name: "Savannah", note: "Georgia state law and Chatham County Magistrate Court" },
  "augusta": { name: "Augusta", note: "Georgia state law and Richmond County courts" },
  // Illinois
  "chicago": { name: "Chicago", note: "the RLTO's deposit, notice, and repair rules" },
  "aurora": { name: "Aurora", note: "Illinois state law, since the RLTO does not apply" },
  // New York
  "new-york-city": { name: "New York City", note: "rent stabilization and Good Cause Eviction" },
  "buffalo": { name: "Buffalo", note: "statewide HSTPA rules; Good Cause not adopted locally" },
  "rochester": { name: "Rochester", note: "Good Cause Eviction opt-in plus HSTPA" },
  "albany": { name: "Albany", note: "first city outside NYC to opt into Good Cause Eviction" },
  "yonkers": { name: "Yonkers", note: "ETPA rent stabilization set by the Westchester Rent Guidelines Board" },
  "kingston": { name: "Kingston", note: "ETPA rent stabilization set by the Kingston Rent Guidelines Board" },
  "ithaca": { name: "Ithaca", note: "Good Cause Eviction opt-in in a college-town market" },
  "new-rochelle": { name: "New Rochelle", note: "ETPA stabilization plus Good Cause Eviction" },
  "poughkeepsie": { name: "Poughkeepsie", note: "Good Cause Eviction adopted by the city and town" },
  "beacon": { name: "Beacon", note: "Good Cause Eviction opt-in plus HSTPA" },
  "newburgh": { name: "Newburgh", note: "Good Cause Eviction opt-in since 2024" },
  // Pennsylvania
  "philadelphia": { name: "Philadelphia", note: "Good Cause ordinance, licensing, and eviction diversion" },
  "pittsburgh": { name: "Pittsburgh", note: "Pennsylvania deposit caps and the 30-day refund" },
  // Texas
  "houston": { name: "Houston", note: "Property Code Chapter 92 deposit and repair rules" },
  "dallas": { name: "Dallas", note: "Property Code rules, with city eviction-intervention resources" },
  "austin": { name: "Austin", note: "Texas law plus the city's relocation assistance ordinance" },
  "san-antonio": { name: "San Antonio", note: "Property Code rules plus a city Right to Counsel program" },
  "fort-worth": { name: "Fort Worth", note: "Property Code rules and Tarrant County JP courts" },
  "arlington": { name: "Arlington", note: "Property Code rules and Arlington Code Compliance" },
  "plano": { name: "Plano", note: "Property Code rules and Collin County JP courts" },
  "el-paso": { name: "El Paso", note: "Property Code rules and El Paso County JP courts" },
  "corpus-christi": { name: "Corpus Christi", note: "Property Code rules and Nueces County JP courts" },
  // Washington
  "seattle": { name: "Seattle", note: "180-day rent-increase notice and just cause" },
  "tacoma": { name: "Tacoma", note: "Landlord Fairness Code notice and relocation rules" },
  "spokane": { name: "Spokane", note: "statewide rent cap plus local notice rules" },
  "bellevue": { name: "Bellevue", note: "statewide rent cap and just-cause law" },
  "everett": { name: "Everett", note: "statewide HB 1217 rent cap and just cause" },
  "vancouver": { name: "Vancouver", note: "statewide cap plus local notice and fee rules" },
  "bellingham": { name: "Bellingham", note: "120-day increase notice and relocation help at 8%" },
} as const;

type Slug = keyof typeof N;

const STATE_NAMES: Record<string, string> = {
  california: "California",
  florida: "Florida",
  georgia: "Georgia",
  illinois: "Illinois",
  "new-york": "New York",
  pennsylvania: "Pennsylvania",
  texas: "Texas",
  washington: "Washington",
};

const NEARBY: Record<string, Slug[]> = {
  "california/los-angeles": ["santa-monica", "west-hollywood", "culver-city", "glendale"],
  "california/san-francisco": ["oakland", "daly-city" as Slug, "san-rafael", "berkeley"].filter((s) => s in N) as Slug[],
  "california/san-diego": ["los-angeles", "long-beach", "anaheim"],
  "california/san-jose": ["mountain-view", "east-palo-alto", "santa-clara" as Slug].filter((s) => s in N) as Slug[],
  "california/oakland": ["berkeley", "alameda", "richmond", "hayward"],
  "california/sacramento": ["fresno", "oakland", "san-francisco"],
  "california/fresno": ["bakersfield", "sacramento", "riverside"],
  "california/long-beach": ["los-angeles", "anaheim", "santa-ana"],
  "california/bakersfield": ["fresno", "riverside", "los-angeles"],
  "california/anaheim": ["santa-ana", "long-beach", "riverside"],
  "california/riverside": ["anaheim", "bakersfield", "long-beach"],
  "california/santa-ana": ["anaheim", "long-beach", "irvine" as Slug].filter((s) => s in N) as Slug[],
  "california/glendale": ["pasadena", "los-angeles", "burbank" as Slug].filter((s) => s in N) as Slug[],
  "california/pasadena": ["glendale", "los-angeles", "baldwin-park"],
  "california/berkeley": ["oakland", "alameda", "richmond"].filter((s) => s in N) as Slug[],
  "california/santa-monica": ["los-angeles", "culver-city", "beverly-hills"],
  "california/west-hollywood": ["beverly-hills", "los-angeles", "santa-monica"],
  "california/inglewood": ["culver-city", "los-angeles", "santa-monica"],
  "california/culver-city": ["santa-monica", "inglewood", "los-angeles"],
  "california/beverly-hills": ["west-hollywood", "santa-monica", "los-angeles"],
  "california/baldwin-park": ["pasadena", "bell-gardens", "los-angeles"],
  "california/bell-gardens": ["baldwin-park", "long-beach", "los-angeles"],
  "california/alameda": ["oakland", "hayward", "berkeley"],
  "california/hayward": ["oakland", "alameda", "fremont" as Slug].filter((s) => s in N) as Slug[],
  "california/richmond": ["berkeley", "oakland", "san-rafael"],
  "california/concord": ["antioch", "richmond", "oakland"],
  "california/antioch": ["concord", "richmond", "oakland"],
  "california/mountain-view": ["san-jose", "east-palo-alto", "palo-alto" as Slug].filter((s) => s in N) as Slug[],
  "california/east-palo-alto": ["mountain-view", "san-jose", "san-francisco"],
  "california/san-rafael": ["richmond", "san-francisco", "berkeley"],
  "florida/miami": ["hialeah", "fort-lauderdale", "tampa"],
  "florida/hialeah": ["miami", "fort-lauderdale", "orlando"],
  "florida/fort-lauderdale": ["miami", "hialeah", "west-palm" as Slug].filter((s) => s in N) as Slug[],
  "florida/tampa": ["st-petersburg", "orlando", "miami"],
  "florida/st-petersburg": ["tampa", "orlando", "jacksonville"],
  "florida/orlando": ["tampa", "st-petersburg", "jacksonville"],
  "florida/jacksonville": ["tallahassee", "orlando", "st-petersburg"],
  "florida/tallahassee": ["jacksonville", "orlando", "tampa"],
  "georgia/atlanta": ["savannah", "augusta"],
  "georgia/savannah": ["augusta", "atlanta"],
  "georgia/augusta": ["savannah", "atlanta"],
  "illinois/chicago": ["aurora"],
  "illinois/aurora": ["chicago"],
  "new-york/new-york-city": ["yonkers", "new-rochelle", "albany"],
  "new-york/yonkers": ["new-rochelle", "new-york-city", "kingston"],
  "new-york/new-rochelle": ["yonkers", "new-york-city", "beacon"],
  "new-york/albany": ["rochester", "kingston", "poughkeepsie"],
  "new-york/kingston": ["poughkeepsie", "beacon", "newburgh"],
  "new-york/poughkeepsie": ["beacon", "kingston", "newburgh"],
  "new-york/beacon": ["poughkeepsie", "newburgh", "kingston"],
  "new-york/newburgh": ["beacon", "poughkeepsie", "kingston"],
  "new-york/ithaca": ["rochester", "syracuse" as Slug, "buffalo"].filter((s) => s in N) as Slug[],
  "new-york/rochester": ["buffalo", "ithaca", "albany"],
  "new-york/buffalo": ["rochester", "ithaca", "albany"],
  "pennsylvania/philadelphia": ["pittsburgh"],
  "pennsylvania/pittsburgh": ["philadelphia"],
  "texas/houston": ["dallas", "austin", "san-antonio"],
  "texas/dallas": ["fort-worth", "plano", "arlington"],
  "texas/fort-worth": ["arlington", "dallas", "plano"],
  "texas/arlington": ["fort-worth", "dallas", "plano"],
  "texas/plano": ["dallas", "arlington", "fort-worth"],
  "texas/austin": ["san-antonio", "houston", "dallas"],
  "texas/san-antonio": ["austin", "corpus-christi", "houston"],
  "texas/corpus-christi": ["san-antonio", "houston", "austin"],
  "texas/el-paso": ["san-antonio", "austin", "houston"],
  "washington/seattle": ["bellevue", "tacoma", "everett"],
  "washington/bellevue": ["seattle", "everett", "tacoma"],
  "washington/everett": ["seattle", "bellevue", "bellingham"],
  "washington/tacoma": ["seattle", "olympia" as Slug, "bellevue"].filter((s) => s in N) as Slug[],
  "washington/bellingham": ["everett", "seattle", "vancouver"],
  "washington/vancouver": ["seattle", "tacoma", "bellingham"],
  "washington/spokane": ["seattle", "vancouver", "tacoma"],
};

export function getCityNearby(stateSlug: string, citySlug: string): CityNearby | null {
  const key = stateSlug + "/" + citySlug;
  const near = NEARBY[key];
  const self = N[citySlug as Slug];
  if (!near || !self || !STATE_NAMES[stateSlug]) return null;
  return {
    state: STATE_NAMES[stateSlug],
    stateHref: "/united-states/" + stateSlug,
    city: self.name,
    nearby: near.map((slug) => ({
      name: N[slug].name,
      href: "/united-states/" + stateSlug + "/" + slug,
      note: N[slug].note,
    })),
  };
}
