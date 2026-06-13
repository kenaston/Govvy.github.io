import type { County, CountyRegion, LocalResource } from "./types";

/**
 * All 67 Florida counties. `slug` matches the county's FloridaHealth
 * subdomain (e.g. https://alachua.floridahealth.gov). `website` is the
 * official county government site where it is confidently known.
 */
export const counties: County[] = [
  { name: "Alachua", slug: "alachua", seat: "Gainesville", region: "North Central", website: "https://alachuacounty.us/" },
  { name: "Baker", slug: "baker", seat: "Macclenny", region: "Northeast" },
  { name: "Bay", slug: "bay", seat: "Panama City", region: "Northwest", website: "https://www.baycountyfl.gov/" },
  { name: "Bradford", slug: "bradford", seat: "Starke", region: "North Central" },
  { name: "Brevard", slug: "brevard", seat: "Titusville", region: "Central East", website: "https://www.brevardfl.gov/" },
  { name: "Broward", slug: "broward", seat: "Fort Lauderdale", region: "Southeast", website: "https://www.broward.org/" },
  { name: "Calhoun", slug: "calhoun", seat: "Blountstown", region: "Northwest" },
  { name: "Charlotte", slug: "charlotte", seat: "Punta Gorda", region: "Southwest", website: "https://www.charlottecountyfl.gov/" },
  { name: "Citrus", slug: "citrus", seat: "Inverness", region: "Tampa Bay", website: "https://www.citrusbocc.com/" },
  { name: "Clay", slug: "clay", seat: "Green Cove Springs", region: "Northeast", website: "https://www.claycountygov.com/" },
  { name: "Collier", slug: "collier", seat: "Naples", region: "Southwest", website: "https://www.colliercountyfl.gov/" },
  { name: "Columbia", slug: "columbia", seat: "Lake City", region: "North Central" },
  { name: "DeSoto", slug: "desoto", seat: "Arcadia", region: "Southwest" },
  { name: "Dixie", slug: "dixie", seat: "Cross City", region: "North Central" },
  { name: "Duval", slug: "duval", seat: "Jacksonville", region: "Northeast", website: "https://www.coj.net/" },
  { name: "Escambia", slug: "escambia", seat: "Pensacola", region: "Northwest", website: "https://myescambia.com/" },
  { name: "Flagler", slug: "flagler", seat: "Bunnell", region: "Northeast", website: "https://www.flaglercounty.gov/" },
  { name: "Franklin", slug: "franklin", seat: "Apalachicola", region: "Northwest" },
  { name: "Gadsden", slug: "gadsden", seat: "Quincy", region: "Northwest" },
  { name: "Gilchrist", slug: "gilchrist", seat: "Trenton", region: "North Central" },
  { name: "Glades", slug: "glades", seat: "Moore Haven", region: "Southwest" },
  { name: "Gulf", slug: "gulf", seat: "Port St. Joe", region: "Northwest" },
  { name: "Hamilton", slug: "hamilton", seat: "Jasper", region: "North Central" },
  { name: "Hardee", slug: "hardee", seat: "Wauchula", region: "Central" },
  { name: "Hendry", slug: "hendry", seat: "LaBelle", region: "Southwest" },
  { name: "Hernando", slug: "hernando", seat: "Brooksville", region: "Tampa Bay", website: "https://www.hernandocounty.us/" },
  { name: "Highlands", slug: "highlands", seat: "Sebring", region: "Central", website: "https://www.highlandsfl.gov/" },
  { name: "Hillsborough", slug: "hillsborough", seat: "Tampa", region: "Tampa Bay", website: "https://hcfl.gov/" },
  { name: "Holmes", slug: "holmes", seat: "Bonifay", region: "Northwest" },
  { name: "Indian River", slug: "indianriver", seat: "Vero Beach", region: "Central East", website: "https://www.ircgov.com/" },
  { name: "Jackson", slug: "jackson", seat: "Marianna", region: "Northwest" },
  { name: "Jefferson", slug: "jefferson", seat: "Monticello", region: "North Central" },
  { name: "Lafayette", slug: "lafayette", seat: "Mayo", region: "North Central" },
  { name: "Lake", slug: "lake", seat: "Tavares", region: "Central", website: "https://www.lakecountyfl.gov/" },
  { name: "Lee", slug: "lee", seat: "Fort Myers", region: "Southwest", website: "https://www.leegov.com/" },
  { name: "Leon", slug: "leon", seat: "Tallahassee", region: "North Central", website: "https://cms.leoncountyfl.gov/" },
  { name: "Levy", slug: "levy", seat: "Bronson", region: "North Central" },
  { name: "Liberty", slug: "liberty", seat: "Bristol", region: "Northwest" },
  { name: "Madison", slug: "madison", seat: "Madison", region: "North Central" },
  { name: "Manatee", slug: "manatee", seat: "Bradenton", region: "Tampa Bay", website: "https://www.mymanatee.org/" },
  { name: "Marion", slug: "marion", seat: "Ocala", region: "Central", website: "https://www.marionfl.org/" },
  { name: "Martin", slug: "martin", seat: "Stuart", region: "Central East", website: "https://www.martin.fl.us/" },
  { name: "Miami-Dade", slug: "miamidade", seat: "Miami", region: "Southeast", website: "https://www.miamidade.gov/" },
  { name: "Monroe", slug: "monroe", seat: "Key West", region: "Southeast", website: "https://www.monroecounty-fl.gov/" },
  { name: "Nassau", slug: "nassau", seat: "Fernandina Beach", region: "Northeast", website: "https://www.nassaucountyfl.com/" },
  { name: "Okaloosa", slug: "okaloosa", seat: "Crestview", region: "Northwest", website: "https://myokaloosa.com/" },
  { name: "Okeechobee", slug: "okeechobee", seat: "Okeechobee", region: "Central" },
  { name: "Orange", slug: "orange", seat: "Orlando", region: "Central", website: "https://www.orangecountyfl.net/" },
  { name: "Osceola", slug: "osceola", seat: "Kissimmee", region: "Central", website: "https://www.osceola.org/" },
  { name: "Palm Beach", slug: "palmbeach", seat: "West Palm Beach", region: "Southeast", website: "https://discover.pbc.gov/" },
  { name: "Pasco", slug: "pasco", seat: "Dade City", region: "Tampa Bay", website: "https://www.pascocountyfl.net/" },
  { name: "Pinellas", slug: "pinellas", seat: "Clearwater", region: "Tampa Bay", website: "https://pinellas.gov/" },
  { name: "Polk", slug: "polk", seat: "Bartow", region: "Central", website: "https://www.polk-county.net/" },
  { name: "Putnam", slug: "putnam", seat: "Palatka", region: "Northeast" },
  { name: "Santa Rosa", slug: "santarosa", seat: "Milton", region: "Northwest", website: "https://www.santarosa.fl.gov/" },
  { name: "Sarasota", slug: "sarasota", seat: "Sarasota", region: "Southwest", website: "https://www.scgov.net/" },
  { name: "Seminole", slug: "seminole", seat: "Sanford", region: "Central", website: "https://www.seminolecountyfl.gov/" },
  { name: "St. Johns", slug: "stjohns", seat: "St. Augustine", region: "Northeast", website: "https://www.sjcfl.us/" },
  { name: "St. Lucie", slug: "stlucie", seat: "Fort Pierce", region: "Central East", website: "https://www.stlucieco.gov/" },
  { name: "Sumter", slug: "sumter", seat: "Bushnell", region: "Central", website: "https://www.sumtercountyfl.gov/" },
  { name: "Suwannee", slug: "suwannee", seat: "Live Oak", region: "North Central" },
  { name: "Taylor", slug: "taylor", seat: "Perry", region: "North Central" },
  { name: "Union", slug: "union", seat: "Lake Butler", region: "North Central" },
  { name: "Volusia", slug: "volusia", seat: "DeLand", region: "Central East", website: "https://www.volusia.org/" },
  { name: "Wakulla", slug: "wakulla", seat: "Crawfordville", region: "Northwest" },
  { name: "Walton", slug: "walton", seat: "DeFuniak Springs", region: "Northwest" },
  { name: "Washington", slug: "washington", seat: "Chipley", region: "Northwest" },
];

export const regions: CountyRegion[] = [
  "Northwest",
  "North Central",
  "Northeast",
  "Central",
  "Tampa Bay",
  "Central East",
  "Southwest",
  "Southeast",
];

export const regionBlurbs: Record<CountyRegion, string> = {
  Northwest: "The Panhandle — Pensacola to Tallahassee and the Forgotten Coast.",
  "North Central": "The capital region and the rural heart of north Florida.",
  Northeast: "Jacksonville, the First Coast, and the historic northeast.",
  Central: "Greater Orlando, Polk, and the central highlands.",
  "Tampa Bay": "Tampa, St. Petersburg, and the central Gulf coast.",
  "Central East": "The Space Coast and Treasure Coast along the Atlantic.",
  Southwest: "Fort Myers, Naples, Sarasota, and the southwest Gulf coast.",
  Southeast: "Miami, Fort Lauderdale, the Palm Beaches, and the Keys.",
};

export function countyBySlug(slug: string): County | undefined {
  return counties.find((c) => c.slug === slug);
}

/**
 * Statewide official directories where residents pick their county to reach a
 * local office. Used when a single per-county URL isn't reliably published.
 */
const directories = {
  propertyAppraiser:
    "https://floridarevenue.com/property/Pages/LocalOfficials.aspx",
  taxCollector: "https://floridataxcollectors.com/",
  clerk: "https://www.flclerks.com/Page/FindAClerk",
  elections:
    "https://dos.fl.gov/elections/contacts/supervisor-of-elections/",
  countyDirectory:
    "https://dos.fl.gov/library-archives/research/florida-information/government/local-resources/",
};

/**
 * Builds the set of local resources for a county. The Health Department link
 * is a direct, county-specific page; cross-cutting offices route through the
 * authoritative statewide directory where you select your county.
 */
export function localResourcesFor(county: County): LocalResource[] {
  const list: LocalResource[] = [
    {
      name: `${county.name} County Health Department`,
      summary:
        "Immunizations, WIC, family planning, environmental health, and clinical services close to home.",
      url: `https://${county.slug}.floridahealth.gov/`,
      categories: ["health", "family"],
      direct: true,
    },
  ];

  if (county.website) {
    list.push({
      name: `${county.name} County Government`,
      summary: `The official ${county.name} County portal — local services, commissioners, permits, parks, and assistance programs.`,
      url: county.website,
      categories: ["civic"],
      direct: true,
    });
  } else {
    list.push({
      name: `${county.name} County Government`,
      summary: `Find the official ${county.name} County website in the Florida Association of Counties directory.`,
      url: directories.countyDirectory,
      categories: ["civic"],
    });
  }

  list.push(
    {
      name: `${county.name} County Property Appraiser`,
      summary: `File for your Homestead Exemption and other property-tax savings, and look up property records in ${county.name} County.`,
      url: directories.propertyAppraiser,
      categories: ["saving-money", "housing"],
    },
    {
      name: `${county.name} County Tax Collector`,
      summary: `Pay property taxes, renew vehicle tags, and handle driver-license and business-tax services for ${county.name} County.`,
      url: directories.taxCollector,
      categories: ["transportation", "saving-money", "business"],
    },
    {
      name: `${county.name} Clerk of Court & Comptroller`,
      summary: `Court records, marriage licenses, passports, self-help forms, and official records for ${county.name} County.`,
      url: directories.clerk,
      categories: ["legal", "civic"],
    },
    {
      name: `${county.name} Supervisor of Elections`,
      summary: `Register to vote, request a vote-by-mail ballot, and find polling places in ${county.name} County.`,
      url: directories.elections,
      categories: ["civic"],
    },
  );

  return list;
}
