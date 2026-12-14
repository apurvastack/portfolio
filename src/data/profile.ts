export const profile = {
  name: "Apurva Jadhav",
  role: "Product Manager",
  tagline: "9+ years shipping 0-to-1 products, AI-led automation and platform migrations in health insurance.",
  about:
    "Product manager with 9+ years of experience, currently at ICICI Lombard building health insurance products end to end: from strategy and PRDs to launch and growth. I ship 0-to-1 products, AI-led automation and platform migrations, and drive revenue, conversion and retention through data-driven decisions and cross-functional leadership.",
  email: "apurva.jadhav689@gmail.com",
  resume: "/Apurva_Jadhav_Resume.pdf",
  avatar: "/avatar.png" as string | null, // photo in /public; set to null to use the illustration
  initials: "AJ",
  highlight: "Elevate took market share from 2.3% to 3.1% on a ₹1,500 crore health portfolio.",
  socials: [{ label: "LinkedIn", href: "https://linkedin.com/in/apurva-jadhav-4a5748210" }],
};

export const roles = ["Product Manager", "AI Product Strategy", "Go-to-Market", "Platform Migration", "Health Insurance", "0-to-1 Products"];

export const chips = ["Product Roadmapping", "AI/ML Products", "GTM Strategy", "PRDs & User Stories"];

export const stats = [
  { value: "9+", label: "Years experience" },
  { value: "+35%", label: "Market share lift (Elevate)" },
  { value: "₹30 Cr+", label: "OPD Plus Combo premium" },
  { value: "2.2 Cr+", label: "Policies migrated" },
];

export const skillGroups = [
  { group: "Product", items: ["Lifecycle Management", "Roadmapping", "GTM Strategy", "PRDs & User Stories", "Competitive Analysis", "P&L Management"] },
  { group: "AI & Platform", items: ["AI/ML Product Implementation", "STP & Auto-Underwriting", "TCS BaNCS", "Event-driven Architecture (Kafka)", "Digital Transformation"] },
  { group: "Domain", items: ["Health Insurance (OPD, Benefit, Indemnity)", "B2B & B2C Delivery"] },
  { group: "Ways of working", items: ["Agile / Scrum (CSPO)", "Voice of Customer", "Customer Journey Mapping", "UI/UX & Product Design", "Stakeholder & Vendor Mgmt", "Program Management"] },
];

export const projects = [
  { title: "Elevate", category: "Products", metric: "2.3% → 3.1% market share", description: "Flagship 0-to-1 health product on a ₹1,500 crore portfolio. Owned strategy, authored PRDs across segments and mentored an APM to ownership.", stack: ["0-to-1", "Strategy", "PRDs"] },
  { title: "Ria: AI Medical Underwriting Agent", category: "AI", metric: "TAT 3 hrs → minutes", description: "Automated tele-medical underwriting for ~45% of monthly volume. Ria pulls its own context from Artemis, asks condition-specific follow-ups and decides escalations. Latency cut from 3s to 1s; ₹20–30 crore projected savings.", stack: ["AI Agent", "Underwriting"] },
  { title: "Auto-Underwriting / STP Engine", category: "AI", metric: "+12% new business", description: "Defined rules with actuarial and underwriting teams for system-driven issuance on pre-defined PEDs, speeding issuance and lifting digital conversion from Policybazaar.", stack: ["STP", "Digital conversion"] },
  { title: "Artemis Core Migration (Project Orion)", category: "Platform", metric: "2.2 Cr+ policies", description: "Leading the company's largest core migration to TCS BaNCS: 15+ products and 2,500+ plan codes moved from legacy Pathfinder to Artemis.", stack: ["TCS BaNCS", "Migration"] },
  { title: "Elevate Her", category: "Products", metric: "+₹90 Cr premium base", description: "First-of-its-kind women-centric health add-on covering maternity, preventive care and wellness. Won the OneIL1team award.", stack: ["Add-on", "Women's health"] },
  { title: "OPD Plus Combo", category: "Products", metric: "₹30 Cr+ new business", description: "End-to-end launch and GTM across Policybazaar, Agent App and website. The only product or rider launched across the health platform in FY 25-26.", stack: ["GTM", "Multi-channel"] },
  { title: "Renewal Automation", category: "Platform", metric: "+15% persistency", description: "First-in-segment end-to-end renewal automation with zero-disruption policy migration and a persona-based upsell engine.", stack: ["Automation", "Retention"] },
  { title: "Event-driven Architecture", category: "Platform", metric: "Kafka", description: "Designed an event-driven architecture on Kafka for seamless integration across multiple frontend applications.", stack: ["Kafka", "Integration"] },
];

export const tools = [
  { icon: "🗺️", name: "Roadmapping" }, { icon: "📝", name: "PRDs" }, { icon: "🚀", name: "GTM" },
  { icon: "🤖", name: "AI Products" }, { icon: "📊", name: "Data-driven" }, { icon: "🧩", name: "Agile / CSPO" },
  { icon: "🔁", name: "Migration" }, { icon: "🛡️", name: "Underwriting" }, { icon: "🧭", name: "Journey Mapping" },
];

export const experience = [
  {
    role: "Product Manager", org: "ICICI Lombard General Insurance", period: "Feb 2022 – Present",
    points: [
      "Own the end-to-end lifecycle, roadmap and launches for health indemnity and benefit products across digital and offline channels.",
      "Write PRDs, user stories and acceptance criteria with actuarial, underwriting, engineering, operations and compliance teams.",
      "Recognised with the OneIL1team award (Elevate Her) and the IL One Foundation Star (Project Orion).",
    ],
  },
  {
    role: "Operations & CRM Leadership", org: "Hansa Direct · Sutherland · Teleperformance", period: "2017 – 2022",
    points: ["Led teams of 20–60+ and built the customer-funnel and data foundations that led into product management."],
  },
];

export const education = [{ degree: "MBA – Operations", period: "2015 – 2017" }];
