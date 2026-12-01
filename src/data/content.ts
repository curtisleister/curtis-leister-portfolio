// All site text lives here. Edit this file to update the site.

export const profile = {
  name: "Curtis Leister",
  initials: "CL",
  title: "Payments & Fintech Leader",
  location: "Denver, CO",
  email: "curtisleister@yahoo.com",
  phone: "(409) 656-3503",
  phoneHref: "tel:+14096563503",
  linkedin: "https://www.linkedin.com/in/curtis-l-5043b01b7/",
};

export const summary =
  "Payments and fintech professional with 10+ years of experience spanning sales delivery, product solutions, growth partnerships, and data analytics. Proven track record of driving revenue, growing transaction volume, and optimizing business performance across issuing, merchant, and processing clients at Visa and Varo Bank. Recognized stablecoin subject-matter expert helping shape Visa's next-generation payment strategy.";

export type StatIcon = "calendar" | "revenue" | "transactions" | "growth";

/** Summary stat cards. `tag` is the short label shown in each card's chip. */
export const stats: { value: string; label: string; tag: string; icon: StatIcon }[] = [
  { value: "10+", label: "Years in Payments & Fintech", tag: "Since 2016", icon: "calendar" },
  { value: "$6M", label: "Annual Revenue Goal", tag: "Visa Direct", icon: "revenue" },
  { value: "2M+", label: "Incremental Transactions Driven", tag: "Visa Direct", icon: "transactions" },
  { value: "$2M", label: "Revenue Vertical Optimized", tag: "Varo Bank", icon: "growth" },
];

export type Role = {
  id: string;
  title: string;
  note?: string;
  company: string;
  domain: string;
  /** Fallback tile if the logo can't load. */
  color: string;
  dates: string;
  location: string;
  /** Open when the page loads. */
  expanded?: boolean;
  bullets: string[];
};

export const roles: Role[] = [
  {
    id: "sales-delivery",
    title: "Sales Delivery Manager",
    company: "Visa",
    domain: "visa.com",
    color: "#1A1F71",
    dates: "Nov 2025 – Present",
    location: "Denver, CO",
    expanded: true,
    bullets: [
      "Own 10–15 Visa Direct merchant accounts with ~$6M annual revenue goal across prediction market, gaming, neobank, stablecoin settlement and brokerage use cases. Specific focus on converting signed Visa Direct clients to live, transacting and revenue-generating programs.",
      "Focus on client success and growing relationships via program optimization efforts around authorization and fraud rate best practices, insights into decline codes and understanding roles between different payment partners, helping clients reach incentive goals and cross-selling value-added services.",
      "Serve as unofficial team AI Tooling Champion; created multiple Claude Code-powered insights and efficiency AI tools to track client incentive and milestone performance and parse and display key Visa Direct contract clauses and requirements for internal stakeholders.",
    ],
  },
  {
    id: "product-solutions",
    title: "Product Solutions Manager",
    note: "Contractor",
    company: "Visa",
    domain: "visa.com",
    color: "#1A1F71",
    dates: "Nov 2024 – Nov 2025",
    location: "Denver, CO",
    bullets: [
      "Drove 0.9M incremental ecosystem transactions through payment network knowledge, data analysis, and client solutioning with issuing, merchant, and processing clients",
    ],
  },
  {
    id: "growth-partnerships",
    title: "Growth Partnerships Manager",
    company: "Varo Bank",
    domain: "varomoney.com",
    color: "#7B4BFF",
    dates: "Mar 2022 – Oct 2024",
    location: "Denver, CO",
    bullets: [
      "Optimized a $2M third-party revenue vertical cross-functionally with product, marketing, finance, and engineering",
      "Sized, prioritized, and launched integrated partner placements; conducted user retention and churn impact tests",
    ],
  },
  {
    id: "business-optimization",
    title: "Business Optimization Analyst → Senior Analyst",
    company: "Visa",
    domain: "visa.com",
    color: "#1A1F71",
    dates: "Jun 2016 – Feb 2022",
    location: "Denver, CO",
    bullets: ["Data visualization and analytics supporting Visa Direct growth strategy and executive stakeholders"],
  },
];

export type Client = {
  name: string;
  /** Bold title in the popover. Defaults to name. */
  heading?: string;
  domain: string;
  /** Fallback tile if the logo can't load. */
  color: string;
  details: string;
};

export const clients: Client[] = [
  {
    name: "Kalshi",
    domain: "kalshi.com",
    color: "#4DE4B2",
    details:
      "Supported Kalshi's rapid growth from a nascent Visa Direct program to 1-2M monthly transactions as the CFTC-regulated prediction market became a Top 20 merchant on the platform. Drove fraud mitigation and authorization rate optimization strategies during the company's processor transition while managing increased visibility and strategic importance internally at Visa. Partnered with Kalshi and Stripe to enable and expand partial authorization optimization service through product consulting. Projected to drive $27M in annual approved volume, 725K annual approved AFTs and 214 bp AFT approval rate increase.",
  },
  {
    name: "Robinhood",
    heading: "Robinhood (NASDAQ: HOOD)",
    domain: "robinhood.com",
    color: "#00C805",
    details:
      "Identified and resolved a critical recurring payment bug in the brokerage platform's merchant-initiated transaction flow by conducting hands-on product testing with personal accounts and building a comprehensive technical analysis deck. Drove prioritization of the fix by quantifying 150K annual lost transactions, delivering a solution that improved both Visa Direct revenue and customer funding experiences for Robinhood users.",
  },
  {
    name: "WeBull",
    heading: "WeBull (NYSE: BULL)",
    domain: "webull.com",
    color: "#1942E0",
    details:
      "Identified a critical MCC (merchant category code) misalignment impacting WeBull's authorization performance and delivered a data-driven case for migration that achieved immediate results. Led the optimization initiative that improved their authorization rate by 140 basis points and saved 50,000 approved transactions annually.",
  },
  {
    name: "Wells Fargo",
    heading: "Wells Fargo (NYSE: WFC)",
    domain: "wellsfargo.com",
    color: "#D71E28",
    details:
      "Highlighted the national bank as a high-performing issuer on cross-border Visa Direct account funding transactions from U.S. cardholders to EU merchants. Leveraged client insights on risk decisioning tools and fraud prevention strategies to develop an optimization playbook that internal teams successfully pitched to other major issuers, improving international payment flows to merchants like Revolut.",
  },
  {
    name: "Current",
    heading: "Current Financial",
    domain: "current.com",
    color: "#222222",
    details:
      "Established a strategic partnership with Current by leading their compliance with Visa Direct's partial authorization mandate, resulting in approximately 100K incremental annual transactions. Proactively delivered performance analytics and enablement support that grew the relationship from non-existent to a valued partnership for both organizations.",
  },
  {
    name: "Aven",
    domain: "aven.com",
    color: "#1a1a1a",
    details:
      "Negotiated with the fintech HELOC provider to enable card-funded account transfers while establishing risk guardrails that protected both parties. Achieved new payment volume on Visa Direct's funds transfer platform while allowing Aven to maintain blocks on high-risk use cases like cryptocurrency funding.",
  },
  {
    name: "Deluxe Corporation",
    heading: "First American Payment Systems (NYSE: DLX)",
    domain: "deluxe.com",
    color: "#C8102E",
    details:
      "Led the launch of a merchant disbursement program on Visa Direct rails for the payment processor subsidiary of Deluxe Corporation, enabling faster payout capabilities for their merchant clients' end users.",
  },
  {
    name: "Comun",
    domain: "comun.app",
    color: "#1a1a1a",
    details:
      "Worked on optimization and fraud and risk mitigation with Comun, an immigrant-focused neobank. Drove 5-7% AFT approval rate improvement, 3D Secure adoption to improve fraud and risk capabilities and resulting decrease in fraud-related declines. Relationship focus and optimization led to client signing $1.5M average annual revenue direct deal with Visa Direct and committing to open new cross-border payment flows.",
  },
  {
    name: "Novig",
    domain: "novig.us",
    color: "#1a1a1a",
    details:
      "Identified and resolved processing identifier issue around Novig's migration to Visa Direct platform that caused full declines at a large national issuer. Worked cross-functionally with data and solution teams to identify root cause of processing issue and influence processing partners to make a fix within days of Novig launch that drove a 4% increase in Novig's AFT approval rate.",
  },
];

export const skills = {
  domains: [
    "Payment Systems", "Visa Direct", "Stablecoin Payments", "Data Analysis", "Sales Delivery", "Client Solutioning",
    "Growth Partnerships", "Revenue Optimization", "Fintech", "BNPL", "Transaction Processing",
    "Cross-functional Leadership", "Payment Partnerships", "Client Negotiation", "Fraud Optimization", "Money Movement",
  ],
  tools: [
    "Tableau", "Excel", "RStudio", "Jira", "Salesforce", "SQL", "PowerPoint", "Google Workspace", "AI Prompting",
    "Claude Code", "MS Copilot",
  ],
};

export const education = {
  school: "The University of Texas at Austin",
  domain: "utexas.edu",
  degree: "Bachelor of Business Administration — Management Information Systems",
  year: "Class of 2016",
};

export const interests = ["Reading", "Investing", "Golf", "Gravel Biking", "Skiing", "Traveling", "Fantasy Baseball"];
