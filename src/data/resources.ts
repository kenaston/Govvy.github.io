import type { Resource } from "./types";

/**
 * Curated, statewide Florida government (and state-administered) resources.
 * Links point to official .gov / state-affiliated program pages.
 */
export const resources: Resource[] = [
  // ---------------------------------------------------------------- Food
  {
    id: "snap",
    name: "SNAP Food Assistance (ACCESS Florida)",
    summary:
      "Monthly benefits on an EBT card to help families with low incomes buy groceries.",
    description:
      "The Supplemental Nutrition Assistance Program (formerly food stamps) helps individuals and families purchase nutritious food. Apply, renew, and manage your case 24/7 through the MyACCESS portal run by the Department of Children and Families.",
    url: "https://myaccess.myflfamilies.com/",
    phone: "1-850-300-4323",
    agency: "Department of Children and Families",
    categories: ["food", "saving-money"],
    keywords: ["food stamps", "ebt", "groceries", "hunger", "myaccess", "dcf"],
    eligibility: "Low-income individuals and families; income limits apply.",
    free: true,
    featured: true,
  },
  {
    id: "wic",
    name: "Florida WIC",
    summary:
      "Free healthy food, breastfeeding support, and nutrition help for pregnant women, babies, and young children.",
    description:
      "WIC (Women, Infants, and Children) provides nutritious foods, nutrition education, breastfeeding support, and referrals to health and social services for pregnant and postpartum women, infants, and children under five.",
    url: "https://www.floridawic.org/",
    phone: "1-800-342-3556",
    agency: "Florida Department of Health",
    categories: ["food", "family", "health", "saving-money"],
    keywords: ["pregnancy", "infant", "baby", "formula", "nutrition", "breastfeeding"],
    eligibility: "Pregnant/postpartum women and children under 5 who meet income guidelines.",
    free: true,
    featured: true,
  },
  {
    id: "summer-breakspot",
    name: "Summer BreakSpot — Free Meals for Kids",
    summary:
      "Free breakfast and lunch for children and teens when school is out for the summer.",
    description:
      "Summer BreakSpot provides free, nutritious meals to children and teens 18 and under at sites across Florida during the summer. No registration or proof of income is required.",
    url: "https://www.summerbreakspot.org/",
    phone: "211",
    agency: "Florida Department of Agriculture and Consumer Services",
    categories: ["food", "family"],
    keywords: ["kids", "summer", "school", "free lunch", "breakfast"],
    eligibility: "Any child or teen age 18 and under.",
    free: true,
  },
  {
    id: "tca",
    name: "Temporary Cash Assistance (TANF)",
    summary:
      "Short-term cash help for families with children and certain pregnant women.",
    description:
      "Temporary Cash Assistance provides cash benefits to help families with children meet basic needs while they work toward self-sufficiency, along with access to job-training and support services.",
    url: "https://www.myflfamilies.com/services/public-assistance/temporary-cash-assistance",
    phone: "1-850-300-4323",
    agency: "Department of Children and Families",
    categories: ["saving-money", "family"],
    keywords: ["tanf", "welfare", "cash", "low income"],
    eligibility: "Families with children with very low incomes.",
    free: true,
  },

  // ---------------------------------------------------------------- Housing & Utilities
  {
    id: "fl-housing-homebuyer",
    name: "Florida Housing — Homebuyer Assistance",
    summary:
      "Down-payment and closing-cost help plus affordable mortgages for first-time and eligible buyers.",
    description:
      "The Florida Housing Finance Corporation offers low-cost, fixed-rate mortgages along with down-payment and closing-cost assistance (such as the Florida Assist and Florida Hometown Heroes programs) to make buying a home more affordable.",
    url: "https://www.floridahousing.org/programs/homebuyer-overview-page",
    agency: "Florida Housing Finance Corporation",
    categories: ["housing", "saving-money"],
    keywords: ["buy a home", "down payment", "first time buyer", "mortgage", "hometown heroes"],
    eligibility: "Income and purchase-price limits vary by county and program.",
    featured: true,
  },
  {
    id: "liheap",
    name: "Home Energy Assistance (LIHEAP)",
    summary:
      "Help paying heating and cooling bills, and assistance during energy emergencies.",
    description:
      "The Low-Income Home Energy Assistance Program helps eligible households pay their home energy bills and handle energy-related crises. Benefits are delivered through local community action agencies.",
    url: "https://www.floridajobs.org/community-planning-and-development/community-services/low-income-home-energy-assistance-program-liheap",
    agency: "FloridaCommerce",
    categories: ["housing", "saving-money"],
    keywords: ["electric bill", "utility", "power bill", "cooling", "heating", "energy"],
    eligibility: "Households at or below income limits; apply through your local agency.",
    free: true,
  },
  {
    id: "weatherization",
    name: "Weatherization Assistance Program",
    summary:
      "Free energy-efficiency upgrades that permanently lower your utility bills.",
    description:
      "The Weatherization Assistance Program provides free home improvements — such as insulation, air sealing, and HVAC repairs — to income-eligible households to reduce energy costs and improve safety and comfort.",
    url: "https://www.floridajobs.org/community-planning-and-development/community-services/weatherization-assistance-program",
    agency: "FloridaCommerce",
    categories: ["housing", "saving-money"],
    keywords: ["insulation", "energy efficiency", "utility bill", "ac repair"],
    eligibility: "Income-eligible homeowners and renters.",
    free: true,
  },
  {
    id: "homestead",
    name: "Homestead Property Tax Exemption",
    summary:
      "Save hundreds each year on property taxes for your primary Florida home.",
    description:
      "Florida's Homestead Exemption can reduce the taxable value of your primary residence by up to $50,000 and caps how fast your assessment can rise (Save Our Homes). Additional exemptions exist for seniors, veterans, and people with disabilities. Apply through your county Property Appraiser.",
    url: "https://floridarevenue.com/property/Pages/Taxpayers_Exemptions.aspx",
    agency: "Florida Department of Revenue",
    categories: ["housing", "saving-money"],
    keywords: ["property tax", "homestead", "save our homes", "exemption", "homeowner"],
    eligibility: "Owners who make the Florida property their permanent residence.",
    featured: true,
  },
  {
    id: "my-safe-fl-home",
    name: "My Safe Florida Home",
    summary:
      "Free home wind inspections and matching grants to harden your home against hurricanes.",
    description:
      "The My Safe Florida Home program offers free wind-mitigation inspections and matching grants (up to $10,000) for improvements like roof and opening upgrades — which can also lower your homeowners insurance premiums.",
    url: "https://mysafeflhome.com/",
    agency: "Florida Department of Financial Services",
    categories: ["housing", "safety", "saving-money"],
    keywords: ["hurricane", "wind mitigation", "insurance", "roof", "shutters", "grant"],
    eligibility: "Florida homeowners of qualifying single-family homes.",
    featured: true,
  },
  {
    id: "lifeline",
    name: "Lifeline Phone & Internet Discount",
    summary:
      "A monthly discount on phone or internet service for households with low incomes.",
    description:
      "Lifeline is a federal program that lowers the monthly cost of phone or broadband service for eligible households. Floridians who receive SNAP, Medicaid, or have qualifying incomes can apply.",
    url: "https://www.lifelinesupport.org/",
    phone: "1-800-234-9473",
    agency: "Universal Service Administrative Co.",
    categories: ["saving-money"],
    keywords: ["phone bill", "internet", "broadband", "cell phone discount"],
    eligibility: "Households on SNAP, Medicaid, SSI, or meeting income limits.",
    free: true,
  },

  // ---------------------------------------------------------------- Health
  {
    id: "medicaid",
    name: "Florida Medicaid",
    summary:
      "Free or low-cost health coverage for eligible children, families, seniors, and people with disabilities.",
    description:
      "Medicaid provides comprehensive health coverage to eligible Floridians, including children, pregnant women, parents, seniors, and people with disabilities. Apply and manage coverage through the MyACCESS portal.",
    url: "https://myaccess.myflfamilies.com/",
    phone: "1-877-711-3662",
    agency: "Agency for Health Care Administration / DCF",
    categories: ["health", "saving-money"],
    keywords: ["health insurance", "medical", "coverage", "doctor"],
    eligibility: "Based on income, age, household, and disability status.",
    featured: true,
  },
  {
    id: "kidcare",
    name: "Florida KidCare",
    summary:
      "Affordable health and dental insurance for children from birth through age 18.",
    description:
      "Florida KidCare offers low-cost or free health and dental coverage for children. Most families pay little or nothing, and many qualify for $15–$20 monthly premiums regardless of income.",
    url: "https://www.floridakidcare.org/",
    phone: "1-888-540-5437",
    agency: "Florida Healthy Kids Corporation",
    categories: ["health", "family", "saving-money"],
    keywords: ["children health insurance", "chip", "kids", "dental", "healthy kids"],
    eligibility: "Children birth–18; premiums based on family size and income.",
    featured: true,
  },
  {
    id: "doh",
    name: "Florida Department of Health",
    summary:
      "Statewide public health services, immunizations, disease prevention, and licensing.",
    description:
      "The Florida Department of Health protects and promotes the health of all residents through county health departments, immunizations, environmental health, vital records, and health-care practitioner licensing.",
    url: "https://www.floridahealth.gov/",
    agency: "Florida Department of Health",
    categories: ["health"],
    keywords: ["public health", "immunization", "vaccine", "clinic"],
  },
  {
    id: "free-clinics",
    name: "Free & Charitable Clinics",
    summary:
      "Free or sliding-scale medical, dental, and pharmacy care for the uninsured.",
    description:
      "The Florida Association of Free and Charitable Clinics connects uninsured and underinsured residents to local clinics offering free or low-cost primary care, dental, vision, and prescription help.",
    url: "https://www.fafcc.org/",
    agency: "Florida Association of Free & Charitable Clinics",
    categories: ["health", "saving-money"],
    keywords: ["uninsured", "free doctor", "clinic", "low cost care"],
    eligibility: "Generally uninsured residents; criteria vary by clinic.",
    free: true,
  },
  {
    id: "shine",
    name: "SHINE — Free Medicare Counseling",
    summary:
      "Free, unbiased one-on-one help understanding Medicare, prescriptions, and insurance.",
    description:
      "SHINE (Serving Health Insurance Needs of Elders) offers free, confidential counseling from trained volunteers to help Medicare beneficiaries and their families compare plans, save on prescriptions, and avoid fraud.",
    url: "https://www.floridashine.org/",
    phone: "1-800-963-5337",
    agency: "Florida Department of Elder Affairs",
    categories: ["health", "seniors", "saving-money"],
    keywords: ["medicare", "insurance counseling", "prescription savings", "part d"],
    eligibility: "Medicare beneficiaries, families, and caregivers.",
    free: true,
  },
  {
    id: "988",
    name: "988 Suicide & Crisis Lifeline",
    summary:
      "Free, confidential mental-health and crisis support, 24 hours a day.",
    description:
      "Call or text 988 to reach trained counselors for emotional distress, suicidal thoughts, or substance-use crises. Support is free and available around the clock for you or someone you care about.",
    url: "https://988lifeline.org/",
    phone: "988",
    agency: "988 Suicide & Crisis Lifeline",
    categories: ["health", "safety"],
    keywords: ["mental health", "crisis", "suicide", "hotline", "depression"],
    free: true,
  },

  // ---------------------------------------------------------------- Disability
  {
    id: "florida-relay",
    name: "Florida Relay (Dial 711)",
    summary:
      "A free 24/7 service so people who are deaf, hard of hearing, or speech-disabled can make phone calls.",
    description:
      "Florida Relay lets callers who are deaf, hard of hearing, deafblind, or speech-disabled communicate by phone with standard telephone users. Just dial 711 to connect with a relay operator — free of charge, any time.",
    url: "https://www.ftri.org/relay",
    phone: "711",
    agency: "Florida Telecommunications Relay, Inc.",
    categories: ["disability"],
    keywords: ["deaf", "hard of hearing", "tty", "captel", "speech"],
    free: true,
  },
  {
    id: "ftri-free-phone",
    name: "Free Specialized Phone Equipment (FTRI)",
    summary:
      "Get a free amplified, captioned, or specialized phone if you have hearing or speech loss.",
    description:
      "Florida Telecommunications Relay, Inc. loans free amplified telephones, captioned phones (CapTel), TTYs, and signaling devices to qualified Florida residents who are deaf, hard of hearing, deafblind, or speech-disabled. Apply online or at a regional distribution center.",
    url: "https://www.ftri.org/free",
    phone: "1-800-222-3448",
    agency: "Florida Telecommunications Relay, Inc.",
    categories: ["disability", "saving-money", "seniors"],
    keywords: ["amplified phone", "captioned phone", "hearing loss", "free phone", "captel", "tty"],
    eligibility: "Permanent FL residents 3+ certified with hearing/speech loss.",
    free: true,
    featured: true,
  },
  {
    id: "vocational-rehab",
    name: "Vocational Rehabilitation",
    summary:
      "Free help for people with disabilities to get, keep, or return to work.",
    description:
      "The Division of Vocational Rehabilitation provides counseling, training, assistive technology, and job-placement services to help Floridians with physical or mental disabilities prepare for and find employment.",
    url: "https://www.rehabworks.org/",
    phone: "1-800-451-4327",
    agency: "Florida Dept. of Education — Vocational Rehabilitation",
    categories: ["disability", "jobs"],
    keywords: ["disability employment", "job training", "assistive technology", "vr"],
    eligibility: "Individuals with a disability that affects employment.",
    free: true,
  },
  {
    id: "blind-services",
    name: "Division of Blind Services",
    summary:
      "Training, technology, and support to help people who are blind or visually impaired live and work independently.",
    description:
      "The Division of Blind Services provides vocational rehabilitation, independent-living training, assistive technology, and educational support for Floridians who are blind or visually impaired, including children and seniors.",
    url: "https://dbs.fldoe.org/",
    phone: "1-800-342-1828",
    agency: "Florida Dept. of Education — Blind Services",
    categories: ["disability"],
    keywords: ["blind", "low vision", "visually impaired", "braille"],
    free: true,
  },
  {
    id: "apd",
    name: "Agency for Persons with Disabilities (APD)",
    summary:
      "Long-term supports for people with developmental and intellectual disabilities.",
    description:
      "APD serves Floridians with developmental disabilities — including autism, cerebral palsy, spina bifida, Down syndrome, and intellectual disabilities — through home and community-based services, waivers, and family support.",
    url: "https://apd.myflorida.com/",
    phone: "1-866-273-2273",
    agency: "Agency for Persons with Disabilities",
    categories: ["disability", "family"],
    keywords: ["developmental disability", "autism", "ibudget", "waiver", "intellectual disability"],
    eligibility: "Individuals with qualifying developmental disabilities.",
    free: true,
  },
  {
    id: "able-united",
    name: "ABLE United Savings Accounts",
    summary:
      "Tax-free savings and investment accounts for people with disabilities — without losing benefits.",
    description:
      "ABLE United is Florida's tax-advantaged savings program that lets eligible individuals with disabilities save and invest money for qualified expenses without jeopardizing SSI, Medicaid, and other means-tested benefits.",
    url: "https://www.ableunited.com/",
    agency: "Florida Prepaid College Board",
    categories: ["disability", "saving-money"],
    keywords: ["able account", "savings", "disability savings", "ssi"],
    eligibility: "Floridians with disabilities that began before age 46.",
    free: true,
  },
  {
    id: "disabled-parking",
    name: "Disabled Parking Permit",
    summary:
      "Apply for a disabled parking placard or license plate.",
    description:
      "Florida residents with qualifying disabilities can obtain a disabled parking permit (placard) or specialty plate through their county Tax Collector, with certification from a licensed physician.",
    url: "https://www.flhsmv.gov/motor-vehicles-tags-titles/license-plates/disabled-person-parking-permits/",
    agency: "Florida Highway Safety and Motor Vehicles",
    categories: ["disability", "transportation"],
    keywords: ["handicap placard", "parking permit", "disabled plate"],
    eligibility: "Residents with a certified qualifying disability.",
  },

  // ---------------------------------------------------------------- Family & Children
  {
    id: "vpk",
    name: "Free Voluntary Pre-K (VPK)",
    summary:
      "A free, high-quality pre-kindergarten program for every 4-year-old in Florida.",
    description:
      "Florida's Voluntary Prekindergarten program offers free pre-K to all 4-year-olds, regardless of family income, to prepare children for kindergarten through school-year or summer programs.",
    url: "https://familyservices.floridaearlylearning.com/",
    phone: "1-866-357-3239",
    agency: "Florida Department of Education — Early Learning",
    categories: ["family", "education", "saving-money"],
    keywords: ["pre-k", "preschool", "vpk", "4 year old", "free childcare"],
    eligibility: "All Florida 4-year-olds (turning 4 by Sept. 1).",
    free: true,
    featured: true,
  },
  {
    id: "school-readiness",
    name: "School Readiness Child Care",
    summary:
      "Financial help paying for child care so parents can work or attend school.",
    description:
      "The School Readiness program provides subsidized child care for eligible families, helping parents stay employed or in training while their children receive quality early education.",
    url: "https://familyservices.floridaearlylearning.com/",
    phone: "1-866-357-3239",
    agency: "Florida Department of Education — Early Learning",
    categories: ["family", "saving-money", "jobs"],
    keywords: ["childcare subsidy", "daycare help", "working parents"],
    eligibility: "Working/eligible families meeting income guidelines.",
    free: true,
  },
  {
    id: "child-support",
    name: "Florida Child Support Program",
    summary:
      "Free help establishing, collecting, and enforcing child support.",
    description:
      "The Child Support Program helps parents establish paternity and obtain, modify, and enforce child-support orders. Services are available to any parent or caregiver — no need to receive public assistance.",
    url: "https://floridarevenue.com/childsupport/Pages/default.aspx",
    phone: "1-850-488-5437",
    agency: "Florida Department of Revenue",
    categories: ["family", "legal"],
    keywords: ["child support", "paternity", "custody payments"],
    free: true,
  },
  {
    id: "healthy-start",
    name: "Healthy Start",
    summary:
      "Free support for pregnant women and babies to ensure healthy pregnancies and infants.",
    description:
      "Healthy Start offers free prenatal and infant care coordination, education, and support services to improve birth outcomes for pregnant women and children up to age three.",
    url: "https://www.healthystartflorida.com/",
    agency: "Florida Department of Health",
    categories: ["family", "health"],
    keywords: ["pregnancy", "prenatal", "newborn", "infant care"],
    free: true,
  },
  {
    id: "adopt-florida",
    name: "Adoption & Foster Care",
    summary:
      "Become a foster or adoptive parent and learn about adoption assistance.",
    description:
      "Florida's child-welfare system connects families with foster care and adoption opportunities for children in state care, including post-adoption support and subsidies for children with special needs.",
    url: "https://www.adoptflorida.org/",
    agency: "Department of Children and Families",
    categories: ["family"],
    keywords: ["adopt", "foster", "foster care", "adoption subsidy"],
  },

  // ---------------------------------------------------------------- Seniors
  {
    id: "elder-helpline",
    name: "Elder Helpline & Elder Affairs",
    summary:
      "One call connects seniors and caregivers to local services across Florida.",
    description:
      "The Department of Elder Affairs and the statewide Elder Helpline link older adults and caregivers to meals, in-home care, transportation, caregiver support, and benefits through local Aging and Disability Resource Centers.",
    url: "https://elderaffairs.org/",
    phone: "1-800-963-5337",
    agency: "Florida Department of Elder Affairs",
    categories: ["seniors"],
    keywords: ["elderly", "aging", "caregiver", "adrc", "area agency on aging"],
    free: true,
    featured: true,
  },
  {
    id: "meals-seniors",
    name: "Senior Meals & Nutrition",
    summary:
      "Home-delivered and congregate meals for older adults.",
    description:
      "Through the Older Americans Act, Florida funds home-delivered ('Meals on Wheels') and group dining meals for seniors, promoting nutrition and reducing isolation. Connect through your local Area Agency on Aging.",
    url: "https://elderaffairs.org/programs-services/nutrition-programs/",
    phone: "1-800-963-5337",
    agency: "Florida Department of Elder Affairs",
    categories: ["seniors", "food"],
    keywords: ["meals on wheels", "senior meals", "nutrition", "home delivered"],
    free: true,
  },

  // ---------------------------------------------------------------- Jobs
  {
    id: "reemployment",
    name: "Reemployment Assistance (Unemployment)",
    summary:
      "Temporary income for workers who lost their job through no fault of their own.",
    description:
      "Reemployment Assistance provides temporary wage replacement to eligible Floridians who are unemployed. File and manage claims through the CONNECT system.",
    url: "https://www.floridajobs.org/Reemployment-Assistance-Service-Center/reemployment-assistance/claimants",
    phone: "1-833-352-7759",
    agency: "FloridaCommerce",
    categories: ["jobs"],
    keywords: ["unemployment", "connect", "laid off", "benefits", "jobless"],
    eligibility: "Workers who lost employment through no fault of their own.",
    free: true,
  },
  {
    id: "careersource",
    name: "CareerSource Florida",
    summary:
      "Free job-search help, training, and hiring services at local career centers.",
    description:
      "CareerSource Florida's network of local centers offers free job placement, résumé and interview coaching, skills training, and recruitment services for job seekers and employers statewide.",
    url: "https://careersourceflorida.com/",
    agency: "CareerSource Florida",
    categories: ["jobs", "education"],
    keywords: ["job search", "career center", "training", "resume", "hiring"],
    free: true,
  },

  // ---------------------------------------------------------------- Education
  {
    id: "bright-futures",
    name: "Florida Bright Futures Scholarships",
    summary:
      "Lottery-funded scholarships that pay for college tuition based on academic merit.",
    description:
      "Bright Futures rewards Florida high-school graduates for academic achievement with scholarships that cover a large share — or all — of tuition and fees at eligible Florida colleges and universities.",
    url: "https://www.floridastudentfinancialaidsg.org/SAPHome/SAPHome?url=home",
    phone: "1-888-827-2004",
    agency: "Florida Department of Education",
    categories: ["education", "saving-money"],
    keywords: ["scholarship", "college", "tuition", "merit", "bright futures"],
    eligibility: "FL high-school grads meeting GPA, test, and service criteria.",
    featured: true,
  },
  {
    id: "fl-prepaid",
    name: "Florida Prepaid College Plans",
    summary:
      "Lock in tomorrow's college tuition at today's prices.",
    description:
      "Florida Prepaid lets families prepay future college tuition and fees at locked-in rates, protecting against rising costs. Plans are flexible and backed by the state.",
    url: "https://www.myfloridaprepaid.com/",
    phone: "1-800-552-4723",
    agency: "Florida Prepaid College Board",
    categories: ["education", "saving-money", "family"],
    keywords: ["529", "college savings", "prepaid tuition"],
  },
  {
    id: "fl-financial-aid",
    name: "Florida Student Financial Aid",
    summary:
      "State grants, scholarships, and aid programs for college and career training.",
    description:
      "The Office of Student Financial Assistance administers state grants and scholarships — including the Effective Access to Student Education (EASE) grant and need-based aid — for students attending Florida postsecondary schools.",
    url: "https://www.floridastudentfinancialaidsg.org/",
    phone: "1-888-827-2004",
    agency: "Florida Department of Education",
    categories: ["education"],
    keywords: ["grant", "financial aid", "ease grant", "college money"],
  },

  // ---------------------------------------------------------------- Legal & Consumer
  {
    id: "ag-consumer",
    name: "Consumer Protection (Attorney General)",
    summary:
      "Report scams, price gouging, and unfair business practices — and get help.",
    description:
      "The Attorney General's Consumer Protection Division investigates fraud, deceptive business practices, and price gouging. File a complaint online or call to report scams and unfair treatment.",
    url: "https://www.myfloridalegal.com/consumer-protection",
    phone: "1-866-966-7226",
    agency: "Office of the Attorney General",
    categories: ["legal"],
    keywords: ["scam", "fraud", "price gouging", "consumer complaint", "rip off"],
    free: true,
    featured: true,
  },
  {
    id: "fdacs-consumer",
    name: "FDACS Consumer Services Helpline",
    summary:
      "Check out a business, file a complaint, or join the Do Not Call list.",
    description:
      "The Department of Agriculture and Consumer Services handles consumer complaints about businesses, regulates many industries, and runs the Florida Do Not Call list to cut down on telemarketing calls. Call 1-800-HELP-FLA.",
    url: "https://www.fdacs.gov/Consumer-Resources",
    phone: "1-800-435-7352",
    agency: "Florida Dept. of Agriculture and Consumer Services",
    categories: ["legal"],
    keywords: ["do not call", "complaint", "telemarketing", "business check", "robocall"],
    free: true,
  },
  {
    id: "legal-aid",
    name: "Florida Free Legal Aid (FloridaLawHelp)",
    summary:
      "Free civil legal help for low-income Floridians with housing, family, and benefit issues.",
    description:
      "FloridaLawHelp connects residents with low incomes to free legal-aid organizations and self-help resources for non-criminal matters such as eviction, domestic violence, consumer issues, and public benefits.",
    url: "https://www.floridalawhelp.org/",
    agency: "Florida Bar Foundation / Legal Aid",
    categories: ["legal", "saving-money"],
    keywords: ["free lawyer", "legal aid", "eviction help", "civil legal"],
    eligibility: "Generally income-eligible residents.",
    free: true,
  },
  {
    id: "dfs-helpline",
    name: "Insurance & Financial Consumer Helpline",
    summary:
      "Get help with insurance claims, financial disputes, and unclaimed money.",
    description:
      "The Department of Financial Services helps consumers resolve insurance and financial-services complaints, and runs Florida's Unclaimed Property program — you may have money waiting to be claimed.",
    url: "https://www.myfloridacfo.com/division/consumers",
    phone: "1-877-693-5236",
    agency: "Florida Department of Financial Services",
    categories: ["legal", "saving-money"],
    keywords: ["insurance complaint", "unclaimed property", "unclaimed money", "claim"],
    free: true,
  },

  // ---------------------------------------------------------------- Veterans
  {
    id: "fl-vets",
    name: "Florida Department of Veterans' Affairs",
    summary:
      "Free help claiming the VA benefits you've earned, plus state programs for veterans.",
    description:
      "Florida's veteran service officers provide free, expert help filing for federal VA benefits — disability compensation, pensions, health care, education, and more — and connect veterans to state homes and programs.",
    url: "https://www.floridavets.org/",
    phone: "1-844-693-8387",
    agency: "Florida Department of Veterans' Affairs",
    categories: ["veterans"],
    keywords: ["va benefits", "veteran", "military", "disability compensation"],
    free: true,
    featured: true,
  },
  {
    id: "vet-property-tax",
    name: "Veteran Property Tax Exemptions",
    summary:
      "Significant property-tax discounts for veterans with disabilities and seniors.",
    description:
      "Florida offers additional homestead exemptions and discounts for veterans with service-connected disabilities, surviving spouses, and senior veterans — including a full exemption for some totally and permanently disabled veterans. Apply through your county Property Appraiser.",
    url: "https://floridarevenue.com/property/Pages/Taxpayers_Exemptions.aspx",
    agency: "Florida Department of Revenue",
    categories: ["veterans", "saving-money", "housing"],
    keywords: ["veteran tax break", "disabled veteran", "property tax exemption"],
    eligibility: "Veterans with qualifying disabilities; criteria vary.",
  },

  // ---------------------------------------------------------------- Transportation
  {
    id: "flhsmv",
    name: "Driver License & Vehicle Tags (FLHSMV)",
    summary:
      "Renew your license, register vehicles, and get a REAL ID.",
    description:
      "The Florida Highway Safety and Motor Vehicles department handles driver licenses, ID cards, REAL ID, vehicle registration, and titles — many services available online through GoRenew.",
    url: "https://www.flhsmv.gov/",
    agency: "Florida Highway Safety and Motor Vehicles",
    categories: ["transportation", "civic"],
    keywords: ["drivers license", "real id", "car registration", "tag", "gorenew", "title"],
  },
  {
    id: "sunpass",
    name: "SunPass Toll Savings",
    summary:
      "Pay the lowest toll rates and avoid toll-by-plate fees.",
    description:
      "SunPass is Florida's prepaid toll program. Using a transponder gives you the lowest toll rates statewide and avoids the extra administrative fees charged for pay-by-plate billing.",
    url: "https://www.sunpass.com/",
    phone: "1-888-865-5352",
    agency: "Florida Department of Transportation",
    categories: ["transportation", "saving-money"],
    keywords: ["tolls", "transponder", "highway", "turnpike"],
  },
  {
    id: "transport-disadvantaged",
    name: "Rides for the Transportation Disadvantaged",
    summary:
      "Affordable rides to work, medical appointments, and errands for those who can't drive.",
    description:
      "The Commission for the Transportation Disadvantaged coordinates low-cost transportation for people who cannot drive due to disability, age, or income — connecting them to local providers for medical, employment, and daily trips.",
    url: "https://ctd.fdot.gov/",
    phone: "1-800-983-2435",
    agency: "Florida Commission for the Transportation Disadvantaged",
    categories: ["transportation", "disability", "seniors"],
    keywords: ["paratransit", "rides", "medical transport", "no car"],
    free: true,
  },

  // ---------------------------------------------------------------- Business
  {
    id: "sunbiz",
    name: "Register a Business (Sunbiz)",
    summary:
      "Start an LLC or corporation and file your annual report online.",
    description:
      "Sunbiz is the Division of Corporations' portal for forming and managing businesses in Florida — register an LLC or corporation, file annual reports, and search business records.",
    url: "https://www.sunbiz.org/",
    agency: "Florida Department of State — Division of Corporations",
    categories: ["business"],
    keywords: ["llc", "incorporate", "annual report", "business registration", "fictitious name"],
  },
  {
    id: "dbpr",
    name: "Professional Licensing (DBPR)",
    summary:
      "Apply for and renew professional and occupational licenses.",
    description:
      "The Department of Business and Professional Regulation licenses and regulates contractors, real-estate agents, cosmetologists, restaurants, and many other professions and businesses across Florida.",
    url: "https://www.myfloridalicense.com/",
    phone: "1-850-487-1395",
    agency: "Florida Dept. of Business and Professional Regulation",
    categories: ["business"],
    keywords: ["license", "contractor", "real estate license", "cosmetology", "permit"],
  },

  // ---------------------------------------------------------------- Safety & Disaster
  {
    id: "211",
    name: "2-1-1 Florida Help Line",
    summary:
      "Dial 211 to be connected to local help for food, housing, bills, and crises — any time.",
    description:
      "2-1-1 is a free, confidential service that connects you with community resources for food, housing, utility assistance, health care, mental health, and disaster support. Available 24/7 by phone or online.",
    url: "https://www.211.org/",
    phone: "211",
    agency: "United Way of Florida / 211 network",
    categories: ["safety", "saving-money", "health"],
    keywords: ["help line", "community resources", "assistance", "crisis", "211"],
    free: true,
    featured: true,
  },
  {
    id: "fl-disaster",
    name: "Florida Disaster Preparedness & Recovery",
    summary:
      "Get ready for storms and find help recovering after a disaster.",
    description:
      "The Florida Division of Emergency Management provides preparedness guides, evacuation information, and disaster-recovery assistance — including links to apply for help after hurricanes and other emergencies.",
    url: "https://www.floridadisaster.org/",
    agency: "Florida Division of Emergency Management",
    categories: ["safety"],
    keywords: ["hurricane", "evacuation", "disaster relief", "emergency", "storm"],
    free: true,
  },
  {
    id: "abuse-hotline",
    name: "Florida Abuse Hotline",
    summary:
      "Report suspected abuse, neglect, or exploitation of children or vulnerable adults.",
    description:
      "The Florida Abuse Hotline is available 24/7 to report suspected abuse, neglect, or exploitation of children, the elderly, and vulnerable adults. Reports can be made by phone, online, or fax.",
    url: "https://www.myflfamilies.com/services/abuse",
    phone: "1-800-962-2873",
    agency: "Department of Children and Families",
    categories: ["safety", "family", "seniors"],
    keywords: ["abuse", "neglect", "child abuse", "elder abuse", "report"],
    free: true,
  },

  // ---------------------------------------------------------------- Civic & Records
  {
    id: "register-vote",
    name: "Register to Vote",
    summary:
      "Register, update your address, or check your voter status online.",
    description:
      "Florida's Online Voter Registration system lets eligible residents register to vote, update their information, or request a vote-by-mail ballot. Manage everything through your county Supervisor of Elections.",
    url: "https://dos.fl.gov/elections/for-voters/voter-registration/register-to-vote-or-update-your-information/",
    agency: "Florida Department of State — Division of Elections",
    categories: ["civic"],
    keywords: ["vote", "voter registration", "elections", "ballot", "vote by mail"],
    free: true,
  },
  {
    id: "vital-records",
    name: "Birth & Death Certificates (Vital Records)",
    summary:
      "Order official birth, death, and other vital records.",
    description:
      "The Bureau of Vital Statistics issues certified copies of Florida birth, death, marriage, and divorce records. Many county health departments can also issue birth certificates locally.",
    url: "https://www.floridahealth.gov/certificates/certificates/index.html",
    phone: "1-866-200-5102",
    agency: "Florida Department of Health — Vital Statistics",
    categories: ["civic"],
    keywords: ["birth certificate", "death certificate", "marriage record", "vital records"],
  },
];
