export const LAST_VERIFIED = "2026-12-25";
export const LAST_VERIFIED_LABEL = "Dec 25, 2026";

export type PerkCategory = "discount" | "free_tier" | "grant";
export type PerkRegion = "National" | "Texas";
export type VerificationMethod =
  | "school_email"
  | "sheerid"
  | "idme"
  | "direct";
export type GrantStatus = "open" | "rolling" | "seasonal" | "closed";

export type Perk = {
  id: string;
  name: string;
  category: PerkCategory;
  region: PerkRegion;
  benefit: string;
  eligibility: string;
  verification_method: VerificationMethod;
  verification_methods: VerificationMethod[];
  verification_detail: string;
  deadline: string | null;
  grant_status: GrantStatus | null;
  last_verified: string;
  source_url: string;
  source_urls: string[];
  notes: string;
  sponsored: boolean;
};

export const VERIFICATION_LABELS: Record<VerificationMethod, string> = {
  school_email: "School Email",
  sheerid: "SheerID",
  idme: "ID.me",
  direct: "Direct / Application",
};

export const CATEGORY_LABELS: Record<PerkCategory, string> = {
  discount: "Discount",
  free_tier: "Free Software",
  grant: "Grant",
};

export const perks: Perk[] = [
  {
    id: "canva-education",
    name: "Canva Education",
    category: "free_tier",
    region: "National",
    benefit:
      "100% free Canva Education for verified K-12 teachers and students, including premium content and classroom tools.",
    eligibility:
      "Currently active certified K-12 teachers, school librarians, learning support staff, and curriculum specialists at formally accredited schools. Higher education, most homeschool educators, and tutors are not eligible.",
    verification_method: "school_email",
    verification_methods: ["school_email", "direct"],
    verification_detail:
      "A recognized school email domain can unlock instant access. Otherwise Canva asks for documentation such as a teaching license or school ID.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url: "https://www.canva.com/education/teachers/",
    source_urls: [
      "https://www.canva.com/education/teachers/",
      "https://www.canva.com/education/eligibility-guidelines/",
    ],
    notes:
      "Canva says users re-verify credentials every 3 years. Access is for use on behalf of the educational institution.",
    sponsored: false,
  },
  {
    id: "figma-education",
    name: "Figma for Education",
    category: "free_tier",
    region: "National",
    benefit:
      "Free Figma and FigJam for verified educators. Teachers and students over 13 can get the Professional tier; K-12 schools can get Enterprise for students under 13.",
    eligibility:
      "Current students or educators in a structured classroom, applying with a school email. Non-teaching staff do not qualify. Self-serve access is for teachers and students over 13; schools must apply for students under 13.",
    verification_method: "school_email",
    verification_methods: ["school_email", "sheerid"],
    verification_detail:
      "Apply at figma.com/education/apply with a school-issued email. Figma’s help center describes education-status verification; K-12 educators applying for individual use are told to select High school as the institution type.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url: "https://www.figma.com/education/",
    source_urls: [
      "https://www.figma.com/education/",
      "https://www.figma.com/education/k-12/",
      "https://help.figma.com/hc/en-us/articles/360041061214-Figma-for-Education-eligibility-application-and-verification",
    ],
    notes:
      "Figma states the education plan is 100% free for students, educators, and schools. AI tools listed for higher-ed Education users are not available to K-12 Education users.",
    sponsored: false,
  },
  {
    id: "github-education-teachers",
    name: "GitHub Education for Teachers",
    category: "free_tier",
    region: "National",
    benefit:
      "Verified teachers can apply for free GitHub Team and free GitHub Copilot Pro, plus the Teacher Toolbox resource hub.",
    eligibility:
      "Educators, faculty, or researchers with a verifiable school-issued email and documents that prove school affiliation.",
    verification_method: "school_email",
    verification_methods: ["school_email", "direct"],
    verification_detail:
      "Apply from GitHub Education benefits settings with a school-issued email and proof of school affiliation.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url:
      "https://docs.github.com/en/education/about-github-education/github-education-for-teachers/about-github-education-for-teachers",
    source_urls: [
      "https://docs.github.com/en/education/about-github-education/github-education-for-teachers/about-github-education-for-teachers",
      "https://docs.github.com/en/education/about-github-education/github-education-for-teachers/apply-to-github-education-as-a-teacher",
      "https://github.com/education/teachers/toolbox",
    ],
    notes:
      "GitHub docs say Copilot eligibility is reevaluated monthly. GitHub Classroom closed on August 28, 2026, so it is not listed as a current teacher benefit.",
    sponsored: false,
  },
  {
    id: "microsoft-office-365-a1",
    name: "Microsoft Office 365 A1 for Education",
    category: "free_tier",
    region: "National",
    benefit:
      "Free Office 365 A1 donated by Microsoft: web versions of Outlook, Word, Excel, PowerPoint, and OneNote, plus Teams for Education.",
    eligibility:
      "Educators and students with an eligible education email address at a qualified educational organization.",
    verification_method: "school_email",
    verification_methods: ["school_email"],
    verification_detail:
      "Sign up with an eligible school email. Microsoft says approval is often instantaneous and can take up to a month if the institution must be verified.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url: "https://www.microsoft.com/en-us/education/products/office",
    source_urls: [
      "https://www.microsoft.com/en-us/education/products/office",
      "https://www.microsoft.com/en-us/education/educators",
    ],
    notes:
      "The official page lists A1 as Free / Donated by Microsoft. Desktop apps are listed under paid A3, not A1. Eligibility may be re-verified.",
    sponsored: false,
  },
  {
    id: "google-workspace-education-fundamentals",
    name: "Google Workspace for Education Fundamentals",
    category: "free_tier",
    region: "National",
    benefit:
      "No-cost Education Fundamentals for qualifying institutions, including Classroom, Docs, Drive, Meet, Gmail, Gemini for Education, and 100 TB pooled storage.",
    eligibility:
      "Qualifying K-12 and higher-education institutions. Google’s help pages also mention U.S. homeschools. Individual teachers typically receive access through their school or district.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "An institution signs up, verifies its domain, and waits for Google’s eligibility review. Approval is typically within 14 business days.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url:
      "https://edu.google.com/workspace-for-education/editions/education-fundamentals/",
    source_urls: [
      "https://edu.google.com/workspace-for-education/editions/education-fundamentals/",
      "https://knowledge.workspace.google.com/admin/getting-started/editions/google-workspace-for-education-faq",
    ],
    notes:
      "Education Standard and Education Plus are paid. Fundamentals is the no-cost edition for qualifying institutions.",
    sponsored: false,
  },
  {
    id: "adobe-express-education",
    name: "Adobe Express for Education",
    category: "free_tier",
    region: "National",
    benefit:
      "Free Adobe Express Premium for K-12 classrooms, including education privacy controls, classroom tools, and student-safe search.",
    eligibility:
      "K-12 schools, districts, teachers, and students. Teachers can sign up on their own or be provisioned by a school or district.",
    verification_method: "direct",
    verification_methods: ["direct", "school_email"],
    verification_detail:
      "K-12 teachers can sign up with a personal or school email and confirm educator status. Districts can deploy through Adobe Admin Console or the K-12 self-service wizard.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url: "https://www.adobe.com/education/express/",
    source_urls: [
      "https://www.adobe.com/education/express/",
      "https://helpx.adobe.com/express/web/adobe-express-for-education/for-educators/education-overview.html",
    ],
    notes:
      "Adobe’s official page describes a free Adobe Express for K-12 Education license that includes Premium at no cost. Creative Cloud itself is a separate paid or institution-licensed product.",
    sponsored: false,
  },
  {
    id: "apple-education-store",
    name: "Apple Education Store",
    category: "discount",
    region: "National",
    benefit:
      "Education savings on eligible Apple products for K-12 employees. Current Education Store prices change; check the official store for today’s figures.",
    eligibility:
      "Any employee of a public or private K-12 institution in the United States or Puerto Rico, including homeschool teachers. Currently serving school board members and PTA/PTO officers are also listed as eligible.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Apple asks shoppers to verify education eligibility with UNiDAYS during checkout or in advance.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url: "https://www.apple.com/us-edu/store",
    source_urls: [
      "https://www.apple.com/us-edu/store",
      "https://www.apple.com/us/shop/open/salespolicies/edu",
      "https://www.apple.com/us-edu/shop/checkout/edu_start/",
    ],
    notes:
      "Apple publishes annual quantity limits, such as one MacBook and two iPads per year. Not every product has education pricing. Purchases are not for institutional resale.",
    sponsored: false,
  },
  {
    id: "adobe-creative-cloud-educator",
    name: "Adobe Creative Cloud Pro educator plan",
    category: "discount",
    region: "National",
    benefit:
      "Eligible educators: Creative Cloud Pro at US$19.99/mo for the first year on the annual billed monthly plan, then US$39.99/mo while eligible. Regular price listed as US$69.99/mo.",
    eligibility:
      "Teachers, educators, and staff currently employed at an accredited K-12 school, college, university, or qualifying homeschool or online program.",
    verification_method: "school_email",
    verification_methods: ["school_email", "sheerid", "direct"],
    verification_detail:
      "Adobe may verify a school-issued email or ask for current documentation such as a teacher ID, pay slip, or offer letter. Renewal verification uses SheerID.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url: "https://www.adobe.com/education/teachers.html",
    source_urls: [
      "https://www.adobe.com/education/teachers.html",
      "https://helpx.adobe.com/account/individual/subscriptions-and-plans/plan-types-and-eligibility/changes-to-individual-plan.html",
    ],
    notes:
      "This is a paid educator discount, not a free tier. Adobe also notes some schools provide Creative Cloud through institution licensing. Prices are subject to change at renewal.",
    sponsored: false,
  },
  {
    id: "michaels-teacher-discount",
    name: "Michaels teacher discount",
    category: "discount",
    region: "National",
    benefit:
      "Additional 15% off the entire purchase, including sale items, after educator verification. Exclusions apply.",
    eligibility:
      "Teachers, staff, and faculty Pre-K through post-grad in the U.S., including daycare, early childhood, homeschool, and some after-school instructors.",
    verification_method: "sheerid",
    verification_methods: ["sheerid", "direct"],
    verification_detail:
      "Verify through Michaels Rewards with SheerID. A valid educator ID can be used in store for three initial purchases before verification is complete.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url: "https://www.michaels.com/coupon-policy-and-price-guarantee",
    source_urls: ["https://www.michaels.com/coupon-policy-and-price-guarantee"],
    notes:
      "Official exclusions include clearance, custom framing, gift cards, and several craft-machine brands. Valid only in the U.S.",
    sponsored: false,
  },
  {
    id: "blick-academic-discount",
    name: "Blick Art Materials academic discount",
    category: "discount",
    region: "National",
    benefit:
      "10% off everyday low prices in Blick retail stores for students and professional educators. In-store only; sale, catalog, internet, and special orders are excluded.",
    eligibility:
      "Professional educators employed by an accredited primary or secondary school, college, university, school district, or art organization.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Present a Blick Preferred Customer Card and a current school ID that shows the educator’s name and school. Subject to store manager approval.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url: "https://www.dickblick.com/stores/preferredcustomers/",
    source_urls: [
      "https://www.dickblick.com/stores/preferredcustomers/",
      "https://www.dickblick.com/educators/",
    ],
    notes:
      "Schools can also ask Blick Institutional Sales about school-account pricing. That program is separate from the in-store academic discount.",
    sponsored: false,
  },
  {
    id: "barnes-noble-educator-premium",
    name: "Barnes & Noble Premium Membership for Educators",
    category: "discount",
    region: "National",
    benefit:
      "Free one-year Premium Membership for eligible K-12 educators, with the same store and bn.com benefits as paid Premium Membership except the annual tote. Paid Premium includes a 10% Everyday Member Discount on eligible purchases.",
    eligibility:
      "Educators employed by an accredited K-12 public, private, or parochial school, including teachers, librarians, counselors, principals, and reading coaches. Homeschool, preschool, higher-ed, substitute, student, and retired teachers are not eligible.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Enroll in a Barnes & Noble, Tattered Cover, or Books Inc store with a school ID or pay stub plus photo ID. Online enrollment is not available.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url:
      "https://help.barnesandnoble.com/hc/en-us/articles/52372496606363-Premium-Membership-for-Educators",
    source_urls: [
      "https://help.barnesandnoble.com/hc/en-us/articles/52372496606363-Premium-Membership-for-Educators",
      "https://www.barnesandnoble.com/terms/membership-terms-conditions",
    ],
    notes:
      "The old B&N Educator Discount Program ended in 2023. Current educator benefit is the waived Premium Membership fee. The paid Premium fee is listed as $39.99.",
    sponsored: false,
  },
  {
    id: "target-circle-teacher",
    name: "Target Circle teacher benefits",
    category: "discount",
    region: "National",
    benefit:
      "Verified Target Circle teachers can access teacher offers. Target’s May 1, 2026 release said verified teachers pay $49/year for Circle 360 instead of $99. Storewide percentage discounts appear only during live campaigns.",
    eligibility:
      "Target Circle members who are teachers, staff, or faculty at U.S. K-12 schools or colleges, plus daycare, early childhood, and homeschool teachers.",
    verification_method: "sheerid",
    verification_methods: ["sheerid"],
    verification_detail:
      "Verify in the Target app or on Target.com with a school-issued document dated in the current academic year. Target partners with SheerID.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url: "https://www.target.com/help/article/000082518",
    source_urls: [
      "https://www.target.com/help/article/000082518",
      "https://www.target.com/l/target-circle-teacher-appreciation/-/N-2dktv",
      "https://corporate.target.com/press/release/2026/05/target-offers-10-teacher-discount-nationwide-during-teacher-appreciation-week,-alongside-year-round",
    ],
    notes:
      "Target’s help page says a teacher Circle Bonus appears only when a live campaign is running. Check the official Target pages for any current offer before shopping.",
    sponsored: false,
  },
  {
    id: "jcrew-teacher-discount",
    name: "J.Crew teacher and student discount",
    category: "discount",
    region: "National",
    benefit:
      "15% off a purchase in J.Crew and J.Crew Factory stores and on jcrew.com and jcrewfactory.com. Gift cards, phone orders, and previous purchases are excluded.",
    eligibility:
      "The official page addresses students and teachers and says in-store redemption requires a valid college student or teacher ID. U.S. only.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Verify eligibility on J.Crew’s teacher-student discount page. The discount should appear in account details 24 hours after verification. In stores, present a valid teacher ID.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url: "https://www.jcrew.com/company/teacher-student-discount",
    source_urls: ["https://www.jcrew.com/company/teacher-student-discount"],
    notes:
      "J.Crew says exclusions apply and terms can change. A holiday extra-discount window listed on related J.Crew pages ended December 24, 2026.",
    sponsored: false,
  },
  {
    id: "books-a-million-educator-card",
    name: "Books-A-Million Educator Card",
    category: "discount",
    region: "National",
    benefit:
      "Free Educator Card: 20% off in-store purchases and free shipping on eligible booksamillion.com orders, plus extra savings during educator events.",
    eligibility:
      "Books-A-Million describes the card as free for all educators. Sign-up asks for a valid Teacher ID in store, or an online card request.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Visit a Books-A-Million store with a valid Teacher ID, or submit the online Educator Card request. Link the card to a BAM account to use online benefits.",
    deadline: null,
    grant_status: null,
    last_verified: LAST_VERIFIED,
    source_url:
      "https://support.booksamillion.com/hc/en-us/articles/360021182793-Educator-Card-Program",
    source_urls: [
      "https://support.booksamillion.com/hc/en-us/articles/360021182793-Educator-Card-Program",
      "https://booksamillion.com/educators",
    ],
    notes:
      "The official help article is the source for the 20% in-store discount and free-shipping benefit.",
    sponsored: false,
  },
  {
    id: "donorschoose",
    name: "DonorsChoose",
    category: "grant",
    region: "National",
    benefit:
      "Free classroom crowdfunding for eligible public-school teachers. Classroom projects have a $100 minimum and an all-or-nothing model; Classroom Essentials lists have no minimum.",
    eligibility:
      "Typically full-time employees of U.S. public or public charter schools who work directly with students at least 75% of the time. Confirm current eligibility on DonorsChoose.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Create a teacher account registered with the current school, then submit a classroom project or essentials list for screening.",
    deadline: "Rolling — teachers can post projects year-round",
    grant_status: "rolling",
    last_verified: LAST_VERIFIED,
    source_url: "https://www.donorschoose.org/teachers",
    source_urls: [
      "https://www.donorschoose.org/teachers",
      "https://help.donorschoose.org/hc/en-us/articles/218977367-Creating-a-new-project",
    ],
    notes:
      "DonorsChoose is classroom project funding, not a traditional foundation grant. Projects can stay posted for up to 4 months. DonorsChoose says posting is free for teachers.",
    sponsored: false,
  },
  {
    id: "nea-foundation-student-success",
    name: "NEA Foundation Student Success Grants",
    category: "grant",
    region: "National",
    benefit:
      "Grants up to $5,000 for projects that enhance student learning. Funds activities for 12 months from the award date.",
    eligibility:
      "Current NEA members who are public-school educators, education support professionals, or specialized instructional support personnel. Administrators and non-members cannot apply.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Register in the NEA Foundation Fluxx system with NEA membership information. Membership is verified before application access is granted.",
    deadline: "February 18, 2027 (register in Fluxx by 12:00 PM EST on February 16, 2027)",
    grant_status: "open",
    last_verified: LAST_VERIFIED,
    source_url:
      "https://www.neafoundation.org/educator-grants-and-fellowships/student-success-grants/",
    source_urls: [
      "https://www.neafoundation.org/educator-grants-and-fellowships/student-success-grants/",
      "https://www.neafoundation.org/educator-grants-and-fellowships/",
    ],
    notes:
      "The official page lists the application period as Tuesday, Dec. 1, 2026 through Thursday, Feb. 18, 2027. Device-only proposals are not funded.",
    sponsored: false,
  },
  {
    id: "walmart-spark-good-local-grants",
    name: "Walmart Spark Good Local Grants",
    category: "grant",
    region: "National",
    benefit:
      "Local cash grants from $250 to $5,000 awarded by Walmart stores, Sam’s Clubs, and distribution centers to eligible organizations, including schools.",
    eligibility:
      "K-12 public or nonprofit private schools, charter schools, and other listed institutions with an NCES number or 501(c)(3) status, verified by Deed. Walmart does not grant directly to individuals.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "An authorized school user applies through a Spark Good account after Deed verification. The school must serve the same area as the Walmart facility.",
    deadline: "Cycle 3: August 1 – December 31, 2026",
    grant_status: "open",
    last_verified: LAST_VERIFIED,
    source_url:
      "https://www.walmart.org/sparkgood/Join-Spark-Good/program/local-grants",
    source_urls: [
      "https://www.walmart.org/sparkgood/Join-Spark-Good/program/local-grants",
      "https://www.walmart.org/resources/faqs",
    ],
    notes:
      "A teacher usually works through a school administrator or authorized Spark Good user. FY27 Cycle 3 closes December 31, 2026. Organizations may have at most 25 pending or approved applications.",
    sponsored: false,
  },
  {
    id: "adoptaclassroom",
    name: "AdoptAClassroom.org",
    category: "grant",
    region: "National",
    benefit:
      "Free classroom crowdfunding plus periodic grants, giveaways, and donation matches. Teachers keep 100% of donations and can spend funds in the AdoptAClassroom marketplace.",
    eligibility:
      "Licensed PreK-12 teachers or certified staff at U.S. public, charter, or accredited private schools, plus listed preschool and Head Start programs.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Register as an eligible educator and create a Classroom Page. Additional Spotlight Fund grants open on the teacher dashboard.",
    deadline: "Rolling crowdfunding; next listed Spotlight Fund due date is February 26, 2027",
    grant_status: "rolling",
    last_verified: LAST_VERIFIED,
    source_url: "https://www.adoptaclassroom.org/for-teachers/",
    source_urls: [
      "https://www.adoptaclassroom.org/for-teachers/",
      "https://www.adoptaclassroom.org/teacher-funding-opportunities/",
    ],
    notes:
      "AdoptAClassroom.org lists 2026-2027 Spotlight Fund due dates of November 2, 2026; February 26, 2027; and April 26, 2027. Applications open about one month before each due date.",
    sponsored: false,
  },
  {
    id: "trtf-classroom-assistance",
    name: "Texas Retired Teachers Foundation Classroom Assistance Grants",
    category: "grant",
    region: "Texas",
    benefit:
      "$1,000 grants for Texas public school teachers creating programs or learning platforms that go beyond the basic curriculum.",
    eligibility:
      "Public school teachers for the 2027-2028 school year who pay into the Teacher Retirement System of Texas, at a Texas ISD-affiliated public school. A principal’s handwritten signature is required.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Download the application from trtf.org and submit a single PDF by email or U.S. mail.",
    deadline: "January 8, 2027, 5:00 pm",
    grant_status: "open",
    last_verified: LAST_VERIFIED,
    source_url:
      "https://www.trtf.org/TRTF/TRTF/Initiatives/ClassroomAssistance.aspx",
    source_urls: [
      "https://www.trtf.org/TRTF/TRTF/Initiatives/ClassroomAssistance.aspx",
      "https://www.trtf.org/common/Uploaded%20files/TRTF/Grant%20and%20Scholarship%20Forms/TRTF%20Classroom%20Assistance%20Grant%20Application%20(2027).pdf",
    ],
    notes:
      "The 2027-2028 application PDF says recipients will be announced February 26, 2027. TRTF notes that obvious AI-generated submissions may reduce an applicant’s score.",
    sponsored: false,
  },
  {
    id: "heb-excellence-in-education",
    name: "H-E-B Excellence in Education Awards",
    category: "grant",
    region: "Texas",
    benefit:
      "Cash awards for Texas educators and matching grants for their schools. The official FAQ lists teacher finalist awards of $1,000–$5,000 and larger statewide winner awards by experience category.",
    eligibility:
      "State-certified public school educators currently teaching in Texas, plus listed counselor, principal, district, school board, and early childhood categories. Store proximity is not required.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Apply on HEBLovesTeachers.com. A nomination is not required. Principal or administrator letters of support have a separate due date.",
    deadline:
      "Closed for the 2027 cycle — applications closed November 1, 2026; ceremony planned for spring 2027",
    grant_status: "closed",
    last_verified: LAST_VERIFIED,
    source_url: "https://heblovesteachers.com/faq/",
    source_urls: ["https://heblovesteachers.com/", "https://heblovesteachers.com/faq/"],
    notes:
      "This is a seasonal Texas awards program. The official FAQ says 2027 nominations closed September 30, 2026, applications closed November 1, 2026, and support letters were due November 4, 2026. No 2028 dates were published on the FAQ when checked.",
    sponsored: false,
  },
  {
    id: "fort-bend-ef-teacher-grants",
    name: "Fort Bend Education Foundation Grants to Teachers",
    category: "grant",
    region: "Texas",
    benefit:
      "Teacher grants of $500 to $1,500 to enhance classroom instruction beyond regular budget funds.",
    eligibility:
      "Fort Bend ISD teachers applying through the Fort Bend Education Foundation grant program. This is a district-specific Texas opportunity, not a statewide grant.",
    verification_method: "direct",
    verification_methods: ["direct"],
    verification_detail:
      "Apply online during the open window after reviewing the Foundation’s grant guidelines and approved-vendor rules.",
    deadline: "January 21, 2027",
    grant_status: "open",
    last_verified: LAST_VERIFIED,
    source_url: "https://fbef.fortbendisd.gov/grant-application/grant-programs",
    source_urls: [
      "https://fbef.fortbendisd.gov/grant-application/grant-programs",
      "https://fbef.fortbendisd.gov/grant-application/online-grant-application-instructions-guidelines",
    ],
    notes:
      "The official page says Grants to Teachers and Schools opened September 14, 2026 and are due January 21, 2027. Funds are not awarded for field trips, salaries, or several other listed costs.",
    sponsored: false,
  },
];

export function getPerkById(id: string): Perk | undefined {
  return perks.find((perk) => perk.id === id);
}
