import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

type SolutionData = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  problemHeading: string;
  problemBody: string;
  deliverables: { heading: string; items: string[] };
  benefits: { icon: string; title: string; body: string }[];
  faq: { q: string; a: string }[];
};

const solutions: Record<string, SolutionData> = {
  "teamcenter-sap-integration": {
    metaTitle: "Teamcenter SAP Integration Services | Tattva PLM",
    metaDescription: "Connect Siemens Teamcenter PLM with SAP ERP using bidirectional integration. EBOM-to-MBOM sync, ECO handoff, and BOM transfer — delivered by Teamcenter specialists.",
    h1: "Teamcenter SAP Integration",
    tagline: "Eliminate the PLM–ERP handoff bottleneck.",
    intro: "Engineering change orders that stall at the PLM–ERP boundary. BOM structures that require manual re-entry in SAP. These are solvable engineering problems — not facts of life. We build robust, bidirectional Teamcenter–SAP integrations that keep your EBOM and MBOM synchronized without manual rework.",
    problemHeading: "The PLM–ERP gap costs more than you think",
    problemBody: "Most manufacturers run Teamcenter and SAP in parallel silos. Engineers release a change in TC; someone exports it, reformats it, and re-enters it in SAP. Each handoff introduces error and delay. When a BOM discrepancy makes it to the shop floor — or worse, to a customer — the rework cost dwarfs any integration investment.",
    deliverables: {
      heading: "What we build",
      items: [
        "EBOM-to-MBOM sync — engineering to manufacturing BOM transfer with variant support",
        "Material master sync — item attributes from TC to SAP MM module",
        "ECO/ECR handoff — engineering change orders pushed into SAP change management",
        "Document sync — CAD drawings and specs linked to SAP DMS",
        "Classification sync — TC classification attributes mapped to SAP object classes",
        "Bidirectional status updates — SAP production statuses reflected back in TC",
        "Error handling, retry queues, and integration monitoring dashboard",
      ],
    },
    benefits: [
      { icon: "⚡", title: "Faster time-to-production", body: "Eliminating manual BOM handoffs typically cuts engineering-to-manufacturing lead time by 30–50% for change orders." },
      { icon: "✅", title: "Single source of truth", body: "Engineers see Teamcenter as authoritative; operations sees SAP as authoritative — integration keeps both synchronized automatically." },
      { icon: "🔁", title: "Bidirectional — not one-way", body: "Production feedback, SAP costing data, and manufacturing routing changes flow back into Teamcenter without manual intervention." },
      { icon: "🛡️", title: "Change-process compliant", body: "Every integration step respects your existing TC workflow states and SAP change management controls — no bypass of approval gates." },
    ],
    faq: [
      { q: "Which SAP modules does Tattva PLM integrate with Teamcenter?", a: "We integrate with SAP PP, MM, DMS, PM, and PS. The most common scope is MM + PP for BOM and material sync." },
      { q: "Do you use standard Siemens integration tools or custom APIs?", a: "We evaluate both. Siemens offers SAP Integration Framework for standard scenarios. For complex workflows we build ITK/SOA-based custom integrations." },
      { q: "How long does a Teamcenter–SAP integration project take?", a: "A standard EBOM-to-MBOM sync with material master transfer typically takes 12–16 weeks. More complex bidirectional integrations can take 20–28 weeks." },
    ],
  },

  "teamcenter-catia-nx-integration": {
    metaTitle: "Teamcenter CAD Integration — NX, CATIA & Creo | Tattva PLM",
    metaDescription: "Configure and fix Teamcenter CAD integrations for NX, CATIA V5/V6/3DX, Creo, and SolidWorks. CAD connector setup, structure sync, and lifecycle management specialists.",
    h1: "Teamcenter CAD Integration",
    tagline: "NX, CATIA, Creo, and SolidWorks — connected properly.",
    intro: "CAD data is only as useful as the PLM system managing it. A misconfigured CATIA V5 integration means designers bypass Teamcenter entirely and manage files on shared drives. A broken NX-TC connector means BOM and structure data go out of sync the moment a design revision happens. We configure and fix CAD integrations that stay reliable.",
    problemHeading: "A broken CAD connector kills PLM adoption",
    problemBody: "CAD integrations are where most Teamcenter implementations first go wrong. A slow check-in UI, a confusing vault structure, or an unreliable BOM-sync leads designers to abandon the integration within weeks. Once users go off-system, no process enforcement can bring them back. Getting the CAD layer right is foundational.",
    deliverables: {
      heading: "CAD connectors we configure and support",
      items: [
        "NX–Teamcenter Integration (NX Manager) — full lifecycle management, embedded TC UI in NX",
        "CATIA V5/V6 Integration — vault configuration, BOM sync, Part Family handling",
        "3DEXPERIENCE–Teamcenter Gateway — cross-tool data exchange for mixed environments",
        "Creo–Teamcenter Integration — PTC Creo connector setup and workspace configuration",
        "SolidWorks integration via Teamcenter Connector for SolidWorks",
        "Multi-CAD BOM harmonization — managing mixed CATIA/NX structures in a single BOM",
        "Visualization setup — JT generation, Lifecycle Viewer, 2D/3D markup configuration",
      ],
    },
    benefits: [
      { icon: "🎯", title: "Adoption through usability", body: "A well-configured connector with fast check-in, clear workspace structure, and reliable BOM sync makes TC the path of least resistance for designers." },
      { icon: "📐", title: "Accurate BOM from CAD structure", body: "CAD assembly structure drives the engineering BOM automatically — no manual re-entry, no structure drift between design and PLM." },
      { icon: "🔍", title: "Full revision control", body: "Every CAD file version is managed in Teamcenter with full revision history, owner, and release status — auditable and searchable." },
      { icon: "⚙️", title: "Multi-CAD environments", body: "We handle mixed CATIA + NX environments — common in aerospace and automotive — with cross-tool structure references and visualization." },
    ],
    faq: [
      { q: "Our CATIA V5 integration is installed but working poorly — can you fix it without starting over?", a: "Yes. We audit your current configuration — vault structure, workspace settings, BOM sync rules, performance — and fix the specific issues rather than reinstalling from scratch." },
      { q: "We use both NX and CATIA. Can Teamcenter manage both?", a: "Yes, this is a common scenario in automotive Tier 1 suppliers. Teamcenter manages both natively, with cross-tool BOM linking." },
      { q: "Does JT generation need a separate server?", a: "For large volumes, yes — a dedicated JT translation server (Dispatcher) is recommended. For smaller deployments, client-side JT generation is sufficient." },
    ],
  },

  "bmide-customization": {
    metaTitle: "Teamcenter BMIDE Customization Services | Tattva PLM",
    metaDescription: "Custom Teamcenter BMIDE data model development: types, properties, LOVs, forms, and business rules. Senior ITK/SOA developers with 5+ years of hands-on BMIDE experience.",
    h1: "Teamcenter BMIDE Customization",
    tagline: "Extend Teamcenter's data model to fit your engineering processes.",
    intro: "Out-of-the-box Teamcenter types rarely match how your organization classifies engineering data. Custom BMIDE work — done by engineers who understand both PLM architecture and manufacturing processes — is what makes Teamcenter actually reflect your product structure, not just a generic PDM schema.",
    problemHeading: "Generic data models create workarounds that multiply",
    problemBody: "When the BMIDE data model doesn't match the real engineering workflow, users create workarounds: stuffing data into wrong fields, using free-text notes instead of structured attributes, or bypassing Teamcenter entirely. Each workaround compounds. Three years into a deployment, you have a data model no one fully understands and clean-up costs that exceed the original implementation.",
    deliverables: {
      heading: "BMIDE development scope",
      items: [
        "Custom type hierarchy — Item, ItemRevision, Dataset, and Form type design",
        "Property definition — string, date, integer, reference, and typed-reference properties",
        "List of Values (LOVs) — static, dynamic, and hierarchical LOV configuration",
        "Custom forms — Form type design with layout, grouping, and conditional visibility",
        "Business rules — property rules, naming rules, and revision rules",
        "Deep copy rules — controlling what copies when Items are revised or copied",
        "Relation types — custom relationships between BMIDE types",
        "Compound properties and GRM rules for BOM structure control",
        "Upgrade-safe customization — isolating customizations from TC base type changes",
      ],
    },
    benefits: [
      { icon: "🏗️", title: "Structured data, not free text", body: "Custom types and properties replace free-text notes with structured, searchable, reportable engineering attributes." },
      { icon: "🔒", title: "Business rules enforced at the data layer", body: "Naming conventions, property requirements, and workflow pre-conditions enforced in BMIDE — not just in UI, where they can be bypassed." },
      { icon: "📊", title: "Reportable and auditable", body: "Structured custom properties enable TC Reports, Business Intelligence, and downstream SAP/ERP field mapping that free-text data cannot support." },
      { icon: "⬆️", title: "Upgrade-compatible", body: "We isolate custom types in a separate business modeler template — following Siemens guidelines — so TC upgrades don't break your customizations." },
    ],
    faq: [
      { q: "How long does a BMIDE customization project take?", a: "A focused customization (5–15 custom types with properties, LOVs, and forms) typically takes 4–8 weeks. Larger data model redesigns can take 12–20 weeks." },
      { q: "Can BMIDE customizations survive a Teamcenter version upgrade?", a: "Yes, if structured correctly. We follow Siemens best practices for template isolation and test customizations against the target TC version before upgrade." },
      { q: "We have custom BMIDE types that have grown messy over years. Can you help clean them up?", a: "Yes — BMIDE audits and refactoring are a significant part of our work. We document the current-state data model and migrate to a cleaned-up structure with minimal disruption." },
    ],
  },

  "active-workspace-customization": {
    metaTitle: "Teamcenter Active Workspace (AWC) Customization | Tattva PLM",
    metaDescription: "Customize Siemens Teamcenter Active Workspace UI — custom panels, commands, page layouts, and role-based views. AWC Angular extension development by TC specialists.",
    h1: "Teamcenter Active Workspace Customization",
    tagline: "Make AWC work the way your engineers actually work.",
    intro: "Active Workspace is the modern face of Teamcenter — but its out-of-the-box configuration suits no organization exactly. Role-based panels, custom commands in the toolbar, tailored BOM views, and workflow task UIs are what transform AWC from a generic browser into a tool your engineers choose to use.",
    problemHeading: "Generic AWC drives users back to the fat client",
    problemBody: "Organizations that deploy AWC without customization often see engineers continuing to use the older Rich Application Client (RAC). The reason is almost always usability: too many clicks to reach common tasks, panels that show irrelevant data, missing custom commands, and BOM views that don't match how the team thinks about product structure.",
    deliverables: {
      heading: "AWC customization scope",
      items: [
        "Custom command contributions — toolbar commands, context menu actions, action sets",
        "Custom panels and sub-panels — property panels, related object panels, task UIs",
        "Page layout configuration — custom locations, tabs, and placement rules",
        "Role-based and location-based views — different panels for different user roles",
        "Custom BOM table columns — additional columns, cell renderers, conditional formatting",
        "Workflow task UI — custom task panels with conditional fields and validation",
        "Custom search filters and saved search templates",
        "Declarative UI configuration — using kit.json and module.json for upgrade-safe extensions",
        "Angular component development for complex custom UI requirements",
      ],
    },
    benefits: [
      { icon: "🚀", title: "Faster task completion", body: "Role-specific panels and one-click commands eliminate the navigation paths that drive engineers back to shared drives." },
      { icon: "👁️", title: "Right data in the right context", body: "Context-sensitive panels show exactly the properties and related objects relevant to the current task — nothing more, nothing less." },
      { icon: "📱", title: "Browser-native access", body: "AWC works in any browser — enabling shop-floor tablets, remote engineers, and supplier portals without a fat client installation." },
      { icon: "⬆️", title: "Declarative-first, upgrade-safe", body: "We use AWC's declarative configuration model (kit.json/module.json) wherever possible, keeping customizations maintainable through TC upgrades." },
    ],
    faq: [
      { q: "What version of Active Workspace do you support?", a: "We have experience with AWC 5.x and 6.x (corresponding to TC13–TC14), following current declarative UI patterns." },
      { q: "Can AWC customizations break during a Teamcenter upgrade?", a: "Declarative customizations using supported extension points are stable across minor versions. We audit existing customizations for upgrade risk before recommending an approach." },
      { q: "We need a supplier portal on AWC — is that possible?", a: "Yes. AWC supports external users through Teamcenter's role and access control framework with supplier-specific restricted views." },
    ],
  },

  "teamcenter-migration": {
    metaTitle: "Teamcenter Migration from Windchill or ENOVIA | Tattva PLM",
    metaDescription: "Migrate your PLM data to Siemens Teamcenter from Windchill, ENOVIA, shared drives, or legacy PDM systems. Zero data loss. Structured migration methodology from TC specialists.",
    h1: "Teamcenter Migration Services",
    tagline: "Move your engineering data into Teamcenter — without losing history.",
    intro: "PLM migrations are complex by nature: every legacy system has its own data model, and the mapping to Teamcenter's type hierarchy is never trivial. We've migrated engineering data from Windchill, ENOVIA, Agile PLM, SmarTeam, and shared drive environments — with full revision history, CAD file associations, and document metadata intact.",
    problemHeading: "Migration failures create costly data debt",
    problemBody: "Failed or rushed PLM migrations leave organizations with two problems at once: a new Teamcenter installation with incomplete or wrong data, and a legacy system they cannot decommission. The safe path is a structured migration with data profiling, mapping validation, pilot migration runs, and sign-off before cutover.",
    deliverables: {
      heading: "Migration methodology",
      items: [
        "Source system data profiling — audit of data volumes, types, revision history, and anomalies",
        "Migration mapping specification — field-by-field mapping from legacy model to TC types/properties",
        "Custom extraction scripts — source system data extraction via APIs or direct DB query",
        "Data cleansing — deduplication, normalization, and correction before migration",
        "TC bulk loader / PLMXML import — structured import of Items, Revisions, Datasets, and BOMs",
        "CAD file migration — associating legacy CAD files to migrated Teamcenter Items",
        "Pilot migration + delta runs — test migrations before cutover to validate mapping",
        "Cutover plan — freeze period, final delta, validation checklist, and rollback plan",
        "Post-migration verification — data integrity checks, BOM structure validation, CAD file resolution",
      ],
    },
    benefits: [
      { icon: "📦", title: "Full history preserved", body: "Revision history, creation dates, owners, and release status are migrated — not just the current revision." },
      { icon: "🔗", title: "CAD associations intact", body: "Legacy CAD files are linked to their migrated Teamcenter Items — engineers can open legacy designs directly from TC without file hunting." },
      { icon: "🧹", title: "Data cleansed before import", body: "Migration is the right moment to fix legacy data problems. We profile, deduplicate, and normalize data before it enters TC — not after." },
      { icon: "⏱️", title: "Zero-surprise cutover", body: "Multiple pilot migrations before cutover mean the final move is a known, validated process — not an experiment." },
    ],
    faq: [
      { q: "Can you migrate from Windchill to Teamcenter?", a: "Yes. Windchill-to-Teamcenter is one of the most common migration paths we handle, covering Parts, Documents, BOMs, and CAD files." },
      { q: "How long does a PLM migration project take?", a: "A mid-sized migration (50,000–200,000 Items with CAD files) typically takes 16–24 weeks from data profiling to post-cutover verification." },
      { q: "Can we run TC and the legacy system in parallel during migration?", a: "Yes, and we recommend it. We plan a parallel period of 4–8 weeks where both systems are active before final decommission." },
    ],
  },

  "teamcenter-workflow-customization": {
    metaTitle: "Teamcenter Workflow Customization Services | Tattva PLM",
    metaDescription: "Custom Teamcenter workflow handlers, route agents, and task notifications. Automate engineering approval processes with ITK/SOA workflow customization by TC specialists.",
    h1: "Teamcenter Workflow Customization",
    tagline: "Automate engineering approvals without workarounds.",
    intro: "Teamcenter's workflow engine is powerful — but its out-of-the-box tasks rarely match real engineering approval processes. Custom workflow handlers, conditional routing based on item attributes, and automated task notifications transform TC workflows from manual to genuinely automated approval chains that match your organization's sign-off requirements.",
    problemHeading: "Off-the-shelf workflows create manual overhead",
    problemBody: "Generic TC workflows require users to manually assign tasks, select recipients, and trigger notifications. In a 50-person engineering team processing 100 change orders per month, that manual overhead accumulates into days of lost productivity. Worse, approvals that should route to different teams based on change impact get sent to the same generic list — leading to bottlenecks and missed reviews.",
    deliverables: {
      heading: "Workflow customization scope",
      items: [
        "Custom workflow process templates — multi-level, conditional approval chains",
        "ITK workflow handler development — custom pre/post-action handlers in C++",
        "SOA workflow services — Java/C++ action and rule handlers",
        "Attribute-based routing — conditional task assignment based on item properties",
        "Email notification customization — tailored notifications with deep links and data",
        "Quorum and delegation rules — configurable approval logic for multi-approver tasks",
        "Workflow reporting — status dashboards and bottleneck identification",
      ],
    },
    benefits: [
      { icon: "⚡", title: "Zero manual task assignment", body: "Conditional routing assigns tasks automatically based on item attributes — no process manager needed to decide who reviews what." },
      { icon: "📬", title: "Actionable notifications", body: "Email notifications include the change summary, affected items, and a direct link to the approval task — reducing the roundtrip time per approval." },
      { icon: "📊", title: "Visible bottlenecks", body: "Workflow reporting shows where approvals stall — by person, team, or task type — so you can address capacity problems before they become blockers." },
      { icon: "🔄", title: "Escalation rules", body: "Overdue tasks automatically escalate to managers after a configurable period — no change order sits pending indefinitely." },
    ],
    faq: [
      { q: "Can TC workflows enforce signing authority limits (e.g., only engineers above Grade 5 can approve)?", a: "Yes. Workflow handlers can check user attributes, group membership, and role assignments before allowing task completion. We implement signing authority matrices as workflow pre-conditions." },
      { q: "Can we integrate TC workflow notifications with Microsoft Teams or Slack?", a: "Yes. We build webhook-based notification handlers that push TC workflow events to Teams or Slack channels, including task links and change summaries." },
    ],
  },

  "teamcenter-oracle-integration": {
    metaTitle: "Teamcenter Oracle ERP Integration Services | Tattva PLM",
    metaDescription: "Connect Siemens Teamcenter PLM with Oracle EBS or Oracle Cloud ERP. BOM transfer, item master sync, ECO handoff, and document management integration specialists.",
    h1: "Teamcenter Oracle ERP Integration",
    tagline: "PLM-to-Oracle BOM transfer without the manual handoff.",
    intro: "Manufacturers running Oracle EBS or Oracle Cloud ERP alongside Teamcenter face the same PLM-ERP gap as SAP shops — engineering data released in TC must somehow reach Oracle for manufacturing planning and procurement. We build structured integrations that transfer engineering BOMs, item masters, and engineering change orders from Teamcenter to Oracle without manual re-entry.",
    problemHeading: "Oracle ERP and Teamcenter don't talk without integration",
    problemBody: "Oracle's Item Master and BOM modules hold the manufacturing view of the product. Teamcenter holds the engineering view. Without integration, these two views drift apart with every engineering change. The result is production orders built to wrong BOMs, procurement buying obsolete parts, and reconciliation meetings that consume more time than the integration would have cost.",
    deliverables: {
      heading: "Integration deliverables",
      items: [
        "Item master sync — Teamcenter part attributes to Oracle Item Master (INV/ENG)",
        "Engineering BOM to Oracle BOM — EBOM structure mapped to Oracle Bill of Materials",
        "ECO transfer — Teamcenter engineering change orders to Oracle Engineering Change Orders",
        "Document attachments — CAD drawings and specs linked to Oracle items via DMS",
        "Unit of measure and classification mapping — TC UOM to Oracle UOM reconciliation",
        "Change event triggers — ECO release in TC automatically initiates Oracle ECO",
        "Integration error handling and reconciliation reporting",
      ],
    },
    benefits: [
      { icon: "🔗", title: "Engineering and ERP in sync", body: "Oracle Item Master reflects the current released state of Teamcenter — no lag, no manual refresh cycle." },
      { icon: "📋", title: "ECO-driven updates", body: "Engineering changes flow through to Oracle ECO automatically on release — Oracle engineers work from TC-originated change data, not spreadsheet exports." },
      { icon: "⚙️", title: "Supports Oracle EBS and Cloud", body: "We integrate with both Oracle E-Business Suite (12.x) and Oracle Cloud ERP, using the appropriate API layer for each." },
      { icon: "🛡️", title: "Release-gated transfer", body: "Integration only fires on TC workflow release events — preliminary and in-work items never pollute Oracle." },
    ],
    faq: [
      { q: "Do you support Oracle Cloud ERP (Fusion) or just Oracle EBS?", a: "We support both Oracle E-Business Suite (R12.x) via open interfaces and Oracle Cloud ERP via REST APIs. The integration architecture differs slightly between the two, but both are supported." },
      { q: "What Oracle modules are in scope?", a: "The typical scope includes Oracle Inventory (INV), Bill of Materials (BOM), Engineering Change Orders (ENG), and Purchasing (PO) for approved supplier list sync. We scope based on your specific Oracle configuration." },
    ],
  },

  "teamcenter-mes-integration": {
    metaTitle: "Teamcenter MES Integration — Opcenter & Shop Floor | Tattva PLM",
    metaDescription: "Integrate Siemens Teamcenter PLM with MES systems including Siemens Opcenter, DELMIA, FactoryTalk, and Ignition. Process plan and work instruction delivery specialists.",
    h1: "Teamcenter MES Integration",
    tagline: "Connect engineering design to shop-floor execution.",
    intro: "The gap between Teamcenter's manufacturing process plans and the MES system running the shop floor is where data fidelity goes to die. Process plans defined in Teamcenter Manufacturing Process Planner (MPP) need to reach the MES as structured work instructions — not as PDFs or manual re-entry. We build the integration layer that connects TC to Opcenter, FactoryTalk, Ignition, or your MES of choice.",
    problemHeading: "Shop floor runs on outdated process plans",
    problemBody: "When process plans in Teamcenter are manually re-entered into the MES, two things happen: the re-entry introduces errors, and the MES falls behind the current revision. Shop-floor operators work to process revision 3 when engineering is on revision 7. This gap causes non-conformances, rework, and customer escapes that trace back to a broken TC-to-MES information path.",
    deliverables: {
      heading: "MES integration scope",
      items: [
        "Process plan transfer — Teamcenter MPP process plans to MES work orders",
        "BOM-to-MES mapping — engineering and manufacturing BOM to MES component requirements",
        "Work instruction delivery — TC documents and 3D visuals to MES work instructions",
        "Engineering change notification — ECO release triggers MES plan update",
        "Quality data feedback — MES non-conformance and inspection results back to TC",
        "Serial/lot tracking — MES production data linked to TC As-Built BOM records",
        "Supports Opcenter, DELMIA, FactoryTalk, Ignition, and custom MES platforms",
      ],
    },
    benefits: [
      { icon: "🏭", title: "Shop floor runs to current revision", body: "Process plan changes in TC automatically propagate to the MES on release — operators always work to the latest approved plan." },
      { icon: "📄", title: "Structured work instructions", body: "Work instructions delivered from TC include 3D views, torque specs, and assembly sequences — not just text descriptions." },
      { icon: "🔄", title: "Quality data flows back", body: "Non-conformance records from MES link to the TC Item and revision that caused them — engineering sees real production feedback in PLM." },
      { icon: "📍", title: "As-Built traceability", body: "Serial numbers and lot numbers from MES are recorded against the TC As-Built BOM — full traceability from design to manufactured unit." },
    ],
    faq: [
      { q: "We use Siemens Opcenter — is this a native integration?", a: "Siemens provides native integration capabilities between Teamcenter and Opcenter through the Manufacturing Data Exchange (MDE) layer. We configure and customize this integration to match your process plan structure and work order format." },
      { q: "Our MES is a custom legacy system — can you still integrate it with Teamcenter?", a: "Yes. For non-standard MES platforms, we build a custom integration layer using TC ITK/SOA services on the PLM side and the MES's available API (REST, SOAP, DB, or file-based) on the other. We have experience with custom MES integrations in automotive and industrial equipment." },
    ],
  },

  "teamcenter-change-management": {
    metaTitle: "Teamcenter Change Management — ECR/ECO Setup | Tattva PLM",
    metaDescription: "Configure Teamcenter ECR/ECO/ECN change management processes. Impact analysis, multi-department routing, dispositions, and change effectiveness tracking specialists.",
    h1: "Teamcenter Change Management",
    tagline: "Engineering change processes that actually get followed.",
    intro: "Engineering change management is the single most visible PLM process — and the one that most organizations get wrong. A TC change process that takes 3 weeks and requires 12 approval steps will be bypassed. A process that's too loose will produce un-tracked changes that compromise product integrity. We configure ECR/ECO processes that balance rigor with speed.",
    problemHeading: "Bad change processes are worse than no process",
    problemBody: "Most PLM failures trace back to change management. Either the process is too burdensome (so engineers email changes instead), or it's too loose (so changes are approved without proper impact assessment). Teamcenter's change management modules can support either extreme — and only a thoughtful configuration produces a process engineers actually follow.",
    deliverables: {
      heading: "Change management configuration",
      items: [
        "ECR/ECO/ECN type configuration — problem report, change request, change notice workflow",
        "Impact analysis setup — affected items, where-used traversal, BOM impact display",
        "Workflow routing — tiered approval based on change classification and cost impact",
        "Disposition management — accept, reject, supersede, and incorporate dispositions",
        "Change effectivity — serial, lot, and date effectivity on change implementation",
        "Change propagation — EBOM-to-MBOM change linkage and traceability",
        "Change metrics reporting — cycle time, open ECOs, overdue reviews, by responsible engineer",
      ],
    },
    benefits: [
      { icon: "🔍", title: "Automatic impact analysis", body: "Where-used traversal shows every assembly and document affected by a part change — no manual impact assessment spreadsheets." },
      { icon: "⚡", title: "Tiered approval speed", body: "Low-risk changes route to a single approver; high-risk changes trigger multi-department review — all configured automatically based on change attributes." },
      { icon: "📈", title: "Change metrics visibility", body: "Engineering managers see ECO cycle time, backlog, and overdue reviews in real time — bottlenecks are visible before they become escapes." },
      { icon: "🔗", title: "Full change traceability", body: "Every released item revision links to the ECO that released it — full audit trail from problem report to released part." },
    ],
    faq: [
      { q: "Can we have different ECO processes for different product lines?", a: "Yes. Teamcenter supports multiple change process templates. You can configure separate ECR/ECO workflows for different product families, with different approval chains and classification rules." },
      { q: "How do we handle emergency changes that need to bypass the normal process?", a: "We configure a fast-track ECO type with a shorter approval chain — typically a single authorized approver — and mandatory retrospective review. The fast-track route is available by classification, not by user choice." },
    ],
  },

  "teamcenter-classification": {
    metaTitle: "Teamcenter Classification & Parts Library | Tattva PLM",
    metaDescription: "Configure Teamcenter Classification (formerly Teamcenter Classification) for part standardization, reuse, and supplier catalog management. Reduce part proliferation specialists.",
    h1: "Teamcenter Classification",
    tagline: "Find existing parts before creating new ones.",
    intro: "Part proliferation is one of the most expensive problems in manufacturing engineering. When engineers can't find existing parts, they create new ones — multiplying supplier qualifications, tooling, and inventory complexity. Teamcenter Classification (TC Class) creates a structured, searchable library of standard parts and assemblies that makes reuse the default behavior.",
    problemHeading: "Your engineers are re-inventing parts they already have",
    problemBody: "A typical mid-size manufacturer has 20–40% duplicate parts in their PDM system — parts that are functionally identical but have different part numbers because engineers couldn't find the existing part. Each duplicate part adds a supplier qualification, a drawing, a manufacturing route, and stocking cost. TC Classification solves this at the source.",
    deliverables: {
      heading: "Classification configuration scope",
      items: [
        "Classification hierarchy design — class structure, superclasses, and class attributes",
        "Attribute definition — typed attributes, units of measure, and value ranges per class",
        "LOV population — enumerated values for classification attributes",
        "Part search configuration — parametric search and attribute filtering in AWC",
        "Supplier catalog import — mapping external catalog data to TC classification",
        "Classification workflow — review and approval before library publication",
        "Preferred parts designation and lifecycle management (active, obsolete, restricted)",
      ],
    },
    benefits: [
      { icon: "♻️", title: "Measurable part reuse", body: "Engineers search classification before creating — organizations implementing TC Class typically see 15–25% reduction in new part creation within 12 months." },
      { icon: "🔎", title: "Parametric search", body: "Engineers search by functional attribute (bearing diameter, pressure rating, material grade) — not by part number they don't know." },
      { icon: "📦", title: "Supplier catalog integration", body: "Approved supplier catalog items live in TC Classification — engineers pick from approved items, not from supplier websites." },
      { icon: "📉", title: "Inventory cost reduction", body: "Fewer unique part numbers means fewer stocking units, lower minimum order quantities, and simpler supplier contracts." },
    ],
    faq: [
      { q: "How long does it take to build a classification hierarchy for a manufacturer?", a: "A well-scoped classification hierarchy for a mid-size manufacturer (5,000–20,000 active parts) typically takes 8–14 weeks to design, configure, populate, and validate — including stakeholder review of class and attribute definitions." },
      { q: "Can we import our existing Excel-based parts library into TC Classification?", a: "Yes. We build import scripts that map Excel or CSV part data to TC Classification attributes, validate against defined value ranges, and create the TC Class objects. Data cleansing is typically required before import." },
    ],
  },

  "teamcenter-document-management": {
    metaTitle: "Teamcenter Document Management & Drawing Control | Tattva PLM",
    metaDescription: "Configure Teamcenter document management — dataset types, markup, controlled release workflows, and drawing revision control. Document lifecycle management specialists.",
    h1: "Teamcenter Document Management",
    tagline: "Controlled documents that engineers can actually find.",
    intro: "Engineering documents — specifications, drawings, test procedures, material certifications — are only useful if they're controlled, current, and findable. Teamcenter document management provides version-controlled storage, structured release workflows, and attribute-based search across your entire engineering document library. We configure it to match your document classification and release process.",
    problemHeading: "Uncontrolled documents create uncontrolled risk",
    problemBody: "When engineering documents live in SharePoint, shared drives, or email threads, version control is voluntary and retrieval is search-by-memory. Manufacturers have produced products to superseded specifications, shipped to outdated drawings, and failed audits because no one could produce the released document for a specific production lot. TC document management makes document control the path of least resistance.",
    deliverables: {
      heading: "Document management configuration",
      items: [
        "Dataset type configuration — drawing, specification, test plan, material cert, report types",
        "Document release workflow — draft, review, released, obsolete lifecycle states",
        "Named reference setup — primary document, markup, and redline attachment structure",
        "Relation setup — linking documents to Items, Changes, and other TC objects",
        "Markup and redline configuration — 2D/3D markup in Lifecycle Viewer",
        "Document search — attribute-based and full-text search configuration",
        "Controlled print — watermarked PDF generation for released documents",
      ],
    },
    benefits: [
      { icon: "📋", title: "One controlled location", body: "All engineering documents in one system with version control — no SharePoint folders, no shared drives, no email attachments." },
      { icon: "🔍", title: "Attribute-based search", body: "Find documents by document number, title, related part, revision, or custom attribute — not by folder navigation." },
      { icon: "✅", title: "Release state enforced", body: "Only released documents are visible to production and purchasing — in-work and superseded revisions are access-controlled." },
      { icon: "📜", title: "Full audit trail", body: "Every document view, download, and release is logged — providing the evidence trail required for quality audits and regulatory inspections." },
    ],
    faq: [
      { q: "Can Teamcenter manage CAD drawings and non-CAD documents together?", a: "Yes. Teamcenter manages CAD-generated drawings (as NX or CATIA datasets) and standalone documents (Word, PDF, Excel) in the same system, linked to the same Item. Revision control is consistent across both." },
      { q: "Can we migrate our existing SharePoint document library into Teamcenter?", a: "Yes. We extract documents and metadata from SharePoint via Graph API, map to TC Dataset types, and import with version history where available. Document-to-Item relationships are established during import." },
    ],
  },

  "teamcenter-visualization": {
    metaTitle: "Teamcenter Visualization — JT & Lifecycle Viewer | Tattva PLM",
    metaDescription: "Configure Teamcenter visualization: JT file generation, Lifecycle Viewer setup, 3D markup, and Dispatcher for automated translation. Visual PLM review without CAD license.",
    h1: "Teamcenter Visualization",
    tagline: "3D product review without a CAD seat.",
    intro: "Not everyone who needs to review a design has a CAD license — or should have one. Teamcenter Visualization and the Lifecycle Viewer give cross-functional stakeholders (quality, manufacturing, procurement, service) access to 3D models, sectional views, and markup without touching the CAD tool. We configure JT generation, Dispatcher translation, and the Lifecycle Viewer for your environment.",
    problemHeading: "Stakeholders without CAD access can't participate in design review",
    problemBody: "Design reviews that require a CAD license to participate are design reviews with systematically excluded stakeholders. Manufacturing engineers, quality managers, and service teams who can't open the 3D model give generic comments or none at all. The result is late-stage design feedback that is expensive to incorporate — or production non-conformances that would have been caught in review.",
    deliverables: {
      heading: "Visualization configuration scope",
      items: [
        "JT generation configuration — JT file creation from NX, CATIA, and Creo CAD datasets",
        "Dispatcher server setup — background JT translation job configuration and monitoring",
        "Lifecycle Viewer configuration — browser-based 3D viewer setup and role-based access",
        "Structure-based visualization — BOM structure-driven 3D assembly navigation in Lifecycle Viewer",
        "2D/3D markup setup — review markup, redline, and PMI display configuration",
        "Cross-section and exploded view configuration",
        "Visualization on mobile — ActiveWorkspace viewer configuration for tablet access",
      ],
    },
    benefits: [
      { icon: "👓", title: "No CAD license needed", body: "Manufacturing, quality, procurement, and service teams review 3D designs in a browser — no NX or CATIA seat required." },
      { icon: "✏️", title: "Structured markup", body: "Reviewers add 3D markup directly on the model, linked to the review record in TC — no markup-on-screenshot email chains." },
      { icon: "🔄", title: "Automated JT generation", body: "Dispatcher translates CAD files to JT automatically on check-in — visualization is always current without manual translation steps." },
      { icon: "📦", title: "BOM-driven assembly navigation", body: "Navigate the 3D assembly by BOM structure — click an item in the BOM to highlight it in the 3D view, and vice versa." },
    ],
    faq: [
      { q: "What CAD formats can be translated to JT?", a: "Dispatcher supports JT translation from NX (native), CATIA V5/V6, Creo, SolidWorks, STEP, and IGES. Translation quality and LOD (level of detail) are configurable per format." },
      { q: "Do we need a dedicated Dispatcher server for JT translation?", a: "For production environments with more than 20 active CAD users, a dedicated Dispatcher server is recommended. For smaller deployments, Dispatcher can run on the TC server. We size the configuration based on your file volume." },
    ],
  },

  "teamcenter-upgrade-services": {
    metaTitle: "Teamcenter Upgrade Services — TC12 to TC14 | Tattva PLM",
    metaDescription: "Teamcenter version upgrade services — from TC10/TC12 to TC13/TC14. Customization compatibility testing, data migration, and zero-downtime cutover planning by TC specialists.",
    h1: "Teamcenter Upgrade Services",
    tagline: "Upgrade Teamcenter without breaking your customizations.",
    intro: "A Teamcenter version upgrade is not just a software update — it is a project. Custom BMIDE types, ITK handlers, workflow templates, AWC customizations, and CAD connector configurations all need to be validated against the new TC version before cutover. We plan, test, and execute TC upgrades that preserve your existing customizations and minimize downtime.",
    problemHeading: "Unsupported TC versions accumulate risk over time",
    problemBody: "Organizations running TC10 or TC12 in 2025 are operating on versions with no Siemens security patches, no CAD connector updates for current CAD versions, and no access to modern AWC features. The longer an upgrade is deferred, the more customizations accumulate that need to be re-tested — and the further apart the source and target versions become.",
    deliverables: {
      heading: "Upgrade project scope",
      items: [
        "Current-state customization inventory — BMIDE, workflow, AWC, ITK, integrations",
        "Compatibility assessment against target TC version — risk rating per customization",
        "Test environment setup — target TC version instance for pre-upgrade testing",
        "BMIDE template migration — resolving type conflicts and deprecated base types",
        "ITK/SOA handler recompilation and testing against new TC libraries",
        "AWC customization update — declarative config updates for AWC API changes",
        "CAD connector reconfiguration for target TC version and current CAD version",
        "Cutover plan — downtime window, rollback procedure, and go/no-go checklist",
        "Post-upgrade hypercare — 30-day support period for upgrade-related issues",
      ],
    },
    benefits: [
      { icon: "🛡️", title: "No surprise breakages", body: "Customization compatibility testing in a non-production environment before cutover means no post-upgrade surprises in production." },
      { icon: "🔒", title: "Current security patches", body: "Siemens releases TC security patches only for supported versions. Upgrading to a current release closes known vulnerabilities." },
      { icon: "✨", title: "Modern AWC access", body: "TC13/TC14 Active Workspace provides declarative UI customization, improved mobile access, and better visualization — worth the upgrade effort for high AWC usage environments." },
      { icon: "⏬", title: "Minimal downtime cutover", body: "A well-planned cutover — with pre-staged database, parallel system validation, and rollback trigger criteria — keeps the downtime window to 4–8 hours for most environments." },
    ],
    faq: [
      { q: "Can we skip versions when upgrading — e.g., go directly from TC10 to TC14?", a: "Yes, Siemens supports multi-version upgrade paths. The jump from TC10 to TC14 requires attention to deprecated APIs and type changes across all intermediate versions. We assess these as part of the compatibility review." },
      { q: "How long does a TC upgrade project take?", a: "For a mid-complexity environment (custom BMIDE, 3–5 integrations, AWC customizations), the upgrade project typically takes 10–16 weeks from assessment to production cutover." },
    ],
  },

  "teamcenter-health-check": {
    metaTitle: "Teamcenter Health Check & PLM Audit Services | Tattva PLM",
    metaDescription: "Independent Teamcenter health check — audit your TC deployment for performance, data quality, customization risk, and adoption gaps. Get a prioritized improvement roadmap.",
    h1: "Teamcenter Health Check",
    tagline: "Find out what's wrong before it becomes a crisis.",
    intro: "Many Teamcenter deployments have accumulated problems over years of patchy implementation, ad-hoc customization, and incomplete rollouts. A health check gives you an objective view of your current state — performance bottlenecks, data quality problems, unsupported customizations, security gaps, and adoption failures — with a prioritized remediation roadmap you can act on.",
    problemHeading: "Problems that feel normal often aren't",
    problemBody: "When TC has always been slow, the data model has always been messy, and adoption has always been partial — teams stop noticing. A fresh assessment from specialists who have seen dozens of deployments resets the baseline. Issues that have been lived with for years turn out to have straightforward fixes. Issues that seem minor turn out to be structural risks.",
    deliverables: {
      heading: "Health check assessment scope",
      items: [
        "Performance review — server response times, query profiling, and infrastructure sizing",
        "Data model audit — BMIDE type usage, dead types, property misuse, and naming drift",
        "Customization risk assessment — unsupported ITK, deprecated APIs, upgrade blockers",
        "Security and access control review — group/role structure, ACL configuration, audit trails",
        "Integration health check — interface error rates, data consistency, and synchronization gaps",
        "Adoption audit — active user count vs licensed seats, feature utilization, bypass behaviours",
        "Remediation roadmap — prioritized list of issues by severity and effort, with estimated fixes",
      ],
    },
    benefits: [
      { icon: "🔭", title: "Outside perspective", body: "Issues that internal teams have normalized are obvious to fresh eyes. Our assessment is objective — we're not defending past decisions." },
      { icon: "📋", title: "Prioritized roadmap", body: "Every finding is rated by severity (risk/impact) and effort (hours). You leave with a roadmap that distinguishes quick wins from structural investments." },
      { icon: "📊", title: "Baseline for future improvement", body: "The health check creates a documented current state — useful as a baseline for measuring the impact of subsequent improvements." },
      { icon: "🤝", title: "No commitment required", body: "A health check is a standalone engagement. Our recommendations are actionable by any TC partner, not a prerequisite for engaging Tattva PLM." },
    ],
    faq: [
      { q: "How long does a Teamcenter health check take?", a: "A standard health check (covering performance, data model, customizations, and adoption) takes 2–3 weeks for a mid-sized deployment. Assessment is conducted remotely — no on-site visits required." },
      { q: "Do we need to give you access to our production TC environment?", a: "For the most accurate assessment, read-only access to a production or production-mirror environment is ideal. Where production access isn't possible, we work from database exports, screenshots, and structured questionnaires. We operate under NDA." },
    ],
  },

  "teamcenter-training": {
    metaTitle: "Teamcenter Training Services — Admin & End User | Tattva PLM",
    metaDescription: "Teamcenter training for administrators, end users, and developers. Custom TC training programs built around your deployment — not generic courseware. Delivered by TC practitioners.",
    h1: "Teamcenter Training Services",
    tagline: "Training that matches your deployment — not a demo environment.",
    intro: "Generic Teamcenter training teaches users how the system works in a pristine demo environment. Your deployment has custom BMIDE types, custom workflows, and custom AWC views. Training on the generic system is training on something your users will never see. We build and deliver TC training programs built around your actual deployment configuration.",
    problemHeading: "Generic training produces generic results",
    problemBody: "Engineers who attend Siemens-standard Teamcenter training come back knowing how to navigate TC — in the demo environment. When they return to your customized AWC with custom types, custom workflows, and custom naming conventions, the training doesn't map. They revert to asking the system administrator for help with every task, and adoption stalls.",
    deliverables: {
      heading: "Training programs we deliver",
      items: [
        "End-user training — role-specific: designer, reviewer, change coordinator, viewer",
        "Administrator training — server admin, BMIDE admin, workflow admin, access control",
        "Developer training — ITK/SOA API, AWC declarative customization, BMIDE development",
        "CAD integration training — NX-TC, CATIA-TC connector workflows and best practices",
        "Train-the-trainer program — enabling your internal TC champions to train future users",
        "Quick reference guides — role-specific one-page job aids for common tasks",
        "Custom training environment — your TC configuration, not Siemens demo data",
      ],
    },
    benefits: [
      { icon: "🎯", title: "Role-specific, not generic", body: "Designers learn designer workflows. Change coordinators learn change management. Quality reviewers learn what they'll actually do — no wasted coverage." },
      { icon: "🖥️", title: "Your environment, your data", body: "Training is conducted in a copy of your TC environment with representative test data — so everything maps to what users see on Monday morning." },
      { icon: "📖", title: "Reference materials included", body: "Every training delivery includes quick reference cards and a recorded session that new starters can use without requiring a live training session." },
      { icon: "📈", title: "Measurable adoption impact", body: "Post-training adoption metrics (active sessions, change order cycle time, bypass rate) show the actual impact of the training investment." },
    ],
    faq: [
      { q: "Can training be delivered remotely?", a: "Yes. We deliver all training programs via virtual classroom (Teams or Zoom) with screen sharing and interactive exercises. For hands-on labs, we provide access to a training TC instance." },
      { q: "How many users can attend a training session?", a: "End-user training sessions are most effective with 8–15 participants. Administrator and developer training works better with 4–8 participants. We can accommodate larger groups with additional sessions or a train-the-trainer approach." },
    ],
  },

  "teamcenter-managed-services": {
    metaTitle: "Teamcenter Managed Services & PLM Support | Tattva PLM",
    metaDescription: "Ongoing Teamcenter administration, monitoring, and support as a managed service. TC server admin, BMIDE updates, user management, and helpdesk — without building an internal team.",
    h1: "Teamcenter Managed Services",
    tagline: "Expert Teamcenter administration without a full-time hire.",
    intro: "Running Teamcenter in production requires ongoing administration — server health monitoring, BMIDE updates for new projects, user management, workflow adjustments, and integration troubleshooting. Most manufacturers don't need a full-time TC administrator, but they need someone who knows TC deeply when something goes wrong at 2 PM on a Tuesday. That's what our managed services provide.",
    problemHeading: "TC administration is too specialized to neglect",
    problemBody: "Teamcenter server crashes, workflow lockups, CAD connector failures, and access control issues don't follow business hours. When the internal 'TC person' is out sick, on another project, or has left the company, the entire engineering team is blocked. Managed services provide a known-expert on call — without the cost and risk of a single-point-of-failure internal hire.",
    deliverables: {
      heading: "Managed services scope",
      items: [
        "Server monitoring — TC server health, process monitoring, and alert-based response",
        "Patch and update management — TC maintenance patches applied and tested quarterly",
        "BMIDE change management — type, property, and LOV updates for new projects",
        "User and access management — user creation, role assignment, group management",
        "Workflow administration — workflow process updates and troubleshooting",
        "Integration monitoring — interface error alerts and triage",
        "Helpdesk support — named user support for TC administrator and power users",
        "Monthly reporting — system health, ticket volume, change log, and usage metrics",
      ],
    },
    benefits: [
      { icon: "⏰", title: "Known SLA response times", body: "Critical issues (server down, integration failure) responded to within 2 hours. Non-critical issues within 1 business day. No ambiguity about when help arrives." },
      { icon: "💼", title: "No single point of failure", body: "A team of TC specialists supports your system — not one individual who can be sick, leave, or become unavailable." },
      { icon: "📈", title: "Scales with your deployment", body: "Managed services scope can scale up for a new rollout and scale back during steady-state. You're not locked into a fixed headcount." },
      { icon: "💰", title: "Lower total cost than internal hire", body: "A Teamcenter-qualified administrator commands ₹15–25 LPA. Managed services provide the same coverage at a fraction of the cost — with a full team behind it." },
    ],
    faq: [
      { q: "What is the minimum engagement for managed services?", a: "Our managed services engagements start at a 6-month term with a minimum 10 hours/month commitment. Most mid-sized deployments use 20–40 hours/month." },
      { q: "Can managed services include BMIDE development and customization work, not just administration?", a: "Yes. We offer a development-inclusive managed services tier that covers both administration and moderate BMIDE/workflow development work within the monthly hours allocation. Larger development projects are scoped separately." },
    ],
  },

  "custom-data-migration-tool": {
    metaTitle: "Custom Teamcenter Data Migration Tool | Tattva PLM",
    metaDescription:
      "Purpose-built data migration tools for Teamcenter PLM. Extract, transform, validate, and load legacy PDM data into TC with full audit trails and rollback support.",
    h1: "Custom Teamcenter Data Migration Tool",
    tagline: "Built for your data model — not a generic import wizard.",
    intro:
      "Legacy PDM data migrations fail not because the destination system is wrong but because the migration tool doesn't understand the source data model. We build purpose-built migration tools for each project — Python or Java-based extractors that read your legacy system's native format, transform to TC's data model, validate against your BMIDE type definitions, and load via TC ITK or SOAP APIs with full error logging and rollback capability.",
    problemHeading: "Generic importers don't handle the edge cases",
    problemBody:
      "Every legacy PDM system has quirks — part number schemes that don't map cleanly, revision histories with gaps, documents checked out at migration time, or CAD files with broken external references. Generic TC import tools ignore these edge cases and produce partial imports that are harder to clean up than starting over. A custom tool encodes your specific data rules and handles every edge case before it becomes a TC data quality problem.",
    deliverables: {
      heading: "What the migration tool delivers",
      items: [
        "Source system extractor — reads from Windchill, ENOVIA, Agile, PDM, or file vault APIs",
        "Data profiler — analyzes source data quality before migration begins",
        "Transform engine — maps source schema to TC BMIDE item types and attributes",
        "Validation layer — checks TC constraints (mandatory attrs, type rules, relation limits) before load",
        "TC loader — creates items, revisions, datasets, and BOM links via TC ITK/SOAP",
        "Error log + retry queue — failed records captured, corrected, and re-loaded without full restart",
        "Audit trail — every created TC object logged with source ID, timestamp, and operator",
        "Rollback script — cleanly removes all objects created in a failed migration run",
        "Delta migration — re-run for items modified after initial cutover without duplicating",
        "Progress dashboard — real-time migration status with success/failure counts per object type",
      ],
    },
    benefits: [
      { icon: "🎯", title: "Built for your data model", body: "The tool is written against your specific legacy schema and TC BMIDE configuration — not a generic adapter that misses your edge cases." },
      { icon: "🔄", title: "Repeatable dry runs", body: "Run the migration as many times as needed in a TC test environment before touching production. Every dry run produces a full validation report." },
      { icon: "📋", title: "Full audit trail", body: "Every TC object created is logged with its source ID — essential for post-migration traceability and for debugging any data issues found after go-live." },
      { icon: "⏪", title: "Clean rollback", body: "If a migration run produces unexpected results, the rollback script removes all created objects cleanly — leaving TC in a known-good state for the next attempt." },
    ],
    faq: [
      { q: "What legacy PDM systems can you extract from?", a: "We have built extractors for Windchill, ENOVIA MatrixOne, Oracle Agile PLM, SolidWorks PDM, Intralink, file-system vaults with BOM spreadsheets, and custom in-house PDM databases. The extractor is purpose-built for the source system — we don't use a universal adapter." },
      { q: "Can the migration tool handle CAD file migration as well as metadata?", a: "Yes. CAD files (NX, CATIA, SolidWorks, Creo) are migrated as datasets attached to TC item revisions. The tool handles external reference resolution — ensuring that CATIA assemblies find their referenced parts in TC after migration, not from the legacy vault." },
      { q: "How do you handle part numbers that don't match TC naming rules?", a: "Part number mapping is configured in the transform layer. Numbers that violate TC naming rules are flagged in the validation report before migration — never silently truncated or modified. Your team reviews and approves all number transformations before the load proceeds." },
    ],
  },

  "platform-utilities": {
    metaTitle: "Teamcenter Platform Utilities & Admin Tools | Tattva PLM",
    metaDescription:
      "Custom Teamcenter platform utilities for administrators — bulk operations, data cleanup, attribute reporting, lifecycle management, and environment health tools.",
    h1: "Teamcenter Platform Utilities",
    tagline: "Admin tools that TC doesn't ship with — built for your environment.",
    intro:
      "Teamcenter ships with powerful APIs but limited admin tooling for day-to-day platform management. We build custom utilities that TC administrators actually need: bulk attribute updaters, orphaned dataset finders, lifecycle state batch processors, user access auditors, and environment comparison tools. These utilities run as standalone scripts or integrate with your CI/CD pipeline as pre/post deployment checks.",
    problemHeading: "TC admin tasks that take hours should take minutes",
    problemBody:
      "Updating 500 item revisions to a new lifecycle state. Finding all datasets with no parent item. Comparing two TC environments to find configuration drift. Auditing which users have write access to released items. These are routine admin tasks that the TC rich client and AWC aren't designed for. Custom utilities do them in minutes with full audit logging.",
    deliverables: {
      heading: "Utilities we build",
      items: [
        "Bulk attribute updater — update item attributes across thousands of TC objects in one operation",
        "Orphan dataset finder — identify and report datasets not attached to any item revision",
        "Lifecycle batch processor — transition items through lifecycle states based on configurable rules",
        "User access auditor — report which users have access to which object types and lifecycle states",
        "Environment diff tool — compare two TC environments (dev vs. prod) for BMIDE configuration drift",
        "BOM completeness checker — identify BOM positions missing mandatory attributes or datasets",
        "Stale checkout finder — report items checked out beyond a configurable time threshold",
        "Volume usage reporter — disk usage analysis by item type, owner, and creation date",
        "BMIDE export/import utility — transfer type definitions between TC environments cleanly",
        "Custom report generator — scheduled TC query results exported to Excel or SharePoint",
      ],
    },
    benefits: [
      { icon: "⚡", title: "Admin time reclaimed", body: "Tasks that took a TC admin a full day — bulk updates, orphan cleanup, access audits — complete in minutes with a utility script." },
      { icon: "🔍", title: "Visibility into your environment", body: "Know the state of your TC data at any time — completeness, access, lifecycle state distribution — without writing one-off queries." },
      { icon: "🏗️", title: "Built for your BMIDE", body: "Each utility is written against your specific TC type definitions and attribute schema — not generic queries that miss custom types." },
      { icon: "📜", title: "Audit-logged operations", body: "Every bulk operation logs what was changed, when, and by which utility run — essential for regulated environments that require change evidence." },
    ],
    faq: [
      { q: "What language are the utilities written in?", a: "We write TC utilities in Python (using the TC SOAP/REST API) or Java (using TC ITK). Python is preferred for scripts that run outside TC; Java is used for utilities that require deep ITK access or that integrate with TC workflow handlers." },
      { q: "Can utilities run as scheduled jobs?", a: "Yes. We design utilities to be runnable headlessly from the command line with parameters, making them suitable for scheduled execution via Windows Task Scheduler, cron, or Azure DevOps pipelines. Output is logged to file and optionally emailed." },
    ],
  },

  "data-extraction": {
    metaTitle: "Teamcenter Data Extraction Services | Tattva PLM",
    metaDescription:
      "Extract product data from Teamcenter for reporting, analytics, ERP feeds, and migration. Custom TC data extraction using SOAP, REST, PLMXML, and ITK APIs.",
    h1: "Teamcenter Data Extraction",
    tagline: "Get your product data out of TC in the format your downstream systems need.",
    intro:
      "Teamcenter stores rich product data — BOMs, item attributes, revision history, workflow records, classification data — but accessing it in a usable format for reporting, ERP feeds, or analytics requires more than an Excel export. We build purpose-built TC data extraction pipelines using TC's SOAP/REST APIs, PLMXML, and ITK to deliver clean, structured data to your target system on schedule or on-demand.",
    problemHeading: "TC data locked in a proprietary schema",
    problemBody:
      "Business intelligence teams, ERP analysts, and external partners frequently need product data from TC — released BOM snapshots, change history, classification attributes, or specification documents. Manually exporting from TC and reformatting is slow, error-prone, and not repeatable. A structured extraction pipeline delivers the right data, in the right format, automatically.",
    deliverables: {
      heading: "What we extract and deliver",
      items: [
        "BOM extraction — multi-level BOM export with all configured attributes in flat or hierarchical format",
        "Item master extract — item attributes, classification, and lifecycle state for all or filtered items",
        "Change record extract — ECR/ECO history with affected items, approvers, and timestamps",
        "Document extract — controlled document packages with latest released revision datasets",
        "Workflow history — task completion records, approver audit trail, and cycle time data",
        "Classification data extract — structured attribute data for analytics and ERP loading",
        "Delta extraction — extract only items changed since last run for incremental ERP feeds",
        "PLMXML generation — standard product structure exchange format for inter-system transfer",
        "REST API wrapper — expose TC data via a clean REST endpoint for downstream system consumption",
        "Scheduled pipeline — automated extraction runs with delivery to SharePoint, SFTP, or S3",
      ],
    },
    benefits: [
      { icon: "📊", title: "BI-ready output", body: "Extracted data delivered in formats your BI tools consume directly — flat CSV, JSON, XML, or direct database writes — no manual reformatting." },
      { icon: "🔄", title: "Scheduled and repeatable", body: "Extraction pipelines run on schedule — daily BOM snapshots, weekly change summaries — without manual TC exports." },
      { icon: "🎯", title: "Filtered and scoped", body: "Extract exactly what downstream systems need — a specific product family, items in a given lifecycle state, or changes in a date range — not a full TC dump." },
      { icon: "🔐", title: "Access-controlled", body: "Extraction services run under a dedicated service account with read-only TC access — no risk of accidental data modification during extraction." },
    ],
    faq: [
      { q: "Can you extract data from Teamcenter without a BMIDE customization?", a: "Yes. Read-only extraction uses TC's standard SOAP or REST APIs — no BMIDE changes required. The extraction configuration (what to query, how to map) lives entirely in the extraction tool, not in TC." },
      { q: "How do you handle large BOM structures in extraction?", a: "Large BOM extractions (10,000+ line items) use TC's server-side query and pagination — not a single API call that times out. We batch the extraction by BOM level or item subset and reassemble the full structure from the batched results." },
    ],
  },

  "migration-transfer": {
    metaTitle: "PLM Data Migration & Transfer Services | Tattva PLM",
    metaDescription:
      "End-to-end PLM data migration from legacy PDM to Teamcenter. Full-service migration including extraction, transformation, validation, cutover, and post-migration support.",
    h1: "PLM Data Migration & Transfer",
    tagline: "Full-service migration from legacy PDM to Teamcenter — without the horror stories.",
    intro:
      "Data migration is the highest-risk activity in any PLM implementation. Organizations routinely underestimate the complexity of their legacy data and overestimate the capability of generic import tools. We run full-service TC migrations — from legacy extraction through transformation, validation, test loads, and production cutover — with a structured methodology that eliminates the most common failure modes.",
    problemHeading: "Why PLM migrations fail",
    problemBody:
      "The three most common PLM migration failures are: data quality surprises discovered after the migration runs (fixable only by starting over), cutover windows that run long because the migration tool hasn't been properly tested, and post-migration data integrity issues that erode user trust in TC. All three are preventable with the right preparation and tooling.",
    deliverables: {
      heading: "Our migration process",
      items: [
        "Phase 1 — Source data profiling: analyze legacy data quality, volume, and schema before scoping",
        "Phase 2 — Data mapping: define transformation rules from source schema to TC BMIDE data model",
        "Phase 3 — Custom tool build: develop source extractor, transformer, validator, and TC loader",
        "Phase 4 — Dry run in TC test: full migration to TC test environment with validation report",
        "Phase 5 — Data remediation: fix source data issues identified in dry run",
        "Phase 6 — Rehearsal migration: full-speed migration rehearsal measuring cutover window",
        "Phase 7 — Production cutover: migrate production data in confirmed cutover window",
        "Phase 8 — Post-migration validation: verify TC data integrity and user acceptance",
        "Phase 9 — Legacy decommission support: freeze legacy access and redirect users to TC",
        "Delta migration support: re-migrate items modified after initial cutover date",
      ],
    },
    benefits: [
      { icon: "🔬", title: "Data profiled before migration", body: "We analyze your legacy data quality before scoping the migration — so there are no expensive surprises in the cutover window." },
      { icon: "⏱️", title: "Confirmed cutover window", body: "The production cutover window is confirmed by a full-speed rehearsal migration — not estimated. You know exactly how long it takes before the weekend begins." },
      { icon: "✅", title: "Validated before go-live", body: "Users sign off on migrated data in a TC test environment before production cutover — with documented acceptance criteria, not a verbal 'looks good'." },
      { icon: "🔙", title: "Rollback plan ready", body: "Every migration has a documented rollback procedure. If the production migration produces unexpected results, you can restore to the pre-migration state cleanly." },
    ],
    faq: [
      { q: "How long does a full PLM data migration take?", a: "A focused migration (one product line, clean source data, no CAD file migration) takes 8–12 weeks. A full migration including CAD files, BOM history, and change records from a large legacy system takes 16–24 weeks. Data quality is the primary variable — poor source data quality adds significant time." },
      { q: "Do you migrate CAD files as well as PLM metadata?", a: "Yes. We migrate both TC metadata (items, revisions, attributes, BOMs) and the associated CAD datasets (NX, CATIA, SolidWorks files). CAD file migration includes external reference resolution — ensuring assemblies find their components in TC after migration." },
    ],
  },

  "test-lab": {
    metaTitle: "Teamcenter PLM Test Lab Environment | Tattva PLM",
    metaDescription:
      "Dedicated Teamcenter test lab setup — isolated TC environments for regression testing, upgrade validation, integration testing, and Playwright AWC automation.",
    h1: "Teamcenter PLM Test Lab",
    tagline: "A production-equivalent TC environment for safe testing — before changes hit users.",
    intro:
      "Every significant TC change — a BMIDE update, a new workflow, an ERP integration release, or a major version upgrade — should be validated in a test environment before reaching production. We set up and maintain TC test lab environments that mirror production configuration, enabling regression testing, upgrade validation, integration testing, and automated Playwright test suites for Active Workspace.",
    problemHeading: "Testing in production is not a strategy",
    problemBody:
      "Many TC environments have one instance — production. Configuration changes are applied directly, users discover bugs, and rollback is painful. A properly configured test lab with production-equivalent data and configuration eliminates this risk pattern entirely. Combined with automated regression tests, a test lab makes every TC change verifiable before users see it.",
    deliverables: {
      heading: "What we set up and maintain",
      items: [
        "TC test environment provisioning — full TC stack (app server, DB, FSC, Dispatcher) matching production version",
        "Production data clone — anonymized production data snapshot loaded into test environment",
        "BMIDE sync — test environment BMIDE configuration kept in sync with production",
        "Environment refresh automation — scripted data refresh from production on schedule",
        "Playwright AWC test suite — automated browser tests covering key TC workflows in Active Workspace",
        "Regression test library — maintained test cases for every in-scope TC workflow",
        "Integration stubs — mock ERP/MES endpoints for testing TC integrations without live system risk",
        "Performance baseline — load test scripts measuring TC response under expected concurrent user counts",
        "Test report dashboard — automated test run results with pass/fail history and trend tracking",
        "Azure DevOps pipeline integration — test suite triggered on every TC deployment",
      ],
    },
    benefits: [
      { icon: "🛡️", title: "Zero production surprises", body: "Every BMIDE change, workflow update, and integration release is validated in the test lab before any user sees it." },
      { icon: "🤖", title: "Automated regression coverage", body: "Playwright AWC tests run automatically on every deployment — catching regressions before they reach production." },
      { icon: "📸", title: "Production-equivalent data", body: "Test lab runs against a clone of production data — so tests reflect real-world BOM complexity, not synthetic test cases." },
      { icon: "🔁", title: "Repeatable refresh", body: "Test environment data is refreshed from production on a schedule, keeping tests relevant as production data evolves." },
    ],
    faq: [
      { q: "How different should the test lab be from production?", a: "The test lab should be configuration-identical to production — same TC version, same BMIDE types, same workflow definitions. The only differences should be server sizing (test can be smaller) and data (test uses a production clone, not live data). A test lab that differs from production in configuration produces results that don't predict production behavior." },
      { q: "Can the test lab be cloud-hosted?", a: "Yes. Test lab environments are well-suited to cloud hosting (AWS, Azure, Railway) since they are not always-on — they can be started for test runs and stopped to save cost. We configure TC for cloud deployment with automated start/stop scheduling." },
    ],
  },

  "work-order-system": {
    metaTitle: "Teamcenter Work Order System Integration | Tattva PLM",
    metaDescription:
      "Integrate Teamcenter with work order management systems. Link TC engineering changes to work orders, maintenance tasks, and field service records for full traceability.",
    h1: "Teamcenter Work Order System",
    tagline: "Engineering changes linked to work orders — from design to execution.",
    intro:
      "Work orders in maintenance and field service must reference the correct product configuration — which requires a live connection between the work order management system and the as-maintained BOM in Teamcenter. We build integrations between TC and work order platforms (ServiceNow, IFS, SAP PM, Maximo) that keep engineering change data, spare parts definitions, and maintenance task specifications in sync.",
    problemHeading: "Work orders referencing stale engineering data",
    problemBody:
      "When field technicians execute work orders based on outdated drawings or superseded part numbers, the results range from rework to safety incidents. The root cause is almost always a disconnection between the PLM system (where engineering changes are released) and the work order system (where maintenance tasks are executed). Bridging this gap is a data integration problem with a well-defined solution.",
    deliverables: {
      heading: "What we build",
      items: [
        "TC as-maintained BOM sync to work order system asset records",
        "Engineering change notification — released TC ECO triggers work order system update",
        "Spare parts catalog sync — TC service parts published to work order parts catalog",
        "Maintenance task specification link — TC SLM task data referenced in work order steps",
        "Work order completion data flowing back to TC as-maintained BOM updates",
        "Drawing and spec link — current released drawings accessible from work order system",
        "Part supersession handling — superseded parts flagged in work order system automatically",
        "Serial number traceability — work order linked to specific serial number's TC configuration",
        "ServiceNow / IFS / SAP PM / Maximo integration — per platform integration architecture",
        "Audit trail — full record of which work orders reference which TC item revision",
      ],
    },
    benefits: [
      { icon: "📋", title: "Current engineering data in every work order", body: "Work order technicians always reference the current released revision — no manual checks against PLM, no outdated drawings." },
      { icon: "🔗", title: "Traceability from change to execution", body: "Every engineering change that affects a fielded product is linked to the work orders generated to implement it — full traceability from ECO to execution." },
      { icon: "🔁", title: "Bi-directional feedback", body: "Work order completion data flows back to TC — updating the as-maintained BOM and capturing field findings linked to specific product configurations." },
      { icon: "⚙️", title: "Platform-agnostic integration", body: "We build integrations to ServiceNow, IFS MRO, SAP PM, Maximo, and custom work order systems using the work order platform's native API and TC ITK/REST." },
    ],
    faq: [
      { q: "Does this require Teamcenter SLM to be implemented?", a: "TC Service Lifecycle Management (SLM) provides the richest integration foundation — service BOMs, maintenance task analysis, and technical publications all connect to work orders. Basic work order integration (current BOM reference and spare parts sync) can be built without full SLM, using TC's standard product structure data." },
      { q: "Can work orders in ServiceNow pull TC drawing packages automatically?", a: "Yes. We build integrations where a ServiceNow work order contains a link to the current TC-released drawing package for the relevant item — rendered from TC's Lifecycle Viewer or exported as a PDF. The link always points to the current released revision, not a cached copy." },
    ],
  },

  "plm-engineering-testing": {
    metaTitle: "PLM Engineering Testing Services | Tattva PLM",
    metaDescription:
      "End-to-end PLM testing for Teamcenter implementations — functional testing, integration testing, performance testing, and regression automation for TC environments.",
    h1: "PLM Engineering Testing",
    tagline: "Structured testing for every layer of your Teamcenter environment.",
    intro:
      "PLM implementations are software projects — and software projects need structured testing. Yet most TC go-lives happen with minimal formal testing: a UAT phase where users click through a few screens and declare it acceptable. We bring software engineering testing discipline to PLM — functional test cases, integration test suites, performance benchmarks, and automated regression coverage using Playwright for Active Workspace.",
    problemHeading: "PLM testing is an afterthought in most implementations",
    problemBody:
      "A TC implementation configures workflows, custom types, attribute mappings, integration connectors, and AWC UI — each a potential failure point. Testing only the happy path through UAT misses the edge cases that surface in production. Structured test coverage — with documented test cases, pass criteria, and automated regression — is the difference between a smooth go-live and a war room.",
    deliverables: {
      heading: "Our testing services",
      items: [
        "Test strategy document — testing scope, approach, and coverage targets per implementation phase",
        "Functional test case library — documented test cases covering all in-scope TC workflows",
        "Integration test suite — end-to-end tests covering TC→ERP, TC→MES, and TC→CAD data flows",
        "Playwright AWC automation — browser-based automated tests for Active Workspace workflows",
        "Performance test scripts — concurrent user load tests measuring TC response at target user counts",
        "Regression baseline — captured test results as baseline for future release comparison",
        "UAT facilitation — structured UAT sessions with end users using documented acceptance criteria",
        "Defect tracking integration — test results linked to Azure DevOps or Jira defect records",
        "Go/no-go readiness report — formal test completion report for go-live sign-off",
        "Post-go-live regression — scheduled automated regression runs against production TC",
      ],
    },
    benefits: [
      { icon: "🎯", title: "Documented test cases", body: "Every workflow has a documented test case with inputs, expected outputs, and pass criteria — not a verbal 'it works' from the implementation team." },
      { icon: "🤖", title: "Automated AWC regression", body: "Playwright tests cover the TC Active Workspace workflows your users perform daily — run automatically on every deployment." },
      { icon: "📊", title: "Performance validated", body: "Go-live with confidence — load tests confirm TC performs at your expected concurrent user count before production cutover." },
      { icon: "📄", title: "Formal go-live sign-off", body: "A documented test completion report with pass/fail results per test case — the evidence your program governance requires for go-live approval." },
    ],
    faq: [
      { q: "Do you use Playwright for all AWC testing?", a: "Playwright is our primary browser automation framework for AWC testing — it supports modern JavaScript frameworks, has reliable element selection, and integrates cleanly with Azure DevOps pipelines. For specific testing scenarios that require desktop interaction (TC rich client), we use a combination of Playwright and desktop automation." },
      { q: "Can your test cases be handed off to our internal team?", a: "Yes. All test cases are documented in a format your team can run — typically Azure DevOps Test Plans or a structured Excel/Markdown format. Playwright test scripts are committed to your source control repository with documentation. We run a knowledge transfer session so your team can maintain and extend the test library." },
    ],
  },

  "devops-consultation": {
    metaTitle: "PLM DevOps End-to-End Consultation | Tattva PLM",
    metaDescription:
      "DevOps for Teamcenter PLM — CI/CD pipelines, Azure DevOps integration, automated deployment, environment management, and release governance for TC implementations.",
    h1: "PLM DevOps End-to-End Consultation",
    tagline: "Apply DevOps discipline to your Teamcenter delivery pipeline.",
    intro:
      "Teamcenter customizations — BMIDE types, workflow handlers, AWC extensions, integration services — are software artifacts that deserve software delivery discipline. Yet most TC environments have no version control for configurations, no automated deployment pipeline, and no controlled release process. We bring DevOps practices to PLM: Git-based configuration management, Azure DevOps pipelines, automated environment provisioning, and release governance from dev through test to production.",
    problemHeading: "TC configuration deployed like it's 2005",
    problemBody:
      "Configuration changes applied directly to production TC. No record of what changed or when. No way to roll back a bad BMIDE deploy. No automated tests run before the change hits users. This is how most TC environments operate — and it explains why TC 'upgrades' and configuration changes routinely cause production incidents. DevOps practices eliminate this entirely.",
    deliverables: {
      heading: "What we implement",
      items: [
        "Git repository for TC configuration — BMIDE exports, workflow XML, and AWC configs in source control",
        "Azure DevOps pipeline for BMIDE deployment — automated deploy to dev, test, prod on merge",
        "Environment provisioning — Infrastructure-as-Code for TC environment setup (Azure or on-premise)",
        "Automated test stage — Playwright AWC tests run on every pipeline run before deployment proceeds",
        "Deployment YAML configuration — complete Azure DevOps YAML pipeline for TC release",
        "Release gates — formal approval gates between test and production deployment",
        "Rollback automation — one-command rollback to previous BMIDE configuration on failure",
        "Configuration drift detection — scheduled comparison of deployed config vs. source control baseline",
        "Environment parity enforcement — automated checks that test and production configs match",
        "DevOps maturity roadmap — phased plan from current state to full CI/CD for TC",
      ],
    },
    benefits: [
      { icon: "📦", title: "TC config in source control", body: "Every BMIDE type, workflow, and AWC configuration in Git — full history of what changed, when, and who approved it." },
      { icon: "🔁", title: "Automated deployment", body: "Push a change to dev branch → automated tests run → merge to main → automated deploy to test → approval gate → deploy to production." },
      { icon: "⏪", title: "Fast rollback", body: "A bad TC deployment can be rolled back in minutes — not hours of manual config restoration — because the previous state is in source control." },
      { icon: "🎯", title: "Environment parity", body: "Automated checks enforce that dev, test, and production TC environments run identical configurations — no 'works in test, breaks in prod' surprises." },
    ],
    faq: [
      { q: "Can BMIDE configuration really be version-controlled?", a: "Yes. BMIDE exports to XML — the type definitions, attribute definitions, and relation definitions are all serialized text that Git tracks cleanly. BMIDE import from the exported XML is automated in the deployment pipeline. Workflow XML is similarly version-controlled and deployed." },
      { q: "Does TC support blue-green or canary deployments?", a: "TC's architecture (single-tenant, session-based) doesn't support blue-green at the application level. We implement deployment windows with user freeze (no active sessions) for BMIDE deploys, and automated session draining for AWC deployments. The deployment window is typically 30 minutes for a BMIDE change." },
    ],
  },

  "playwright-active-workspace": {
    metaTitle: "Playwright Testing for Teamcenter Active Workspace | Tattva PLM",
    metaDescription:
      "Automated browser testing for Teamcenter Active Workspace using Playwright. AWC regression suites, CI/CD integration, and test framework setup for TC deployments.",
    h1: "Playwright Testing for Active Workspace",
    tagline: "Automated regression for every AWC workflow — on every deployment.",
    intro:
      "Teamcenter Active Workspace is a complex React-based SPA with deep integration to TC services. Manual regression testing after every AWC configuration change or TC upgrade is slow and incomplete. We build Playwright-based test suites that automate AWC regression coverage — login, BOM navigation, search, check-in/check-out, workflow task processing, and custom panel interactions — and integrate them into your Azure DevOps CI/CD pipeline.",
    problemHeading: "AWC regression is manually tested and incomplete",
    problemBody:
      "After every AWC upgrade or configuration change, someone manually clicks through the main workflows and declares it working. Edge cases aren't covered. Custom panels aren't tested. And the next upgrade starts from zero coverage again. Playwright-based automation tests the same workflows every time — consistently, completely, and without manual effort.",
    deliverables: {
      heading: "What we build",
      items: [
        "Playwright test framework setup — project structure, config, fixtures, and page object models for AWC",
        "Authentication automation — TC login flow with session management and SSO support",
        "BOM viewer tests — BOM load, expand, filter, column configuration, and compare scenarios",
        "Search tests — saved search, criteria search, classification search, and result validation",
        "Check-in/check-out tests — CAD file dataset operations with dataset type validation",
        "Workflow inbox tests — task retrieval, processing, and completion in AWC inbox",
        "Custom panel tests — automated tests for your BMIDE-driven custom AWC panels",
        "Change management tests — ECR/ECO creation, routing, and approval workflow scenarios",
        "Screenshot and trace capture — failure screenshots and Playwright traces for every failed test",
        "Azure DevOps YAML integration — test suite runs in CI pipeline on every AWC deployment",
      ],
    },
    benefits: [
      { icon: "🤖", title: "No manual regression", body: "AWC regression runs automatically on every deployment — the same 50 test cases every time, in 15 minutes, without a tester clicking through screens." },
      { icon: "📸", title: "Failure evidence captured", body: "Every test failure captures a screenshot and Playwright trace — so debugging what broke takes minutes, not a live reproduction session." },
      { icon: "🚀", title: "AWC upgrades with confidence", body: "TC and AWC version upgrades are validated by the full regression suite before production — not discovered by users on day one." },
      { icon: "🔗", title: "CI/CD integrated", body: "Tests run in Azure DevOps pipelines — blocking deployment if regression tests fail, with results published to the DevOps test dashboard." },
    ],
    faq: [
      { q: "Does Playwright work reliably with Active Workspace's React SPA?", a: "Yes. Playwright's auto-waiting and modern selector engine handle AWC's dynamic React rendering reliably. We use data-testid attributes (injected via AWC declarative configuration) and role-based selectors to avoid fragile CSS class selectors that break on AWC upgrades." },
      { q: "Can the test suite be run against multiple TC environments?", a: "Yes. The Playwright configuration supports environment-specific base URLs and credentials — the same test suite runs against dev, test, and production TC by passing the target environment as a parameter. This allows cross-environment comparison testing." },
      { q: "How do tests handle TC session state and authentication?", a: "We implement Playwright's storageState feature to save authenticated TC sessions — tests reuse saved sessions rather than logging in on every test. Full authentication tests run in a separate suite. This reduces test run time significantly for large suites." },
    ],
  },

  "azure-devops": {
    metaTitle: "Azure DevOps for Teamcenter PLM Pipelines | Tattva PLM",
    metaDescription:
      "Set up Azure DevOps for Teamcenter — CI/CD pipelines, BMIDE deployment automation, Playwright test integration, and release management for TC environments.",
    h1: "Azure DevOps for Teamcenter",
    tagline: "Azure DevOps as the control plane for your TC delivery pipeline.",
    intro:
      "Azure DevOps provides the repositories, pipelines, test plans, and release management that Teamcenter deployments need but don't ship with. We implement Azure DevOps as the end-to-end delivery infrastructure for TC — Git repos for TC configuration, YAML pipelines for automated BMIDE deployment, Test Plans for structured UAT, and Boards for defect tracking — all wired together into a coherent TC delivery workflow.",
    problemHeading: "TC teams don't use the tools that software teams use",
    problemBody:
      "Software teams have Git, CI/CD pipelines, and automated testing as standard practice. PLM teams deploying TC customizations typically have none of these — changes are applied manually, there's no deployment history, and rollback means remembering what you changed. Azure DevOps applies software delivery discipline to PLM without requiring TC teams to become software engineers.",
    deliverables: {
      heading: "What we configure in Azure DevOps",
      items: [
        "Azure Repos — Git repositories for BMIDE exports, AWC configs, workflow XML, and integration code",
        "Branch strategy — dev/test/main branching with branch protection and PR review requirements",
        "YAML CI pipeline — automated build and validation triggered on pull requests to main",
        "YAML CD pipeline — automated deployment to TC dev, test, and production environments",
        "Playwright test stage — AWC browser tests run in CI pipeline with Azure DevOps test reporting",
        "Environment approvals — Azure DevOps environment gates requiring human approval before production deploy",
        "Artifact management — BMIDE deployment packages versioned and stored in Azure Artifacts",
        "Azure Boards — work items, sprints, and backlog for TC enhancement and bug tracking",
        "Test Plans — structured UAT test cases linked to user stories with pass/fail recording",
        "Dashboards — custom DevOps dashboard showing TC pipeline health, test results, and deployment history",
      ],
    },
    benefits: [
      { icon: "📋", title: "Full deployment history", body: "Every TC configuration deployment recorded in Azure DevOps — who deployed what, when, to which environment, with what test results." },
      { icon: "🔄", title: "Automated pipeline", body: "Pull request → CI validation → test environment deployment → Playwright regression → approval gate → production deployment." },
      { icon: "🎯", title: "Test results in context", body: "Playwright test results published directly to Azure DevOps — linked to the pipeline run that triggered them, visible alongside code changes." },
      { icon: "📊", title: "Team visibility", body: "Azure Boards gives the TC team a single backlog — enhancements, bugs, and infrastructure work — with sprint tracking and burndown visibility." },
    ],
    faq: [
      { q: "Can Azure DevOps pipelines deploy to an on-premise TC server?", a: "Yes. Azure DevOps pipelines use self-hosted agents for deployments to on-premise infrastructure. We install and configure an Azure DevOps agent on a server that has network access to the TC environment. The pipeline runs on the agent, which executes TC deployment scripts directly." },
      { q: "How does the pipeline handle TC service restarts during deployment?", a: "BMIDE deployments require TC services to be restarted. The YAML pipeline includes service stop, BMIDE import, and service start steps — orchestrated in the correct order. User notifications (email or Teams) are sent before and after the maintenance window via pipeline tasks." },
    ],
  },

  "yaml-pipeline": {
    metaTitle: "YAML Pipeline Configuration for Teamcenter Deployments | Tattva PLM",
    metaDescription:
      "Write and maintain Azure DevOps YAML pipelines for Teamcenter BMIDE deployment, AWC configuration, Playwright tests, and TC environment management.",
    h1: "YAML Pipeline for Teamcenter Deployments",
    tagline: "Infrastructure-as-code for your TC deployment pipeline.",
    intro:
      "Azure DevOps YAML pipelines define the entire TC deployment process as code — checked into Git, version-controlled, and reviewable. A well-structured YAML pipeline for Teamcenter handles BMIDE package preparation, TC service management, environment-specific variable substitution, Playwright test execution, and deployment approval gates — all in a maintainable, auditable pipeline definition that any team member can read and modify.",
    problemHeading: "Manual TC deployments are risky and inconsistent",
    problemBody:
      "Without a YAML pipeline, TC deployments are manual sequences of steps that vary by who performs them. Steps get skipped. Order of operations varies. There's no record of what actually ran. A YAML pipeline makes the deployment process deterministic — the same steps, in the same order, every time — with a full log of every execution.",
    deliverables: {
      heading: "YAML pipeline components we deliver",
      items: [
        "CI pipeline YAML — triggers on PR, validates BMIDE XML, runs static checks, posts results to PR",
        "CD pipeline YAML — stage-per-environment (dev/test/prod) with environment-specific variable groups",
        "BMIDE deploy stage — TC service stop, bmide_export, bmide_import, TC service start, smoke test",
        "AWC config deploy stage — AWC site preference XML deployment with cache invalidation",
        "Playwright test stage — Playwright install, test run, Azure DevOps test results publish",
        "Integration test stage — TC→ERP round-trip test using TC SOAP API and ERP sandbox",
        "Approval gate configuration — Azure DevOps environment approval required before prod stage runs",
        "Variable groups — environment-specific TC server, credentials, and configuration in Azure Key Vault",
        "Pipeline templates — reusable YAML templates for common TC deployment patterns",
        "Scheduled pipeline — nightly regression run, weekly environment refresh, and health check jobs",
      ],
    },
    benefits: [
      { icon: "📄", title: "Pipeline as code", body: "The entire TC deployment process is in YAML — in Git, reviewed in PRs, with full change history. The pipeline itself is as auditable as the code it deploys." },
      { icon: "🔒", title: "Secrets managed securely", body: "TC server credentials, database passwords, and API keys stored in Azure Key Vault — referenced in YAML by variable group, never hardcoded in the pipeline." },
      { icon: "⚡", title: "Fast feedback", body: "CI pipeline validates BMIDE changes in minutes on every pull request — catching BMIDE import errors before they reach any environment." },
      { icon: "🔁", title: "Reusable templates", body: "Common pipeline patterns (BMIDE deploy, Playwright run, smoke test) written as YAML templates — referenced by multiple pipelines without duplication." },
    ],
    faq: [
      { q: "What does a minimal TC YAML pipeline look like?", a: "A minimal pipeline has three stages: validate (BMIDE XML lint and schema check), deploy-to-test (TC service restart + BMIDE import + smoke test), and deploy-to-prod (approval gate + same deploy steps). We build this foundation first, then add Playwright testing, integration tests, and scheduled jobs iteratively." },
      { q: "How do you handle TC environment-specific configuration in YAML?", a: "Environment-specific values (TC server URL, database connection, license server) are stored in Azure DevOps variable groups — one per environment. Variable groups are linked to the YAML pipeline and referenced as $(variable_name). Sensitive values are stored in Azure Key Vault and surfaced to the pipeline as secret variables." },
    ],
  },
};

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return Object.keys(solutions).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions[slug];
  if (!s) return {};
  return {
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    alternates: { canonical: `/solutions/${slug}` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: `/solutions/${slug}` },
  };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const s = solutions[slug];
  if (!s) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Solutions", item: `${SITE_URL}/solutions` },
      { "@type": "ListItem", position: 3, name: s.h1, item: `${SITE_URL}/solutions/${slug}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="bg-navy text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">
            <Link href="/services" className="hover:text-blue-300 transition-colors">Services</Link>
            <span>/</span><span>Solutions</span>
          </div>
          <h1 className="text-4xl font-bold mb-3">{s.h1}</h1>
          <p className="text-slate-300 max-w-2xl text-lg">{s.tagline}</p>
        </div>
      </section>

      <section className="py-16 px-4 border-b border-slate-200">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <p className="text-slate-600 text-lg leading-relaxed">{s.intro}</p>
          </div>
          <div className="bg-blue-50 rounded-xl border border-blue-100 p-6">
            <p className="text-sm font-semibold text-navy mb-3">Delivered by</p>
            <p className="text-slate-600 text-sm leading-relaxed">Tattva PLM — Teamcenter specialists with 5+ years of hands-on implementation experience across TC10–TC14.</p>
            <Link href="/contact" className="mt-4 inline-block px-4 py-2 bg-brand text-white text-sm font-semibold rounded-md hover:bg-blue-700 transition-colors cursor-pointer">Get a Proposal →</Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-4">{s.problemHeading}</h2>
          <p className="text-slate-600 leading-relaxed text-lg">{s.problemBody}</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-navy mb-6">{s.deliverables.heading}</h2>
            <ul className="space-y-3">
              {s.deliverables.items.map((item) => (
                <li key={item} className="flex gap-3 text-slate-600">
                  <svg className="w-4 h-4 text-blue-500 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-navy">Why it matters</h2>
            {s.benefits.map((b) => (
              <div key={b.title} className="flex gap-4">
                <span className="text-2xl flex-shrink-0">{b.icon}</span>
                <div>
                  <h3 className="font-semibold text-navy mb-1">{b.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{b.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Common questions</h2>
          <div className="space-y-6">
            {s.faq.map(({ q, a }) => (
              <div key={q} className="border-b border-slate-200 pb-6 last:border-0">
                <h3 className="font-semibold text-navy mb-2">{q}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 px-4">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Ready to scope this out?</h2>
          <p className="text-slate-400 mb-8">Tell us about your current setup and we&apos;ll outline an approach — no obligation.</p>
          <Link href="/contact" className="px-8 py-3 bg-brand text-white font-bold rounded-md hover:bg-blue-700 transition-colors cursor-pointer">Talk to a Specialist</Link>
        </div>
      </section>
    </>
  );
}
