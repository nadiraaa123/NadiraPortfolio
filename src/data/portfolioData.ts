import { Project, WorkExperience, EducationItem, CertificateItem, OrganizationItem, TechSkillCategory } from '../types';
import { Language } from './translations';

export const HERO_DATA = {
  name: "Nadira",
  middleName: "Khumaira",
  lastName: "Putri",
  badge: "AVAILABLE FOR NEW PROJECTS",
  tagline: "Final-Year Computer Science student specializing in Data Science. Passionate about transforming data into meaningful insights and building beautiful digital experiences.",
  avatarUrl: "https://lh3.googleusercontent.com/aida/AP1WRLt9rsGecruFUUKVH_UYbkc_DWIqqrdrHcVN5zajPe9jUmTAzFm6sw3EU8rHNo_LpxWjKHUXbZt-7_3U9-Mm0KhlYWClAKDd7oOoF7-YokQloi1-BTSXw-Os5WXom-0sJchackLO7LHytpcYVi4G6ZcWMeXKDRe3pEU24o1NwerCs2HyDUT-DjGFmUZxfv9a-6neGs6z2HcZnvk_cEW8bknAeWjZHn6woC-Tz4zhXBEYltm9zxR11Ao7Sk3jC_6g2_t6MkDW5mUm0uw",
  heroImageUrl: "images/nadira-no-logo-pu-no-bg.png",
  aboutImageUrl: "images/foto cantik nadira.jpeg",
  cvPdfUrl: "pdf/CV_NADIRA_KHUMAIRA_PUTRI.pdf"
};

export function getHeroData(_lang?: Language) {
  return HERO_DATA;
}

export const ABOUT_DATA = {
  subtitle: "THE STORY SO FAR",
  title: "Hello! I'm Nadira Khumaira Putri",
  bio: "A passionate Data Science enthusiast and Web Developer. I love exploring the world of data, uncovering insights, analyze the system & business process, and creating interactive web applications. My journey in tech has been fueled by curiosity and a desire to solve real-world problems through technology. When I'm not coding or analyzing data, you can find me exercising, reading, or enjoying nature. Let's connect and create something amazing together!",
  yearsExperience: "2+",
  yearsLabel: "YEARS OF TECH & SYSTEMS",
  pillars: [
    { label: "Data Analysis & Viz", icon: "analytics", color: "text-[#a73453]" },
    { label: "AI & Machine Learning", icon: "psychology", color: "text-[#006c4c]" },
    { label: "Web Development", icon: "terminal", color: "text-[#6c49b3]" },
    { label: "Business & System Analyst", icon: "query_stats", color: "text-[#003724]" },
    { label: "UI/UX Design", icon: "brush", color: "text-[#ef6b8a]" }
  ]
};

export function getAboutData(_lang?: Language) {
  return ABOUT_DATA;
}

export const SKILL_CATEGORIES: TechSkillCategory[] = [
  {
    title: "Data & Business Analysis",
    icon: "insights",
    accentColor: "#a73453",
    skills: ["Python", "SQL", "Tableau", "Power BI", "Looker Studio", "BigQuery", "Excel", "Jupyter Notebook", "Pandas", "Scikit-Learn", "R", "Orange", "Rational Rose"]
  },
  {
    title: "Web Development",
    icon: "terminal",
    accentColor: "#6c49b3",
    skills: ["HTML5/CSS3", "CSS", "JavaScript", "React", "Next.js", "Node.js", "TypeScript", "REST APIs", "Streamlit", "PHP", "Laravel", "Django"]
  },
  {
    title: "Design Tools",
    icon: "palette",
    accentColor: "#006c4c",
    skills: ["Figma", "Canva", "Draw.io", "Prototyping", "Design Systems", "User Research", "Wireframing"]
  },
  {
    title: "IT Automation & Infrastructure",
    icon: "dns",
    accentColor: "#003724",
    skills: ["Linux (Ubuntu)", "Bash", "SSH", "Docker", "Docker Compose", "Kubernetes (kind)", "GitHub Actions", "Git", "Azure (basic)"]
  }
];

export function getSkillCategories(_lang?: Language): TechSkillCategory[] {
  return SKILL_CATEGORIES;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "InfraOps Audit Toolkit",
    title: "InfraOps Audit Toolkit: Automated Linux Health Check & Security Audit",
    subtitle: "BAU automation for Linux servers · Docker lab & Kubernetes CronJob",
    category: "IT Automation & Infrastructure",
    tags: ["Linux", "Bash", "Python", "Docker", "Kubernetes", "GitHub Actions"],
    description: "A read-only toolkit that runs health checks and security audits on multiple Linux servers over SSH and produces PASS/WARN/FAIL findings as JSON and HTML reports.",
    fullStory: "Checking servers by hand (disk, memory, open ports, SSH settings, user accounts) is repetitive and easy to skip, and the results are rarely recorded in a form an auditor can review. This toolkit automates those routine checks. Bash scripts run 20 read-only checks per server across three categories: system health (uptime, load, memory, disk, inodes, failed services, pending security updates), network diagnostics (IP configuration, listening ports against an allowlist, DNS, gateway reachability) and security audit (SSH root login and password authentication, UID 0 accounts, empty passwords, sudo group members, permissions of /etc/passwd and /etc/shadow, world-writable files), with security checks referencing CIS Ubuntu benchmark controls. A Python runner (paramiko) connects to every host in an inventory in parallel, streams the scripts over SSH without leaving files on the target, and runs them under a sudo rule restricted to a single command. Results are collected as JSON Lines and rendered into JSON and HTML reports with recommendations; a FAIL means a misconfiguration was found, while an ERROR means the host could not be checked. The lab runs on Docker Compose with three Ubuntu servers, two of them deliberately misconfigured, plus one unreachable host to test error handling. The same image runs as an hourly Kubernetes CronJob on a local kind cluster with a non-root, read-only container. GitHub Actions runs ShellCheck, Ruff and pytest on every push. A cloud run on an Azure VM was also prepared (SSH key-only login, a network security group allowing SSH from a single IP, no public inbound ports), but the student subscription's region policy rejected the deployment in every region tried, so all audited servers are local lab containers.",
    image: "projects/infraops-report.png",
    metrics: [
      { label: "Checks per server", value: "20" },
      { label: "Misconfigurations detected", value: "4 FAIL", change: "per misconfigured lab server" },
      { label: "Automated tests", value: "11" }
    ],
    keyInsights: [
      "Read-only by design: scripts only read configuration, and the audit user may run exactly one command through sudo (least privilege).",
      "Reliable SSH settings check: uses sshd -T to read the effective configuration instead of grepping config files, which Include files can override.",
      "Clear error handling: separates FAIL (misconfiguration found) from ERROR (host unreachable or timed out), so a broken check is never reported as a pass.",
      "Same tool, three ways to run: local Python, a Docker Compose service, and a Kubernetes CronJob with a non-root, read-only filesystem.",
      "CI quality gate: ShellCheck, Ruff and pytest run on every push through GitHub Actions.",
      "Cloud attempt (Azure): designed a locked-down VM setup and diagnosed a RequestDisallowedByAzure region-policy rejection; documented as a limitation rather than claimed as deployed."
    ],
    toolsUsed: ["Linux (Ubuntu 24.04)", "Bash", "Python", "Paramiko", "Jinja2", "Docker", "Docker Compose", "Kubernetes (kind)", "GitHub Actions", "pytest", "ShellCheck", "Ruff", "Azure (attempted deployment)"],
    featured: true,
    liveUrl: "https://nadiraaa123.github.io/infraops-audit-toolkit/docs/sample-report.html",
    liveLabel: "Sample Report (Local Lab)",
    githubUrl: "https://github.com/nadiraaa123/infraops-audit-toolkit"
  },
  {
    id: "ManuSense",
    title: "ManuSense: AI Manufacturing Intelligence System",
    subtitle: "Production monitoring, predictive maintenance & operations assistant · simulated plant data",
    category: "Web Dev",
    tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Scikit-learn"],
    description: "A deployed manufacturing intelligence platform with production, OEE, quality, energy and machine status dashboards, machine failure prediction, anomaly detection and an assistant that answers from verified plant metrics.",
    fullStory: "Plant managers often piece together production, quality, energy and maintenance data from separate spreadsheets, so problems such as a machine drifting toward failure are noticed late. ManuSense brings these into one web application. The frontend (Next.js, TypeScript, Tailwind CSS, Recharts) shows production, OEE, quality, energy and machine status dashboards with shared line and date filters. A FastAPI REST API on PostgreSQL computes every metric in SQL, is secured with JWT authentication and role-based access for Admin, Analyst and Viewer users, and exports PDF and Excel reports. For predictive maintenance, failure classifiers were trained and compared on the AI4I 2020 dataset (10,000 records); physics-based features (power, temperature difference, tool strain) raised Random Forest hold-out F1 from 0.68 to 0.88, and an Isolation Forest flags unusual readings against each machine's own baseline. The operations assistant answers questions from SQL-computed facts with cited sources; an optional local LLM (Ollama) can rewrite the answer, and any number it adds that is not in the verified facts is flagged. The live demo runs the assistant in rule-based mode because no local LLM is available on Vercel. Operational records come from a simulated 12-machine, 6-month plant and are labelled as demo data in the interface. Deployed on Vercel and Supabase and covered by 88 automated tests (pytest and Vitest).",
    image: "projects/manusense.jpg",
    metrics: [
      { label: "Failure model F1 (hold-out)", value: "0.88", change: "from 0.68 with feature engineering" },
      { label: "Precision / recall", value: "0.93 / 0.82" },
      { label: "Automated tests", value: "88" }
    ],
    keyInsights: [
      "Full-stack architecture: Next.js and TypeScript frontend, FastAPI REST API with 44 endpoints, PostgreSQL with versioned migrations.",
      "Predictive maintenance: Random Forest selected over Logistic Regression and XGBoost by cross-validated F2 score, with a tuned decision threshold.",
      "Grounded assistant: answers are built from SQL-computed metrics with sources, so the AI cannot introduce unverified numbers.",
      "Engineering practices: JWT and role-based access, validated data imports, PDF and Excel report export, and an automated test suite."
    ],
    toolsUsed: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "FastAPI", "PostgreSQL", "SQLAlchemy", "Scikit-learn", "Pandas", "OpenPyXL", "JWT", "pytest", "Vercel", "Supabase"],
    featured: true,
    liveUrl: "https://manusense.vercel.app",
    githubUrl: "https://github.com/nadiraaa123/manufactsense"
  },
  {
    id: "Buyer & Stock Monitoring Workbook",
    title: "Buyer & Stock Monitoring Workbook (Used-Car Auction)",
    subtitle: "Excel stock & buyer monitoring · simulated used-car auction data",
    category: "Data Analysis",
    tags: ["Excel", "Pivot Table", "INDEX/MATCH", "COUNTIFS", "PowerPoint", "Python (data simulation)"],
    description: "An Excel workbook that monitors stock and buyers for a used-car auction scenario: data quality checks, stock aging, sell-through rate, and buyer RFM segmentation.",
    fullStory: "Simulated dataset: 800 units, 1,682 auction lots, 240 buyers, 6 branches (generated with Python; clearly labeled as simulated data). Data quality: automatic flags for duplicate, missing and inconsistent records (92.9% of raw rows clean; issues cleaned and documented). Analysis: stock aging buckets, sell-through rate per branch/brand/grade, 42 units flagged as unsold >90 days, buyer segments (Champion, Active, At Risk, Dormant, Never Bought) with follow-up flags. Output: KPI dashboard sheet + 3 pivot tables + 5-slide recommendation deck.",
    image: "projects/buyer-stock-workbook.jpg",
    metrics: [
      { label: "Overall sell-through", value: "88%" },
      { label: "Unsold > 90 days", value: "42 units" },
      { label: "Top 22 buyers' share of sales value", value: "64%" }
    ],
    keyInsights: [
      "Overall sell-through 88%",
      "One branch lagging at 73%",
      "Grade D–E units make up most slow-moving stock",
      "22 top buyers account for 64% of sales value"
    ],
    toolsUsed: ["Excel", "Pivot Table", "INDEX/MATCH", "COUNTIFS", "PowerPoint", "Python (data simulation)"],
    featured: true,
    pdfUrl: "files/buyer-stock-monitoring-workbook.pdf",
    datasetUrl: "files/raw_data_lelang_mobil_bekas.xlsx"
  },
  {
    id: "HR Recruitment Automation",
    title: "TalentFlow 360 - HR Recruitment Automation",
    subtitle: "End-to-end recruitment workflow on Microsoft Power Platform",
    category: "WebDev & Automation",
    extraCategories: ["Business & System Analysis"],
    tags: ["Power Automate", "Dataverse", "Power Apps", "HRIT"],
    description: "Automated an internship recruitment process from online application to onboarding: intake, HR screening approval, hire-to-onboarding handover, and SLA monitoring, built entirely on free Power Platform tiers.",
    fullStory: "HR teams often track applicants in spreadsheets and email, so applications get lost, approvals stall, and nobody sees which candidates have waited too long. TalentFlow 360 replaces that with one Dataverse data model and five automated flows. A careers web page posts applications to a Power Automate HTTP flow that validates input, blocks duplicate submissions, and creates a Candidate record. Each new candidate is routed to HR through a screening approval; the decision, approver, timestamp, and comments are written back automatically. When a candidate is marked Hired, the system creates an Intern record that triggers the existing onboarding approval and generates six onboarding tasks. A scheduled SLA monitor flags candidates At Risk or Breached per stage and emails HR a digest. HR works from a model-driven HR Command Center app with pipeline views, SLA exceptions, and a recruitment dashboard. Constraints shaped the design: Microsoft Forms and package imports were disabled on the university tenant, so intake moved to a web form and every component was packaged in a Dataverse solution. Dashboard figures shown are illustrative demo data.",
    image: "projects/hrit.png",
    metrics: [
      { label: "Automated Flows", value: "5" },
      { label: "Test Scenarios Passed", value: "11/11" },
      { label: "Dataverse Tables", value: "3" }
    ],
    keyInsights: [
      "Reliable Intake: HTTP intake flow validates input, rejects bad data (400), and prevents duplicate candidates on retries using a client-generated submission ID.",
      "Approval Workflow: Screening approvals move candidates to Interview or Rejected and log approver, WIB timestamp, and comments to HR notes automatically.",
      "Hire-to-Onboarding Handover: A Hired status creates and links an Intern record, reusing the existing onboarding flow to generate six onboarding tasks without modifying it.",
      "SLA Monitoring & Error Handling: Stage SLAs (1/3/7/5 days) are evaluated every 4 hours with an HR email digest; every flow uses Try/Catch and notifies HR with a run link on failure.",
      "ALM & Operations: All tables, flows, connection references, and the HR Command Center model-driven app are packaged in one Dataverse solution."
    ],
    toolsUsed: ["Power Automate", "Microsoft Dataverse", "Power Apps (Model-driven)", "Approvals", "HTML/JavaScript"],
    featured: true,
  },
  {
    id: "Digiroom Garage IBSC 2026",
    title: "Digiroom Garage: Business Solution for Auto2000 (IBSC 2026 Semifinalist)",
    subtitle: "International Business Solution Competition 2026 · Universitas Padjadjaran · top 10 semifinalist",
    category: "Business & System Analysis",
    tags: ["Business Case", "Root Cause Analysis", "Survey Research", "Financial Modeling", "Product Strategy"],
    description: "A business solution for Auto2000's case: Digiroom had 500K+ downloads but only ~4% monthly active users. Our team proposed Digiroom Garage, a consent-based ownership module, backed by root-cause ranking, a car-owner survey and a three-scenario financial model.",
    fullStory: "Auto2000's Digiroom app had 500K+ downloads but only ~21K monthly active users (~4%), averaging 1.6 sessions a month, and just 16% of service bookings came through the app versus 38% via WhatsApp. At the same time, EVs reached 21.8% of Indonesia's 2025 car sales; because battery electric cars need less routine servicing, after-sales is at risk, and it is 13% of Auto2000's revenue but 46.7% of its gross profit. We ranked three root causes with an impact × urgency matrix: an ownership engagement gap (25/25), meaning there is little reason to open the app between workshop visits, a channel adoption gap (20/25) and a customer data utilization gap (12/25). An exploratory survey of 20 car owners found that 17 of 20 had never heard of Digiroom, 19 of 20 rated battery health information as important (mean 4.85/5), and 19 of 20 would likely book a service after an in-app alert. Our proposal, Digiroom Garage, is a consent-based ownership module built around a Vehicle Health Passport (service history, battery health, indicative resale value) with five features: Smart Care reminders, one-tap booking with QRIS payment and QR check-in, a trade-in and next-car planner linked to OLXmobbi, and a tiered Consent & Privacy Center aligned with Indonesia's Personal Data Protection Law (UU PDP No. 27/2022). The Hook Model guided repeat engagement, and only transactions above holdout-group behaviour were counted as gross profit. The plan invests IDR 51.6B over 2026–2028 (34% of the IDR 150B cap) in three phases with decision gates. A three-scenario gross profit model gives IDR 68.5B (Realistic) to IDR 207.1B (Optimistic, ROI 184%, payback in 2029) in incremental gross profit over 2027–2030. Because the Realistic case does not break even by 2030 (ROI −6%), we recommended a gated pilot rather than full funding, with a KPI framework, an 8-item risk register and sensitivity analysis. Survey results come from a small exploratory sample (n = 20) and are directional, not statistically representative.",
    image: "certificates/ibsc-unpad-semifinalist-2026.jpg",
    metrics: [
      { label: "Digiroom monthly active users", value: "~4%", change: "of 500K+ downloads" },
      { label: "Investment proposed", value: "IDR 51.6B", change: "34% of the IDR 150B cap" },
      { label: "Realistic ROI by 2030", value: "−6%", change: "so a gated pilot was recommended" }
    ],
    keyInsights: [
      "Root cause first: an impact × urgency matrix ranked the ownership engagement gap (25/25) above channel adoption (20/25) and data utilization (12/25).",
      "Customer evidence: in a 20-owner exploratory survey, 17 had never heard of Digiroom and 19 rated battery health information as important (mean 4.85/5).",
      "Product design: a Vehicle Health Passport with Smart Care reminders, one-tap booking (QRIS, QR check-in), an OLXmobbi-linked trade-in planner and a UU PDP-aligned consent center.",
      "Honest financials: only uplift above a holdout group counted as gross profit; because the Realistic case does not break even by 2030, the recommendation was a gated pilot with a KPI framework, risk register and sensitivity analysis."
    ],
    toolsUsed: ["Impact × Urgency Matrix", "Survey Research", "Hook Model", "Scenario Financial Model", "Sensitivity Analysis", "Risk Register", "KPI Framework"],
    featured: false
  },
  {
    id: "Sales Performance Analysis using Tableau",
    title: "Sales Performance Analysis using Tableau",
    subtitle: "Interactive Sales, Profit & Quantity Analysis in Tableau",
    category: "Data Analysis",
    tags: ["Python", "Pandas", "Tableau Public"],
    description: "Turned a raw, messy transactional dataset into a clean, decision-ready Tableau dashboard tracking sales, profit, and quantity performance.",
    fullStory: "Built an interactive sales dashboard covering sales, profit, and quantity performance across a four-year period (2020-2023). This project intentionally used the raw, unprocessed EU version of the dataset (9,994 order records across Orders, Customers, Products, and Location tables) to demonstrate a full data cleaning workflow with Python before moving into Tableau. Cleaning tasks included fixing semicolon delimiters, converting European comma-decimal formatting, correcting cp437 encoding, parsing day-first dates, removing duplicates, and validating referential integrity across all tables. The resulting dashboard helps sales managers and executives track year-over-year performance, spot the highest and lowest performing months, compare product subcategories on sales versus profit, and flag weeks that fall above or below the weekly average.",
    image: "projects/Sales Dashboard (1).png",
    metrics: [
      { label: "Total Sales", value: "$733K"},
      { label: "Total Profit", value: "$93k"},
      { label: "Total Quantity", value: "12k"}
    ],
    keyInsights: [
      "Performance Tracking: Total Sales reached $733 thousand (up 20.4%), Total Profit reached $93 thousand (up 14.2%), and Total Quantity reached 12 thousand units (up 26.8%) in 2023.",
      "Data Quality Focus: Resolved delimiter, decimal format, encoding, and date-parsing issues in the raw EU dataset using Pandas, then validated referential integrity across Orders, Customers, Products, and Location tables.",
      "Product Insight: Identified subcategories that perform well on sales but underperform on profit by comparing current vs. prior year sales alongside profit contribution."
    ],
    toolsUsed: ["Python", "Scikit-Learn", "Excel", "Tableau"],
    featured: true,
    liveUrl: "https://public.tableau.com/views/SalesDashboard_17863828386320/SalesDashboard?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    githubUrl: "https://github.com/nadiraaa123/Sales-Performance-Dashboard",
  },
  {
    id: "Data Analyst Portfolio at KarirNex Bootcamp",
    title: "Data Analyst Portfolio at KarirNex Bootcamp",
    subtitle: "Business Insights & Dashboard Visualization",
    category: "Data Analysis",
    tags: ["Python", "Scikit-Learn", "Looker Studio", "Excel", "Google BigQuery"],
    description: "Built an end-to-end data processing pipeline, from cleaning and aggregation to visualization and strategic recommendations.",
    fullStory: "During the Data Analyst with AI bootcamp, I analyzed a furniture retail dataset (10.000 rows of data) to transform raw data into actionable business insights. The project focused on end-to-end data processing, from cleaning and aggregation to visualization and strategic recommendation.",
    image: "projects/dashboard-karirnex.png",
    metrics: [
      { label: "Total Sales", value: "$5.27B"},
      { label: "Total Orders", value: "10.040"},
      { label: "Percentage Rate", value: "89.72%"}
    ],
    keyInsights: [
      "Performance Tracking: Achieved an 89.72% order completion rate with a total revenue of $5.27 billion.",
      "Market Insight: Identified the Cooking Tools category as the top revenue driver (79.5% of total income) and pinpointed Jakarta as the highest-performing region.",
      "Strategy: Developed actionable recommendations for inventory optimization and Q4 marketing strategies to mitigate end-of-year sales slumps."
    ],
    toolsUsed: ["Python", "Scikit-Learn", "Looker Studio", "Excel", "Google BigQuery"],
    featured: true,
    liveUrl: "https://youtu.be/xAGn4oqhiMc?si=Tq_2YkkT1GcNJcZE",
    githubUrl: "https://github.com/nadiraaa123/Data-Analyst-Portfolio-at-KarirNex-Bootcamp",
  },
  {
    id: "E-Commerce Customer Behavior Analysis",
    title: "E-Commerce Customer Behavior Analysis",
    subtitle: "Analyzing Purchase Patterns & Demographic Trends in E-Commerce",
    category: "Data Analysis",
    tags: ["Python", "Power BI", "PostgreSQL"],
    description: "The business faces a challenge in understanding customer shopping patterns from 3,900 transaction records. The goal is to analyze purchase patterns, identify key customer segments, and provide actionable insights for marketing and product strategy.",
    fullStory: "The business faces a challenge in understanding customer shopping patterns from 3,900 transaction records. Without deep insights into top-selling categories, subscription behavior, and demographic preferences, it is difficult to optimize business growth. Therefore, this project analyzes e-commerce shopping data to provide actionable, data-driven insights that can support and drive more effective marketing and operational strategies.",
    image: "projects/customer-behavior.png",
    metrics: [
      { label: "Total Customers", value: "3.9K"},
      { label: "Average Purchase Amount", value: "$59.76"},
      { label: "Average Review Rating", value: "3.75"}
    ],
    keyInsights: [
      "Seasonal & Regional Peaks: Spring leads overall orders (999), while Montana drives the highest revenue ($5,780), closely followed by California ($5,605) and Fall orders (975).",
      "Customer Behavior & Demographics: Non-subscribers represent a strong conversion opportunity with an identical $59.81 average spend (despite only 27% current subscription), alongside a distinct middle-aged preference for PayPal."
    ],
    toolsUsed: ["Python", "Power BI", "PostgreSQL"],
    featured: true,
    liveUrl: "https://drive.google.com/file/d/1gizB7hVuyTundmld0FOAJEc9d4NJPKSb/view?usp=sharing",
    githubUrl: "https://github.com/nadiraaa123/E-Commerce-Customer-Behavior-Analysis"
  },
    {
    id: "ProcureLab Procurement Simulation",
    title: "ProcureLab: Procurement Simulation System (PR to PO & Tender Evaluation)",
    subtitle: "Routine purchasing & service tender case studies · simulated data",
    category: "Procurement",
    tags: ["Procurement", "Excel", "Python", "JavaScript", "Chart.js", "Vendor Evaluation"],
    description: "A procurement portfolio covering two case studies: routine purchasing (PR, approval, 3-vendor RFQ, PO, goods receipt) for a logistics company, and a service tender evaluation for a toll road operator, delivered as an Excel workbook, a web prototype and a presentation deck.",
    fullStory: "Procurement teams work with two very different buying patterns: many small, routine purchases that must be fast and well documented, and large tenders where every award decision has to be justified. ProcureLab simulates both. Case A follows a fictional logistics company buying spare parts, tyres, lubricants, equipment servicing and PPE over 11 months: 136 purchase orders, each with three vendor quotations. Case B is a fictional 12-month toll road maintenance tender with a Bill of Quantities, an owner estimate (HPS) of Rp 14.19 billion and four bidders. The raw purchase order export was deliberately messy (146 rows with inconsistent vendor names, mixed date and price formats, non-standard units, duplicates and blank rows); it was cleaned with Python (pandas) into 136 validated rows, with every fix recorded in a cleaning log and three questionable rows flagged for confirmation instead of deleted. The Excel workbook (12 sheets) uses live formulas such as SUMIFS, COUNTIFS, INDEX/MATCH and SUMPRODUCT for spend analysis, quotation comparison, a weighted vendor scorecard, bid tabulation and technical-price tender scoring. The web prototype (HTML, CSS, JavaScript, Chart.js) lets users create a purchase requisition, approve it, compare three quotations, issue and print a PO, and post a goods receipt; choosing a vendor that is not the lowest bidder is blocked until a justification is entered. All companies, vendors and figures are fictional and labelled as simulated data.",
    image: "projects/procurelab.jpg",
    metrics: [
      { label: "Raw rows cleaned", value: "146 → 136", change: "14 data issue types fixed" },
      { label: "On-time delivery", value: "85.5%", change: "2 vendors flagged for improvement" },
      { label: "Tender savings vs HPS", value: "7.8%", change: "after 2% negotiation" }
    ],
    keyInsights: [
      "Quotation control: 89% of purchase requisitions went to the lowest bidder; the other 15 carry a documented reason, and the 3-vendor RFQ saved Rp 113.1 million against the average quotation.",
      "Vendor scorecard: weighted 30% price, 30% quality, 30% delivery and 10% responsiveness, which flagged one vendor for a corrective action plan and another for late deliveries (63% on time).",
      "Tender evaluation: the winning bidder was not the cheapest; with a 70/30 technical-price weighting its technical score outweighed a Rp 742.9 million price gap, and one bid above the owner estimate was disqualified.",
      "Sensitivity analysis: the winner changes when the technical weight drops below about 42%, so evaluation weights must be fixed in the tender documents before bids are opened.",
      "Data quality: duplicates and blank rows removed, formats standardised against item and vendor master data, and results re-validated so quantity, price and vendor match 100%."
    ],
    toolsUsed: ["Excel", "Python", "Pandas", "OpenPyXL", "HTML", "CSS", "JavaScript", "Chart.js", "PowerPoint", "Vercel"],
    featured: false,
    liveUrl: "https://procurement-systems.vercel.app",
    githubUrl: "https://github.com/nadiraaa123/procurement-systems",
    pdfUrl: "files/procurelab-portfolio-deck.pdf",
    datasetUrl: "files/procurelab-procurement-simulation.xlsx"
  },
  {
    id: "Dagster Multi-Container Data Pipeline Workshop",
    title: "Dagster Multi-Container Data Pipeline Workshop",
    subtitle: "Docker-Based Data Orchestration & Cross-Pipeline Analytics",
    category: "Data Engineering",
    tags: ["Docker", "Dagster", "Python", "PostgreSQL", "Pandas"],
    description: "Built and extended a multi-container Dagster orchestration system, culminating in a custom cross-pipeline reporting pipeline built from scratch.",
    fullStory: "In this Big Data course workshop, I worked with a multi-container Dagster and Docker architecture where each data pipeline (product catalog, currency exchange rates, ML predictions) runs as an independent container, all converging into a shared PostgreSQL warehouse. Beyond completing the core exercises (building derived assets, cross-container data reads, and data quality checks), I designed and built a custom capstone pipeline, pipeline_reporting, from scratch: a fourth independent container that combines ML-predicted high-value orders with EUR-converted order totals into a single analytics report, complete with its own Dagster asset check for data quality validation.",
    image: "projects/docker.png",
    metrics: [
      { label: "Pipeline Containers", value: "4" },
      { label: "Data Quality Checks", value: "2 Passed" },
      { label: "High-Value Orders Flagged", value: "19" }
    ],
    keyInsights: [
      "Architecture: Designed a new independent pipeline container (pipeline_reporting) that reads directly from a shared warehouse, following production-grade multi-container orchestration patterns.",
      "Cross-Pipeline Analytics: Combined ML model predictions with real-time currency conversion logic to surface high-value orders without creating direct dependencies between containers.",
      "Data Quality: Implemented a custom Dagster asset check to validate report integrity, ensuring zero invalid (negative or zero) currency-converted values before data reaches downstream consumers."
    ],
    toolsUsed: ["Docker", "Dagster", "Python", "Pandas", "PostgreSQL", "SQLAlchemy", "Pytest"],
    featured: true,
    liveUrl: "pdf/BIG DATA REPORT - NADIRA KHUMAIRA PUTRI - WORKSHOP FROM MATTEL.pdf",
    githubUrl: "https://github.com/nadiraaa123/dagster-workshop-multi",
  },
  {
    id: "Machine Learning Project: Breast Cancer Diagnostic Analysis",
    title: "Machine Learning Project: Breast Cancer Diagnostic Analysis",
    subtitle: "Breast Cancer Classifications",
    category: "Data Science",
    tags: ["Python", "Pandas", "Numpy", "Matplotlib", "Scikit-learn", "Seaborn"],
    description: "This project focuses on building a machine learning model to classify breast tumors as benign or malignant using the Wisconsin Diagnostic Breast Cancer dataset.",
    fullStory: "Breast cancer remains one of the most significant health challenges worldwide, making early and accurate diagnosis essential for improving patient outcomes. This project focuses on building a machine learning model to classify breast tumors as benign or malignant using the Wisconsin Diagnostic Breast Cancer dataset. The goal is to explore how data science can support medical decision-making through predictive and data-driven approaches.",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800",
    metrics: [
      { label: "Logistic Regression", value: "0.9649 Accuracy"},
      { label: "Decision Tree", value: "0.9211 Accuracy"},
      { label: "Random Forest", value: "	0.9737 Accuracy"}
    ],
    keyInsights: [
      "Random Forest achieved the best overall performance with perfect precision — no benign case was ever misclassified as malignant.",
      "Logistic Regression had the highest ROC AUC and remains a strong, more interpretable alternative.",
      "Decision Tree lagged behind, particularly on recall, meaning it missed more malignant cases than the other two.",
      "Top predictive features: worst_area, worst_concave_points, worst_radius, mean_concave_points, worst_perimeter."
    ],
    toolsUsed: ["Python", "Pandas", "Numpy", "Matplotlib", "Seaborn"],
    featured: true,
    githubUrl: "https://github.com/nadiraaa123/Machine-Learning-Project-Breast-Cancer-Diagnostic-Analysis-",
  },
  {
    id: "DVD Rental Analytics Dashboard",
    title: "DVD Rental Analytics Dashboard",
    subtitle: "Analyze Movie Rental",
    category: "Data Analysis",
    tags: ["Python", "Numpy", "Django", "PostgreSQL", "Llama 3"],
    description: "The project combines data analysis, web development, and artificial intelligence in one interactive platform.",
    fullStory: "This project is a collaborative portfolio project developed by our group, focusing on building a full-stack web dashboard to analyze a DVD rental database. As Information Systems students, we were interested in exploring how data can be transformed into meaningful business insights. The project combines data analysis, web development, and artificial intelligence in one interactive platform.",
    image: "projects/dvd.png",
    keyInsights: [
      "Catalog Optimization & Profitability: The platform identifies key revenue-driving genres (such as Sports, Sci-Fi, and Animation) while pinpointing critical inefficiencies like 'Dead Stock' (films with zero rentals) to optimize inventory health.",
      "Interactive AI-Driven Intelligence: The integration of an AI Analyst (powered by Llama 3) enables users to query live data, dynamically update charts using natural language, and track executive KPIs and revenue forecasts across 16K+ total rentals."
    ],
    toolsUsed: ["Python", "Numpy", "Django", "PostgreSQL", "Llama 3"],
    featured: true,
    liveUrl: "https://youtu.be/MpyMVi__OPQ?si=JF2KU5fK2zqy6ada"
  },
  {
    id: "Data Analytics Project Codveda Technologies",
    title: "Data Analytics Project Codveda Technologies",
    subtitle: "Project Intern @Codveda Technologies",
    category: "Data Analysis",
    tags: ["Python", "Scikit-Learn", "Numpy", "Pandas", "Matplotlib", "Seaborn", "NLP Tools"],
    description: "This project is part of my hands-on experience at Codveda Technologies, where I worked on several data analytics and machine learning tasks covering the full workflow from data cleaning to model building and insight generation.",
    fullStory: "This project is part of my hands-on experience at Codveda Technologies, where I worked on several data analytics and machine learning tasks covering the full workflow from data cleaning to model building and insight generation. The experience helped me strengthen my ability to turn raw data into meaningful results that support data-driven decision-making.",
    image: "projects/codveda.png",
    keyInsights: [
      "End-to-End Data Workflow Mastery: The portfolio successfully covers a complete data analytics pipeline, beginning with data cleaning and exploratory data analysis (EDA) before advancing into predictive modeling and natural language processing (NLP).",
      "Robust Machine Learning Performance: The supervised learning models yield strong predictive outcomes, highlighted by a Random Forest churn classification model achieving an AUC of 0.90 alongside a high accuracy rate.",
      "Actionable Business Intelligence: Through structured analysis—such as evaluating house price variance via linear regression and analyzing customer sentiment distributions. The project transforms raw datasets into clear, data-driven insights."
    ],
    toolsUsed: ["Python", "Scikit-Learn", "Numpy", "Pandas", "Matplotlib", "Seaborn", "NLP Tools"],
    featured: true,
    liveUrl: "https://github.com/nadiraaa123/CodvedaTech"
  },
  {
    id: "Apotek K-34 Management Case Study",
    title: "Apotek K-34 Management Case Study",
    subtitle: "Management and Organizational Behaviour Final Exam",
    category: "Business & System Analysis",
    tags: ["Management", "Organizational Behavior"],
    description: "An individual case study of Apotek K-24, one of Indonesia's largest pharmacy chains, examining how its management principles and organizational behavior affect employee productivity and customer satisfaction. Final exam paper for the Management and Organizational Behaviour course at President University.",
    fullStory: "Apotek K-24 operates in a highly competitive retail pharmacy market and has grown quickly, which brings organizational challenges: keeping service consistent across branches with different local conditions and staff backgrounds, managing staff stress and workload during peak hours and promotions, and keeping up with digital marketing. This individual paper, written for the Management and Organizational Behaviour course taught by Hadi Suprayitno, S.Kom., M.M. at the Faculty of Computing, President University (2024), uses a qualitative approach to examine how K-24 applies management principles (strategic planning, organizational structure, leadership and innovation) and how its organizational culture, employee motivation and team dynamics shape productivity and satisfaction. It also reviews the social media metrics used to evaluate K-24's digital marketing.",
    image: "images/apotek.png",
    keyInsights: [
      "Strategic Management Principles: Examines core operational and managerial practices applied by Apotek K-24, including staff involvement, consumer focus, leadership, and evidence-based decision-making to boost productivity and customer satisfaction.",
      "Organizational Behavior Dynamics: Analyzes workplace culture elements within the organization, such as team commitment, inspirational leadership, diversity values, cooperation, and continuous self-development.",
      "Social Media Performance Metrics: Evaluates digital marketing effectiveness by detailing ten crucial metrics, including engagement rate, conversion rate, reach and impressions, cost per click (CPC), click-through rate (CTR), and audience growth rate."
    ],
    toolsUsed: ["Qualitative Research", "Social Media Analytics"],
    featured: false,
    liveUrl: "pdf/MOB Final Exam – Nadira Khumaira Putri .pdf"
  },
  {
    id: "Janji Jiwa Business Process Analysis",
    title: "Janji Jiwa Business Process Analysis",
    subtitle: "Business Process Analysis Final Exam",
    category: "Business & System Analysis",
    tags: ["Business Process", "Workflow Optimization"],
    description: "This document is a comprehensive business process analysis and improvement case study for Janji Jiwa, completed as a final exam project for the Business Process Analysis course at President University",
    fullStory: "This document outlines a business process analysis of Janji Jiwa prepared as a final exam project for the Business Process Analysis course at the Faculty of Computer Science, President University, under the guidance of Ir. Adi Saptari, M.Sc., Ph.D. by team members Aisyah Putri, Nadira Khumaira Putri, and Pinka Ratna. The study thoroughly evaluates core operational functions specifically in HR, Production, and Purchasing to identifying critical bottlenecks and proposing technology-driven solutions such as Applicant Tracking Systems (ATS), Learning Management Systems (LMS), and automated workflow integrations",
    image: "images/janjiw.png",
    keyInsights: [
      "HR Process Transformation: Identifies critical inefficiencies in manual recruitment, scheduling, and payroll, proposing automated solutions like ATS for candidate screening, digital shift scheduling, and an integrated HR chatbot.",
      "Production and Inventory Optimization: Evaluates taste consistency, waste management, and peak-hour handling at Janji Jiwa outlets, recommending structured weekly waste audits and demand-based shift scheduling.",
      "Purchasing and Fulfillment Automation: Analyzes procurement bottlenecks such as manual Purchase Order (PO) approvals and inventory checks, introducing automated approval workflows, real-time shipment tracking, and vendor performance evaluation systems."
    ],
    toolsUsed: ["BPMN", "Process Mapping", "Workflow Analysis"],
    featured: false,
    liveUrl: "pdf/BUSINESS PROCESS ANALYSIS FINAL EXAM.pdf"
  },
  {
    id: "Online Booking Ticket System",
    title: "Online Booking Ticket System",
    subtitle: "Information System Analysis & Design Course",
    category: "Business & System Analysis",
    tags: ["Rational Rose"],
    description: "This document is an online movie ticket booking system case study completed as an assignment for the Information Systems Analysis and Design course at the Faculty of Computer Science, President University",
    fullStory: "This document outlines an online movie ticket booking system case study prepared as a group assignment for the Information Systems Analysis and Design course at the Faculty of Computer Science, President University, under the guidance of Prof. Dr. Ir. Wiranto Herry Utomo, M.Kom by team members Nadira Khumaira Putri, Nor Umayah, Rachma Nur, and Shonia Maudina in 2026. The documentation thoroughly details the system through comprehensive diagrams and structural designs including use case, activity, class, and sequence diagrams alongside software architecture, database design schemas, component and deployment views, and user interface mockups. ",
    image: "images/isad.png",
    keyInsights: [
      "Comprehensive System Modeling: The project applies rigorous object-oriented analysis and design methodologies, utilizing UML diagrams (Use Case, Activity, Class, and Sequence) to clearly map out user-system interactions and backend logic.",
      "Robust 3-Tier Architecture: The software architecture cleanly separates concerns across a client-side web browser UI, an Apache application server, and a MySQL database server linked with structured database schemas and component views.",
      "End-to-End Workflow Coverage: The design successfully models the entire ticketing lifecycle from customer registration, movie selection, schedule scheduling, and seat choosing to payment processing and ticket issuance."
    ],
    toolsUsed: ["Rational Rose"],
    featured: false,
    liveUrl: "pdf/Online Booking Ticket System_Information System Analysis & Design.pdf"
  },
  {
    id: "WasteWise",
    title: "WasteWise – Smart Waste Management System",
    subtitle: "AI Challenge 2026 Semifinalist · Team KICAUMANIAA",
    category: "Web Dev",
    tags: ["Django", "Python", "Random Forest", "Llama 3", "Groq API"],
    description: "KICAUMANIAA developed an end-to-end Smart Waste Management System tailored for the Jakarta Environmental Agency (Dinas Lingkungan Hidup Provinsi DKI Jakarta) as part of the AI Challenge 2026, where we proudly advanced to the Semifinals! 🏆",
    fullStory: "KICAUMANIAA developed an end-to-end Smart Waste Management System tailored for the Jakarta Environmental Agency (Dinas Lingkungan Hidup Provinsi DKI Jakarta) as part of the AI Challenge 2026, where we proudly advanced to the Semifinals! Building this platform was an incredible journey combining data science, full-stack development, and AI. Watch the demo video to see a walkthrough of the platform's dashboard, system architecture, and features.",
    image: "images/wastewise.jpg",
    keyInsights: [
      "Backend: Built robust and scalable architecture using Django.",
      "AI Model: Implemented predictive classification powered by Random Forest.",
      "AI Chatbot: Integrated Llama 3 to act as an intuitive conversational assistant, allowing non-IT users to effortlessly query and navigate the system without needing any coding background."
    ],
    toolsUsed: ["Django", "Python", "Pandas", "Random Forest", "Llama 3 (Groq API)", "Tailwind CSS"],
    featured: true,
    liveUrl: "https://youtu.be/SqG_48g3bA0?si=wsfANecguS6S2ViI"
  },
  {
    id: "KATA WEBSITE",
    title: "KATA WEBSITE",
    subtitle: "Group Project for Multimedia Course",
    category: "Web Dev",
    tags: ["HTML", "CSS", "Javascript", "Generative AI"],
    description: "Website KATA is an interactive educational platform designed to revitalize and preserve Indonesia’s diverse regional languages.",
    fullStory: "Website KATA is an interactive educational platform designed to revitalize and preserve Indonesia’s diverse regional languages. Developed by Diva, Nadira, and Rachma, this project addresses the declining accessibility and interest in local languages among younger generations by turning language learning into a more immersive and modern digital experience. Through interactive storytelling, cultural map visualizations, and gamified content, the platform connects cultural heritage with contemporary education.",
    image: "images/KATA.png",
    keyInsights: [
      "Created a digital platform that makes learning regional languages more interesting and interactive.",
      "Helped increase awareness of the importance of preserving local languages and culture.",
      "Combined education, storytelling, and technology to provide a more meaningful learning experience."
    ],
    toolsUsed: ["HTML", "CSS", "Javascript", "Generative AI"],
    featured: false,
    liveUrl: "https://youtu.be/c9OKLmomnSo?si=CmOSFnhAaqLJLu3V"
  },
  {
    id: "ZENMON",
    title: "ZENMON",
    subtitle: "The best software technology at Exhibition Economic Survival",
    category: "Web Dev",
    tags: ["JSP", "pgAdmin", "Generative AI"],
    description: "Health-focused application designed to help detect the calorie content of food and beverages. Additionally, the app recommends healthy meal options through an AI chatbot feature that simplifies the process of making healthy food choices. ",
    fullStory: "This project began as a midterm assignment for the Economic Survival course under the name Zenmon. It is a health-focused application designed to help detect the calorie content of food and beverages. Additionally, the app recommends healthy meal options through an AI chatbot feature that simplifies the process of making healthy food choices. It won first place at the Economic Survival exhibition, earning the title of Best Software Technology.",
    image: "images/zenmon.png",
    keyInsights: [
      "Developed an AI-powered platform that simplifies healthy living.",
      "To educating a more mindful lifestyle through accessible digital tools.",
    ],
    toolsUsed: ["JSP", "pgAdmin", "Generative AI"],
    featured: false,
    liveUrl: "https://drive.google.com/file/d/1KVNi6z4Q5M9wIZZt34zljwXbP8LUIbD1/view?usp=sharing"
  }
];

export function getProjectsData(_lang?: Language): Project[] {
  return PROJECTS_DATA;
}

export const WORK_EXPERIENCE: WorkExperience[] = [

  {
  "id": "exp-1",
  "role": "Data and Network Planning Intern",
  "company": "PT PLN PERSERO",
  "period": "Aug 2026 - Dec 2026",
  "type": "Internship",
  "location": "Indonesia",
  "description": "Managed infrastructure data, automated operational workflows, and developed interactive monitoring systems to support efficient electrical network planning and data-driven decision-making.",
  "achievements": [
    "Developed an interactive transformer load tracking dashboard featuring color-coded status indicators (Green: Low, Yellow: Medium, Red: High) and proportional kWh scaling for real-time capacity monitoring.",
    "Managed and maintained operational company websites, utilizing Google Apps Script for automation, Cloudflare for domain and security management, and Google Sheets as the core database.",
    "Integrated internal databases with AP2T (Aplikasi Pelayanan Pelanggan Terpadu) to ensure seamless data synchronization and support efficient PLN operational workflows.",
    "Managed and maintained an operational database of 1,000+ rows in spreadsheets, keeping records accurate and up to date for daily planning work.",
    "Built a real-time dashboard visualizing 10,000+ rows of customer complaint and outage data; new records entered into the spreadsheet appear in the dashboard automatically, with no manual refresh."
  ],
  "skills": ["Google Apps Script", "Cloudflare", "Google Sheets", "AP2T", "Tableau", "Data Visualization", "Dashboard Development", "Workflow Automation"]
  },
  
  {
    id: "exp-2",
    role: "Data Analyst Intern",
    company: "Codveda Technologies",
    period: "March 2026 - April 2026",
    type: "Internship",
    location: "India (Remote)",
    description: "This project is part of my hands-on experience at Codveda Technologies, where I worked on several data analytics and machine learning tasks covering the full workflow from data cleaning to model building and insight generation. The experience helped me strengthen my ability to turn raw data into meaningful results that support data-driven decision-making.",
    achievements: [
      "Enginereed the end-to-end data analytics process, including data cleaning and preprocessing.",
      "Perform exploratory data analysis to uncover patterns and insights from datasets.",
      "Build and evaluate machine learning models for regression and classification tasks.",
      "Explore NLP-based sentiment analysis to understand user behavior and opinions.",
    ],
    skills: ["Python", "Scikit-Learn", "Numpy", "Pandas", "Matplotlib", "Seaborn", "NLP Tools"]
  }
];

export function getWorkExperience(_lang?: Language): WorkExperience[] {
  return WORK_EXPERIENCE;
}

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "edu-1",
    degree: "Bachelor of Computer Science in Information Systems with Data Science Concentration",
    institution: "President University",
    period: "2024 – 2027 (Expected)",
    location: "Indonesia",
    gpa: "3.80 / 4.00",
    honors: "Jababeka Scholarship",
    description: "Focusing on data mining, statistical modeling, database design, software engineering, and business process analysis.",
    relevantCoursework: [
      "Data Structures & Algorithms",
      "Data Visualization",
      "Big Data Analytics / Cloud Computing",
      "Data Mining / Business Analytics",
      "Systems Analysis and Design",
      "Database Management Systems (SQL)",
      "Applied Machine Learning",
      "Business Intelligence & Data Warehousing",
      "Web Application Development",
      "Statistical Inference & Probability"
    ]
  }
];

export function getEducationData(_lang?: Language): EducationItem[] {
  return EDUCATION_DATA;
}

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "cert-1",
    title: "Data Analyst with Expert Certified",
    issuer: "KarirNex by PT Ebiz Karisma Internasional",
    date: "July 2026",
    credentialId: "0637/B-17/KBT.DA.6/KRX/VII/2026",
    skills: ["Data Analysis", "Excel", "Python", "Looker Studio", "Google BigQuery"],
    badgeColor: "bg-[#a73453]/10 text-[#a73453]",
    verifyUrl: "pdf/Karirnex - Nadira Khumaira Putri - Sertifikat Data Analyst Batch 6.pdf",
    certificateImageUrl: "certificates/karirnex.png",
    summary: "Through 20 hours of training, I strengthened my technical stack to bridge business problems with data-driven solutions using Excel, SQL (Google BigQuery), Python (Google Colab), and Google Looker Studio. This hands-on program provided end-to-end expertise spanning data analytics fundamentals, cleansing, systematic workflows, and advanced data visualization with interactive dashboards through a practical mini project."
  },
  {
    id: "cert-2",
    title: "Junior Web Developer (Pengembang Web Pratama)",
    issuer: "LSP BPPTIK - Badan Nasional Sertifikasi Profesi (BNSP)",
    date: "Dec 2025",
    credentialId: "62010 2513 4 0011536 2025",
    skills: ["HTML", "CSS", "Javascript", "PHP", "User Interface"],
    badgeColor: "bg-[#6c49b3]/10 text-[#6c49b3]",
    verifyUrl: "pdf/Sertifikat BPPTIK.pdf",
    certificateImageUrl: "certificates/bpptik.png",
    summary: "Official Certificate of Competence issued by BNSP through LSP BPPTIK in Programming and Software Development, validating competency as a Junior Web Developer covering user interface implementation, structured programming, and code best practices"
  },
  {
    id: "cert-3",
    title: "UI-UX RESEARCH AND DESIGN: FULLSTACK INTENSIVE BOOTCAMP",
    issuer: "MySkill by PT LINIMUDA INSPIRASI NEGERI",
    date: "Feb 2025",
    credentialId: "MS-26/2/2025-mbfuH1TGKBNUhMTYRsW",
    skills: ["Figma", "User Interface", "UX Writer", "Prototype"],
    badgeColor: "bg-[#006c4c]/10 text-[#006c4c]",
    verifyUrl: "pdf/MYSKILL BOOTCAMP UI UX CERTIFICATE.pdf",
    certificateImageUrl: "certificates/uiux.png",
    summary: "MySkill UI-UX Research and Design: Fullstack Intensive Bootcamp (Batch 19) from January 14 to February 20, 2025. The program covered comprehensive topics including fundamental UI-UX design, user research, wireframing, advanced Figma prototyping, UX writing, and practical case studies."
  },
  {
    id: "cert-4",
    title: "Data Science Project: Machine Learning",
    issuer: "Skill Academy by Ruangguru",
    date: "July 2026",
    credentialId: "6CLGSTDOQ377FY",
    skills: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "Numpy"],
    badgeColor: "bg-[#006c4c]/10 text-[#006c4c]",
    verifyUrl: "CERTIFICATE OF COMPLETION_DS PROJECT MACHINE LEARNING - SKILL ACADEMY.pdf",
    certificateImageUrl: "certificates/CERTIFICATE OF COMPLETION_DS PROJECT MACHINE LEARNING - SKILL ACADEMY.jpg",
    summary: "This document is my Certificate of Completion for the Machine Learning course at Skill Academy by Ruangguru. This comprehensive program solidified my understanding of predictive modeling, from raw data processing to evaluating algorithm performance. A key highlight was building a diagnostic classification model, proving my capability to derive actionable insights from complex datasets."
  },
  {
    id: "cert-5",
    title: "AI Fundamentals Certification",
    issuer: "Dicoding Indonesia",
    date: "Oct 2025",
    credentialId: "N9ZO29MERPG5",
    skills: ["Artificial Intelligence", "Data Science"],
    badgeColor: "bg-[#006c4c]/10 text-[#006c4c]",
    verifyUrl: "pdf/sertifikat_course_653_BELAJAR DASAR AI.pdf",
    certificateImageUrl: "certificates/dicoding-ai.png",
    summary: "A foundational course designed for beginners to build a career foundation in Artificial Intelligence (AI) and understand its concepts and applications."
  },
  {
    id: "cert-8",
    certType: "competition",
    title: "Finalist – The 21st Management e[X]posed Business Plan Competition",
    issuer: "MSS FEB Universitas Indonesia",
    date: "2026",
    credentialId: "-",
    skills: ["Financial Modeling", "Business Analysis", "Product Management (MVP)", "Market Sizing & Competitive Analysis", "ESG & GHG Protocol (Scope 3)", "React (Web Dashboard)", "Survey Design & Analysis", "Team Leadership"],
    badgeColor: "bg-[#c2410c]/10 text-[#c2410c]",
    certificateImageUrl: "certificates/mx-febui-finalist-2026.jpg",
    certificatePdfUrl: "pdf/Finalist MX FEB UI 2026 - Nadira Khumaira Putri.pdf",
    summary: "Finalist of the Business Plan Competition at The 21st Management e[X]posed 2026, organized by the Management Student Society (MSS) of FEB Universitas Indonesia. As Team Lead (CEO & CTO) of a 2-person team (Oct–Dec 2026), I built Trace2Green, a B2B SaaS concept that scores suppliers on their emissions.",
    highlights: [
      "Led a 2-person team to the final round with Trace2Green, which helps companies collect Scope 3 supplier emissions data from MSMEs ahead of Indonesia's PSPK 1 & 2 sustainability disclosure standards (effective January 2027).",
      "Designed the MVP (Google Forms, Sheets, React) covering supplier onboarding, a 10-question industry questionnaire, evidence upload and an automated scoring engine, and built a React web dashboard for buyer-side supplier monitoring.",
      "Developed a green/yellow/red supplier scoring method based on activity-based emissions calculation (GHG Protocol), weighted on data completeness (30%), evidence match (30%) and emission intensity versus industry peers (40%).",
      "Designed a four-layer data verification framework (self-report, photo evidence, 10% sample audit, third-party review) with consent-based data sharing aligned with Indonesia's Personal Data Protection Law (UU 27/2022).",
      "Validated with MSMEs and turned the findings into product decisions: free for suppliers (73% expect buyers to pay), a monthly fill time under 10 minutes (64% preference), and both WhatsApp and web form channels.",
      "Built a 5-year financial model (P&L, cash flow, break-even, sensitivity) projecting revenue from Rp195M to Rp3.17B, with NPV Rp742.9M, IRR 59.3% and a 3.2-year payback; stress-tested 4 scenarios and identified supplier volume as the critical risk driver.",
      "Sized the market (TAM Rp2.4T / SAM Rp196B / SOM Rp2.5B) from BPS industry data and benchmarked against EcoVadis, Jejakin, spend-based estimation and ESG consultancies to define a defensible positioning."
    ],
    documentation: [
      { type: "video", src: "images/documentation/mx-febui-video.mp4", caption: "The 21st Management e[X]posed" },
      { type: "image", src: "images/documentation/mx-febui-1.webp", caption: "Finalists at the 21st Management e[X]posed" },
      { type: "image", src: "images/documentation/mx-febui-2.webp", caption: "Universitas Indonesia, Depok" }
    ]
  },
  {
    id: "cert-7",
    certType: "competition",
    title: "Finalist – The Great Beyond Business Plan Competition 2026",
    issuer: "HIMAGI Universitas Padjadjaran",
    date: "2026",
    credentialId: "-",
    skills: ["Market Research", "Pricing Strategy", "Unit Economics", "Business Model Canvas", "Competitor Analysis", "UI/UX Prototyping"],
    badgeColor: "bg-[#c2410c]/10 text-[#c2410c]",
    certificateImageUrl: "certificates/tgb-finalist-2026.jpg",
    summary: "Finalist of The Great Beyond Business Plan Competition 2026 (Universitas Padjadjaran) as Chief Product Officer of Swaraya, an AI-assisted elderly companion platform: a verified companion service with AI-generated visit reports for families.",
    highlights: [
      "Reached the final round with a business plan for a verified elderly companion service whose visits are summarized in AI-generated reports for the family.",
      "Led primary user research (a survey of 52 respondents and in-depth interviews); 72% of the core segment showed interest in subscribing at Rp558K/month.",
      "Validated pricing with a Van Westendorp analysis and turned the top customer concerns (safety 54%, companion fit 44%) into product features.",
      "Designed UI/UX prototypes for three interfaces: a family app, a companion app and a coordinator dashboard."
    ],
    documentation: [
      { type: "image", src: "images/documentation/tgb-2026-1.webp", caption: "The Great Beyond 2026" }
    ]
  },
  {
    id: "cert-9",
    certType: "competition",
    title: "Semifinalist – International Business Solution Competition 2026",
    issuer: "HIMABIS FISIP Universitas Padjadjaran",
    date: "Dec 2026",
    credentialId: "074/A-h/IBSC/HIMABIS FISIP UNPAD/XII/2026",
    skills: ["Business Case Analysis", "Root Cause Analysis", "Survey Research", "Financial Modeling", "Scenario Analysis", "Product Strategy", "Critical Thinking", "Teamwork"],
    badgeColor: "bg-[#c2410c]/10 text-[#c2410c]",
    certificateImageUrl: "certificates/ibsc-unpad-semifinalist-2026.jpg",
    certificatePdfUrl: "pdf/Semifinalist IBSC UNPAD 2026 - Nadira Khumaira Putri.pdf",
    summary: "Semifinalist (top 10) of the International Business Solution Competition 2026 by HIMABIS FISIP Universitas Padjadjaran. Working on a case from Auto2000 (member of Astra), our team proposed Digiroom Garage, a module to turn Auto2000's Digiroom app into a reason for car owners to come back between workshop visits.",
    highlights: [
      "Problem: Digiroom had 500K+ downloads but only ~21K monthly active users (~4%), and just 16% of service bookings came through the app versus 38% via WhatsApp. EVs reached 21.8% of Indonesia's 2025 car sales and need less routine servicing, putting after-sales at risk: 13% of Auto2000's revenue but 46.7% of its gross profit.",
      "Analysis: ranked three root causes with an impact × urgency matrix (ownership engagement gap 25/25, channel adoption gap 20/25, customer data utilization gap 12/25) and ran an exploratory survey of 20 car owners: 17 of 20 had never heard of Digiroom, 19 of 20 rated battery health information as important (mean 4.85/5), and 19 of 20 would likely book a service after an in-app alert.",
      "Solution: a consent-based Vehicle Health Passport (service history, battery health, indicative resale value) with Smart Care reminders, one-tap booking with QRIS payment and QR check-in, a trade-in and next-car planner linked to OLXmobbi, and a tiered Consent & Privacy Center aligned with Indonesia's Personal Data Protection Law (UU PDP No. 27/2022). The Hook Model guided repeat engagement.",
      "Financials: IDR 51.6B investment over 2026–2028 (34% of the IDR 150B cap) in three phases with decision gates, and a three-scenario gross profit model counting only transactions above holdout-group behaviour (Realistic IDR 68.5B and Optimistic IDR 207.1B incremental gross profit over 2027–2030; Optimistic ROI 184%, payback in 2029).",
      "Recommendation: because the Realistic case does not break even by 2030 (ROI −6%), we recommended a gated pilot instead of full funding, backed by a KPI framework, an 8-item risk register and sensitivity analysis."
    ]
  },
  {
    id: "cert-6",
    certType: "competition",
    title: "The Best Group Technology Software",
    issuer: "President University",
    date: "May 2025",
    credentialId: "-",
    skills: ["JSP", "Java", "AI Studio"],
    badgeColor: "bg-[#a73453]/10 text-[#a73453]",
    certificateImageUrl: "certificates/ZENMON WINNER.jpg",
    summary: "Award for best innovation in AI-based application development to support public health."
  }
];

export function getCertificatesData(_lang?: Language): CertificateItem[] {
  return CERTIFICATES_DATA;
}

export const ORGANIZATIONS_DATA: OrganizationItem[] = [
  {
    id: "org-7",
    role: "Competition Participant (3 Competitions)",
    organization: "Universitas Indonesia & Universitas Padjadjaran",
    type: "Competition & Industry Exposure",
    period: "2026",
    description: "Competed in three business competitions in the same season: The 21st Management e[X]posed Business Plan Competition (FEB UI), The Great Beyond Business Plan Competition (Unpad), and the International Business Solution Competition (FISIP Unpad).",
    keyContributions: [
      "Universitas Indonesia (Management e[X]posed): joined a company visit to Indosat Ooredoo Hutchison, attended the FEB UI talkshow, and pitched in an exciting final pitch-deck round that broadened my business knowledge.",
      "Universitas Padjadjaran (The Great Beyond): attended a talkshow before the final pitch-deck round, then pitched as a finalist.",
      "International Business Solution Competition (FISIP Unpad, case by Auto2000): reached the semifinal as one of the top 10 teams with Digiroom Garage, a proposal backed by a root-cause ranking, a 20-respondent survey and a three-scenario financial model."
    ],
    images: [
      "images/documentation/mx-febui-1.webp",
      "images/documentation/mx-febui-2.webp",
      "images/documentation/tgb-2026-1.webp"
    ]
  },
  {
    id: "org-1",
    role: "Active Community Contributor",
    organization: "Google",
    type: "Community & Tech",
    period: "Dec 2024 – Present",
    description: "Consistently engaged in advanced technical bootcamps, workshops, and collaborative innovation challenges, bridging academic learning with industry-standard practices.",
    keyContributions: [
      "Engaged in hands-on technical sessions focused on modern software development, data analytics, and cloud technologies.",
      "Collaborated with peers in coding workshops and collaborative hackathons to build practical, scalable tech solutions."
    ],
    images: [
      "images/devfest.jpeg",
      "images/devfest3.jpeg",
      "images/devfest2.jpeg"
    ]
  },
  {
    id: "org-6",
    role: "Participant / Industry Exposure Attendee",
    organization: "PUMA Information System President University",
    type: "Student Organization",
    period: "July 2026",
    description: "Selected participant in an exclusive corporate visit and industry immersion program at OPPO Indonesia (Tangerang), gaining direct exposure to large-scale enterprise technology operations and professional workflows.",
    keyContributions: [
      "Engaged in an exclusive industry immersion at OPPO Indonesia, exploring enterprise-level tech infrastructure and corporate operations.",
      "Gained cross-functional insights into corporate technology integration and professional environment standards."
    ],
    images: [
      "images/oppo2.JPG",
      "images/oppo3.jpg",
      "images/oppo4.png"
    ]
  },
  {
    id: "org-2",
    role: "Active Organization Member",
    organization: "President University Developer Club (PUDC)",
    type: "Student Organization",
    period: "Dec 2024 – 2025",
    description: "Engaged in a vibrant student developer community focused on software engineering, technology trends, and collaborative project building.",
    keyContributions: [
      "Participated actively in technical workshops, tech talks, and collaborative skill-building sessions to stay up to date with modern development practices.",
      "Collaborated with peers on community-driven tech initiatives and shared insights to foster a growth-oriented learning environment."
    ],
    images: [
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "org-4",
    role: "MTDD (Multimedia & Documentation Division)",
    organization: "Ecoblox Adventure President University",
    type: "Group Project",
    period: "July 2025",
    description: "Ecoblox Adventure is a social project aimed at providing education on waste management. Its activities include waste-related education through the game Roblox, as well as seminars and workshops held at MAN 9 Jakarta.",
    keyContributions: [
      "Handled multimedia and documentation tasks for the Ecoblox Adventure event, including content creation, editing, and coordination with other teams."
    ],
    images: [
      "images/ecoblox.jpeg",
      "images/ecoblox2.jpeg",
      "images/mtdd-ecoblox.jpeg"
    ]
  },
  {
    id: "org-3",
    role: "MTDD (Multimedia & Documentation Division)",
    organization: "Zahirul Maa'la President University",
    type: "Volunteer Activity",
    period: "May 2025",
    description: "Insightful Journey is a comparative study activity organized by Zahirul Maala, the Islamic organization at President University in collaboration with GAMAIS ITB. The initiative aims to enhance the quality of learning and organizational systems within these Islamic groups while strengthening bonds among the students.",
    keyContributions: [
      "Handled multimedia and documentation tasks for the Comparative Study event, including content creation, editing, and coordination with other teams."
    ],
    images: [
      "images/comstud.jpeg",
      "images/comstud2.jpeg"
    ]
  },
  {
    id: "org-5",
    role: "Volunteer at Panti Asuhan Mizan Amanah Kalisari",
    organization: "Yayasan Vidya Karya Ananda Pertama",
    type: "Volunteer Activity",
    period: "July 2025",
    description: "Brought smiles and created a joyful play space for children at Mizan Amanah Kalisari Orphanage through creative drawing, active play, and engaging trivia games. This experience focused on fostering a cheerful, welcoming environment through interactive and collaborative activities.",
    keyContributions: [
      "Brought smiles and created a joyful play space for children at Mizan Amanah Kalisari Orphanage through creative drawing, active play, and engaging trivia games."
    ],
    images: [
      "images/volunteer2.png",
      "images/volunteer1.png",
      "images/volunteer3.png"
    ]
  }
];

export function getOrganizationsData(_lang?: Language): OrganizationItem[] {
  return ORGANIZATIONS_DATA;
}
