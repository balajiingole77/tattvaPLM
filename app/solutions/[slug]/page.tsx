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
