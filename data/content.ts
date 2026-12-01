// All site copy lives here so components stay purely presentational.

export const profile = {
  firstName: "Mason",
  lastName: "Cunningham",
  eyebrow: "Marketing · Marketing Analytics · Business Analytics",
  email: "mec3202@gmail.com",
  linkedin: "https://www.linkedin.com/in/mason-cunningham-b7398b221/",
  github: "https://github.com/mec3202-hue",
};

export type Stat = { value: number; label: string };

export const heroStats: Stat[] = [
  { value: 5, label: "Roles Completed" },
  { value: 5, label: "Industries Worked In" },
  { value: 4, label: "Years of Experience" },
];

export type Skill = { name: string; tags: string[] };

export const skills: Skill[] = [
  { name: "Python", tags: ["Pandas", "Matplotlib", "Seaborn", "Data Analysis"] },
  { name: "Excel", tags: ["Pivot Tables", "Formulas", "Modeling", "KPI Dashboards"] },
  { name: "SQL", tags: ["CTEs", "Window Functions", "CASE/WHEN", "Data Aggregation"] },
  { name: "Tableau & Power BI", tags: ["Dashboard Design", "KPI Reporting", "Data Visualization", "GA4"] },
  { name: "Salesforce CRM", tags: ["Reporting", "Pipeline Audits", "Data Governance", "Lead Segmentation"] },
  { name: "Sales Operations", tags: ["Process Documentation", "Commission Tracking", "Forecasting Support", "QA & Data Integrity"] },
  { name: "Marketing Analytics", tags: ["Campaign Reporting", "Competitive Analysis", "Data Storytelling", "HubSpot"] },
  { name: "Reporting & Ops", tags: ["Executive Reporting", "Stakeholder Updates", "Cross-Functional Collab", "Training & Docs"] },
  { name: "Frontend", tags: ["React", "Next.js", "TypeScript", "Chart.js"] },
  { name: "Core Strengths", tags: ["Attention to Detail", "Structured Problem-Solving", "Process Compliance", "Adaptability"] },
];

export type ProjectLink = { label: string; href: string };

export type Project = {
  num: string;
  kicker: string;
  title: string;
  question?: string;
  description: string;
  tools: string[];
  links: ProjectLink[];
  /** Layout hint: featured spans two columns, wide spans the full row. */
  size?: "featured" | "wide";
};

export type ProjectGroup = {
  id: string;
  title: string;
  subtitle: string;
  columns: 2 | 3;
  projects: Project[];
};

export const projectGroups: ProjectGroup[] = [
  {
    id: "research",
    title: "Market Research & Strategy",
    subtitle: "Competitive intelligence and data storytelling that turn raw numbers into strategic recommendations.",
    columns: 3,
    projects: [
      {
        num: "01",
        kicker: "Python · Market Research",
        title: "Fitness & Wellness Competitive Market Analysis",
        question: "Which brand has the strongest digital presence? Is Peloton's dominance as defensible as it looks?",
        description:
          "A consulting-style competitive analysis of Peloton, WHOOP, Lululemon Mirror, Nike Training Club, and Beachbody. Covers revenue trends, search interest, competitive positioning, sentiment, and a 5-dimension strategic scorecard. Delivered as a Python notebook and a polished 9-slide deck.",
        tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "PowerPoint", "Market Research"],
        links: [
          { label: "View Deck", href: "/Competitive Analysis.pdf" },
          { label: "Python Notebook", href: "/fitness_competitive_analysis_portfolio.ipynb" },
          { label: "Python Code PDF", href: "/Fitness_Analysis_Python_Code.pdf" },
        ],
        size: "featured",
      },
      {
        num: "02",
        kicker: "Excel · Strategy",
        title: "SaaS Product Mix Shift Analysis",
        question: "Why does a company with +4% revenue growth have a serious problem hiding in plain sight?",
        description:
          "A simulated dataset revealing how legacy product decline can be masked by top-line growth. Includes a full data story walkthrough, product mix analysis, cohort retention, and regional breakdowns; all in a single Excel workbook built for live demonstration.",
        tools: ["Excel", "Pivot Tables", "Conditional Formatting", "Data Storytelling"],
        links: [{ label: "View Workbook", href: "/MEC_Product_Mix_Analysis.xlsx" }],
      },
    ],
  },
  {
    id: "marketing",
    title: "Marketing Analytics",
    subtitle: "Campaign performance, web analytics, and ROI modeling — connecting marketing spend to measurable outcomes.",
    columns: 2,
    projects: [
      {
        num: "03",
        kicker: "GA4 · Web Analytics",
        title: "B2B Marketing Site — GA4 Web Analytics Dashboard",
        question: "Which channels and content actually drive qualified leads, not just traffic?",
        description:
          "A 5-tab GA4-style reporting dashboard for a simulated B2B industrial marketing site. Covers acquisition channel performance, engagement and top landing pages, marketing asset downloads (spec sheets, case studies), a full conversion funnel, and audience breakdowns by region, device, and industry.",
        tools: ["GA4", "Web Analytics", "HTML / CSS", "Chart.js", "Conversion Funnel", "B2B Marketing"],
        links: [{ label: "Live Dashboard", href: "/ga4_web_analytics_dashboard.html" }],
      },
      {
        num: "04",
        kicker: "Excel · ROI Modeling",
        title: "Campaign ROI Calculator",
        description:
          "Dynamic Excel model calculating CTR, CVR, ROAS, and ROI across 10 campaigns with industry benchmark comparisons and conditional formatting. Supports up to 100 campaigns, just paste new data and everything recalculates.",
        tools: ["Excel", "Nested IF", "COUNTIF", "Color Scale"],
        links: [{ label: "Download File", href: "/MEC_Campaign_ROI_Calculator.xlsx" }],
      },
    ],
  },
  {
    id: "sales",
    title: "Sales & Revenue Analytics",
    subtitle: "Pipeline visibility, quota tracking, and B2B revenue intelligence; the operational backbone of a sales organization.",
    columns: 3,
    projects: [
      {
        num: "05",
        kicker: "SQL · B2B Analytics",
        title: "B2B Sales & Revenue Analytics",
        question: "Where is churn concentrated? Which customer segment has the strongest long-term value?",
        description:
          "SQL-driven analysis of MRR, LTV, cohort retention, and revenue by region for a simulated B2B SaaS business. Paired with a 5-tab interactive dashboard and a board-ready executive summary.",
        tools: ["SQL", "HTML / CSS", "Chart.js", "Cohort Analysis", "LTV / CAC"],
        links: [
          { label: "Live Dashboard", href: "/b2b_sales_dashboard.html" },
          { label: "View SQL", href: "/b2b_sales_analytics.sql" },
        ],
        size: "featured",
      },
      {
        num: "06",
        kicker: "Excel · Performance Tracking",
        title: "Sales Performance Scorecard",
        description:
          "8-rep quota attainment tracker with nested IF performance labels, RANK formula, quarterly trend tab, and color-scale conditional formatting. Reusable template, swap in new reps and all KPIs recalculate instantly.",
        tools: ["Excel", "Nested IF", "RANK", "Color Scale"],
        links: [{ label: "Download File", href: "/MEC_Sales_Performance_Scorecard.xlsx" }],
      },
      {
        num: "07",
        kicker: "Excel · Pipeline Management",
        title: "Lead & Pipeline Report",
        description:
          "CRM-style pipeline tracker with COUNTIF/SUMIF stage analysis, VLOOKUP rep regions, RANK leaderboard, and color-coded priority flags. Fully formula-driven, paste new leads and all summaries update automatically.",
        tools: ["Excel", "SUMIF", "VLOOKUP", "RANK"],
        links: [{ label: "Download File", href: "/MEC_Lead_Pipeline_Report.xlsx" }],
        size: "wide",
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "This site itself — rebuilt from a single static HTML file into a typed, component-based React application.",
    columns: 2,
    projects: [
      {
        num: "08",
        kicker: "React · Next.js · TypeScript",
        title: "This Portfolio — React / Next.js Rebuild",
        question: "How do you turn a hand-written static page into a maintainable, data-driven frontend?",
        description:
          "Migrated a 1,000-line HTML/CSS/JS page to Next.js (App Router) with TypeScript. Content is modeled as typed data and rendered by reusable components; the filterable project grid, carousels, scroll-reveal, and active-section nav are React client components with accessible ARIA states. Statically exported and deployed to GitHub Pages by a GitHub Actions CI pipeline that lints, type-checks, and builds on every push.",
        tools: ["React", "Next.js", "TypeScript", "CSS", "GitHub Actions", "Accessibility"],
        links: [{ label: "Source Code", href: "https://github.com/mec3202-hue/mec3202-hue.github.io" }],
        size: "wide",
      },
    ],
  },
];

export type Video = { id: string; title: string };

export const videos: Video[] = [
  { id: "SDcCEO07OqE", title: "Marketing video 1" },
  { id: "2mNGmRhZMj4", title: "Marketing video 2" },
  { id: "QVnvmRv-G00", title: "Marketing video 3" },
];

export type Material = { src: string; alt: string };

export const materials: Material[] = [
  { src: "/Adoption.png", alt: "Adopt Me — 12 Week Old Kittens flyer" },
  { src: "/BottleFeeding.jpg", alt: "Neonatal Care: Bottle Feeding flyer" },
  { src: "/FIP.jpg", alt: "Feline Infectious Peritonitis (FIP) flyer" },
];

export const education = [
  {
    degree: "Bachelor of Science — Sales & Marketing | Minor: Management & English",
    school: "Purdue University, West Lafayette, IN · Aug 2021 – May 2025",
  },
  {
    degree: "Master of Business Administration — Marketing & Information Technology Concentrations",
    school: "Purdue University Global · Jan 2026 – Dec 2027",
  },
];
