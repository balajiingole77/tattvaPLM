import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

type TopicData = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  body: { heading: string; content: string }[];
  keyTakeaways: string[];
  relatedTopics: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

const topics: Record<string, TopicData> = {
  "teamcenter-implementation-cost": {
    metaTitle: "Teamcenter Implementation Cost — What to Budget | Tattva PLM",
    metaDescription:
      "How much does a Teamcenter PLM implementation cost? Realistic budget ranges for software, implementation, and ongoing operations — from a practitioner's perspective.",
    h1: "Teamcenter Implementation Cost",
    tagline: "What a Teamcenter PLM project actually costs — software, services, and operations.",
    body: [
      {
        heading: "Why implementation costs vary so much",
        content:
          "Teamcenter implementation costs vary by an order of magnitude — from $200K for a small company deploying basic CAD and BOM management to $5M+ for a global automotive OEM deploying multi-site TC with SAP integration. The variance is driven by scope, not by the software vendor's pricing. Three cost drivers dominate: the number of TC modules deployed, the number of integrations (ERP, MES, ECAD), and the amount of data migration involved.",
      },
      {
        heading: "Software licensing",
        content:
          "Teamcenter is licensed per named user or concurrent user, with prices varying by module bundle. A base Engineering Desktop bundle (which includes Structure Manager, Change Manager, and CAD integration) starts in the range of $8,000–$15,000 per named user for a perpetual license, or proportionally less for annual subscription. Advanced modules (MPP, Active Workspace, multi-site) add cost per user. Organizations should budget separately for server-side licenses used by Dispatcher and integration services. Siemens does not publish list prices; actual pricing depends on negotiated enterprise agreements.",
      },
      {
        heading: "Implementation services cost",
        content:
          "Implementation services — including discovery, design, configuration, data migration, training, and go-live support — typically run 1x to 3x the first-year software cost. A mid-market implementation (50–200 users, 3–5 TC modules, one ERP integration) should budget $400K–$1.2M for services. Large programs (500+ users, multi-site, multi-ERP integration, full change management) can exceed $3M in services alone. Implementation duration correlates to cost: 6–12 months for mid-market, 18–36 months for large enterprise programs.",
      },
      {
        heading: "Infrastructure cost",
        content:
          "On-premise Teamcenter deployments require dedicated server infrastructure: application servers, database servers (Oracle or SQL Server), file servers for the TC volume, and Dispatcher servers with CAD tool licenses. A mid-market on-premise deployment requires 4–8 servers with $100K–$300K in hardware. Cloud deployment on AWS, Azure, or Railway eliminates hardware cost but incurs monthly compute and storage fees — typically $2K–$15K per month depending on user count and module footprint.",
      },
      {
        heading: "Ongoing operations cost",
        content:
          "Annual software maintenance (Siemens GTAC support contract) typically runs 18–22% of perpetual license cost. Ongoing administration requires 0.5–2 full-time TC administrators depending on scale. Upgrade projects (major TC versions) add periodic cost every 2–3 years. Budget 15–25% of initial implementation cost per year for ongoing operations.",
      },
    ],
    keyTakeaways: [
      "Software licensing is 30–40% of total cost of ownership; services and operations are the majority",
      "Mid-market implementation (50–200 users, 3–5 modules): budget $600K–$1.5M total first-year cost",
      "ERP integration adds $150K–$500K depending on ERP platform and integration scope",
      "Data migration cost depends on source data quality and volume — often underestimated",
      "Cloud deployment shifts hardware capex to opex but total cost is similar over 5 years",
    ],
    relatedTopics: [
      { label: "Implementation Timeline", href: "/topics/teamcenter-implementation-timeline" },
      { label: "PLM ROI", href: "/topics/plm-roi" },
      { label: "PLM Readiness Assessment", href: "/topics/plm-readiness-assessment" },
      { label: "How to Choose a PLM Partner", href: "/topics/how-to-choose-plm-implementation-partner" },
    ],
    faq: [
      {
        q: "What is the minimum budget for a Teamcenter implementation?",
        a: "A basic Teamcenter deployment for a small team (10–25 users) covering CAD management, BOM, and basic change management can be done for $150K–$300K in services plus software licensing. This assumes a focused scope, clean existing data, and no ERP integration. Expansion costs scale from there.",
      },
      {
        q: "How does Teamcenter SaaS pricing compare to on-premise?",
        a: "Teamcenter SaaS (cloud-hosted subscription) eliminates infrastructure cost and converts the perpetual license to an annual subscription fee. Over 5 years, total cost of ownership is generally similar to on-premise — the difference is cash flow (subscription is opex; on-premise has a large initial capex). SaaS also eliminates upgrade project costs.",
      },
      {
        q: "Is Teamcenter expensive compared to other PLM platforms?",
        a: "Teamcenter is mid-to-high price range among enterprise PLM platforms — comparable to PTC Windchill and Dassault ENOVIA, and more expensive than Aras Innovator or Arena PLM. The price difference reflects implementation complexity, module depth, and the size of the enterprise customer base. The right comparison is total cost of ownership, not list price.",
      },
    ],
  },

  "teamcenter-implementation-timeline": {
    metaTitle: "Teamcenter Implementation Timeline — Realistic Estimates | Tattva PLM",
    metaDescription:
      "How long does a Teamcenter PLM implementation take? Phase-by-phase timeline estimates for mid-market to enterprise deployments. Set realistic expectations.",
    h1: "Teamcenter Implementation Timeline",
    tagline: "Realistic phase-by-phase timelines for PLM implementations of any size.",
    body: [
      {
        heading: "Why timelines slip",
        content:
          "The most common reason Teamcenter implementations take longer than planned is scope expansion during implementation. Discovery reveals requirements that weren't scoped, data migration proves more complex than estimated, and integration edge cases multiply. A realistic timeline builds in buffer at each phase and has a clearly governed scope change process.",
      },
      {
        heading: "Discovery and design phase (6–12 weeks)",
        content:
          "Discovery maps current-state PLM processes, defines future-state requirements, and designs the TC data model. This phase produces the configuration specification — the blueprint for everything that follows. Skipping or compressing discovery is the single most common cause of implementation failure. Six weeks minimum for mid-market; 12 weeks for complex programs with multiple modules and integrations.",
      },
      {
        heading: "Configuration and development phase (12–24 weeks)",
        content:
          "Configuration implements the design: BMIDE data model, workflow authoring, BOM view configuration, CAD integration, and custom reports. Integration development (ERP, MES) runs in parallel. This is the longest phase. 12 weeks for focused scope (3–4 modules, one integration); 20–24 weeks for broad scope (6+ modules, multi-ERP).",
      },
      {
        heading: "Testing phase (6–10 weeks)",
        content:
          "Testing covers system integration testing (SIT), user acceptance testing (UAT), and performance testing. UAT requires active involvement from end users — not just the PLM team. Allocate 6 weeks minimum; more for programs with regulatory acceptance testing requirements (aerospace, medical devices).",
      },
      {
        heading: "Data migration (parallel track, 8–20 weeks)",
        content:
          "Data migration from legacy systems runs in parallel with configuration. The timeline depends on data volume and quality. Clean, structured legacy data (from a prior PDM system) migrates in 8 weeks. Messy file vault data with poor metadata requires 16–20 weeks of data cleansing, mapping, and validation.",
      },
      {
        heading: "Training and go-live (4–6 weeks)",
        content:
          "End user training and go-live preparation require 4 weeks minimum. Include a hypercare period (2–4 weeks of intensive post-go-live support) in the timeline — the weeks immediately after go-live are when most issues surface.",
      },
    ],
    keyTakeaways: [
      "Mid-market implementation (3–5 modules, one ERP integration): 9–15 months total",
      "Enterprise implementation (6+ modules, multi-site, multi-integration): 18–36 months",
      "Discovery phase is the most important — compressing it causes failures later",
      "Data migration is almost always on the critical path — start it early",
      "Build 15–20% schedule buffer into every phase for scope adjustments",
    ],
    relatedTopics: [
      { label: "Implementation Cost", href: "/topics/teamcenter-implementation-cost" },
      { label: "PLM Readiness Assessment", href: "/topics/plm-readiness-assessment" },
      { label: "Go-Live Support", href: "/topics/teamcenter-go-live-support" },
    ],
    faq: [
      {
        q: "Can Teamcenter be implemented in 3 months?",
        a: "A very narrow Teamcenter scope — basic item master, CAD check-in for a small team, no ERP integration, no data migration — can be deployed in 3 months. Full-featured implementations with BOM management, change workflow, ERP integration, and data migration cannot be done reliably in 3 months regardless of team size.",
      },
      {
        q: "What is the biggest schedule risk in a Teamcenter implementation?",
        a: "Data migration and ERP integration are the two most frequent schedule risks. Both involve systems outside the TC team's direct control — legacy data quality and ERP team availability. Identifying these risks in discovery and starting them early reduces but doesn't eliminate the risk.",
      },
    ],
  },

  "plm-roi": {
    metaTitle: "PLM ROI — Measuring the Value of Teamcenter | Tattva PLM",
    metaDescription:
      "How to measure PLM ROI for a Teamcenter implementation. Quantifiable benefits in engineering efficiency, BOM accuracy, change cycle time, and scrap reduction.",
    h1: "PLM ROI — Measuring the Value of Teamcenter",
    tagline: "Quantifying the return on PLM investment — the honest version.",
    body: [
      {
        heading: "Why PLM ROI is hard to measure",
        content:
          "PLM value is largely preventive — it eliminates errors that would otherwise occur. Reduced engineering changes, fewer production line stoppages from wrong BOM data, and faster regulatory submissions are real benefits, but they require knowing what the baseline cost of errors was. Organizations that don't measure baseline defect rates and change cycle times before PLM implementation cannot calculate accurate ROI after.",
      },
      {
        heading: "Engineering efficiency gains",
        content:
          "The most measurable PLM benefit is time saved on administrative tasks — searching for the correct drawing version, re-entering BOM data into ERP, manually tracking change status. Studies consistently find that engineers without PLM spend 20–40% of their time on non-value-added data management activities. PLM reduces this to 5–15%, freeing engineering capacity for design work. For a 100-engineer organization at $80K average loaded cost, recovering 15% of engineering time is worth $1.2M per year.",
      },
      {
        heading: "BOM accuracy and scrap reduction",
        content:
          "Incorrect BOM data reaching manufacturing causes scrap, rework, and production line stoppages. The cost of a single production line stoppage in automotive can reach $50K–$200K per hour. Organizations implementing TC BOM management report 60–80% reductions in BOM-related manufacturing errors. Even one avoided production stoppage per year can justify a mid-market PLM investment.",
      },
      {
        heading: "Change cycle time compression",
        content:
          "Manual change management processes — routing ECO paper or email approvals — average 4–8 weeks per change in complex organizations. TC Change Manager with configured workflows reduces this to 1–2 weeks by eliminating queue time, automating approvals, and providing real-time status visibility. Faster change turnaround directly compresses new product introduction timelines.",
      },
      {
        heading: "Regulatory and audit readiness",
        content:
          "For regulated industries (aerospace AS9100, medical devices ISO 13485, automotive IATF 16949), PLM audit readiness reduces the cost and time of compliance activities. Organizations report 30–50% reductions in audit preparation time after PLM implementation. In medical devices, faster 510(k) or PMA submission preparation with complete PLM traceability can accelerate product market entry by months.",
      },
    ],
    keyTakeaways: [
      "Baseline measurement before PLM is essential — without it, ROI claims are unverifiable",
      "Engineering time recovery is the easiest benefit to quantify: headcount × time saved × loaded cost",
      "BOM accuracy ROI depends on production volume and historical error rates",
      "Change cycle time reduction directly compresses NPI timelines — translate to revenue acceleration",
      "Payback period for mid-market TC implementations is typically 18–36 months",
    ],
    relatedTopics: [
      { label: "Implementation Cost", href: "/topics/teamcenter-implementation-cost" },
      { label: "What Is PLM", href: "/topics/what-is-plm" },
      { label: "PLM Readiness Assessment", href: "/topics/plm-readiness-assessment" },
    ],
    faq: [
      {
        q: "What is a realistic ROI percentage for a Teamcenter implementation?",
        a: "Well-executed PLM implementations consistently show 150–300% ROI over 5 years in mid-to-large manufacturing organizations. The variance depends on baseline process maturity — organizations with very poor current-state processes gain more from PLM than organizations already running disciplined manual processes.",
      },
      {
        q: "How do I build a business case for Teamcenter?",
        a: "A PLM business case starts with quantifying current-state pain: engineering hours spent on document management, cost of BOM errors reaching manufacturing, average change cycle time, and regulatory compliance preparation hours. These become the baseline. Apply conservative improvement percentages (20–40% improvement, not vendor-claimed 80%) and calculate savings versus total cost of ownership.",
      },
    ],
  },

  "plm-readiness-assessment": {
    metaTitle: "PLM Readiness Assessment for Teamcenter | Tattva PLM",
    metaDescription:
      "Is your organization ready for Teamcenter PLM? A PLM readiness assessment evaluates process maturity, data quality, IT infrastructure, and change management readiness.",
    h1: "PLM Readiness Assessment",
    tagline: "Know where you stand before you commit to a PLM implementation.",
    body: [
      {
        heading: "What a readiness assessment covers",
        content:
          "A PLM readiness assessment evaluates four dimensions: process maturity (how disciplined are your current engineering processes), data quality (how clean and structured is your existing product data), IT infrastructure readiness (can your environment support TC), and organizational change readiness (will your team adopt new ways of working). The output is a readiness scorecard and a prioritized list of pre-implementation work.",
      },
      {
        heading: "Process maturity dimension",
        content:
          "Teamcenter enforces process discipline. Organizations with very informal, ad-hoc engineering processes will find TC rigid and will resist adoption. The readiness assessment identifies which processes need to be defined and documented before TC is configured — otherwise you configure TC around broken processes and bake those broken processes into the system.",
      },
      {
        heading: "Data quality dimension",
        content:
          "A PLM readiness assessment profiles your existing CAD and BOM data: How many files are in the legacy vault? What percentage have correct metadata? How many duplicate part numbers exist? How complete is the assembly structure? Data quality findings directly inform migration scope, timeline, and budget — and sometimes reveal that a data cleanup project must precede PLM implementation.",
      },
      {
        heading: "IT infrastructure dimension",
        content:
          "TC has specific infrastructure requirements: server specifications, network bandwidth, client OS compatibility, and integration middleware. The readiness assessment evaluates whether current IT infrastructure can support TC or whether an upgrade or cloud migration is a prerequisite.",
      },
      {
        heading: "Change readiness dimension",
        content:
          "PLM implementations fail most often not for technical reasons but because users don't adopt the new system. Change readiness assessment evaluates organizational culture, leadership sponsorship, and user willingness to change. A low change readiness score means more investment in change management and training — not a reason to delay PLM, but a risk to plan for.",
      },
    ],
    keyTakeaways: [
      "A readiness assessment takes 4–8 weeks and costs a fraction of implementation",
      "Data quality issues discovered in assessment are less expensive to fix than post-implementation",
      "Low process maturity means more process design work before TC configuration",
      "Change readiness predicts adoption success better than any technical factor",
      "Assessment output: readiness scorecard, gap list, and adjusted implementation plan",
    ],
    relatedTopics: [
      { label: "Greenfield PLM Implementation", href: "/topics/greenfield-plm-implementation" },
      { label: "Implementation Cost", href: "/topics/teamcenter-implementation-cost" },
      { label: "PLM ROI", href: "/topics/plm-roi" },
    ],
    faq: [
      {
        q: "How long does a PLM readiness assessment take?",
        a: "A PLM readiness assessment typically takes 4–8 weeks. This includes stakeholder interviews, process documentation review, data profiling, and IT infrastructure review. The output — readiness scorecard and recommendations — takes an additional 2 weeks to compile and present.",
      },
      {
        q: "Can we skip a readiness assessment and go straight to implementation?",
        a: "You can, but the risk is high. Without a readiness assessment, the implementation will discover the same gaps — process immaturity, data quality issues, infrastructure shortfalls — during discovery or implementation, where fixing them is more expensive and delays the go-live. The assessment is insurance against mid-project surprises.",
      },
    ],
  },

  "greenfield-plm-implementation": {
    metaTitle: "Greenfield PLM Implementation — Starting from Scratch | Tattva PLM",
    metaDescription:
      "Implementing Teamcenter PLM with no legacy system. Greenfield PLM strategy for new facilities, new programs, or organizations moving from file-based engineering.",
    h1: "Greenfield Teamcenter Implementation",
    tagline: "Starting PLM from scratch — the opportunity and the pitfalls.",
    body: [
      {
        heading: "What greenfield means",
        content:
          "A greenfield PLM implementation means there is no legacy PDM system to migrate from — engineering currently works from shared drives, email, or standalone CAD. The advantage is no data migration burden. The challenge is that without an existing process baseline, the implementation team must design processes from scratch while simultaneously configuring TC to support them.",
      },
      {
        heading: "Process design first",
        content:
          "In a greenfield implementation, process design is the first and most important activity. How will parts be numbered? What does the engineering release process look like? Who approves changes? When are BOMs transferred to ERP? These questions must be answered before any TC configuration begins. TC is a process enforcement tool — it enforces whatever process you configure. Getting the process wrong in a greenfield implementation means rebuilding the configuration later.",
      },
      {
        heading: "Data strategy for greenfield",
        content:
          "Without legacy PDM data, the question is whether existing CAD files (sitting on shared drives) should be loaded into TC before go-live or after. We recommend a parallel approach: new projects start in TC immediately at go-live; existing projects are migrated incrementally based on program priority. Trying to migrate all existing files before go-live delays the entire project.",
      },
      {
        heading: "Go-live with a pilot program",
        content:
          "Greenfield implementations should go live with a pilot program — one real product development project that uses TC from kickoff. The pilot reveals gaps in process design and configuration in a controlled, low-risk context before full organizational rollout. Pilot duration is typically one design iteration cycle (8–16 weeks).",
      },
      {
        heading: "Common greenfield mistakes",
        content:
          "The most common greenfield mistake is over-engineering the process before go-live. Organizations spend months designing the perfect process instead of going live with a good-enough process and improving it. PLM processes should evolve with use — a go-live with an imperfect process is better than a delayed go-live with a perfect one.",
      },
    ],
    keyTakeaways: [
      "Greenfield implementations have no data migration burden — but process design must compensate",
      "Go live with a pilot program before full rollout",
      "Part numbering and BOM structure decisions made at go-live are hard to change later — get these right",
      "Plan for incremental migration of existing CAD files post-go-live",
      "Phased rollout by program or department is more manageable than a big-bang go-live",
    ],
    relatedTopics: [
      { label: "PLM Readiness Assessment", href: "/topics/plm-readiness-assessment" },
      { label: "Implementation Timeline", href: "/topics/teamcenter-implementation-timeline" },
      { label: "User Adoption", href: "/topics/teamcenter-user-adoption" },
    ],
    faq: [
      {
        q: "Is a greenfield PLM implementation easier than a migration?",
        a: "In some ways yes, in some ways no. No data migration is a significant simplification. But designing processes from scratch is harder than adapting existing ones — there are no reference workflows to build on. Greenfield implementations require more process design upfront and a stronger change management program to establish new ways of working.",
      },
    ],
  },

  "rescue-failed-plm-implementation": {
    metaTitle: "Rescue a Failed PLM Implementation | Tattva PLM",
    metaDescription:
      "PLM implementation going badly? How to diagnose and rescue a failing Teamcenter project. Common failure patterns and recovery approaches from experienced practitioners.",
    h1: "Rescuing a Failed PLM Implementation",
    tagline: "What to do when your Teamcenter project is off the rails.",
    body: [
      {
        heading: "Signs your PLM project is in trouble",
        content:
          "Common warning signs include: schedule slippage of more than 20% with no scope reduction to compensate, configuration that doesn't match agreed process design, end users not involved in testing, data migration not started when it should be 50% done, or the implementation team reporting green status while stakeholders report problems. These are diagnostic signals, not catastrophe — most can be corrected if caught early.",
      },
      {
        heading: "Most common failure causes",
        content:
          "Scope creep without timeline adjustment is the most common cause of PLM project failure — requirements added during implementation without adding time or budget. The second most common is insufficient process design — configuration starts before the process design is finalized, leading to rework when the design changes. Third is data migration underestimation — the legacy data is messier than scoped, and the migration consumes resources planned for configuration.",
      },
      {
        heading: "Immediate rescue steps",
        content:
          "First: freeze the scope. Create a formal scope document listing what is in and what is out. No requirements added without explicit scope change approval. Second: do a realistic re-plan. Use actual completion data to re-estimate remaining work. Compress only what is technically possible to compress. Third: identify the critical path and protect it — not everything is equally important to go-live. Defer non-critical items to a phase 2.",
      },
      {
        heading: "When to consider a reset",
        content:
          "If the TC data model has been fundamentally misconfigured — wrong BOM structure, wrong item type hierarchy, wrong workflow model — it may be faster to reset the configuration than to fix it incrementally. A configuration reset is painful but typically takes 8–12 weeks; fixing a fundamentally wrong configuration incrementally can take longer and leaves a fragile system.",
      },
      {
        heading: "Vendor and partner accountability",
        content:
          "If the implementation partner is failing to deliver, document the gaps against the statement of work before escalating. Most PLM implementation agreements have explicit deliverables — if those deliverables are not being met, a formal remediation process exists. An independent PLM technical review by a third party can provide the objective assessment needed for productive escalation.",
      },
    ],
    keyTakeaways: [
      "Most PLM implementation problems are recoverable if caught before go-live",
      "Scope creep is the most common cause — freeze scope immediately when problems appear",
      "A configuration reset is sometimes faster than fixing fundamentally wrong configuration",
      "Independent technical review is valuable when the implementation partner and customer disagree on status",
      "Phase 2 is your friend — defer non-critical requirements to keep critical path moving",
    ],
    relatedTopics: [
      { label: "Readiness Assessment", href: "/topics/plm-readiness-assessment" },
      { label: "Implementation Timeline", href: "/topics/teamcenter-implementation-timeline" },
      { label: "How to Choose a PLM Partner", href: "/topics/how-to-choose-plm-implementation-partner" },
    ],
    faq: [
      {
        q: "Can a failed Teamcenter implementation be recovered?",
        a: "In most cases, yes. Truly failed implementations — where go-live occurred and the system is now in production but barely functional — are harder to fix than stalled implementations that haven't gone live yet. The earlier in the project the problems are identified and addressed, the lower the remediation cost.",
      },
      {
        q: "How long does it take to rescue a failing PLM project?",
        a: "Recovery timeline depends on how far wrong the project went. Scope and process issues can be addressed in 4–8 weeks of focused work. Configuration resets take 8–12 weeks. Recovering from a bad go-live (system in production, users bypassing TC, data corrupted) is the hardest scenario and may take 6–12 months of parallel operation.",
      },
    ],
  },

  "teamcenter-user-adoption": {
    metaTitle: "Teamcenter User Adoption — Strategies That Work | Tattva PLM",
    metaDescription:
      "Why PLM user adoption fails and what actually works. Teamcenter adoption strategies for engineering teams, manufacturing, and quality — from practitioners.",
    h1: "Teamcenter User Adoption",
    tagline: "The technical implementation is the easy part. Adoption is where PLM projects succeed or fail.",
    body: [
      {
        heading: "Why adoption fails",
        content:
          "Teamcenter user adoption fails for one of three reasons: the system is too hard to use for daily tasks (UX failure), the system doesn't reflect how engineers actually work (process design failure), or there is no consequence for not using it (governance failure). Technical training without addressing these underlying issues produces trained users who go back to their old habits within weeks.",
      },
      {
        heading: "Start with the why",
        content:
          "Engineers adopt tools that make their work easier. If TC makes their daily tasks harder than the previous workflow — more clicks, slower search, more required fields — they will not use it. Adoption strategy must start by identifying what TC does that genuinely helps engineers (faster search for reusable parts, no more lost revisions, automatic JT generation) and making those benefits visible early.",
      },
      {
        heading: "Super-user program",
        content:
          "Identify 5–10% of the user population as TC champions — engineers who are enthusiastic about PLM and will be trained more deeply. Super-users become the first line of support after go-live, answering peer questions and identifying gaps in training. This model scales training without requiring a large central support team.",
      },
      {
        heading: "Governance is not optional",
        content:
          "No PLM system sustains adoption without governance. Governance means: engineers cannot release drawings outside of TC, purchasing cannot create POs for items without a TC item number, and management cannot accept schedule reports that reference documents not in TC. Governance must be established by program managers and operations leaders — the PLM team cannot enforce it alone.",
      },
      {
        heading: "Active Workspace as the adoption lever",
        content:
          "For user populations moving from TC rich client to AWC, or first-time TC users, Active Workspace's browser-based interface dramatically lowers the adoption barrier. AWC requires no installation and works on any device. The investment in AWC configuration for role-specific views and simplified workflows pays for itself in adoption rate.",
      },
    ],
    keyTakeaways: [
      "Adoption is a business process and governance problem, not a training problem",
      "Super-user programs multiply training effectiveness at low cost",
      "AWC browser UI has higher adoption rates than the TC rich client for non-power users",
      "Governance without leadership sponsorship fails — executive support is non-negotiable",
      "Measure adoption: track active TC users, check-in frequency, and workflow task completion rates",
    ],
    relatedTopics: [
      { label: "Go-Live Support", href: "/topics/teamcenter-go-live-support" },
      { label: "Post Go-Live Support", href: "/topics/teamcenter-post-go-live-support" },
      { label: "Greenfield PLM", href: "/topics/greenfield-plm-implementation" },
    ],
    faq: [
      {
        q: "How long does Teamcenter user adoption take?",
        a: "Initial adoption — users routinely using TC for their primary tasks — typically stabilizes 4–8 weeks after go-live. Full adoption — TC is the default for all PLM-governed activities with no shadow systems — takes 3–6 months. Programs with strong governance mandates reach full adoption faster.",
      },
    ],
  },

  "teamcenter-go-live-support": {
    metaTitle: "Teamcenter Go-Live Support — What to Prepare | Tattva PLM",
    metaDescription:
      "How to prepare for Teamcenter go-live. War room setup, hypercare planning, escalation paths, and the first-week issues that always surface in TC deployments.",
    h1: "Teamcenter Go-Live Support",
    tagline: "The first week after go-live determines whether PLM succeeds.",
    body: [
      {
        heading: "Why go-live week is high risk",
        content:
          "Go-live concentrates every user's first experience into a single week. Issues that were missed in testing surface simultaneously. User anxiety is highest. Support demand spikes. Organizations that are unprepared for this spike lose user confidence in the system within days — a confidence that is very difficult to rebuild.",
      },
      {
        heading: "War room setup",
        content:
          "Establish a dedicated go-live war room (physical or virtual) for the first two weeks. Staff it with TC configuration team, IT infrastructure team, integration developers, and super-users. All issues are logged in a single tracking system with priority levels. P1 (system down) response time: 1 hour. P2 (major workflow blocked): 4 hours. P3 (workaround available): next business day.",
      },
      {
        heading: "First-week issues to expect",
        content:
          "Common first-week issues include: login failures from AD/LDAP configuration errors, performance problems from user load exceeding test environment scale, CAD integration issues on specific workstation configurations missed in testing, and workflow routing errors when approvers are not available. Having pre-identified workarounds for each of these ready before go-live reduces resolution time.",
      },
      {
        heading: "Cutover planning",
        content:
          "The cutover from legacy system to TC should have a clear freeze date — after which no new work is started in the legacy system. Cutover typically includes a weekend or holiday window for final data migration, system validation, and go-live verification before users arrive on Monday. A rollback plan (what to do if go-live fails on day one) must be defined even if you hope never to use it.",
      },
      {
        heading: "Communication during go-live",
        content:
          "Over-communicate during go-live week. Daily status emails to all users, issue acknowledgment within minutes of P1 reports, and clear messaging about what is being fixed and when. Users who feel informed and heard during go-live difficulties are more forgiving than users who feel ignored.",
      },
    ],
    keyTakeaways: [
      "War room with full team for first 2 weeks after go-live — non-negotiable",
      "Define P1/P2/P3 issue priority and response SLAs before go-live",
      "Pre-plan workarounds for the 5 most likely failure modes",
      "Cutover requires a freeze date and a tested rollback plan",
      "Over-communicate to users during go-live difficulties",
    ],
    relatedTopics: [
      { label: "Post Go-Live Support", href: "/topics/teamcenter-post-go-live-support" },
      { label: "Implementation Timeline", href: "/topics/teamcenter-implementation-timeline" },
      { label: "User Adoption", href: "/topics/teamcenter-user-adoption" },
    ],
    faq: [
      {
        q: "How long does hypercare support last after Teamcenter go-live?",
        a: "Hypercare — intensive post-go-live support with war room staffing — typically lasts 2–4 weeks. After hypercare ends, support transitions to the standard application support model (help desk, TC admin team). The first major program milestone in TC (first design review or change board after go-live) is a good hypercare end point.",
      },
    ],
  },

  "teamcenter-post-go-live-support": {
    metaTitle: "Teamcenter Post Go-Live Support & AMS | Tattva PLM",
    metaDescription:
      "Teamcenter application management services (AMS) for post-go-live support. TC administration, upgrades, enhancement sprints, and ongoing optimization.",
    h1: "Teamcenter Post Go-Live Support",
    tagline: "Keeping your Teamcenter environment healthy after go-live.",
    body: [
      {
        heading: "What post-go-live support covers",
        content:
          "Post-go-live support for Teamcenter covers three categories: break-fix (resolving bugs and configuration errors discovered in production), enhancement requests (adding features or refining configuration based on user feedback), and administration (server maintenance, user management, performance monitoring, and upgrade planning). Most organizations need ongoing support in all three categories.",
      },
      {
        heading: "Application management services (AMS)",
        content:
          "AMS is a retainer-based support model where a fixed number of monthly hours covers TC administration, minor configuration changes, and user support. AMS is appropriate for organizations without internal TC expertise. Typical AMS retainers range from 20 to 80 hours per month depending on environment complexity and activity level.",
      },
      {
        heading: "Internal vs. external TC administration",
        content:
          "Organizations that trained internal TC administrators during implementation can handle routine administration and minor configuration changes internally. Complex changes — data model changes, integration modifications, upgrade projects — benefit from experienced external resources. A hybrid model (internal admin for operations, external partner for projects) is the most cost-effective approach.",
      },
      {
        heading: "Enhancement sprint model",
        content:
          "After go-live, user feedback generates a backlog of improvement requests. Managing this backlog as quarterly enhancement sprints — prioritized by business value and implemented in concentrated bursts — is more effective than ad-hoc change requests that disrupt ongoing operations.",
      },
      {
        heading: "Upgrade planning",
        content:
          "Major Teamcenter version upgrades (e.g., TC14 to TC16) require a formal upgrade project — testing, configuration migration, and user communication. Minor updates (maintenance packs) can be applied more frequently. Plan for a major upgrade project every 2–3 years as part of ongoing TC lifecycle management.",
      },
    ],
    keyTakeaways: [
      "Post-go-live support is not optional — every TC environment needs ongoing administration",
      "AMS retainer model provides predictable cost for organizations without internal TC staff",
      "Enhancement sprints are more effective than ad-hoc change requests",
      "Major upgrades should be planned 6 months in advance — they are mini-implementations",
      "Monitor TC performance and storage proactively — reactive fixes are more expensive",
    ],
    relatedTopics: [
      { label: "Go-Live Support", href: "/topics/teamcenter-go-live-support" },
      { label: "TC Health Check", href: "/solutions/teamcenter-health-check" },
      { label: "TC Managed Services", href: "/solutions/teamcenter-managed-services" },
    ],
    faq: [
      {
        q: "How many TC administrators do we need for a 200-user Teamcenter environment?",
        a: "A 200-user TC environment typically requires 0.5–1.5 full-time equivalent TC administrators, depending on environment complexity (number of modules, integrations, and sites). Organizations with complex integrations or active development of new workflows need closer to 1.5 FTE.",
      },
    ],
  },

  "teamcenter-cloud-deployment": {
    metaTitle: "Teamcenter Cloud Deployment — AWS, Azure & SaaS | Tattva PLM",
    metaDescription:
      "Teamcenter cloud deployment options: AWS, Azure, private cloud, and Siemens SaaS. Architecture considerations, cost comparison, and migration from on-premise.",
    h1: "Teamcenter Cloud Deployment",
    tagline: "Moving Teamcenter to the cloud — options, architecture, and trade-offs.",
    body: [
      {
        heading: "Cloud deployment options",
        content:
          "Teamcenter can be deployed in four cloud configurations: Siemens-hosted SaaS (managed by Siemens), cloud IaaS (TC on AWS or Azure EC2/VMs managed by the customer or a partner), a hybrid model (cloud application tier with on-premise file storage), or Railway/containerized deployment for smaller teams. Each option has different cost, control, and maintenance implications.",
      },
      {
        heading: "Siemens Teamcenter SaaS",
        content:
          "Siemens offers Teamcenter as a managed SaaS product — Siemens hosts, operates, and upgrades the TC environment. This eliminates infrastructure cost and reduces administration burden. SaaS is best for organizations that want to minimize IT involvement in PLM and are comfortable with the standardized (less customizable) SaaS configuration. Customization options are more limited than on-premise or cloud IaaS deployments.",
      },
      {
        heading: "Cloud IaaS (AWS/Azure)",
        content:
          "Deploying TC on AWS or Azure virtual machines gives the same configuration flexibility as on-premise, with cloud infrastructure benefits (scalability, managed services, disaster recovery). The organization or implementation partner manages the TC application — Siemens only provides software support. This model suits organizations with existing cloud infrastructure and cloud operations teams.",
      },
      {
        heading: "Performance considerations",
        content:
          "Teamcenter's rich client and NX-TC integration are sensitive to network latency. For users connecting to a cloud TC environment over public internet, Active Workspace (browser-based) performs better than the rich client. NX-TC integration over high-latency connections requires optimization (client-side caching, Dispatcher on local network). Users in regions far from the cloud region experience higher latency.",
      },
      {
        heading: "Migration from on-premise to cloud",
        content:
          "Migrating an existing on-premise TC environment to cloud involves database migration, file server migration (TC volumes), and application server migration. The TC configuration remains unchanged — it is a lift-and-shift. The migration window depends on TC volume size (file storage) — large environments with terabytes of CAD data require weekend or multi-day migration windows.",
      },
    ],
    keyTakeaways: [
      "Siemens SaaS: lowest admin burden, least customization flexibility",
      "Cloud IaaS (AWS/Azure): full flexibility, higher admin responsibility",
      "Active Workspace performs better than rich client over cloud connections",
      "NX-TC integration over high-latency cloud requires specific optimization",
      "Migration from on-premise to cloud is a lift-and-shift, not a re-implementation",
    ],
    relatedTopics: [
      { label: "On-Premise Deployment", href: "/topics/teamcenter-on-premise-deployment" },
      { label: "Implementation Cost", href: "/topics/teamcenter-implementation-cost" },
      { label: "Post Go-Live Support", href: "/topics/teamcenter-post-go-live-support" },
    ],
    faq: [
      {
        q: "Is Teamcenter available as a true multi-tenant SaaS?",
        a: "Siemens Teamcenter SaaS is single-tenant per customer, not shared multi-tenant infrastructure. Each customer gets a dedicated TC environment hosted and managed by Siemens. This differs from true SaaS platforms (like Salesforce) where all customers share infrastructure. Single-tenant SaaS provides data isolation but limits the cost advantages of true multi-tenancy.",
      },
    ],
  },

  "teamcenter-on-premise-deployment": {
    metaTitle: "Teamcenter On-Premise Deployment — Architecture Guide | Tattva PLM",
    metaDescription:
      "Teamcenter on-premise server architecture, sizing, and deployment guide. TC application server, database, file server, and Dispatcher configuration for production.",
    h1: "Teamcenter On-Premise Deployment",
    tagline: "Server architecture, sizing, and deployment for on-premise Teamcenter.",
    body: [
      {
        heading: "TC server components",
        content:
          "A production Teamcenter on-premise deployment has four server components: the TC application server (runs TC services and FSC), the database server (Oracle or Microsoft SQL Server), the file server (stores TC volumes — the actual CAD files and documents), and one or more Dispatcher servers (runs automated CAD translation). Each component has its own sizing requirements and failure impact.",
      },
      {
        heading: "Application server sizing",
        content:
          "TC application server sizing scales with concurrent user count. For 50 concurrent users, a 4-core, 32GB server handles typical workloads. For 200 concurrent users, an 8–16 core, 64–128GB server is appropriate. Active Workspace deployments require a separate AWC web application server in addition to the TC application server. High-availability configurations require load balancing and failover.",
      },
      {
        heading: "Database sizing and tuning",
        content:
          "TC uses Oracle Database or Microsoft SQL Server. Database sizing scales with item count, not user count. A TC environment with 500,000 items and 5 million BOM links requires approximately 500GB database storage, though the database itself is small compared to the file volume. Database tuning — indexes, query plan optimization, and regular maintenance (ANALYZE, index rebuild) — is required for environments over 200 users.",
      },
      {
        heading: "File server and volume strategy",
        content:
          "TC volumes store the actual files (CAD, drawings, documents) as binary objects. Volume storage grows continuously as new revisions are created. Plan for 5–10x your current file storage footprint over 5 years. File servers require NAS or SAN storage with sufficient IOPS for concurrent check-in and check-out operations. Volume backup and disaster recovery must be planned as part of the deployment.",
      },
      {
        heading: "High availability and disaster recovery",
        content:
          "Production TC environments should have HA configuration: application server clustering or failover, database mirroring or Always On (SQL Server) / Data Guard (Oracle), and file server replication. DR (disaster recovery) requires a secondary site with database replication and volume mirroring. TC RTO (recovery time objective) depends on DR architecture quality.",
      },
    ],
    keyTakeaways: [
      "TC on-premise requires four server tiers: application, database, file server, Dispatcher",
      "Application server scales with concurrent users; database scales with item count",
      "File volume storage planning must account for 5–10x growth over 5 years",
      "Production environments need HA configuration — single server is not production-ready",
      "Database maintenance (ANALYZE, index rebuild) is required, not optional",
    ],
    relatedTopics: [
      { label: "Cloud Deployment", href: "/topics/teamcenter-cloud-deployment" },
      { label: "Performance Tuning", href: "/topics/teamcenter-performance-tuning" },
      { label: "Disaster Recovery", href: "/topics/teamcenter-disaster-recovery" },
    ],
    faq: [
      {
        q: "Can Teamcenter run on virtualized infrastructure (VMware)?",
        a: "Yes. TC on-premise is fully supported on VMware vSphere and similar hypervisors. VM sizing follows the same CPU and RAM guidelines as physical servers. Siemens recommends dedicated CPU resources (not oversubscribed vCPUs) for production TC application servers. Database VMs benefit from direct storage access (VMDK on dedicated VMFS datastores) rather than shared NAS.",
      },
    ],
  },

  "ebom-mbom-management": {
    metaTitle: "EBOM to MBOM Management in Teamcenter | Tattva PLM",
    metaDescription:
      "How Teamcenter manages EBOM and MBOM — engineering to manufacturing BOM transformation. Best practices for EBOM/MBOM separation, handoff, and ERP transfer.",
    h1: "EBOM to MBOM Management in Teamcenter",
    tagline: "How engineering BOM becomes manufacturing BOM in Teamcenter.",
    body: [
      {
        heading: "Why EBOM and MBOM are different",
        content:
          "The Engineering BOM (EBOM) represents how a product is designed — it reflects the design engineer's view of the product structure. The Manufacturing BOM (MBOM) represents how a product is assembled on the production line — it includes manufacturing-specific splits, phantom assemblies, process-driven re-sequencing, and purchased components substituted for designed components. In complex products, EBOM and MBOM can differ significantly at the component and assembly level.",
      },
      {
        heading: "EBOM structure in Teamcenter",
        content:
          "The EBOM is created and maintained by design engineers through CAD check-in (NX, CATIA, Creo) which automatically creates the TC product structure. The EBOM uses the Design BOM view in TC Structure Manager. It reflects the engineering release — items with released lifecycle states are visible in the EBOM; work-in-progress items may be visible only to the owning engineer.",
      },
      {
        heading: "EBOM to MBOM transformation",
        content:
          "EBOM-to-MBOM transformation in Teamcenter is performed through Manufacturing Process Planner (MPP). Process engineers take the released EBOM and create the MBOM by defining manufacturing operations, sequencing assemblies into the manufacturing flow, adding manufacturing-specific phantom assemblies, and assigning resources. The MBOM is stored in the Manufacturing BOM view in TC.",
      },
      {
        heading: "Change management across EBOM and MBOM",
        content:
          "When an engineering change is released (ECO), TC Change Manager identifies impacted MBOM positions and flags them for manufacturing review. This cross-BOM impact analysis ensures that manufacturing engineers review and update the MBOM when the EBOM changes — maintaining alignment between engineering design and manufacturing documentation.",
      },
      {
        heading: "MBOM to ERP BOM transfer",
        content:
          "The MBOM in TC is the authoritative source for the production BOM in ERP (SAP, Infor LN, Oracle). The TC-ERP integration transfers the MBOM (not the EBOM) to ERP on ECO release. This ensures that production orders in ERP are based on manufacturing-validated BOMs, not raw engineering design BOMs.",
      },
    ],
    keyTakeaways: [
      "EBOM is design-driven; MBOM is assembly-sequence-driven — they are different views for different users",
      "TC Structure Manager stores both EBOM and MBOM in separate BOM views",
      "MPP (Manufacturing Process Planner) is the tool for EBOM-to-MBOM transformation",
      "Change management must span EBOM and MBOM — TC Change Manager handles this linkage",
      "Transfer MBOM to ERP, not EBOM — ERP needs the manufacturing-validated structure",
    ],
    relatedTopics: [
      { label: "BOM Management Best Practices", href: "/topics/bom-management-best-practices" },
      { label: "What Is PLM", href: "/topics/what-is-plm" },
    ],
    faq: [
      {
        q: "Can Teamcenter manage both EBOM and MBOM for the same product?",
        a: "Yes. TC Structure Manager supports multiple BOM views for the same product — Design BOM (EBOM), Manufacturing BOM (MBOM), and Service BOM (SBOM) — all linked to the same item master. Each view is independently revision-controlled and can be released independently.",
      },
    ],
  },

  "bom-management-best-practices": {
    metaTitle: "BOM Management Best Practices in Teamcenter | Tattva PLM",
    metaDescription:
      "BOM management best practices for Teamcenter PLM. Part numbering, BOM views, revision control, and governance rules for clean, reliable product structures.",
    h1: "BOM Management Best Practices in Teamcenter",
    tagline: "The principles that keep your Teamcenter BOM clean and trustworthy.",
    body: [
      {
        heading: "Part number discipline",
        content:
          "Part number design is the most consequential decision in PLM implementation — and one of the hardest to change after go-live. Intelligent part numbers (that encode type, material, or department) create maintenance burden and become outdated as products evolve. Non-significant (random or sequential) part numbers with a separate classification system are the industry best practice. Whatever numbering scheme you choose, it must be enforced consistently from day one.",
      },
      {
        heading: "Single source of truth for BOM",
        content:
          "One of the most common BOM management failures is maintaining parallel BOMs in multiple systems — TC for engineering, Excel for program management, and ERP for production — with no authoritative source. TC BOM must be the master: the only place where BOM changes are made, and the source from which all downstream systems are fed. Any exception to this rule becomes a data governance problem within weeks.",
      },
      {
        heading: "Revision control governance",
        content:
          "TC revision control is only as good as the governance around it. Engineers who check in new revisions without an approved change record, or who modify released items without going through the change process, undermine the entire revision control model. Enforcing that released items can only be revised through a formal change record is a governance requirement, not a TC configuration issue.",
      },
      {
        heading: "BOM completeness standards",
        content:
          "An incomplete BOM — missing purchased components, missing fasteners, phantom assemblies not properly flagged — produces wrong quantity rollups and incorrect material requirements in ERP. Define BOM completeness standards per BOM level and program phase. A design-phase BOM is allowed to be incomplete; a manufacturing-released BOM must be complete to a defined standard.",
      },
      {
        heading: "Regular BOM audits",
        content:
          "Schedule quarterly BOM audits: run TC queries to identify items with missing mandatory attributes, items in incorrect lifecycle states, BOM levels with unexplained single-component assemblies, and revisions with no associated change record. These audits catch governance drift before it compounds into a larger data quality problem.",
      },
    ],
    keyTakeaways: [
      "Non-significant part numbers are the industry best practice — avoid intelligent numbering",
      "TC BOM must be the single source of truth — parallel BOMs are a governance failure",
      "Released items should only be modifiable through a formal change record",
      "Define BOM completeness standards per phase — different standards for design vs. released BOM",
      "Quarterly BOM audits catch governance drift early",
    ],
    relatedTopics: [
      { label: "EBOM to MBOM", href: "/topics/ebom-mbom-management" },
      { label: "What Is Teamcenter", href: "/topics/what-is-teamcenter" },
    ],
    faq: [
      {
        q: "How detailed should a BOM be in Teamcenter?",
        a: "BOM detail level depends on the program phase and the downstream use. A concept-phase BOM may only list major assemblies. A manufacturing-released BOM must include all components needed to build the product, including fasteners, seals, and consumables — everything required for a complete material requirements plan. Define the completeness requirement per lifecycle state in your PLM governance policy.",
      },
    ],
  },

  "how-to-choose-plm-implementation-partner": {
    metaTitle: "How to Choose a PLM Implementation Partner | Tattva PLM",
    metaDescription:
      "What to look for in a Teamcenter PLM implementation partner. Evaluation criteria, red flags, and how to structure the selection process for your PLM project.",
    h1: "How to Choose a PLM Implementation Partner",
    tagline: "The partner you choose determines the outcome of your PLM project.",
    body: [
      {
        heading: "Why partner selection matters more than vendor selection",
        content:
          "The PLM software platform (Teamcenter, Windchill, ENOVIA) determines the ceiling of what is possible. The implementation partner determines what you actually achieve. A capable implementation partner with the right methodology and industry experience can make a complex PLM deployment successful. A weak partner with a strong platform still produces a failed implementation.",
      },
      {
        heading: "Technical depth vs. breadth",
        content:
          "Large system integrators (SIs) have broad PLM coverage but may deploy generalist consultants with limited TC depth. Specialized PLM boutiques have deeper TC expertise and industry-specific knowledge but narrower capacity. For complex, TC-intensive projects, deep expertise matters more than breadth. Evaluate the actual team members who will work on your project — not the firm's credentials.",
      },
      {
        heading: "Industry experience",
        content:
          "A TC partner who has implemented PLM for automotive OEMs will not automatically succeed in aerospace or medical devices — regulatory requirements, data models, and program rhythms differ significantly. Ask for references from companies in your industry with similar scale and complexity. Evaluate their understanding of your specific compliance requirements (APQP, AS9100, ISO 13485).",
      },
      {
        heading: "Red flags to watch for",
        content:
          "Red flags in partner evaluation: consultants who cannot answer specific questions about TC configuration without calling someone else, proposals that don't include a discovery phase, fixed-price proposals with no scope change process, references who are reluctant to discuss problems and how they were resolved, and a team that changes significantly after contract signing.",
      },
      {
        heading: "Evaluation process",
        content:
          "A structured partner selection process includes: RFI to qualify 5–8 firms, RFP to 3–4 short-listed firms, oral presentations with Q&A, reference checks (at least 3 per finalist), and a paid pilot engagement (4–8 weeks of discovery work) before full contract award. The pilot is the most reliable predictor of how the partner will perform on the full project.",
      },
    ],
    keyTakeaways: [
      "Evaluate the actual project team members, not firm credentials",
      "Industry experience and regulatory knowledge matter as much as TC technical depth",
      "A paid pilot engagement (discovery phase) is the most reliable evaluation method",
      "Beware fixed-price proposals with no scope change process",
      "Reference checks should ask specifically about how problems were handled",
    ],
    relatedTopics: [
      { label: "PLM Readiness Assessment", href: "/topics/plm-readiness-assessment" },
      { label: "Implementation Cost", href: "/topics/teamcenter-implementation-cost" },
      { label: "Rescue Failed PLM", href: "/topics/rescue-failed-plm-implementation" },
    ],
    faq: [
      {
        q: "Should we use Siemens directly or a Siemens partner for Teamcenter implementation?",
        a: "Siemens has its own professional services organization (Siemens Digital Industries Software Professional Services) that implements TC. Partners are certified by Siemens and have access to the same technical resources. Siemens PS may have a premium on pricing; partners offer more flexibility in contracting and team composition. Either can succeed — evaluate on team quality and project fit, not brand.",
      },
    ],
  },

  "teamcenter-performance-tuning": {
    metaTitle: "Teamcenter Performance Tuning — Speed Up Your TC | Tattva PLM",
    metaDescription:
      "Teamcenter performance problems and how to fix them. Database tuning, JVM settings, BOM load optimization, and AWC performance improvements from practitioners.",
    h1: "Teamcenter Performance Tuning",
    tagline: "Common TC performance problems and what actually fixes them.",
    body: [
      {
        heading: "Diagnosing TC performance problems",
        content:
          "TC performance issues manifest as slow BOM loads, slow search, slow check-in, or slow AWC page rendering. Each has different root causes. Before tuning, diagnose which operations are slow using TC server-side logging and AWC browser developer tools. Tuning the wrong component wastes time — slow BOM load is almost always a database or JVM issue, while slow AWC is often a network or FSC configuration issue.",
      },
      {
        heading: "Database tuning",
        content:
          "The TC database is the most common performance bottleneck in large environments. Key database tuning steps: run Oracle ANALYZE or SQL Server UPDATE STATISTICS on TC tables regularly (weekly for active environments), rebuild fragmented indexes, review TC query plans for slow queries using the Oracle AWR or SQL Server Query Store, and ensure the TC tablespaces are appropriately sized to avoid storage fragmentation.",
      },
      {
        heading: "JVM and TC server tuning",
        content:
          "Teamcenter's Java-based services run on JVM. JVM heap size must be appropriately configured for the user load — default heap settings are too small for production environments. Increase TC server JVM heap to 4–8GB for environments over 100 concurrent users. Enable JVM garbage collection logging to identify GC pauses causing response time spikes.",
      },
      {
        heading: "BOM load optimization",
        content:
          "Large BOM loads (1000+ line BOM) are slow when TC fetches attributes for each BOM item individually. TC BOM configuration options include: lazy loading (load BOM structure first, attributes on demand), batch attribute fetch, and restricting the number of displayed BOM columns. Reducing the default BOM column set from 20 to 8–10 columns can cut BOM load time by 40–60%.",
      },
      {
        heading: "AWC performance",
        content:
          "Active Workspace performance issues are typically network-related (AWC makes many AJAX calls per page load) or FSC configuration issues (JT thumbnails loaded slowly from the file server). AWC should be deployed on a server with low-latency connection to the TC application server. FSC should be deployed close to AWC users — geographically distributed users benefit from regional FSC nodes.",
      },
    ],
    keyTakeaways: [
      "Diagnose before tuning — slow BOM, slow search, and slow AWC have different root causes",
      "Database maintenance (ANALYZE, index rebuild) is the highest-ROI tuning activity",
      "JVM heap size must be increased from default for production user loads",
      "Reducing BOM column count can cut BOM load time by 40–60%",
      "AWC performance is primarily a network and FSC configuration issue",
    ],
    relatedTopics: [
      { label: "On-Premise Deployment", href: "/topics/teamcenter-on-premise-deployment" },
      { label: "TC Health Check", href: "/solutions/teamcenter-health-check" },
    ],
    faq: [
      {
        q: "How do I find out what is causing slow Teamcenter performance?",
        a: "TC server-side logging (sml logs) captures server processing time per operation. Database slow query logs (Oracle AWR or SQL Server Query Store) identify slow database operations. AWC browser developer tools (Network tab) show which API calls are slow. Cross-reference these three data sources to identify the bottleneck tier.",
      },
    ],
  },

  "what-is-plm": {
    metaTitle: "What Is PLM? Product Lifecycle Management Explained | Tattva PLM",
    metaDescription:
      "What is Product Lifecycle Management (PLM)? How PLM software manages product data from concept to retirement — and why manufacturers implement it.",
    h1: "What Is PLM — Product Lifecycle Management",
    tagline: "PLM manages every piece of product data from first concept to end of life.",
    body: [
      {
        heading: "The PLM definition",
        content:
          "Product Lifecycle Management (PLM) is the discipline — and the software that supports it — for managing all data, processes, and decisions related to a product across its entire lifecycle: concept, design, engineering, manufacturing, service, and retirement. PLM software is the system of record for product data — the single place where engineers, manufacturing, quality, and supply chain find the correct version of the product definition.",
      },
      {
        heading: "What PLM manages",
        content:
          "PLM manages: product structure (BOM — bill of materials), CAD geometry and drawings, engineering specifications and documents, change management (ECR/ECO), configuration management (which serial numbers have which configuration), requirements and compliance data, manufacturing process plans, quality records (FMEA, control plans, PPAP), and service and maintenance data. PLM is the connective tissue between design and manufacturing.",
      },
      {
        heading: "PLM vs. ERP vs. PDM",
        content:
          "PLM, ERP, and PDM are related but different systems. PDM (Product Data Management) is the subset of PLM focused on CAD file management and basic BOM — it's the predecessor to full PLM. ERP (Enterprise Resource Planning) manages business processes — procurement, production orders, accounting, and inventory — using the product data that PLM defines. PLM defines what the product is; ERP manages how it is made and sold.",
      },
      {
        heading: "Why manufacturers implement PLM",
        content:
          "Manufacturers implement PLM to solve specific problems: engineers using the wrong drawing version, BOMs in spreadsheets that don't match production reality, engineering changes taking months to reach manufacturing, no traceability between customer requirements and delivered product, and failed regulatory audits due to missing design records. PLM solves these problems by creating governed, searchable, revision-controlled product data with formal approval workflows.",
      },
      {
        heading: "PLM platforms in the market",
        content:
          "The major enterprise PLM platforms are Siemens Teamcenter, PTC Windchill, Dassault Systèmes ENOVIA/3DEXPERIENCE, and Oracle Agile PLM. Mid-market PLM platforms include Aras Innovator, Arena PLM, and OpenBOM. Each platform has different strengths by industry and CAD ecosystem. Teamcenter is the strongest for automotive and aerospace organizations using Siemens NX.",
      },
    ],
    keyTakeaways: [
      "PLM is the system of record for all product data across the entire product lifecycle",
      "PLM manages BOM, CAD, drawings, changes, requirements, quality, and service data",
      "PLM defines the product; ERP manages production and business processes from that definition",
      "The right PLM platform depends on industry, CAD ecosystem, and ERP platform",
      "PLM delivers value by eliminating version confusion, change process delays, and audit failures",
    ],
    relatedTopics: [
      { label: "What Is Teamcenter", href: "/topics/what-is-teamcenter" },
      { label: "PLM ROI", href: "/topics/plm-roi" },
      { label: "PLM Implementation Checklist", href: "/topics/plm-implementation-checklist" },
    ],
    faq: [
      {
        q: "What is the difference between PDM and PLM?",
        a: "PDM (Product Data Management) is focused on CAD file management, BOM, and engineering document control. PLM extends this to cover the entire product lifecycle — adding manufacturing process management, quality management, requirements management, service lifecycle management, and program management. PLM systems (like Teamcenter) typically include PDM capabilities plus the broader lifecycle modules.",
      },
      {
        q: "Do small manufacturers need PLM?",
        a: "Small manufacturers (under 50 engineers) often manage adequately with PDM or even well-disciplined file servers. PLM becomes necessary when: product complexity grows, multiple engineering locations must share data, ERP integration is needed for BOM transfer, or regulatory compliance (ISO, IATF, AS9100) requires formal change management and traceability.",
      },
    ],
  },

  "what-is-teamcenter": {
    metaTitle: "What Is Siemens Teamcenter PLM? | Tattva PLM",
    metaDescription:
      "What is Teamcenter PLM? Siemens Teamcenter overview — modules, architecture, capabilities, and how it compares to other PLM platforms for manufacturers.",
    h1: "What Is Siemens Teamcenter PLM",
    tagline: "The enterprise PLM platform from Siemens Digital Industries Software.",
    body: [
      {
        heading: "Teamcenter overview",
        content:
          "Siemens Teamcenter is one of the world's most widely deployed enterprise PLM platforms, used by manufacturers in automotive, aerospace, industrial equipment, electronics, and medical devices. It manages the complete product record — CAD files, BOMs, change management, manufacturing process plans, and service lifecycle data — in a single, revision-controlled environment. Teamcenter is developed and sold by Siemens Digital Industries Software (formerly Siemens PLM Software and before that EDS Unigraphics).",
      },
      {
        heading: "Core Teamcenter modules",
        content:
          "Teamcenter's core modules include: Structure Manager (BOM management), Change Manager (ECR/ECO workflows), Classification (parts library), Active Workspace (web UI), Manufacturing Process Planner (MBOM and work instructions), Requirements Management, Quality Management (APQP/PPAP/FMEA), Configuration Management, Service Lifecycle Management, and Compliance Manager. Additional modules cover multi-site collaboration, program management, and supplier management.",
      },
      {
        heading: "Teamcenter architecture",
        content:
          "Teamcenter is a server-based enterprise application with a 3-tier architecture: database tier (Oracle or SQL Server), TC application server (Java-based services), and client tier (Active Workspace web client or the legacy rich client). The Business Modeler IDE (BMIDE) is Teamcenter's data model customization tool — used to define custom item types, attributes, and workflows. Teamcenter uses JT (Siemens lightweight 3D format) for visualization.",
      },
      {
        heading: "Teamcenter and the Siemens ecosystem",
        content:
          "Teamcenter integrates natively with Siemens' other Digital Industries products: NX CAD (through the TC Gateway for NX), Opcenter MES (manufacturing execution), Tecnomatix (digital manufacturing and plant simulation), Polarion (requirements and ALM), and Capital (E/E design). This tight integration across the Siemens Digital Industries stack is a key differentiator for organizations standardizing on the Siemens ecosystem.",
      },
      {
        heading: "Who uses Teamcenter",
        content:
          "Teamcenter users include global automotive OEMs (Volkswagen, BMW, Ford), aerospace primes (Airbus, Boeing suppliers), industrial equipment manufacturers, and defense contractors. The platform is suited for organizations with complex product structures, multi-CAD environments, and enterprise-scale PLM requirements. Small and mid-market manufacturers also run TC, often with more focused module deployments.",
      },
    ],
    keyTakeaways: [
      "Teamcenter is Siemens' enterprise PLM platform — one of the two most-deployed PLM systems globally",
      "Modular architecture — organizations deploy the modules relevant to their lifecycle stage",
      "BMIDE (Business Modeler IDE) is TC's customization framework — enables deep configuration",
      "Native NX integration is a key strength — TC and NX share architecture",
      "TC runs on Oracle or SQL Server, deployed on-premise or cloud",
    ],
    relatedTopics: [
      { label: "What Is PLM", href: "/topics/what-is-plm" },
      { label: "Teamcenter Implementation Cost", href: "/topics/teamcenter-implementation-cost" },
      { label: "PLM Implementation Checklist", href: "/topics/plm-implementation-checklist" },
    ],
    faq: [
      {
        q: "What is the difference between Teamcenter and other PLM platforms?",
        a: "Teamcenter's key differentiators are native NX integration, manufacturing BOM depth (EBOM/MBOM via MPP), and mature SAP integration. Windchill is stronger for Creo CAD environments. ENOVIA/3DEXPERIENCE is stronger for CATIA V6 and the Dassault ecosystem. Teamcenter is particularly well-suited for automotive and aerospace manufacturing with complex BOMs and multi-CAD environments.",
      },
    ],
  },

  "plm-implementation-checklist": {
    metaTitle: "PLM Implementation Checklist — Teamcenter Readiness | Tattva PLM",
    metaDescription:
      "A practical PLM implementation checklist for Teamcenter projects. Pre-project, phase-by-phase, and go-live readiness checkpoints for PLM program managers.",
    h1: "PLM Implementation Checklist",
    tagline: "A practical checklist for every phase of your Teamcenter implementation.",
    body: [
      {
        heading: "Pre-project checklist",
        content:
          "Before signing the implementation contract: business case approved with quantified ROI targets, executive sponsor identified, PLM project manager assigned (not the same person as the IT project manager), PLM steering committee formed, partner selection complete, infrastructure procurement initiated, and readiness assessment complete with identified gaps addressed.",
      },
      {
        heading: "Discovery phase checklist",
        content:
          "During discovery: current-state process maps documented for all in-scope workflows, future-state process design reviewed and signed off by business stakeholders, TC data model design (item types, BOM views, lifecycle states, workflow states) reviewed and approved, data migration scope defined and source data profiled, integration scope defined with sending/receiving system owners, and configuration specification document signed off.",
      },
      {
        heading: "Configuration phase checklist",
        content:
          "During configuration: BMIDE changes reviewed and approved in a non-production environment before promotion, CAD integration tested with representative assemblies (not just single parts), workflow routing tested with actual approver roles populated, data migration dry run completed and results validated, and integration tested end-to-end with test data in all connected systems.",
      },
      {
        heading: "Testing phase checklist",
        content:
          "During testing: SIT test cases cover all in-scope workflows with pass criteria defined, UAT executed by actual end users (not IT or PLM team), performance test with expected concurrent user load completed and passed, data migration validation completed with acceptable error rate defined and met, and go-live readiness sign-off from business sponsor.",
      },
      {
        heading: "Go-live and post-go-live checklist",
        content:
          "At go-live: cutover plan documented with rollback procedure, legacy system freeze date communicated, war room staffed for first 2 weeks, support escalation paths documented and communicated to users, hypercare schedule established (daily status for first 2 weeks), and post-go-live review scheduled for 30 days after go-live.",
      },
    ],
    keyTakeaways: [
      "Executive sponsor and steering committee are prerequisites — not nice-to-haves",
      "Configuration specification sign-off prevents scope disagreement during implementation",
      "UAT must be done by actual end users, not the implementation team",
      "Performance testing with expected concurrent load is required before go-live",
      "Rollback plan must be defined even if you hope never to use it",
    ],
    relatedTopics: [
      { label: "Implementation Timeline", href: "/topics/teamcenter-implementation-timeline" },
      { label: "Go-Live Support", href: "/topics/teamcenter-go-live-support" },
      { label: "PLM Readiness Assessment", href: "/topics/plm-readiness-assessment" },
    ],
    faq: [
      {
        q: "What is the most important item on a PLM implementation checklist?",
        a: "Executive sponsorship is the single most important item. Every PLM implementation faces resistance from users asked to change how they work. Without an executive who visibly sponsors the change, enforces adoption, and resolves cross-functional conflicts, the implementation will struggle regardless of how good the technical delivery is.",
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(topics).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = topics[slug];
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `${SITE_URL}/topics/${slug}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/topics/${slug}`,
    },
  };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = topics[slug];
  if (!data) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Topics", item: `${SITE_URL}/topics` },
      { "@type": "ListItem", position: 3, name: data.h1, item: `${SITE_URL}/topics/${slug}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <nav className="text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/topics" className="hover:text-white">Topics</Link>
            <span className="mx-2">/</span>
            <span>{data.h1}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{data.h1}</h1>
          <p className="text-xl text-white/80">{data.tagline}</p>
        </div>
      </section>

      {/* Body sections */}
      <article className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto space-y-12">
          {data.body.map((section, i) => (
            <section key={i}>
              <h2 className="text-2xl font-bold text-navy mb-4">{section.heading}</h2>
              <p className="text-gray-700 leading-relaxed">{section.content}</p>
            </section>
          ))}
        </div>
      </article>

      {/* Key Takeaways */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Key Takeaways</h2>
          <ul className="space-y-3">
            {data.keyTakeaways.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-brand mt-1 font-bold">✓</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {data.faq.map((f, i) => (
              <div key={i}>
                <h3 className="font-semibold text-navy mb-2">{f.q}</h3>
                <p className="text-gray-700">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Topics */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Related Topics</h2>
          <div className="flex flex-wrap gap-4">
            {data.relatedTopics.map((r, i) => (
              <Link
                key={i}
                href={r.href}
                className="bg-white border border-gray-200 rounded-lg px-5 py-3 text-brand font-medium hover:border-brand transition-colors"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Need expert guidance?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Talk to a Teamcenter specialist about your PLM project.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Get in Touch
        </Link>
      </section>
    </>
  );
}
