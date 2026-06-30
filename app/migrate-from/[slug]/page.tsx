import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

type MigrationGuideData = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  body: { heading: string; content: string }[];
  keyTakeaways: string[];
  relatedLinks: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

const guides: Record<string, MigrationGuideData> = {
  "windchill-to-teamcenter": {
    metaTitle: "PTC Windchill to Teamcenter Migration Guide | Tattva PLM",
    metaDescription:
      "Migrating from PTC Windchill to Siemens Teamcenter. Data mapping, CAD re-association, workflow translation, and a phased cutover plan from PLM migration specialists.",
    h1: "Windchill to Teamcenter Migration",
    tagline: "Moving your PLM system of record from Windchill to Teamcenter without losing history.",
    body: [
      {
        heading: "Why organizations move from Windchill to Teamcenter",
        content:
          "The most common driver is a CAD platform change — organizations adopting Siemens NX from Creo standardize on Teamcenter for native CAD-PLM integration. Others move after an M&A event where the acquiring company runs Teamcenter, or because Windchill's Java client and infrastructure footprint no longer fit their IT strategy. Whatever the driver, the migration is a structural data transformation, not a simple export/import.",
      },
      {
        heading: "Data model differences that matter",
        content:
          "Windchill's WTPart/WTDocument model maps conceptually to TC's Item/Dataset model, but the mapping is not 1:1. Windchill's life cycle states, team-based access control, and CAD document associations all need explicit translation rules into TC's item revision, release status, and BMIDE-defined access control list (ACL) structures. Getting this mapping wrong produces a TC environment that looks populated but behaves incorrectly under workflow and security testing.",
      },
      {
        heading: "CAD re-association",
        content:
          "Creo-to-NX CAD migrations (when they occur alongside the PLM migration) are the highest-risk component — assembly structures, references, and family tables don't translate automatically. If CAD stays on Creo with TC as PLM, our migration tooling re-associates Creo Workgroup Manager metadata to TC item/dataset structures using the Creo-TC gateway data model, preserving check-in history and revision chains.",
      },
      {
        heading: "Our migration approach",
        content:
          "We run a four-phase migration: (1) source profiling — extract Windchill metadata and quantify scope, (2) mapping design — define the WTPart-to-Item and lifecycle-to-release-status crosswalk, (3) dry-run migration into a non-production TC environment with full validation, and (4) cutover — final delta migration over a planned freeze window with rollback capability retained for 30 days.",
      },
    ],
    keyTakeaways: [
      "Windchill-to-TC migration is a structural data transformation, not an export/import job",
      "Lifecycle state and ACL mapping must be explicitly designed before any data moves",
      "CAD re-association is the highest-risk step when a CAD platform change accompanies the PLM switch",
      "A non-production dry run with full validation is mandatory before cutover",
      "Keep rollback capability for at least 30 days post-cutover",
    ],
    relatedLinks: [
      { label: "Custom Data Migration Tool", href: "/solutions/custom-data-migration-tool" },
      { label: "Migration & Transfer", href: "/solutions/migration-transfer" },
      { label: "Teamcenter vs Windchill", href: "/compare/teamcenter-vs-windchill" },
    ],
    faq: [
      {
        q: "How long does a Windchill to Teamcenter migration take?",
        a: "For a mid-market environment (under 100K parts, single site), expect 12–18 weeks from source profiling to cutover. Larger multi-site Windchill environments with deep configuration extend this to 6–9 months.",
      },
      {
        q: "Can we keep Creo CAD and only migrate the PLM layer?",
        a: "Yes. Many organizations keep Creo and migrate only the PLM system of record to TC, using the Creo-TC Gateway for ongoing CAD integration. This reduces migration risk significantly compared to a simultaneous CAD and PLM switch.",
      },
    ],
  },

  "agile-to-teamcenter": {
    metaTitle: "Oracle Agile PLM to Teamcenter Migration Guide | Tattva PLM",
    metaDescription:
      "Migrating from Oracle Agile PLM to Siemens Teamcenter. Item master mapping, change record history transfer, and ERP integration cutover planning.",
    h1: "Agile PLM to Teamcenter Migration",
    tagline: "Retiring Oracle Agile PLM in favor of Teamcenter without breaking ERP feeds.",
    body: [
      {
        heading: "Why companies leave Agile PLM",
        content:
          "Oracle has slowed investment in Agile PLM relative to Fusion-native offerings, and many manufacturers running Agile alongside a Siemens NX or Teamcenter-aligned supply chain consolidate onto Teamcenter for a single PLM platform. The migration is typically triggered by an Oracle support renewal decision point or an enterprise PLM standardization initiative.",
      },
      {
        heading: "Item master and BOM transfer",
        content:
          "Agile's Item Master and Manufacturer Part records map to TC Item and Item Revision objects, but Agile's change-driven revision model (where a Change Order creates the next revision) needs explicit translation into TC's Change Manager workflow if change history is to remain queryable post-migration, not just archived as flat data.",
      },
      {
        heading: "Change history — archive or migrate live",
        content:
          "A key decision is whether historical Agile change orders (ECO/ECR/MCO/PCO) are migrated as live, linked TC change objects, or archived as read-only reference documents attached to the relevant item revision. Live migration preserves full traceability but costs significantly more migration effort; archival is faster but loses queryability across the change history.",
      },
      {
        heading: "ERP integration cutover",
        content:
          "Most Agile deployments feed an ERP (commonly Oracle EBS or SAP) with approved BOMs. The TC-ERP integration must be live and validated before the Agile-ERP integration is decommissioned — running both in parallel for one full release cycle is the safest cutover pattern.",
      },
    ],
    keyTakeaways: [
      "Decide early: archive change history as read-only, or migrate it as live TC Change Manager objects",
      "Item Master to TC Item mapping must account for Agile's change-driven revision model",
      "Run TC-ERP and legacy Agile-ERP integrations in parallel for one release cycle during cutover",
      "Budget more migration effort for live change-history migration than for archival",
    ],
    relatedLinks: [
      { label: "Data Extraction", href: "/solutions/data-extraction" },
      { label: "Custom Data Migration Tool", href: "/solutions/custom-data-migration-tool" },
      { label: "Teamcenter vs Agile PLM", href: "/compare/teamcenter-vs-agile-plm" },
    ],
    faq: [
      {
        q: "Should we migrate all historical Agile change orders to Teamcenter?",
        a: "Not always. We typically recommend live migration only for change orders affecting currently active (not obsolete) items, with older history archived as attached PDF/read-only records — this balances traceability needs against migration cost.",
      },
    ],
  },

  "enovia-to-teamcenter": {
    metaTitle: "Dassault ENOVIA to Teamcenter Migration Guide | Tattva PLM",
    metaDescription:
      "Migrating from Dassault ENOVIA/3DEXPERIENCE to Siemens Teamcenter. PLM Object mapping, CATIA-to-NX considerations, and workflow translation.",
    h1: "ENOVIA to Teamcenter Migration",
    tagline: "Transitioning from ENOVIA/3DEXPERIENCE to Teamcenter PLM.",
    body: [
      {
        heading: "Why organizations switch from ENOVIA",
        content:
          "Migrations from ENOVIA to Teamcenter most often follow a CAD strategy change (CATIA to NX) or a supply chain requirement — Tier 1 suppliers to automotive and aerospace OEMs are frequently required to align their PLM/CAD platform to the OEM's standard, and Teamcenter is the dominant standard among several major OEM programs.",
      },
      {
        heading: "PLM Object model mapping",
        content:
          "ENOVIA's V6/3DEXPERIENCE PLM Object model (with its Type/SubType hierarchy and Collaborative Spaces security model) maps to TC's Item Type hierarchy and BMIDE-defined ACLs, but the security model concepts don't align directly — ENOVIA's Collaborative Space-based access differs structurally from TC's revision rule and ACL-based access. This mapping requires dedicated design time, not a generic crosswalk template.",
      },
      {
        heading: "Handling CATIA-to-NX in parallel",
        content:
          "When the CAD platform also changes from CATIA to NX, native CATIA-to-NX geometry translation is unreliable for complex surfacing and requires engineering review of translated geometry — this is a CAD migration project that should be scoped, resourced, and timed independently of the PLM data migration, with the two synchronized at key milestones rather than treated as one combined cutover.",
      },
      {
        heading: "Phased migration by program",
        content:
          "Given the scale of most ENOVIA-to-TC migrations (typically large OEM or Tier 1 environments), a phased, program-by-program migration — migrating one active product program fully into TC while legacy programs remain in ENOVIA in read-only mode — reduces risk compared to a single big-bang cutover.",
      },
    ],
    keyTakeaways: [
      "ENOVIA-to-TC migrations are typically driven by OEM supply chain platform alignment requirements",
      "Collaborative Space security does not map directly to TC ACLs — design this explicitly",
      "If CAD is also changing (CATIA to NX), scope that as a separate project synchronized with PLM cutover",
      "Phased, program-by-program migration reduces risk for large environments",
    ],
    relatedLinks: [
      { label: "Migration & Transfer", href: "/solutions/migration-transfer" },
      { label: "Teamcenter vs ENOVIA", href: "/compare/teamcenter-vs-enovia" },
    ],
    faq: [
      {
        q: "Do we need to migrate CATIA files to NX as part of an ENOVIA to Teamcenter migration?",
        a: "No. Teamcenter natively supports CATIA through its multi-CAD gateways. Many organizations migrate the PLM layer to TC while keeping CATIA as the CAD authoring tool, deferring or skipping a CAD platform change entirely.",
      },
    ],
  },

  "aras-to-teamcenter": {
    metaTitle: "Aras Innovator to Teamcenter Migration Guide | Tattva PLM",
    metaDescription:
      "Migrating from Aras Innovator to Siemens Teamcenter. ItemType mapping, low-code workflow translation, and a structured cutover plan for growing manufacturers.",
    h1: "Aras Innovator to Teamcenter Migration",
    tagline: "Outgrowing Aras Innovator and moving up to Teamcenter at enterprise scale.",
    body: [
      {
        heading: "Why companies outgrow Aras",
        content:
          "Aras Innovator is frequently chosen by mid-market manufacturers for its low-code configurability and subscription model. Companies migrate to Teamcenter as they scale — when they need deeper manufacturing BOM (MPP) capability, native multi-CAD support across NX and other tools, or a more mature ecosystem of certified ERP/MES integrations than Aras's partner network provides at enterprise scale.",
      },
      {
        heading: "ItemType and relationship mapping",
        content:
          "Aras's heavily customized ItemType model (built through its low-code configuration layer) requires careful reverse-engineering before mapping to TC's BMIDE model — unlike a vanilla Aras deployment, most production Aras environments have years of incremental customization that isn't fully documented, so a configuration discovery pass is a required first step, not an optional one.",
      },
      {
        heading: "Workflow translation",
        content:
          "Aras workflows (built with its visual workflow designer) need to be re-authored as TC Workflow Designer process templates — there is no automated conversion tool, so this is a manual redesign exercise that's a good opportunity to simplify workflows that accumulated unnecessary complexity over time in Aras.",
      },
      {
        heading: "Data volume and migration tooling",
        content:
          "Aras-to-TC migrations are typically smaller in data volume than enterprise ERP-PLM migrations, which makes them a good candidate for a focused custom migration tool built specifically against your Aras configuration rather than a generic ETL platform — faster to build, easier to validate, and cheaper to run for a one-time cutover.",
      },
    ],
    keyTakeaways: [
      "A configuration discovery pass on your live Aras environment is required before mapping design",
      "Aras workflows must be manually redesigned in TC Workflow Designer — no automated conversion exists",
      "Aras-to-TC migrations are a good fit for a focused custom tool rather than a generic ETL platform",
      "Treat the migration as an opportunity to simplify workflows that grew complex in Aras over time",
    ],
    relatedLinks: [
      { label: "Custom Data Migration Tool", href: "/solutions/custom-data-migration-tool" },
      { label: "Teamcenter vs Aras Innovator", href: "/compare/teamcenter-vs-aras-innovator" },
    ],
    faq: [
      {
        q: "Is migrating from Aras to Teamcenter more or less complex than from Windchill?",
        a: "Typically less complex in data volume but more complex in configuration discovery — Aras environments are often heavily customized through low-code configuration that isn't formally documented, requiring more upfront reverse-engineering than a standard Windchill deployment.",
      },
    ],
  },

  "sharepoint-to-teamcenter": {
    metaTitle: "SharePoint to Teamcenter PLM Migration Guide | Tattva PLM",
    metaDescription:
      "Moving engineering documents from SharePoint to Siemens Teamcenter. Metadata reconstruction, version history handling, and governance setup for first-time PLM adopters.",
    h1: "SharePoint to Teamcenter Migration",
    tagline: "Moving engineering control from SharePoint document libraries into governed PLM.",
    body: [
      {
        heading: "The SharePoint-to-PLM gap",
        content:
          "SharePoint document libraries are not engineering data management systems — they lack revision-controlled BOM structure, CAD-aware check-in/check-out, and engineering change workflow. Organizations using SharePoint as a substitute PDM/PLM system are usually first-time formal PLM adopters, and the migration is really a data structuring exercise more than a system-to-system transfer.",
      },
      {
        heading: "Metadata reconstruction",
        content:
          "SharePoint metadata (columns, content types, and folder structure) rarely maps cleanly to engineering attributes — most SharePoint libraries have inconsistent or missing part numbers, revision labels embedded in filenames rather than structured fields, and no formal BOM relationships. Migration requires a metadata reconstruction pass: parsing filenames, cross-referencing with any existing spreadsheet BOMs, and assigning TC item numbers to previously unmanaged files.",
      },
      {
        heading: "Version history handling",
        content:
          "SharePoint version history is a flat list of file versions with no formal release status. During migration, we typically promote only the latest approved version of each document into TC as the released revision, with prior versions either archived as superseded TC revisions or excluded from migration based on engineering relevance — migrating every SharePoint version as a full TC revision usually creates unnecessary clutter.",
      },
      {
        heading: "Governance setup alongside migration",
        content:
          "Because this is usually a first PLM adoption, the migration project should be paired with governance setup — part numbering scheme, lifecycle states, and check-in/check-out discipline — defined before migration so files land in TC already organized to the new standard rather than replicating SharePoint's loose folder structure inside TC.",
      },
    ],
    keyTakeaways: [
      "This migration is primarily a data structuring exercise, not a system-to-system transfer",
      "Filename parsing and spreadsheet cross-referencing are usually required to reconstruct part numbers",
      "Promote only the latest approved file version per document; don't migrate every SharePoint version as a TC revision",
      "Define part numbering and lifecycle governance before migration so files land in TC pre-organized",
    ],
    relatedLinks: [
      { label: "Migration & Transfer", href: "/solutions/migration-transfer" },
      { label: "Greenfield PLM Implementation", href: "/topics/greenfield-plm-implementation" },
    ],
    faq: [
      {
        q: "Do we need to clean up our SharePoint data before migrating to Teamcenter?",
        a: "Some cleanup is unavoidable, but it doesn't have to happen before migration starts. We typically clean and structure data during the migration itself, using automated scripts to handle the bulk of consistent patterns and manual review only for genuine exceptions.",
      },
    ],
  },

  "file-vault-to-teamcenter": {
    metaTitle: "File Vault to Teamcenter PLM Migration Guide | Tattva PLM",
    metaDescription:
      "Migrating engineering files from a shared drive or basic vault into Siemens Teamcenter. Data profiling, deduplication, and structured load planning.",
    h1: "File Vault / Shared Drive to Teamcenter Migration",
    tagline: "Bringing order to CAD files scattered across network drives and basic vaults.",
    body: [
      {
        heading: "The starting state",
        content:
          "Many manufacturers run CAD on a shared network drive, a basic CAD vault (like SolidWorks PDM Standard or NX Manager without TC), or a mix of both across sites. There is typically no enforced part numbering, duplicate files with conflicting versions, and no formal BOM — just CAD assembly structure inferred from file references.",
      },
      {
        heading: "Data profiling and deduplication",
        content:
          "The first migration step is automated profiling: scanning the file vault for CAD assembly trees, identifying duplicate and near-duplicate files (same part, different filenames across sites or projects), and quantifying the scope of clean vs. problematic data. This profiling output directly drives the migration cost and timeline estimate — it's not safe to scope this migration without first running profiling.",
      },
      {
        heading: "Assembly structure inference",
        content:
          "Without a formal BOM, the engineering structure has to be inferred from CAD assembly references (which parts are used in which assemblies). Our migration tooling walks the native CAD assembly tree to reconstruct a structure, which engineers then validate and correct before the structure is loaded into TC as the EBOM.",
      },
      {
        heading: "Structured load and part numbering",
        content:
          "Once structure and deduplication are resolved, files are loaded into TC with newly assigned part numbers following the target numbering scheme — this is the point where unmanaged files become governed, revision-controlled TC items for the first time.",
      },
    ],
    keyTakeaways: [
      "Run automated profiling before estimating migration scope, cost, or timeline",
      "Deduplication across sites and projects is usually the largest hidden chunk of migration work",
      "Assembly structure must be inferred from CAD references when no formal BOM exists",
      "Files are assigned new part numbers as part of the load — they don't carry numbers forward from the vault",
    ],
    relatedLinks: [
      { label: "Data Extraction", href: "/solutions/data-extraction" },
      { label: "Greenfield PLM Implementation", href: "/topics/greenfield-plm-implementation" },
    ],
    faq: [
      {
        q: "How do you handle duplicate files found across different shared drive locations?",
        a: "Automated profiling flags likely duplicates by filename similarity, file hash, and geometry comparison where feasible. Each flagged group is reviewed by engineering to confirm which version is authoritative before only that version is loaded into TC.",
      },
    ],
  },

  "excel-boms-to-teamcenter": {
    metaTitle: "Excel BOMs to Teamcenter PLM Migration Guide | Tattva PLM",
    metaDescription:
      "Converting spreadsheet-based BOMs into governed Teamcenter product structures. Validation rules, part number reconciliation, and load automation.",
    h1: "Excel BOMs to Teamcenter Migration",
    tagline: "Turning spreadsheet bills of materials into governed, revision-controlled TC structures.",
    body: [
      {
        heading: "Why Excel BOMs are a migration risk, not just a format problem",
        content:
          "Spreadsheet BOMs accumulate inconsistencies invisible in normal use: duplicate part numbers with different descriptions, quantity formulas that don't match actual assembly counts, and version drift across copies maintained by different teams (engineering's copy vs. purchasing's copy vs. the one attached to last quarter's ECO). Migrating Excel BOMs means resolving these inconsistencies, not just importing rows.",
      },
      {
        heading: "Validation before load",
        content:
          "Our migration tooling runs each source BOM through a validation pass before any data touches TC: checking for duplicate part numbers with conflicting attributes, orphaned line items with no matching item master record, and circular references in multi-level assemblies. Validation failures are resolved with engineering before load, not discovered after.",
      },
      {
        heading: "Part number reconciliation",
        content:
          "When multiple spreadsheet BOMs reference the same physical part under slightly different part numbers or descriptions (a common pattern when BOMs are maintained independently per program), reconciliation maps these to a single TC item master record — this consolidation is usually the single highest-value outcome of the migration, beyond simply having the BOM in TC.",
      },
      {
        heading: "Load automation",
        content:
          "Once validated and reconciled, BOMs are loaded into TC Structure Manager through automated scripts that preserve multi-level assembly relationships, quantities, and any usage notes — manual re-entry of large BOMs is both slow and itself a source of new errors, so we avoid it wherever the source data quality allows automated load.",
      },
    ],
    keyTakeaways: [
      "Excel BOM migration is about resolving data inconsistency, not just format conversion",
      "Run validation before load — duplicate parts, orphaned lines, and circular references must be resolved first",
      "Part number reconciliation across multiple program BOMs is usually the highest-value outcome",
      "Automated load preserves assembly structure and avoids manual re-entry errors",
    ],
    relatedLinks: [
      { label: "BOM Management Best Practices", href: "/topics/bom-management-best-practices" },
      { label: "Data Extraction", href: "/solutions/data-extraction" },
    ],
    faq: [
      {
        q: "What if different departments have different versions of the same BOM in Excel?",
        a: "We treat this as a reconciliation problem to solve before migration, not after. Differences are reviewed with engineering to establish a single authoritative BOM, which then becomes the version loaded into TC — preventing the same conflict from simply moving into the new system.",
      },
    ],
  },

  "solidworks-pdm-to-teamcenter": {
    metaTitle: "SolidWorks PDM to Teamcenter Migration Guide | Tattva PLM",
    metaDescription:
      "Migrating from SolidWorks PDM (Standard or Professional) to Siemens Teamcenter. Vault structure mapping, file state translation, and CAD connector transition.",
    h1: "SolidWorks PDM to Teamcenter Migration",
    tagline: "Moving from SolidWorks PDM vaults to enterprise-grade Teamcenter PLM.",
    body: [
      {
        heading: "Why companies move up from SolidWorks PDM",
        content:
          "SolidWorks PDM (Standard and Professional) manages CAD files well but lacks Teamcenter's depth in manufacturing BOM, multi-CAD support, and enterprise ERP integration. Companies typically migrate when they outgrow single-CAD-vendor PDM — adding a second CAD tool, scaling past what PDM's flat vault structure supports, or requiring formal MBOM and change management beyond PDM's basic workflow.",
      },
      {
        heading: "Vault structure mapping",
        content:
          "SolidWorks PDM's folder-based vault structure and file state machine (e.g., In Work, Under Review, Released) map to TC's item-centric structure with BMIDE-defined lifecycle states, but the mental model shift — from folder/file-based to item/revision-based — affects how data is organized, not just where it lives. This is the part of the migration most likely to be underestimated.",
      },
      {
        heading: "CAD connector transition",
        content:
          "SolidWorks CAD files migrate to TC using the SolidWorks-TC integration, which manages check-in/check-out and reference resolution similarly to PDM but against the TC server rather than the PDM vault database. Existing SolidWorks assembly references resolve automatically during migration if the file structure is consistent — broken references are the most common defect found in this migration and need engineering review before go-live.",
      },
      {
        heading: "Workflow simplification opportunity",
        content:
          "PDM's basic linear workflow rarely matches the change management rigor that drives a move to TC in the first place. The migration project should include workflow design work — not just replicate PDM's simple review/release state machine inside TC's much more capable Change Manager.",
      },
    ],
    keyTakeaways: [
      "The shift from folder/file-based to item/revision-based data organization is the most underestimated part of this migration",
      "Broken CAD assembly references are the most common defect found — plan for engineering review before go-live",
      "Use the migration as an opportunity to design proper change management, not replicate PDM's basic workflow",
      "SolidWorks-TC CAD connector handles ongoing check-in/check-out post-migration",
    ],
    relatedLinks: [
      { label: "Custom Data Migration Tool", href: "/solutions/custom-data-migration-tool" },
      { label: "SolidWorks Integration", href: "/integrations/solidworks" },
    ],
    faq: [
      {
        q: "Can we keep using SolidWorks as our CAD tool after migrating to Teamcenter?",
        a: "Yes. Teamcenter's SolidWorks connector supports ongoing CAD authoring in SolidWorks with TC as the PLM system of record — you don't need to change CAD tools to gain TC's PLM capability.",
      },
    ],
  },

  "propel-to-teamcenter": {
    metaTitle: "Propel PLM to Teamcenter Migration Guide | Tattva PLM",
    metaDescription:
      "Migrating from Propel (Salesforce-native PLM) to Siemens Teamcenter. Object mapping, change record transfer, and enterprise PLM scale-up planning.",
    h1: "Propel PLM to Teamcenter Migration",
    tagline: "Scaling up from Propel's Salesforce-native PLM to enterprise Teamcenter.",
    body: [
      {
        heading: "Why companies scale up from Propel",
        content:
          "Propel is built on the Salesforce platform and is popular with fast-growing electronics and consumer hardware companies for its quick setup and CRM integration. Companies migrate to Teamcenter when they need deeper manufacturing BOM management, native multi-CAD support, or PLM capability that exceeds what a Salesforce-platform PLM can support at larger engineering team scale.",
      },
      {
        heading: "Object and field mapping",
        content:
          "Propel's Salesforce object model (Products, Change Requests, Change Orders built on custom Salesforce objects) requires field-by-field mapping to TC's Item/Item Revision model — because Propel's data model is built on customizable Salesforce objects, no two Propel implementations look identical, so this mapping is always a bespoke exercise.",
      },
      {
        heading: "Change record and approval history transfer",
        content:
          "Propel change records typically include Salesforce-native approval chains (via Salesforce's approval process engine). Migrating this history into TC Change Manager requires translating Salesforce approval steps into TC workflow task records — we typically migrate the final approval outcome and key dates as structured TC data, with full approval-step detail archived as attached documents.",
      },
      {
        heading: "Integration handoff",
        content:
          "If Propel was integrated with ERP or other systems via Salesforce platform connectors, those integrations need to be rebuilt against TC's SOA/ITK or REST APIs rather than ported — Salesforce-native integration patterns don't carry over to TC's integration architecture.",
      },
    ],
    keyTakeaways: [
      "Propel's data model is customized per-implementation — mapping is always bespoke, never templated",
      "Migrate final approval outcomes as structured data; archive full Salesforce approval-step detail as documents",
      "ERP and other integrations must be rebuilt against TC's API architecture, not ported from Salesforce connectors",
      "This migration usually accompanies a broader scale-up in engineering team size and product complexity",
    ],
    relatedLinks: [
      { label: "Custom Data Migration Tool", href: "/solutions/custom-data-migration-tool" },
      { label: "Migration & Transfer", href: "/solutions/migration-transfer" },
    ],
    faq: [
      {
        q: "How long does a Propel to Teamcenter migration take?",
        a: "Typically 10–16 weeks for a mid-size electronics or consumer hardware company, depending on how customized the Propel implementation is and how much change-history detail needs to be preserved versus archived.",
      },
    ],
  },

  "arena-to-teamcenter": {
    metaTitle: "Arena PLM to Teamcenter Migration Guide | Tattva PLM",
    metaDescription:
      "Migrating from Arena PLM to Siemens Teamcenter. Item and BOM mapping, change order history, and a scale-up migration plan for growing manufacturers.",
    h1: "Arena PLM to Teamcenter Migration",
    tagline: "Moving from cloud-native Arena PLM to enterprise Teamcenter as you scale.",
    body: [
      {
        heading: "Why companies move from Arena to Teamcenter",
        content:
          "Arena PLM is a strong fit for growing electronics and hardware startups needing fast time-to-value cloud PLM. As these companies scale into larger engineering organizations, add manufacturing sites, or require deeper MBOM and supplier collaboration capability, Teamcenter's manufacturing depth and ecosystem of certified ERP/MES integrations becomes the better fit.",
      },
      {
        heading: "Item and BOM structure mapping",
        content:
          "Arena's Item and BOM model is relatively close conceptually to TC's, which makes this migration more straightforward than migrations from heavily customized legacy systems. The main mapping work is around Arena's revision and lifecycle phase model translating to TC's release status and revision rule configuration.",
      },
      {
        heading: "Change order history",
        content:
          "Arena Change Orders (ECOs, ECRs) carry approval history and affected items lists that map reasonably well to TC Change Manager objects. We typically migrate the full change record as a live TC object rather than archiving, since Arena's relatively clean data model makes live migration cost-effective even for full history.",
      },
      {
        heading: "Supplier and quality data",
        content:
          "If Arena was used for supplier collaboration or quality data (AVL, PPAP tracking), this data needs a separate migration path into TC's Supplier Management and Quality Management modules — these aren't part of the core Item/BOM migration and are often missed in initial scoping.",
      },
    ],
    keyTakeaways: [
      "Arena's relatively clean data model makes this one of the more straightforward legacy PLM migrations",
      "Full change order history can often be migrated live rather than archived, given Arena's clean structure",
      "Supplier and quality data (AVL, PPAP) needs separate scoping — it's often missed in initial migration plans",
      "This migration typically accompanies scale-up into manufacturing depth Arena doesn't provide",
    ],
    relatedLinks: [
      { label: "Migration & Transfer", href: "/solutions/migration-transfer" },
      { label: "Custom Data Migration Tool", href: "/solutions/custom-data-migration-tool" },
    ],
    faq: [
      {
        q: "Is migrating from Arena to Teamcenter easier than from other PLM systems?",
        a: "Generally yes, in terms of data model alignment — Arena's Item/BOM structure maps more directly to TC than systems like Windchill or heavily customized Aras deployments. The complexity is usually in scope (supplier/quality data) rather than core data mapping.",
      },
    ],
  },

  "sap-plm-to-teamcenter": {
    metaTitle: "SAP PLM to Teamcenter Migration Guide | Tattva PLM",
    metaDescription:
      "Migrating from SAP PLM (DMS/cFolders) to Siemens Teamcenter while keeping SAP as the ERP system of record. Integration re-architecture and data mapping.",
    h1: "SAP PLM to Teamcenter Migration",
    tagline: "Moving engineering PLM out of SAP DMS/cFolders into Teamcenter, with SAP staying as ERP.",
    body: [
      {
        heading: "Why companies separate PLM from SAP",
        content:
          "Organizations that originally used SAP's Document Management System (DMS) and cFolders for basic engineering document control often find these modules insufficient for full PLM capability — no native CAD multi-tool support, limited BOM structuring for engineering use cases, and a UI not designed for engineering workflows. The migration moves engineering PLM to TC while keeping SAP as the ERP and master data system.",
      },
      {
        heading: "Data mapping from SAP DMS",
        content:
          "SAP DMS document info records (DIRs) and their linked originals map to TC datasets and items, but DMS's document-centric model (versus TC's item-centric model with documents as a relationship) requires restructuring data around items rather than documents during migration — this is a conceptual shift, not just a field mapping exercise.",
      },
      {
        heading: "Re-architecting the integration, not just retiring it",
        content:
          "Because SAP remains the ERP of record, the SAP-DMS link being replaced by SAP-TC integration is actually a re-architecture project in its own right — material master, BOM transfer, and change-driven ECO triggers need to flow from TC to SAP going forward, reversing or restructuring whatever integration pattern existed before.",
      },
      {
        heading: "Phased cutover by document type",
        content:
          "A phased migration — moving one document/item category at a time (e.g., drawings first, then specifications, then CAD models) — allows SAP-TC integration testing to validate incrementally rather than requiring full integration readiness before any data moves.",
      },
    ],
    keyTakeaways: [
      "This migration restructures data from document-centric to item-centric, not just field mapping",
      "SAP remains the ERP system of record — the integration must be re-architected, not just rebuilt",
      "Phased cutover by document/item category de-risks integration testing",
      "Material master and BOM transfer flow direction (TC to SAP) needs explicit confirmation before cutover",
    ],
    relatedLinks: [
      { label: "SAP Integration", href: "/solutions/teamcenter-sap-integration" },
      { label: "Migration & Transfer", href: "/solutions/migration-transfer" },
    ],
    faq: [
      {
        q: "Does this migration affect our existing SAP ERP processes?",
        a: "It shouldn't disrupt core ERP processes like production planning or procurement, but the data feeding those processes (material master, BOM) will originate from TC instead of SAP DMS going forward, so the integration validation must be thorough before legacy DMS processes are retired.",
      },
    ],
  },

  "oracle-agile-to-teamcenter": {
    metaTitle: "Oracle Agile Cloud PLM to Teamcenter Migration | Tattva PLM",
    metaDescription:
      "Migrating from Oracle Agile Cloud PLM to Siemens Teamcenter. Cloud data extraction, item and quality record mapping, and integration cutover.",
    h1: "Oracle Agile Cloud PLM to Teamcenter Migration",
    tagline: "Moving from Oracle's cloud Agile PLM offering to Teamcenter.",
    body: [
      {
        heading: "Distinct from on-premise Agile migrations",
        content:
          "Oracle Agile Cloud PLM (Oracle's SaaS-delivered Agile offering) has a different extraction path than on-premise Agile — data access is via Oracle's cloud APIs rather than direct database access, which changes the technical approach to extraction even though the underlying data model is similar to on-premise Agile.",
      },
      {
        heading: "API-based extraction",
        content:
          "Our migration tooling extracts item master, BOM, and change record data from Agile Cloud via its REST API, handling pagination and rate limits appropriately for the data volumes involved — this extraction layer is purpose-built per engagement since Oracle's cloud API behavior and limits are specific to the customer's Agile Cloud tenant configuration.",
      },
      {
        heading: "Quality record migration",
        content:
          "Organizations using Agile Cloud's Product Quality Management capability need a dedicated migration path into TC's Quality Management module for NCMR, CAPA, and audit records — quality data has its own retention and traceability requirements that should be validated against your regulatory obligations during migration planning, not after.",
      },
      {
        heading: "Cutover and parallel run",
        content:
          "Given Agile Cloud's subscription model, the cutover timeline should align with your Oracle contract renewal date where possible, with a parallel run period (both systems live, TC as the system of record) bridging the gap to avoid double-paying for overlapping subscription periods longer than necessary.",
      },
    ],
    keyTakeaways: [
      "Agile Cloud requires API-based extraction, not direct database access like on-premise Agile",
      "Quality records (NCMR, CAPA) need a dedicated migration path with regulatory retention requirements validated upfront",
      "Align cutover timing with your Oracle subscription renewal date to avoid overlapping cost",
      "Extraction tooling must be built against your specific Agile Cloud tenant's API behavior and limits",
    ],
    relatedLinks: [
      { label: "Data Extraction", href: "/solutions/data-extraction" },
      { label: "Custom Data Migration Tool", href: "/solutions/custom-data-migration-tool" },
    ],
    faq: [
      {
        q: "Can we extract all our data from Agile Cloud before our subscription ends?",
        a: "Yes, but plan the extraction window carefully — large quality and change history datasets pulled via API can take longer than expected due to rate limits. We recommend starting extraction at least 60–90 days before any planned subscription end date.",
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = guides[slug];
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `${SITE_URL}/migrate-from/${slug}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/migrate-from/${slug}`,
    },
  };
}

export default async function MigrationGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = guides[slug];
  if (!data) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Migrate From", item: `${SITE_URL}/migrate-from` },
      { "@type": "ListItem", position: 3, name: data.h1, item: `${SITE_URL}/migrate-from/${slug}` },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <nav className="text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/migrate-from" className="hover:text-white">Migrate From</Link>
            <span className="mx-2">/</span>
            <span>{data.h1}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{data.h1}</h1>
          <p className="text-xl text-white/80">{data.tagline}</p>
        </div>
      </section>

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

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Related Resources</h2>
          <div className="flex flex-wrap gap-4">
            {data.relatedLinks.map((r, i) => (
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

      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Planning a PLM migration?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Talk to a migration specialist about your source system and data scope.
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
