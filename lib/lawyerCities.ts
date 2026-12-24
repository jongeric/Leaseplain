// SEO plan P15: per-city and per-province facts for /tenant-lawyer/[city].
// Every organization, address, phone number and fee below was checked on the
// organization's or tribunal's own website in December 2026. Leave a field out
// rather than guess. Organizations are listed for information, not endorsement.
import type { Province } from "@/lib/legalHelp";

export interface TribunalInfo {
  name: string;
  contact: string[];          // offices, phone lines, filing channels
  fee: string;                // filing fee for a typical tenant application
  sourceLabel: string;
  sourceHref: string;
}

export const TRIBUNAL_INFO: Record<Province, TribunalInfo> = {
  ON: {
    name: "Landlord and Tenant Board (LTB), Tribunals Ontario",
    contact: ["Phone 416-645-8080 or toll-free 1-888-332-3234", "File T1, T2, T5 and T6 applications online through the Tribunals Ontario Portal"],
    fee: "A T2 (tenant rights) or T6 (maintenance) application costs $53, or $48 through the Tribunals Ontario Portal. You can ask for a fee waiver if you can't afford it.",
    sourceLabel: "Tribunals Ontario: Forms, filing and fees",
    sourceHref: "https://tribunalsontario.ca/ltb/forms-filing-and-fees/",
  },
  BC: {
    name: "Residential Tenancy Branch (RTB)",
    contact: ["Toll-free 1-800-665-8779", "Office: 400 – 5021 Kingsway, Burnaby", "Apply online, or on paper at the Burnaby office or a Service BC centre"],
    fee: "An application for dispute resolution costs $100. Low-income tenants can ask for a fee waiver on the online payment screen, and you can ask the arbitrator to order the landlord to repay the fee if you win.",
    sourceLabel: "BC Gov: Dispute resolution fees and fee waivers",
    sourceHref: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/solving-problems/tenancy-dispute-resolution/participatory-process/fees-and-fee-waivers",
  },
  AB: {
    name: "Residential Tenancy Dispute Resolution Service (RTDRS)",
    contact: ["Phone 780-644-3000", "No in-person service: apply online (RTDRS eFiling), by fax or by mail"],
    fee: "$75 for claims of $7,500 or less and $150 for claims over $7,500. You can ask for a fee waiver with three months' proof of income. Claims must be filed within 2 years and can be up to $100,000.",
    sourceLabel: "Alberta.ca: RTDRS – How to apply",
    sourceHref: "https://www.alberta.ca/rtdrs-apply",
  },
  QC: {
    name: "Tribunal administratif du logement (TAL)",
    contact: ["Montreal, Laval and Longueuil: 514 873-2245", "Elsewhere in Quebec: 1 800 683-2245"],
    fee: "Most tenant applications cost $94. Rent-related applications cost $60, $72 or $94 depending on the rent. People receiving last-resort financial assistance are exempt.",
    sourceLabel: "TAL: Frais exigibles",
    sourceHref: "https://www.tal.gouv.qc.ca/fr/depot-d-une-demande/frais-exigibles",
  },
  MB: {
    name: "Residential Tenancies Branch (RTB)",
    contact: ["Winnipeg: 1700 – 155 Carlton Street", "Brandon: 143 – 340 9th Street", "All RTB offices: 1-800-782-8403 (separate local numbers are discontinued from January 1, 2027)"],
    fee: "A tenant claim for compensation costs $50.",
    sourceLabel: "Manitoba RTB: Tenant claims",
    sourceHref: "https://www.gov.mb.ca/cca/rtb/forms/instr_samples/tclaim.html",
  },
  NS: {
    name: "Residential Tenancies Program (Service Nova Scotia)",
    contact: ["Apply to the Director with Form J (online or on paper)"],
    fee: "A Form J application costs $31.15. If you receive Income Assistance, Social Assistance or the Guaranteed Income Supplement, you may not have to pay. You can also ask to have the fee awarded to you in the decision.",
    sourceLabel: "Nova Scotia: Application to Director (Form J)",
    sourceHref: "https://www.novascotia.ca/application-director-resolve-dispute-between-landlord-and-tenant-form-j",
  },
  SK: {
    name: "Office of Residential Tenancies (ORT)",
    contact: ["Phone 1-888-215-2222", "Regina office: 304 – 1855 Victoria Avenue", "Saskatoon office: 122 3rd Avenue North"],
    fee: "An application costs $50 (non-refundable), unless you get an approved fee-waiver certificate.",
    sourceLabel: "Saskatchewan: Settling disputes and steps to a hearing",
    sourceHref: "https://www.saskatchewan.ca/residents/housing-and-renting/renting-and-leasing/settling-disputes-and-steps-to-a-hearing",
  },
  NB: {
    name: "Tenant and Landlord Relations Office",
    contact: ["Toll-free 1-888-762-8600"],
    fee: "Check the current process and any fee with the Tenant and Landlord Relations Office before you file.",
    sourceLabel: "GNB: Solve a renting problem",
    sourceHref: "https://www.gnb.ca/en/topic/family-home-community/renting/solve-problem.html",
  },
  PE: {
    name: "Residential Tenancy Office (IRAC Rental Office)",
    contact: ["Suite 501, National Bank Tower, 134 Kent Street, Charlottetown", "Phone 902-368-7878 or toll-free in PEI 1-800-501-6268"],
    fee: "Tenants start a dispute with Form 2(A), Tenant Application to Determine Dispute. Check the Rental Office's forms page for current requirements.",
    sourceLabel: "PEI Rental Office: Contact us",
    sourceHref: "https://peirentaloffice.ca/contact-us/",
  },
  NL: {
    name: "Residential Tenancies Office (Department of Government Services)",
    contact: ["Email landlordtenant@gov.nl.ca", "Mail: Consumer Affairs Division, P.O. Box 8700, St. John's, NL A1B 4J6"],
    fee: "An Application for Dispute Resolution costs $20, except a tenant's application only for the return of a security deposit, which is free.",
    sourceLabel: "Gov NL: Application fee",
    sourceHref: "https://www.gov.nl.ca/gs/application-fee/",
  },
};

export interface LocalOrg {
  name: string;
  what: string;               // one plain sentence on what they do for tenants
  href: string;
  address?: string;
  phone?: string;
}

export interface CityLocal {
  orgs: LocalOrg[];
  note?: string;              // one city-specific line (verified)
  faqs: Array<{ q: string; a: string }>;
}

const LAO = { name: "Legal Aid Ontario: find your legal clinic", what: "Legal Aid Ontario's clinic finder shows which community legal clinic serves your address.", href: "https://www.legalaid.on.ca/legal-clinics/" };
const ACTO = { name: "Advocacy Centre for Tenants Ontario (ACTO)", what: "A province-wide legal clinic that works on tenant law and policy and runs tenant resources.", href: "https://www.acto.ca/" };
const TRAC = { name: "Tenant Resource & Advisory Centre (TRAC)", what: "BC's tenant information service, with a tenant info line, guides and dispute-resolution help.", href: "https://tenants.bc.ca/", phone: "604-255-0546" };
const APB = { name: "Access Pro Bono", what: "Free legal advice clinics across BC for people who can't afford a lawyer.", href: "https://www.accessprobono.ca/" };
const RCLALQ = { name: "RCLALQ (Regroupement des comités logement et associations de locataires du Québec)", what: "The provincial network of tenant committees; its member list helps you find the comité logement for your neighbourhood.", href: "https://rclalq.qc.ca/a-propos/membres/" };
const NSLA = { name: "Nova Scotia Legal Aid", what: "Legal aid for eligible Nova Scotians, including some housing matters.", href: "https://www.nslegalaid.ca/" };
const DLAS = { name: "Dalhousie Legal Aid Service", what: "A community legal clinic run by Dalhousie's law school; it publishes the Tenants' Rights Guide for Nova Scotia.", href: "https://www.tenantsrightsguide.ca/" };
const LISNS = { name: "Legal Information Society of Nova Scotia", what: "Free plain-language legal information, including the rent cap and renovictions.", href: "https://legalinfo.org/" };
const MBLA = { name: "Legal Aid Manitoba", what: "Legal help for eligible lower-income Manitobans.", href: "https://www.legalaid.mb.ca/" };
const CLEA = { name: "Community Legal Education Association (CLEA)", what: "Free legal information for Manitobans, with a tenant FAQ.", href: "https://www.communitylegal.mb.ca/faqs/tenants/" };
const PBLS = { name: "Pro Bono Law Saskatchewan", what: "Free legal advice clinics for people who can't afford a lawyer.", href: "https://www.pblsask.ca/" };
const PLEIS = { name: "PLEIS-NB Tenant Information Program", what: "Free legal information for New Brunswick tenants, including plain-language guides.", href: "https://legalinfonb.ca/our-work/tenant-information-program/" };
const NBCTR = { name: "NB Coalition for Tenants Rights", what: "A tenant advocacy group that shares information on tenant rights in New Brunswick (advocacy, not legal representation).", href: "https://www.nbtenants.ca/en/home" };

const ON_FAQ_CLINIC = (city: string, clinic: string) => ({
  q: `Which community legal clinic serves tenants in ${city}?`,
  a: `${clinic} Clinics are funded by Legal Aid Ontario and help eligible lower-income tenants for free. If you're not sure which clinic covers your address, use Legal Aid Ontario's clinic finder.`,
});

export const CITY_LOCAL: Record<string, CityLocal> = {
  toronto: {
    orgs: [
      { name: "Federation of Metro Tenants' Associations (FMTA)", what: "Runs the Tenant Hotline for Toronto renters and helps tenants organize building associations.", href: "https://www.torontotenants.org/", phone: "416-921-9494 (Tenant Hotline)" },
      ACTO,
      LAO,
    ],
    faqs: [
      { q: "Is there a free tenant hotline in Toronto?", a: "Yes. The Federation of Metro Tenants' Associations (FMTA) runs the Tenant Hotline at 416-921-9494 for Toronto renters. It can explain your rights and point you to a legal clinic if you need representation." },
      ON_FAQ_CLINIC("Toronto", "Toronto has several community legal clinics, and the one that can help you depends on where you live."),
    ],
  },
  ottawa: {
    orgs: [
      { name: "Community Legal Services of Ottawa (CLSO)", what: "A community legal clinic for eligible low-income Ottawa residents, including help with housing and tenant matters.", href: "https://www.clsottawa.ca/" },
      ACTO,
      LAO,
    ],
    faqs: [
      ON_FAQ_CLINIC("Ottawa", "Community Legal Services of Ottawa (CLSO) is the community legal clinic for many Ottawa neighbourhoods."),
      { q: "Can I get tenant legal help in French in Ottawa?", a: "Community Legal Services of Ottawa operates as Services juridiques communautaires d'Ottawa, and the Landlord and Tenant Board offers hearings in French on request. Ask for French service when you file or contact the clinic." },
    ],
  },
  mississauga: {
    orgs: [
      { name: "Mississauga Community Legal Services", what: "A Legal Aid Ontario-funded clinic for eligible low-income Mississauga residents, including tenant matters.", href: "https://www.mississaugalegalclinic.ca/", address: "104 – 1270 Central Parkway West, Mississauga", phone: "905-896-2050" },
      ACTO,
      LAO,
    ],
    faqs: [
      ON_FAQ_CLINIC("Mississauga", "Mississauga Community Legal Services (104 – 1270 Central Parkway West, 905-896-2050) serves eligible Mississauga residents."),
      { q: "Do Mississauga tenants file at a local office?", a: "No. Ontario's Landlord and Tenant Board is province-wide: you file online through the Tribunals Ontario Portal (or by mail or at ServiceOntario), and most hearings are held by video." },
    ],
  },
  brampton: {
    orgs: [
      { name: "North Peel & Dufferin Community Legal Services", what: "The community legal clinic serving Brampton and the surrounding area, including housing and tenant law for eligible residents.", href: "https://www.northpeeldufferinjustice.ca/", address: "24 Queen Street East, Suite 700, Brampton", phone: "905-455-0160" },
      ACTO,
      LAO,
    ],
    faqs: [
      ON_FAQ_CLINIC("Brampton", "North Peel & Dufferin Community Legal Services (24 Queen Street East, Suite 700, 905-455-0160) is the clinic for Brampton."),
      { q: "My Brampton rental is a basement apartment. Do I still have tenant rights?", a: "Generally yes. Most basement apartments rented as a separate home are covered by Ontario's Residential Tenancies Act, unless you share a kitchen or bathroom with the owner or the owner's close family who live there. A legal clinic can check your situation." },
    ],
  },
  hamilton: {
    orgs: [
      { name: "Hamilton Community Legal Clinic", what: "Hamilton's community legal clinic, which helps eligible low-income residents with housing and tenant issues.", href: "https://hamiltonjustice.ca/" },
      ACTO,
      LAO,
    ],
    faqs: [
      ON_FAQ_CLINIC("Hamilton", "The Hamilton Community Legal Clinic serves eligible Hamilton residents."),
      { q: "Can a Hamilton tenant get help with an N13 renovation notice?", a: "Yes. A community legal clinic or licensed paralegal can review an N13 and your right to move back in or to compensation. Act quickly: the landlord must still get an LTB order before you have to leave." },
    ],
  },
  london: {
    orgs: [
      { name: "Neighbourhood Legal Services (London & Middlesex)", what: "A non-profit community legal clinic for eligible low-income residents of London and Middlesex County.", href: "https://nlslm.com/", phone: "519-438-2890" },
      ACTO,
      LAO,
    ],
    faqs: [
      ON_FAQ_CLINIC("London", "Neighbourhood Legal Services (London & Middlesex), 519-438-2890, serves eligible residents of London and Middlesex County."),
      { q: "I'm a student renting in London. Is my lease covered by the RTA?", a: "Off-campus rentals are usually covered by Ontario's Residential Tenancies Act. University or college residences are generally exempt. If you share a kitchen or bathroom with the owner, the Act may not apply." },
    ],
  },
  kitchener: {
    orgs: [
      { name: "Waterloo Region Community Legal Services", what: "The community legal clinic for Waterloo Region, including Kitchener, helping eligible residents with tenant law.", href: "https://www.wrcls.ca/", address: "450 Frederick Street, Unit 101, Kitchener", phone: "519-743-0254" },
      ACTO,
      LAO,
    ],
    faqs: [
      ON_FAQ_CLINIC("Kitchener", "Waterloo Region Community Legal Services (450 Frederick Street, Unit 101, Kitchener, 519-743-0254) serves the region."),
      { q: "Where do Kitchener tenants file an LTB application?", a: "Online through the Tribunals Ontario Portal for most tenant forms (T1, T2, T5, T6). There's no separate Kitchener office; the LTB serves all of Ontario." },
    ],
  },
  waterloo: {
    orgs: [
      { name: "Waterloo Region Community Legal Services", what: "Serves eligible residents of the City of Waterloo and the rest of Waterloo Region from its Kitchener office.", href: "https://www.wrcls.ca/", address: "450 Frederick Street, Unit 101, Kitchener", phone: "519-743-0254" },
      ACTO,
      LAO,
    ],
    faqs: [
      ON_FAQ_CLINIC("Waterloo", "Waterloo Region Community Legal Services serves the City of Waterloo from its Kitchener office (450 Frederick Street, Unit 101)."),
      { q: "Does the RTA cover student rentals near the Waterloo universities?", a: "Most off-campus apartments and houses rented by the room are covered by Ontario's Residential Tenancies Act. On-campus residences are generally exempt, and so are arrangements where you share a kitchen or bathroom with the owner." },
    ],
  },
  kingston: {
    orgs: [
      { name: "Kingston Community Legal Clinic", what: "Kingston's community legal clinic (serving the community since 1988), helping eligible residents with tenant and housing law.", href: "https://kclc.ca/", phone: "613-541-0777" },
      ACTO,
      LAO,
    ],
    faqs: [
      ON_FAQ_CLINIC("Kingston", "The Kingston Community Legal Clinic (613-541-0777) serves eligible Kingston residents."),
      { q: "Are Kingston student rentals covered by Ontario tenant law?", a: "Usually. Off-campus rentals are generally covered by the Residential Tenancies Act, while university residences are generally exempt. A clinic can confirm your case." },
    ],
  },
  oshawa: {
    orgs: [
      { name: "Durham Community Legal Clinic", what: "The community legal clinic for Durham Region, including Oshawa, with tenant and housing help for eligible residents.", href: "https://www.durhamcommunitylegalclinic.ca/", address: "200 John Street West, Unit B1, Oshawa", phone: "905-728-7321" },
      ACTO,
      LAO,
    ],
    faqs: [
      ON_FAQ_CLINIC("Oshawa", "The Durham Community Legal Clinic (200 John Street West, Unit B1, Oshawa, 905-728-7321) serves Durham Region."),
      { q: "Is there free help for an eviction hearing in Oshawa?", a: "Yes. Eligible tenants can get help from the Durham Community Legal Clinic, and Tenant Duty Counsel is available on LTB hearing days." },
    ],
  },
  vancouver: {
    orgs: [
      TRAC,
      { name: "Vancouver Tenants Union", what: "A member-run tenant union that helps Vancouver renters organize and deal with landlords.", href: "https://www.vancouvertenantsunion.ca/", address: "216 – 268 Keefer Street, Vancouver" },
      APB,
    ],
    faqs: [
      { q: "Is there a tenant union in Vancouver?", a: "Yes. The Vancouver Tenants Union is a member-run union that helps renters organize. For legal information, TRAC's tenant info line (604-255-0546) and Access Pro Bono's free clinics are good first stops." },
      { q: "Where is the RTB office for Vancouver tenants?", a: "The Residential Tenancy Branch office is at 400 – 5021 Kingsway in Burnaby. You can also apply online, or file paper forms at a Service BC centre." },
    ],
  },
  burnaby: {
    orgs: [TRAC, APB],
    note: "Burnaby is home to the Residential Tenancy Branch's own office (400 – 5021 Kingsway), where you can file paper applications and fee waiver forms in person.",
    faqs: [
      { q: "Can I file my RTB application in person in Burnaby?", a: "Yes. The Residential Tenancy Branch office is at 400 – 5021 Kingsway, Burnaby. Paper applications and the RTB-17 fee waiver form can be submitted there or at a Service BC centre." },
      { q: "Where can Burnaby tenants get free legal advice?", a: "TRAC offers tenant information and templates province-wide (604-255-0546), and Access Pro Bono runs free legal advice clinics for people who can't afford a lawyer." },
    ],
  },
  surrey: {
    orgs: [TRAC, APB],
    faqs: [
      { q: "Where can Surrey tenants file a dispute?", a: "Online through the Residential Tenancy Branch, or with paper forms at a Service BC centre or the RTB office in Burnaby (400 – 5021 Kingsway). The filing fee is $100, and low-income tenants can ask for a waiver." },
      { q: "Is there free tenant advice for Surrey renters?", a: "Yes. TRAC's tenant info line (604-255-0546) covers all of BC, and Access Pro Bono offers free legal advice clinics for eligible people." },
    ],
  },
  victoria: {
    orgs: [
      { name: "Together Against Poverty Society (TAPS)", what: "Free tenant legal advocacy in Greater Victoria, including help at RTB hearings.", href: "https://www.tapsbc.ca/", address: "828 View Street, Victoria" },
      { name: "The Law Centre (University of Victoria)", what: "A clinical law program of UVic's Faculty of Law that gives free legal help to eligible people in Victoria.", href: "https://thelawcentre.ca/" },
      TRAC,
    ],
    faqs: [
      { q: "Who helps Victoria tenants at RTB hearings for free?", a: "The Together Against Poverty Society (TAPS) at 828 View Street offers free tenant legal advocacy, and UVic's Law Centre gives free legal help to eligible people." },
      { q: "Do Victoria tenants have to go to Burnaby for a hearing?", a: "No. Most RTB hearings are held by phone or video, and you can apply online or at a Service BC centre." },
    ],
  },
  calgary: {
    orgs: [
      { name: "Calgary Legal Guidance", what: "A Calgary legal clinic offering free legal help to eligible low-income residents.", href: "https://clg.ab.ca/" },
      { name: "Student Legal Assistance", what: "A pro bono clinic run by University of Calgary law students that helps low-income Calgary-area residents, including with landlord-tenant problems.", href: "https://slacalgary.com/", phone: "403-220-6637" },
    ],
    faqs: [
      { q: "Where can Calgary tenants get free legal help?", a: "Calgary Legal Guidance and Student Legal Assistance (403-220-6637) both help eligible low-income Calgarians. Student Legal Assistance handles landlord-tenant matters." },
      { q: "Can I file an RTDRS application in person in Calgary?", a: "No. The RTDRS no longer offers in-person service. Apply online through RTDRS eFiling, by fax or by mail. The fee is $75 for claims of $7,500 or less." },
    ],
  },
  edmonton: {
    orgs: [
      { name: "Edmonton Community Legal Centre (ECLC)", what: "Free legal help for eligible Edmontonians, including housing and tenancy.", href: "https://www.eclc.ca/", address: "200, 10020 100 Street, Edmonton" },
      { name: "Student Legal Services of Edmonton", what: "A University of Alberta student-run clinic offering free legal help to eligible people in Edmonton.", href: "https://www.slsedmonton.com/", address: "11036 88 Avenue, Edmonton" },
    ],
    faqs: [
      { q: "Where can Edmonton tenants get free legal help?", a: "The Edmonton Community Legal Centre (200, 10020 100 Street) and Student Legal Services of Edmonton (11036 88 Avenue) both help eligible residents with tenancy problems." },
      { q: "How do Edmonton tenants file with the RTDRS?", a: "Online through RTDRS eFiling, by fax or by mail; there's no in-person service. The fee is $75 for claims of $7,500 or less, and you can ask for a waiver." },
    ],
  },
  montreal: {
    orgs: [
      RCLALQ,
      { name: "Projet Genèse / Project Genesis", what: "A Côte-des-Neiges community organization that helps residents with housing and tenant rights, in English and French.", href: "https://genese.qc.ca/", phone: "514-738-2036" },
    ],
    faqs: [
      { q: "How do I find the comité logement for my Montreal neighbourhood?", a: "The RCLALQ (Regroupement des comités logement et associations de locataires du Québec) lists its member committees, many of them in Montreal neighbourhoods. They give free information on leases, rent increases and repossessions." },
      { q: "What number do Montreal tenants call for the TAL?", a: "For Montreal, Laval and Longueuil, the Tribunal administratif du logement's number is 514 873-2245." },
    ],
  },
  "quebec-city": {
    orgs: [
      { name: "Le BAIL (Bureau d'animation et information logement du Québec métropolitain)", what: "A Quebec City tenants' organization that has defended tenants' rights since 1970.", href: "https://www.lebail.qc.ca/" },
      RCLALQ,
    ],
    faqs: [
      { q: "Is there a tenants' association in Quebec City?", a: "Yes. Le BAIL (Bureau d'animation et information logement du Québec métropolitain) has helped Quebec City tenants since 1970. The RCLALQ member list shows other local committees." },
      { q: "What number do Quebec City tenants call for the TAL?", a: "Outside Montreal, Laval and Longueuil, call the Tribunal administratif du logement at 1 800 683-2245." },
    ],
  },
  laval: {
    orgs: [
      { name: "ACEF de Laval (housing service)", what: "Gives Laval tenants free information and support on leases, rent increases, unsanitary housing, discrimination and renovations (by appointment).", href: "https://www.aceflaval.com/services-offerts/logement/" },
      RCLALQ,
    ],
    faqs: [
      { q: "Where can Laval tenants get free housing help?", a: "The ACEF de Laval's housing service offers free information and support to tenants, by appointment. The RCLALQ member list shows other tenant committees in the region." },
      { q: "What number do Laval tenants call for the TAL?", a: "Laval is in the Montreal calling area for the Tribunal administratif du logement: 514 873-2245." },
    ],
  },
  winnipeg: {
    orgs: [
      { name: "Community Unemployed Help Centre (CUHC)", what: "A Winnipeg advocacy centre that helps people with income and housing problems.", href: "https://cuhc.mb.ca/", address: "102B – 275 Broadway, Winnipeg", phone: "204-942-6556" },
      MBLA,
      CLEA,
    ],
    note: "The Residential Tenancies Branch's main office is downtown at 1700 – 155 Carlton Street.",
    faqs: [
      { q: "Where is the Residential Tenancies Branch in Winnipeg?", a: "At 1700 – 155 Carlton Street, Winnipeg. Phone 1-800-782-8403; the RTB is replacing its local numbers with this one toll-free number from January 1, 2027. A tenant claim for compensation costs $50." },
      { q: "Who can help me prepare for an RTB hearing in Winnipeg?", a: "The Community Unemployed Help Centre (102B – 275 Broadway) helps with housing problems, Legal Aid Manitoba can help eligible tenants, and CLEA publishes a free tenant FAQ." },
    ],
  },
  brandon: {
    orgs: [MBLA, CLEA],
    note: "Brandon has its own Residential Tenancies Branch office at 143 – 340 9th Street (phone 1-800-782-8403 from January 1, 2027, when the local numbers are discontinued).",
    faqs: [
      { q: "Is there a Residential Tenancies Branch office in Brandon?", a: "Yes. The RTB's Brandon office is at 143 – 340 9th Street; from January 1, 2027, call 1-800-782-8403. It has its own version of the tenant claim form." },
      { q: "Where can Brandon tenants get free legal information?", a: "The Community Legal Education Association (CLEA) publishes a free tenant FAQ, and Legal Aid Manitoba helps eligible lower-income Manitobans." },
    ],
  },
  halifax: {
    orgs: [
      { name: "Dalhousie Legal Aid Service", what: "A Halifax community legal clinic run by Dalhousie's law school, with tenant help and the Tenants' Rights Guide.", href: "https://www.dal.ca/faculty/law/dlas.html" },
      NSLA,
      LISNS,
    ],
    faqs: [
      { q: "Where can Halifax tenants get free legal help?", a: "Dalhousie Legal Aid Service is a community legal clinic that helps tenants and publishes the Tenants' Rights Guide. Nova Scotia Legal Aid helps eligible residents, and LISNS offers free legal information." },
      { q: "How much does it cost to file a tenancy dispute in Halifax?", a: "A Form J application to the Director of Residential Tenancies costs $31.15. You may not have to pay if you receive Income Assistance, Social Assistance or the GIS." },
    ],
  },
  dartmouth: {
    orgs: [DLAS, NSLA, LISNS],
    faqs: [
      { q: "Where can Dartmouth tenants get free legal help?", a: "Dalhousie Legal Aid Service's Tenants' Rights Guide covers Nova Scotia tenancies, Nova Scotia Legal Aid helps eligible residents, and LISNS offers free legal information, including on the 5% rent cap." },
      { q: "Does the 5% rent cap apply in Dartmouth?", a: "Yes. Nova Scotia's 5% cap applies across the province, including Dartmouth, until December 31, 2027. It covers existing tenants, not new leases with new tenants." },
    ],
  },
  regina: {
    orgs: [PBLS],
    note: "The Office of Residential Tenancies has its Regina office at 304 – 1855 Victoria Avenue.",
    faqs: [
      { q: "Where is the Office of Residential Tenancies in Regina?", a: "At 304 – 1855 Victoria Avenue, Regina. The province-wide phone number is 1-888-215-2222, and an application costs $50 unless you get a fee-waiver certificate." },
      { q: "Can Regina tenants get free legal advice?", a: "Pro Bono Law Saskatchewan runs free legal advice clinics for people who can't afford a lawyer." },
    ],
  },
  saskatoon: {
    orgs: [
      { name: "CLASSIC (Community Legal Assistance Services for Saskatoon Inner City)", what: "A Saskatoon community legal clinic offering free legal help to eligible residents, including tenants.", href: "https://classiclaw.ca/", phone: "306-657-6100" },
      PBLS,
    ],
    note: "The Office of Residential Tenancies has a Saskatoon office at 122 3rd Avenue North.",
    faqs: [
      { q: "Is there a free legal clinic for Saskatoon tenants?", a: "Yes. CLASSIC (306-657-6100) offers free legal help to eligible Saskatoon residents, and Pro Bono Law Saskatchewan runs free advice clinics." },
      { q: "Does the Office of Residential Tenancies have a Saskatoon office?", a: "Yes, at 122 3rd Avenue North. You can also reach the ORT at 1-888-215-2222." },
    ],
  },
  moncton: {
    orgs: [PLEIS, NBCTR],
    faqs: [
      { q: "Who can Moncton tenants call about a dispute?", a: "The Tenant and Landlord Relations Office at 1-888-762-8600. PLEIS-NB has free plain-language tenant guides." },
      { q: "Is there a tenant rights group in New Brunswick?", a: "Yes. The NB Coalition for Tenants Rights shares information and advocates for tenants. It doesn't give legal representation." },
    ],
  },
  fredericton: {
    orgs: [PLEIS, NBCTR],
    faqs: [
      { q: "Where can Fredericton tenants get free legal information?", a: "PLEIS-NB's Tenant Information Program has free guides for New Brunswick tenants. You can contact the Tenant and Landlord Relations Office at 1-888-762-8600." },
      { q: "Can a Fredericton landlord raise the rent by any amount?", a: "No. New Brunswick caps rent increases at 3% every 12 months (maintained for 2027) and requires six months' written notice. A tenant can request a review through the Tenant and Landlord Relations Office within 60 days of the notice." },
    ],
  },
  "saint-john": {
    orgs: [PLEIS, NBCTR],
    faqs: [
      { q: "Who handles tenancy disputes in Saint John?", a: "New Brunswick's Tenant and Landlord Relations Office, toll-free 1-888-762-8600." },
      { q: "Where can Saint John tenants learn their rights?", a: "PLEIS-NB's Tenant Information Program publishes free tenant guides, and the NB Coalition for Tenants Rights shares tenant information." },
    ],
  },
  charlottetown: {
    orgs: [
      { name: "Community Legal Information (CLI) PEI", what: "Free legal information and referrals for Islanders, including tenant rights.", href: "https://legalinfopei.ca/", address: "53 Grafton Street, Charlottetown", phone: "902-892-0853" },
    ],
    note: "The Residential Tenancy Office is in Charlottetown at Suite 501, 134 Kent Street (902-368-7878).",
    faqs: [
      { q: "Where is the PEI Rental Office in Charlottetown?", a: "Suite 501, National Bank Tower, 134 Kent Street, Charlottetown. Phone 902-368-7878, or toll-free in PEI 1-800-501-6268." },
      { q: "Can my Charlottetown landlord raise the rent for a new tenant?", a: "No. In PEI, rent is tied to the unit, not the tenant, so it can't go up just because a new tenant moves in. The 2026 allowable increase is 2% and the 2027 increase is 2.1%." },
    ],
  },
  "st-johns": {
    orgs: [
      { name: "Public Legal Information Association of NL (PLIAN)", what: "Free legal information and lawyer referrals for people in Newfoundland and Labrador.", href: "https://publiclegalinfo.com/" },
    ],
    faqs: [
      { q: "How do St. John's tenants file a tenancy dispute?", a: "Send an Application for Dispute Resolution to Residential Tenancies by email (landlordtenant@gov.nl.ca), mail or fax. The fee is $20, except a tenant's application only for return of a security deposit, which is free." },
      { q: "Where can St. John's tenants get free legal information?", a: "The Public Legal Information Association of NL (PLIAN) offers free legal information and referrals." },
    ],
  },
};

// Internal pages for each province: hub, city guide pattern, and eviction/notice posts.
export const PROVINCE_HUB: Record<Province, string> = {
  ON: "/canada/ontario", BC: "/canada/british-columbia", AB: "/canada/alberta", QC: "/canada/quebec",
  MB: "/canada/manitoba", NS: "/canada/nova-scotia", SK: "/canada/saskatchewan", NB: "/canada/new-brunswick",
  PE: "/canada/prince-edward-island", NL: "/canada/newfoundland-and-labrador",
};

// Batch 6: city by-laws and municipal programs that change what renters can do
// locally. Each entry paraphrases the city's own page (checked December 14,
// 2026). Cities without a verified local rental rule are simply left out.
export interface CityRule {
  title: string;
  text: string;
  href: string;
  source: string;
}

export const CITY_RULES: Record<string, CityRule[]> = {
  toronto: [
    {
      title: "RentSafeTO: Apartment Building Standards",
      text: "Toronto's RentSafeTO program is a by-law enforcement program for apartment buildings with three or more storeys and 10 or more units. Every such rental building must register with the program, and the City publishes building evaluation results on an interactive map you can check before you rent.",
      href: "https://www.toronto.ca/community-people/housing-shelter/rental-housing-rights-information/housing-property-standards/apartment-building-standards/rentsafeto-for-tenants/",
      source: "City of Toronto: RentSafeTO for Tenants",
    },
  ],
  ottawa: [
    {
      title: "Rental Housing Property Management By-law (No. 2020-255)",
      text: "Ottawa landlords must have a process for tenants to make service requests verbally, in writing and by electronic text, and must keep a record of those requests for City by-law officers. The City's tenant guide says to report a request to the City if the landlord hasn't responded within 24 hours for urgent repairs or 7 days for non-urgent repairs.",
      href: "https://ottawa.ca/en/living-ottawa/rental-housing/tenants-rights-and-responsibilities/requesting-repairs-or-other-services",
      source: "City of Ottawa: Requesting repairs or other services",
    },
  ],
  mississauga: [
    {
      title: "Rental Standards Program (Rental Apartment Buildings By-law 0089-2022)",
      text: "Mississauga's Rental Standards Program, launched in July 2022, enforces maintenance standards in purpose-built rental apartment buildings, which must register with the City every year. If your landlord isn't fixing a maintenance problem in your apartment building, the City says you can report it to the program.",
      href: "https://www.mississauga.ca/city-of-mississauga-news/news/report-maintenance-issues-with-your-rental-apartment/",
      source: "City of Mississauga: Report maintenance issues with your rental apartment",
    },
  ],
  brampton: [
    {
      title: "Residential Rental Licensing (RRL) Pilot Program",
      text: "Since January 1, 2026, owners of rental properties with one to four units anywhere in Brampton need a Residential Rental Licence, renewed every year, before they advertise, collect rent or let anyone move in. Additional Residential Units (such as basement apartments) must also be registered with the City. The pilot runs until December 31, 2028.",
      href: "https://www.brampton.ca/EN/Business/Licensing/Residential-Rental-Licensing",
      source: "City of Brampton: Residential Rental Licensing Pilot Program",
    },
  ],
  hamilton: [
    {
      title: "Renovation Licence and Relocation By-law 24-055",
      text: "In effect since January 1, 2025, Hamilton's by-law applies when a landlord serves an N13 for renovations that require the tenant to move out. The landlord must apply for a City renovation licence within seven days of serving the N13, and work can't start until the licence is issued. Tenants who use their right of first refusal (in writing, within 120 days of the N13) are entitled to temporary accommodation or compensation under the by-law. N13 disputes still go to the LTB.",
      href: "https://www.hamilton.ca/build-invest-grow/starting-small-business/business-licences/renovation-licence-and-relocation-by",
      source: "City of Hamilton: Renovation Licence and Relocation By-law",
    },
  ],
  london: [
    {
      title: "Residential Rental Unit Licensing By-law (CP-19)",
      text: "London requires a licence for rental properties of four units or less; units in apartment buildings, stacked townhouses and townhouses are exempt. A licence is valid for one year, and the City's Property Inquiry System lets you check whether a property has an active rental licence.",
      href: "https://london.ca/business-development/business-licences/residential-rental-unit-licences",
      source: "City of London: Residential rental unit licences",
    },
  ],
  waterloo: [
    {
      title: "Rental Housing Licensing By-law",
      text: "In Waterloo, units rented for more than 30 days in buildings under three storeys need a long-term rental licence (apartment buildings don't). Licensed landlords must give tenants a copy of the licence and the City's Tenant and Landlord Rights and Obligations Information Package, including before ending a tenancy or filing at the LTB. You can check online whether a rental is licensed; new requirements started July 1, 2026.",
      href: "https://www.waterloo.ca/building-and-renovating/residential-rental-licences/",
      source: "City of Waterloo: Residential rental licences",
    },
  ],
  oshawa: [
    {
      title: "Residential Rental Housing Licence (Licensing By-law, Schedule P)",
      text: "Rental properties in the area around Durham College and Ontario Tech University need a City licence. Licensed rentals must meet the Fire Code, Electrical Code, Building Code and the City's zoning and property standards by-laws. Owner-occupied homes renting no more than two bedrooms are exempt.",
      href: "https://www.oshawa.ca/business-development/housing-permits-and-licences/residential-rental-housing/",
      source: "City of Oshawa: Residential Rental Housing",
    },
  ],
  halifax: [
    {
      title: "Residential Rental Registry (By-law R-400) and By-law M-200",
      text: "Owners of residential rental properties in the Halifax Regional Municipality must register them with the municipality under By-law R-400 (registration is not a permit and doesn't confirm legal use). Minimum standards for rental housing are set by By-law M-200, Respecting Standards for Residential Occupancies.",
      href: "https://www.halifax.ca/business/doing-business-halifax/residential-rental-registry",
      source: "Halifax: Residential Rental Registry",
    },
  ],
  dartmouth: [
    {
      title: "Residential Rental Registry (By-law R-400) and By-law M-200",
      text: "Dartmouth is part of the Halifax Regional Municipality, so rental properties here must be registered with the municipality under By-law R-400 (registration is not a permit and doesn't confirm legal use), and By-law M-200 sets minimum standards for residential occupancies.",
      href: "https://www.halifax.ca/business/doing-business-halifax/residential-rental-registry",
      source: "Halifax: Residential Rental Registry",
    },
  ],
  // Batch 95: more city-specific municipal rules, paraphrased from each city's
  // own website (checked December 24, 2026). Cities without a verified local
  // rental rule are left out.
  kitchener: [
    {
      title: "Lodging House Licensing (Municipal Code Chapter 553)",
      text: "Kitchener licenses lodging houses: dwelling units where five or more people, not counting a resident owner, rent rooms and share the kitchen and other common areas, which can include student residences. Operators must have a licence and a dedicated responsible person, display a Lodging House Handbook, and still meet their obligations to renters under the Residential Tenancies Act.",
      href: "https://www.kitchener.ca/business-in-kitchener/licences/lodging-houses/",
      source: "City of Kitchener: Lodging houses",
    },
  ],
  kingston: [
    {
      title: "Property Standards Complaints",
      text: "If you rent in Kingston and have a problem with the condition of your rental, the City says to tell your landlord first, ideally in writing, and keep copies. If the landlord doesn't fix it within a reasonable time, you can email the City's by-law enforcement office, call 613-546-0000, or submit a property standards complaint online through a MyKingston account. The City says a Property Standards Inspector will contact you within two weeks to schedule an inspection.",
      href: "https://www.cityofkingston.ca/bylaws-and-animal-services/commonly-requested-bylaws/property-standards/",
      source: "City of Kingston: Property Standards",
    },
  ],
  vancouver: [
    {
      title: "Long-Term Rental Business Licence",
      text: "In Vancouver, anyone renting out a residential property they own, including an investment property, for 90 days or more at a time needs a long-term rental business licence, even if they hire a property manager.",
      href: "https://vancouver.ca/doing-business/residential-rental-property.aspx",
      source: "City of Vancouver: Residential rental property business licences",
    },
  ],
  burnaby: [
    {
      title: "Tenant Protection Bylaw (redevelopment)",
      text: "Burnaby's Tenant Protection Bylaw applies to new redevelopments with tenant assistance obligations from July 1, 2026. It covers redevelopment of privately owned rental buildings with five or more purpose-built rental units. Eligible tenants, meaning households living there on the day the four-month notice to end tenancy is issued, can get help finding a new place, moving support, rent top-up payments or a lump sum, and the right to a replacement unit in the new building with the same number of bedrooms at the same rent, plus any Residential Tenancy Act-approved increases. The Burnaby Renters Office can be reached at 604-294-7750.",
      href: "https://www.burnaby.ca/our-city/programs-and-policies/housing/tenant-protection",
      source: "City of Burnaby: Tenant Protection",
    },
  ],
  surrey: [
    {
      title: "Tenant Protection Bylaw (No. 21788)",
      text: "Adopted on October 20, 2025, Surrey's Tenant Protection Bylaw sets out how tenants displaced by redevelopment of multi-unit rental buildings with six or more units must be helped. The applicant must give tenants an initial notice within two weeks of submitting a complete application, including the Tenant Protection Bylaw, the Rental Replacement Policy, information on tenant rights under the Residential Tenancy Act, and contact details for the designated Tenant Relocation Coordinator. After that, tenants must get updates at least every six months.",
      href: "https://www.surrey.ca/renovating-building-development/land-planning-development/land-development-application-process/submitting-a-development-application/rental-housing-redevelopment",
      source: "City of Surrey: Rental Housing Redevelopment",
    },
  ],
  victoria: [
    {
      title: "Tenant Protection During Redevelopment Bylaw",
      text: "Victoria's Tenant Protection During Redevelopment Bylaw supports tenants whose rental home is being redeveloped. All tenants living at the property when the development permit application is made qualify. Compensation depends on how long you have lived there, from 2 months' rent for one year or less up to 24 months' rent for over 40 years, based on your current rent or the CMHC average market rent, whichever is higher. Support can also include moving costs, help finding another place, and a right of first refusal to return at below-market rates where applicable. The City notes that if you sign a Mutual Agreement to End Tenancy, it would not be able to apply the bylaw's protections.",
      href: "https://www.victoria.ca/community-culture/housing/renters-hub/eviction-redevelopment-rights-and-resources",
      source: "City of Victoria: Eviction from Redevelopment: Rights and Resources",
    },
  ],
  edmonton: [
    {
      title: "City of Edmonton Tenant Support and Rental Standards",
      text: "The City of Edmonton's Tenant Support service gives information and mediation for disputes between tenants and landlords; call 780-496-5959. If a rental doesn't appear to meet Alberta Health Services' Minimum Housing and Health Standards, Environmental Public Health takes reports at 780-735-1800 or 1-833-476-4733.",
      href: "https://www.edmonton.ca/residential_neighbourhoods/problem-properties-of-edmonton",
      source: "City of Edmonton: Problem Properties in Edmonton",
    },
  ],
  montreal: [
    {
      title: "City Inspections of Rental Housing",
      text: "The City of Montréal inspects thousands of buildings and dwellings each year and can ask owners to make corrections. If a tenant reports a dwelling in poor condition, the City may inspect it, whether it is in a triplex, a tower or a co-op, and the process can vary by borough. The City also runs preventive inspections of buildings with six or more dwellings, focused on the outside and common areas.",
      href: "https://montreal.ca/articles/inspection-dun-logement-locatif-quoi-sattendre-98463",
      source: "Ville de Montréal: Inspection d'un logement locatif : à quoi s'attendre",
    },
  ],
  laval: [
    {
      title: "Laval Housing Code (Code du logement)",
      text: "Since 2018, Laval's Housing Code has set rules for most rental homes, dwellings and rooms in the city, covering mould, pests, repairs and basic equipment such as hot water and heating. The City can require repairs when, for example, mould covers more than 10 sq. ft. on one wall, cockroaches, bedbugs or rodents are present, heating can't keep a minimum temperature, or there is no hot water. The Code also requires occupants to report bedbugs to the owner.",
      href: "https://www.laval.ca/aides-subventions/habitation-logement/salubrite-entretien-logements/",
      source: "Ville de Laval: Salubrité et entretien des logements",
    },
  ],
  winnipeg: [
    {
      title: "Rental Unit Complaints to the City (311)",
      text: "Under Winnipeg's Neighbourhood Liveability By-law, if you have a problem with your rental unit, the City says to contact your rental manager, owner or caretaker first. If the problem isn't resolved, you can contact the province's Residential Tenancies Branch or file a complaint with the City by calling 311. If an inspection is needed, the City says it will inspect within 10 days of the request.",
      href: "https://www.winnipeg.ca/services-programs/bylaws-enforcement/property-neighbourhood-standards",
      source: "City of Winnipeg: Property & neighbourhood standards",
    },
  ],
  "saint-john": [
    {
      title: "Minimum Property Standards Program",
      text: "Saint John's Minimum Property Standards Program inspects rented residential apartments in the city to make sure they meet minimum requirements for health, safety and comfort. The City's One-Stop Development Shop can be reached at 506-658-4455.",
      href: "https://saintjohn.ca/en/city-hall/permits-licenses-and-service-requests/renovating-repairs-or-building-something-new/minimum-property-standards",
      source: "City of Saint John: Minimum Property Standards",
    },
  ],
};
