import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

type ModuleData = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  keyCapabilities: string[];
  implementationNotes: string;
  commonChallenges: { title: string; body: string }[];
  relatedModules: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

const modules: Record<string, ModuleData> = {
  "structure-manager": {
    metaTitle: "Teamcenter Structure Manager — BOM & Assembly | Tattva PLM",
    metaDescription:
      "Teamcenter Structure Manager implementation for EBOM, MBOM, and SBOM. Expert configuration of BOM views, variants, effectivity, and multi-level assembly management.",
    h1: "Teamcenter Structure Manager",
    tagline: "The backbone of every BOM in Teamcenter.",
    intro:
      "Teamcenter Structure Manager is the primary module for creating and managing product structures — BOMs, assemblies, and all associated data. It is the foundation on which EBOM management, manufacturing BOM, and service BOM are built. Getting the initial configuration right — views, revision rules, BOM columns, effectivity — determines how every downstream process will behave.",
    keyCapabilities: [
      "Multi-level BOM creation and management with revision control",
      "BOM views — Design BOM, Manufacturing BOM, Service BOM configured per program",
      "Option and variant management with configuration expressions",
      "Effectivity — unit, date, and lot-based for program-specific control",
      "Where-used analysis and impacted assembly tracking",
      "BOM compare — baseline vs. current, revision vs. revision",
      "Precise/imprecise BOMs for design vs. manufacturing handoff",
      "CAD structure sync — NX and CATIA assemblies reflected in TC BOM",
      "Quantity, find number, and reference designator management",
      "BOM export to Excel, PDF, and downstream ERP systems",
    ],
    implementationNotes:
      "Structure Manager configuration involves defining BOM view types that match your engineering and manufacturing workflows, setting revision rules appropriate to your release maturity process, and configuring effectivity models to match whether you manage by unit, lot, or date. The most common mistake is using a single BOM view for both design and manufacturing, which creates problems when EBOM and MBOM structures diverge — as they always do in complex products.",
    commonChallenges: [
      {
        title: "BOM view proliferation",
        body: "Teams often create too many BOM views without a clear governance model, leading to confusion about which view represents the 'true' product. We design BOM view hierarchies with clear ownership rules and naming conventions.",
      },
      {
        title: "Effectivity complexity",
        body: "Unit effectivity for serialized products and date effectivity for batch products require different configuration strategies. Mixing both on the same program without a clear model leads to incorrect configuration outputs.",
      },
      {
        title: "Variant configuration errors",
        body: "Incorrectly modeled options and variants produce wrong BOM outputs that propagate into ERP. We validate configuration expressions before go-live with structured test cases covering all option combinations.",
      },
    ],
    relatedModules: [
      { label: "Manufacturing Process Planner", href: "/modules/manufacturing-process-planner" },
      { label: "Change Manager", href: "/modules/change-manager" },
      { label: "Configuration Management", href: "/modules/configuration-management" },
      { label: "Classification", href: "/modules/classification" },
    ],
    faq: [
      {
        q: "What is the difference between EBOM and MBOM in Teamcenter?",
        a: "The EBOM (Engineering BOM) represents the product as designed — it is authored in CAD and managed in TC's Design BOM view. The MBOM (Manufacturing BOM) represents how the product is assembled on the line — it includes process-specific splits, phantom assemblies, and material substitutions. TC Structure Manager supports both views with independent revision and release control.",
      },
      {
        q: "Can Teamcenter Structure Manager handle variant BOMs for configure-to-order products?",
        a: "Yes. TC supports option sets, option values, and configuration expressions that filter BOM items based on selected options. For mass-customization programs, this allows a single generic BOM to produce product-specific configurations. The implementation requires careful modeling of your option structure before building the generic BOM.",
      },
    ],
  },

  "manufacturing-process-planner": {
    metaTitle: "Teamcenter Manufacturing Process Planner (MPP) | Tattva PLM",
    metaDescription:
      "Teamcenter MPP implementation for MBOM creation, process planning, and work instruction authoring. Bridge engineering BOM to manufacturing with Tattva PLM.",
    h1: "Teamcenter Manufacturing Process Planner",
    tagline: "From EBOM to MBOM to shop-floor work instructions.",
    intro:
      "Manufacturing Process Planner (MPP) is the Teamcenter module that bridges engineering design and manufacturing execution. It enables process engineers to create MBOM from EBOM, define manufacturing processes, assign resources, and author work instructions — all linked to the released engineering data. When integrated with Opcenter or SAP PP, MPP becomes the master source for manufacturing routings.",
    keyCapabilities: [
      "EBOM-to-MBOM transformation with manufacturing BOM authoring",
      "Process plan creation with operation sequences and resources",
      "Work instruction authoring with 3D visualization from NX",
      "Resource management — tools, fixtures, and equipment assignment",
      "Time study and cycle time estimation in process plans",
      "Process plan variants for mixed-model manufacturing lines",
      "Change propagation — EBOM changes flagged for MBOM review",
      "Routing export to SAP PP or Opcenter MES",
      "Process plan comparison — engineering release vs. current manufacturing",
      "Digital twin integration with Tecnomatix Plant Simulation",
    ],
    implementationNotes:
      "MPP implementation requires close coordination between engineering and manufacturing process engineers. The key design decisions are: how to handle the EBOM/MBOM split (which components get disaggregated or reorganized for the manufacturing sequence), whether to author work instructions in TC or in a downstream MES, and how to manage process plan variants for different line configurations. ERP routing integration must be designed early — SAP PP's routing structure may not map cleanly to TC process plan hierarchy.",
    commonChallenges: [
      {
        title: "MBOM split strategy",
        body: "Deciding which engineering assemblies need to be split or re-sequenced for manufacturing is a business process decision, not a system decision. Without clear rules, MBOM structures become inconsistent across programs.",
      },
      {
        title: "Work instruction adoption",
        body: "Work instruction authoring in TC is powerful but requires process engineer training and a governance model for who owns each instruction. Teams that skip this step end up with hybrid systems — TC process plans with external Word-based work instructions.",
      },
      {
        title: "Change management integration",
        body: "When EBOM changes are released, MPP must identify impacted MBOM positions and trigger a manufacturing review. Configuring this workflow correctly — with the right notifications and approval steps — is critical for maintaining manufacturing accuracy.",
      },
    ],
    relatedModules: [
      { label: "Structure Manager", href: "/modules/structure-manager" },
      { label: "Change Manager", href: "/modules/change-manager" },
      { label: "Visualization Mockup", href: "/modules/visualization-mockup" },
    ],
    faq: [
      {
        q: "Does Teamcenter MPP replace our MES?",
        a: "No. MPP manages the manufacturing process plan (routing definition) in the PLM environment. The MES (Manufacturing Execution System) manages real-time shop floor execution. MPP and MES are complementary — TC MPP publishes approved routings to the MES, which uses them to sequence and track production orders.",
      },
      {
        q: "Can MPP create work instructions with 3D content?",
        a: "Yes. MPP integrates with NX to embed JT-format 3D views, annotations, and PMI into work instruction steps. The resulting work instructions can be published as interactive 3D HTML or integrated into shop-floor displays via Opcenter or similar systems.",
      },
    ],
  },

  "active-workspace": {
    metaTitle: "Teamcenter Active Workspace (AWC) Implementation | Tattva PLM",
    metaDescription:
      "Teamcenter Active Workspace configuration and customization experts. Modern web UI for PLM — responsive, role-based, and customizable. AWC 6.x implementation services.",
    h1: "Teamcenter Active Workspace",
    tagline: "The modern web interface for Teamcenter PLM.",
    intro:
      "Active Workspace Client (AWC) is the web-based user interface for Teamcenter, replacing the legacy rich client for most user populations. It provides responsive, role-based access to TC data from any browser — no thick client install required. AWC 6.x has matured significantly: it covers the vast majority of common PLM workflows and supports deep customization through declarative XML and GWT-based extensions.",
    keyCapabilities: [
      "Responsive web UI — access Teamcenter from any browser or device",
      "Role-based page configuration — engineers, suppliers, managers see different views",
      "Saved search and advanced search with faceted filtering",
      "BOM compare and side-by-side BOM viewer",
      "Integrated change management — initiate and process ECRs/ECOs from AWC",
      "Document viewer — view CAD JT, Office, and PDF files inline",
      "Dashboard — configurable tiles with PLM KPIs and recent objects",
      "Notification center — workflow task inbox and subscription alerts",
      "Supplier portal — controlled external access without thick client",
      "Mobile-responsive layout for tablet and smartphone access",
    ],
    implementationNotes:
      "AWC configuration is done through site preference XML, stylesheet customization, and command configuration XML files — no Java or JavaScript required for most UI changes. Complex customizations (new panels, custom commands with business logic) require the AWC GWT extension framework. Key deployment decisions include: which user roles get AWC vs. the rich client, how to configure the search experience for each role, and whether to use AWC's supplier portal for external collaboration.",
    commonChallenges: [
      {
        title: "Legacy rich client dependency",
        body: "Some advanced modules — MPP authoring, Classification administration, advanced report creation — still require the rich client. A hybrid deployment plan is needed for user groups with these requirements.",
      },
      {
        title: "Custom rich client panels not migrated",
        body: "Organizations that invested heavily in TC rich client customization need to re-implement those capabilities in AWC. This is a re-development effort, not a migration — the programming model is completely different.",
      },
      {
        title: "Performance at scale",
        body: "AWC with large BOM structures (10,000+ line items) requires proper FSC (File Server Cache) configuration and JT thumbnail optimization. Slow AWC performance is almost always a deployment configuration issue, not a software limitation.",
      },
    ],
    relatedModules: [
      { label: "Structure Manager", href: "/modules/structure-manager" },
      { label: "Change Manager", href: "/modules/change-manager" },
      { label: "Dispatcher", href: "/modules/dispatcher" },
    ],
    faq: [
      {
        q: "Can Active Workspace replace the Teamcenter rich client entirely?",
        a: "For most users, yes. AWC 6.x covers the majority of daily PLM workflows — BOM management, change management, search, document management, and workflow. Some administrative and advanced authoring tasks still require the rich client. We assess your user population and workflows to define which groups can fully migrate to AWC.",
      },
      {
        q: "How difficult is AWC customization?",
        a: "Basic customization (hiding commands, reordering columns, adding custom panels, changing branding) is done through XML configuration and requires no coding. Advanced customization (new business logic, custom integrations) uses the GWT extension framework and requires a developer familiar with AWC's extension model.",
      },
    ],
  },

  classification: {
    metaTitle: "Teamcenter Classification Module Implementation | Tattva PLM",
    metaDescription:
      "Teamcenter Classification setup for part libraries, preferred parts, and component standardization. Reduce part proliferation and improve PLM search with expert classification services.",
    h1: "Teamcenter Classification",
    tagline: "Part standardization and preferred component libraries in Teamcenter.",
    intro:
      "Teamcenter Classification (formerly known as the Classification module or item master) enables organizations to categorize and standardize parts using attribute-based classification hierarchies. Engineers can search the classified library before creating new parts, reducing duplicate part creation and enforcing preferred component usage. For manufacturers with large component libraries, classification is the primary tool for reuse governance.",
    keyCapabilities: [
      "Classification hierarchy — class, subclass, and unit-of-measure management",
      "Attribute definition — standard attributes per class with units and value lists",
      "Preferred parts library — internal standard parts flagged for reuse",
      "Standard parts catalog — integration with off-the-shelf supplier libraries",
      "Classification search — find parts by attribute values, not just name",
      "Part family creation — group similar parts for parametric design reuse",
      "Bulk classification — classify existing parts using import tools",
      "Classification admin — manage class hierarchy and attribute definitions",
      "ECAD library integration — classified electronic components for PCB design",
      "Export to ERP — classified part attributes synchronized to SAP material master",
    ],
    implementationNotes:
      "Classification implementation starts with designing the hierarchy before configuring anything in Teamcenter. A poorly designed hierarchy is very difficult to restructure after data is loaded. The hierarchy should reflect how engineers actually search for parts — by function or form factor — not how purchasing categorizes spend. Attribute definition must be done carefully: too few attributes and the library is unsearchable; too many and classification becomes a burden that engineers avoid.",
    commonChallenges: [
      {
        title: "Hierarchy design errors",
        body: "Classification hierarchies that mirror purchasing commodity codes instead of engineering functional categories result in a library that engineers ignore. The hierarchy must be designed with engineers as the primary users.",
      },
      {
        title: "Existing part data quality",
        body: "Bulk-loading existing parts into classification requires clean, consistent attribute data. Most organizations discover that their ERP material master data is inconsistent — values, units, and formats vary by how parts were originally created.",
      },
      {
        title: "Adoption without governance",
        body: "Classification only reduces part proliferation if engineers are required to search the library before creating new parts. Without a new-part request workflow that enforces library search, the classification library grows stale as engineers create uncategorized parts.",
      },
    ],
    relatedModules: [
      { label: "Structure Manager", href: "/modules/structure-manager" },
      { label: "Import Export", href: "/modules/import-export" },
    ],
    faq: [
      {
        q: "Does Teamcenter Classification include standard parts libraries?",
        a: "TC Classification provides the infrastructure for standard parts libraries. Pre-built content (e.g., fastener libraries, electronic component catalogs) must be purchased from third-party providers or built by your team. We have experience loading IHS, PartLibrary, and supplier-provided catalogs into TC Classification.",
      },
      {
        q: "How long does a classification implementation take?",
        a: "A greenfield classification implementation — hierarchy design, attribute definition, and initial data load — typically takes 8 to 16 weeks depending on the number of classes and the quality of existing part data. The hierarchy design phase is the most time-consuming and requires workshops with engineering and purchasing stakeholders.",
      },
    ],
  },

  "change-manager": {
    metaTitle: "Teamcenter Change Manager — ECR/ECO Workflow | Tattva PLM",
    metaDescription:
      "Teamcenter Change Manager implementation for ECR, ECO, and deviation workflows. Expert configuration of change routing, approvals, and PLM impact analysis.",
    h1: "Teamcenter Change Manager",
    tagline: "Controlled engineering change from request to implementation.",
    intro:
      "Teamcenter Change Manager provides the formal change control process for engineering changes — from initial Change Request (ECR) through Change Order (ECO) to implementation verification. It manages change impact analysis, multi-disciplinary approval routing, and the controlled release of revised parts and assemblies. Properly configured, it is the audit trail that PLM data governance requires.",
    keyCapabilities: [
      "Change Request (ECR) — problem capture, impact assessment, and disposition",
      "Change Order (ECO) — authorized change with affected items and revised solutions",
      "Change Notice (ECN) — notification to manufacturing and supply chain",
      "Impact analysis — automatically identify all affected assemblies and documents",
      "Change routing — sequential and parallel approval with role-based assignment",
      "Revision management — link change solutions to specific item revisions",
      "Deviation and waiver management — temporary non-conformance tracking",
      "Change task tracking — implementation tasks assigned to responsible engineers",
      "MBOM change propagation — engineering changes flagged for manufacturing review",
      "Audit trail — complete change history with timestamps and approver records",
    ],
    implementationNotes:
      "Change Manager configuration centers on designing the change process workflow (ECR and ECO) as BPMN-like diagrams implemented in TC workflow designer. The key decisions are: whether ECR and ECO are separate or combined, what approval roles are required at each stage, how long approvers have to respond, and how change tasks are assigned. The process design must be done with the actual change board participants, not just the PLM team, or the configured process will be bypassed in practice.",
    commonChallenges: [
      {
        title: "Overly complex approval chains",
        body: "Implementing approval workflows that mirror every stakeholder from a legacy paper-based process results in changes that take months. We help design right-sized approval chains that preserve governance without creating unnecessary bottlenecks.",
      },
      {
        title: "Impact analysis not trusted",
        body: "If the Teamcenter product structure is incomplete — items not fully linked, documents not attached — the impact analysis output is wrong and engineers don't trust it. Impact analysis reliability depends entirely on BOM data completeness.",
      },
      {
        title: "ECR vs ECO process not defined",
        body: "Many organizations implement Change Manager before deciding whether they need a two-stage process (ECR → ECO) or a single-stage process. The answer depends on organizational size, regulatory requirements, and the typical cost of changes. We run a process workshop before configuring any workflows.",
      },
    ],
    relatedModules: [
      { label: "Structure Manager", href: "/modules/structure-manager" },
      { label: "Requirements Management", href: "/modules/requirements-management" },
      { label: "Document Management", href: "/solutions/teamcenter-document-management" },
    ],
    faq: [
      {
        q: "Can Teamcenter Change Manager integrate with SAP for change notifications?",
        a: "Yes. TC-SAP integration can trigger material master changes, routing changes, and production order blocks in SAP when an ECO is released. This is part of the standard TC-SAP integration framework (TC-SAP BOM/routing transfer). The specific triggers and SAP object types affected must be configured per your ERP business processes.",
      },
      {
        q: "Does TC Change Manager support deviation and waiver management?",
        a: "Yes. TC Change Manager includes deviation (planned departure from specification before production) and waiver (after-the-fact approval for a non-conformance already produced) as standard change types. Both include expiry dates, affected serial numbers or lots, and approval workflows separate from standard ECR/ECO.",
      },
    ],
  },

  "requirements-management": {
    metaTitle: "Teamcenter Requirements Management with Polarion | Tattva PLM",
    metaDescription:
      "Teamcenter and Polarion requirements management implementation. Link system requirements to PLM design data, test cases, and change records. MBSE-ready setup.",
    h1: "Teamcenter Requirements Management",
    tagline: "Requirements traceability from specification to verified design.",
    intro:
      "Teamcenter Requirements Management — native TC RM or through Siemens Polarion integration — provides the link between customer and system requirements and the PLM product data that satisfies them. For regulated industries (aerospace, medical devices, automotive ASPICE), requirements traceability from specification through design, verification, and validation is a compliance requirement. We implement RM solutions that work in practice, not just on paper.",
    keyCapabilities: [
      "Requirements capture — structured requirements with attributes and classifications",
      "Requirement types — shall, should, and derived requirements with verification method",
      "Traceability links — requirements to design items, test cases, and change records",
      "Coverage matrix — which requirements are satisfied, tested, and closed",
      "Requirement change management — controlled change with impact to linked design data",
      "Polarion integration — bi-directional sync between Polarion RM and TC PLM",
      "DOORS integration — requirements import from IBM DOORS with link preservation",
      "Verification status tracking — test results linked to requirement verification evidence",
      "Requirements export — PDF specification generation from TC RM data",
      "Review and approval — formal requirements review with stakeholder sign-off",
    ],
    implementationNotes:
      "Requirements Management implementation starts with defining the requirements hierarchy — system, subsystem, and component requirements — and the verification method for each. The traceability model must be defined before configuration: which TC object types link to requirements, at what level of granularity, and who is responsible for maintaining links. For Polarion integration, the synchronization scope (which requirements travel into TC and which TC objects travel into Polarion) requires careful design.",
    commonChallenges: [
      {
        title: "Traceability maintained only at milestone",
        body: "Teams often establish requirement-to-design traceability at program kickoff and never maintain it. Without process enforcement and regular coverage reports, the traceability matrix becomes fiction by the time it is audited.",
      },
      {
        title: "Too granular too early",
        body: "Trying to trace every derived requirement to individual parts at concept stage creates maintenance burden without value. We recommend a phased traceability approach — system-level first, subsystem traceability added at detailed design.",
      },
      {
        title: "Text-based requirements vs. model-based",
        body: "Organizations moving toward MBSE want to trace SysML model elements (not text requirements) to PLM data. This requires the Polarion-Capella or Polarion-MagicDraw integration in addition to TC-Polarion.",
      },
    ],
    relatedModules: [
      { label: "Change Manager", href: "/modules/change-manager" },
      { label: "Quality Management", href: "/modules/quality-management" },
    ],
    faq: [
      {
        q: "Does Teamcenter native RM replace Polarion?",
        a: "TC native RM is suitable for basic requirements capture and traceability — linking requirements to design items and tracking verification status. Polarion is a dedicated ALM/RM platform with more powerful workflows, review cycles, and regulatory compliance templates. For regulated programs (DO-178, ISO 26262, IEC 62443), Polarion with TC integration is typically the stronger choice.",
      },
      {
        q: "Can we import requirements from Excel into Teamcenter?",
        a: "Yes. TC RM supports Excel-based requirement import through the TC Import/Export framework. Requirements with parent-child hierarchy, attributes, and verification methods can be imported. We build templates and import utilities to migrate existing Excel-based requirement sets into TC or Polarion.",
      },
    ],
  },

  "product-cost-management": {
    metaTitle: "Teamcenter Product Cost Management (PCM) | Tattva PLM",
    metaDescription:
      "Teamcenter Product Cost Management implementation for should-cost analysis, target costing, and BOM-linked cost rollup. Drive cost decisions early in design.",
    h1: "Teamcenter Product Cost Management",
    tagline: "Should-cost analysis directly linked to your Teamcenter BOM.",
    intro:
      "Teamcenter Product Cost Management (PCM) — formerly aPriori before Siemens acquired its own solution — enables engineers and cost analysts to estimate manufacturing costs directly from CAD geometry and BOM data in Teamcenter. Cost estimates are calculated from material content, manufacturing processes, machine rates, and labor rates — giving design teams cost feedback during design rather than after tooling is committed.",
    keyCapabilities: [
      "Automatic cost estimation from CAD geometry — no manual input required",
      "Material cost — linked to classified material library with current rates",
      "Process cost — machining, casting, injection molding, sheet metal process cost models",
      "BOM-level cost rollup — component costs aggregated to assembly level",
      "Target cost management — set cost targets and track compliance per BOM level",
      "Make vs. buy analysis — total cost comparison for sourcing decisions",
      "Cost scenario comparison — compare cost across design alternatives",
      "Supplier quote comparison — compare estimated vs. actual supplier quotes",
      "Cost history — track cost changes through design iterations",
      "Report generation — cost breakdown by material, labor, and overhead",
    ],
    implementationNotes:
      "PCM implementation requires configuring cost models for the manufacturing processes relevant to your products. Out-of-the-box process cost models are included for common processes (machining, injection molding, sheet metal), but calibration to your actual machine rates, labor rates, and overhead factors is essential for useful estimates. The BOM-CAD-cost linkage must be set up correctly so that design changes in NX automatically trigger cost recalculation.",
    commonChallenges: [
      {
        title: "Uncalibrated cost models",
        body: "Using default machine rates and labor rates produces estimates that don't match actual quotes. PCM requires a calibration phase using historical should-cost data and actual supplier quotes to tune the cost models to your supply base.",
      },
      {
        title: "Cost analyst adoption",
        body: "PCM is most valuable when engineers use it directly, not when it is used only by a cost analyst team. Embedding cost feedback in the design workflow requires UI integration and training for design engineers, not just cost specialists.",
      },
    ],
    relatedModules: [
      { label: "Structure Manager", href: "/modules/structure-manager" },
      { label: "Classification", href: "/modules/classification" },
      { label: "Change Manager", href: "/modules/change-manager" },
    ],
    faq: [
      {
        q: "How accurate are Teamcenter PCM cost estimates?",
        a: "After calibration to your supply base, PCM estimates are typically within 15–25% of actual supplier quotes for early design stages — which is sufficient for design-phase trade studies. Accuracy improves as designs mature and more geometric detail is available. The goal is directional cost accuracy for design decisions, not precision for contract pricing.",
      },
    ],
  },

  "program-management": {
    metaTitle: "Teamcenter Program Management Module | Tattva PLM",
    metaDescription:
      "Teamcenter Program Management setup for milestone tracking, deliverable management, and schedule integration. Connect PLM data to program status dashboards.",
    h1: "Teamcenter Program Management",
    tagline: "PLM-linked program schedules and milestone tracking.",
    intro:
      "Teamcenter Program Management connects PLM deliverables — design releases, BOM milestones, drawing packages — to program schedules and gate review readiness. Unlike standalone project management tools, TC Program Management ties task completion to actual PLM data state, so gate readiness is based on whether items are actually released — not on self-reported status in a spreadsheet.",
    keyCapabilities: [
      "Milestone and gate definition — program gates linked to PLM deliverable status",
      "Task management — TC tasks assigned to team members with due dates",
      "Schedule integration — MS Project and Primavera P6 schedule import",
      "Deliverable tracking — link schedule tasks to TC items that must be released",
      "Dashboard reporting — gate readiness view across all open programs",
      "Resource loading — track team capacity across concurrent programs",
      "Risk register — program risks linked to impacted design areas",
      "Earned value management — planned vs. actual based on PLM release data",
      "Gate review package — auto-assembled gate deliverable package from TC data",
      "Cross-program visibility — portfolio-level view of all program health indicators",
    ],
    implementationNotes:
      "Program Management implementation starts with defining your gate review model — what deliverables are required at each gate, and which TC object states (released, baselined, approved) constitute completion. The schedule linkage must be configured so that PLM delivery status updates schedule task completion automatically. Without this linkage, TC Program Management becomes just another project tracking tool.",
    commonChallenges: [
      {
        title: "Gate criteria not defined",
        body: "Organizations often configure TC Program Management without having defined what 'done' means for each gate. The module enforces what is configured — if gate criteria are vague, the dashboard shows false green.",
      },
      {
        title: "Parallel project management tools",
        body: "Teams that maintain both TC Program Management and Jira or MS Project for the same program create data duplication and reporting inconsistency. Consolidation requires agreement on which tool is the system of record.",
      },
    ],
    relatedModules: [
      { label: "Change Manager", href: "/modules/change-manager" },
      { label: "Quality Management", href: "/modules/quality-management" },
    ],
    faq: [
      {
        q: "Can Teamcenter Program Management integrate with MS Project?",
        a: "Yes. TC Program Management supports bi-directional integration with MS Project. Schedules can be imported from Project, and TC task completion status can update Project schedule progress. The integration covers task start/finish dates, percent complete, and resource assignments.",
      },
    ],
  },

  "quality-management": {
    metaTitle: "Teamcenter Quality Management (TQM) Implementation | Tattva PLM",
    metaDescription:
      "Teamcenter Quality Management for APQP, PPAP, FMEA, and nonconformance tracking. PLM-integrated quality workflows for automotive and regulated manufacturers.",
    h1: "Teamcenter Quality Management",
    tagline: "APQP, PPAP, and FMEA managed inside your PLM system.",
    intro:
      "Teamcenter Quality Management (TQM) integrates product quality processes — APQP planning, PPAP documentation, FMEA, control plans, and nonconformance management — with the engineering data in Teamcenter. By connecting quality records to the parts and assemblies they govern, TC Quality eliminates the version mismatch between engineering revisions and quality documents that plagues organizations using disconnected quality systems.",
    keyCapabilities: [
      "APQP planning — activity tracking against automotive APQP phases",
      "PPAP package — PPAP elements linked to TC part data and released drawings",
      "DFMEA and PFMEA — structured failure mode analysis linked to design and process data",
      "Control plan — linked to FMEA and manufacturing process plan",
      "Measurement system analysis (MSA) — gage study records with part linkage",
      "Nonconformance management — NCR creation, disposition, and SCAR issuance",
      "Corrective action (8D) — structured 8D with root cause and containment steps",
      "First article inspection (FAI) — AS9102 FAI records linked to engineering data",
      "Quality gate review — quality readiness linked to program gate deliverables",
      "Customer complaint management — field complaint to corrective action linkage",
    ],
    implementationNotes:
      "TQM implementation requires mapping your existing quality process to TC Quality data types. PPAP element types, FMEA templates, and NCR disposition workflows must all be configured. For automotive suppliers, the integration with IATF 16949 requirements and customer-specific requirements (CSR) must be reflected in the PPAP and control plan templates. For aerospace, AS9100 and AS9102 record requirements govern FAI configuration.",
    commonChallenges: [
      {
        title: "Quality documents disconnected from revisions",
        body: "FMEAs and control plans linked to a part without revision tracking become incorrect when the part is revised. TC Quality links quality documents to specific item revisions, ensuring that document-part alignment is always visible.",
      },
      {
        title: "PPAP status not visible to program teams",
        body: "PPAP status is often tracked in spreadsheets visible only to quality teams. TC Quality with a supplier portal allows OEM program teams to see PPAP submission status in real time.",
      },
    ],
    relatedModules: [
      { label: "Change Manager", href: "/modules/change-manager" },
      { label: "Supplier Management", href: "/modules/supplier-management" },
    ],
    faq: [
      {
        q: "Does Teamcenter Quality Management support IATF 16949?",
        a: "Yes. TC Quality Management includes APQP, PPAP, FMEA, and control plan functionality aligned to IATF 16949 requirements. Configuration of specific PPAP element types, submission levels, and approval workflows must be done per customer-specific requirements.",
      },
    ],
  },

  "configuration-management": {
    metaTitle: "Teamcenter Configuration Management for Aerospace | Tattva PLM",
    metaDescription:
      "Teamcenter Configuration Management for serialized products, as-designed and as-built BOM, and baseline management. Aerospace and defense CM implementation experts.",
    h1: "Teamcenter Configuration Management",
    tagline: "As-designed, as-built, and as-maintained — controlled in Teamcenter.",
    intro:
      "Teamcenter Configuration Management provides the controlled baseline management, as-designed/as-built/as-maintained BOM traceability, and serialized item effectivity required for aerospace, defence, and complex industrial products. TC CM implements the CMII and AS9100 configuration management principles that govern how product configurations are defined, controlled, and audited across the product lifecycle.",
    keyCapabilities: [
      "Baseline management — formal product baselines with controlled change",
      "Effectivity — unit, lot, and date-based effectivity for serialized products",
      "As-designed BOM — released engineering configuration at point in time",
      "As-built BOM — actual serial number configuration as-manufactured",
      "As-maintained BOM — field configuration including service modifications",
      "Configuration audit — functional and physical configuration audit support",
      "Change effectivity — changes applied to specific serial numbers or units",
      "Configuration status accounting — complete CM audit trail",
      "End item configuration — per-serial-number BOM management",
      "Retrofit management — configuration changes applied to fielded units",
    ],
    implementationNotes:
      "Configuration Management implementation for aerospace/defence requires careful alignment with the CM plan — the contractual document that governs configuration identification, control, status accounting, and audits. The TC data model must be designed to support the serial number schema, the baseline naming convention, and the change control authority structure specified in the CM plan before any configuration is done in the system.",
    commonChallenges: [
      {
        title: "As-built BOM capture",
        body: "Capturing actual as-built configurations (what was physically installed on a specific serial number) requires a manufacturing data capture process — either from MES scan data or manual recording. Without this data, as-built BOM is a fiction.",
      },
      {
        title: "Effectivity complexity",
        body: "Programs with both block upgrades and individual unit changes require a hybrid effectivity model. TC supports this but the model must be designed carefully to avoid effectivity conflicts.",
      },
    ],
    relatedModules: [
      { label: "Structure Manager", href: "/modules/structure-manager" },
      { label: "Change Manager", href: "/modules/change-manager" },
      { label: "Service Lifecycle Management", href: "/modules/service-lifecycle-management" },
    ],
    faq: [
      {
        q: "Does Teamcenter Configuration Management support DO-178C or DEF STAN requirements?",
        a: "TC CM provides the infrastructure for configuration management processes required by DO-178C, DEF STAN 05-57, and MIL-HDBK-61 — baselines, change control, status accounting, and audit. The specific data capture and reporting formats required by each standard must be configured per contract requirements.",
      },
    ],
  },

  "supplier-management": {
    metaTitle: "Teamcenter Supplier Management & Collaboration | Tattva PLM",
    metaDescription:
      "Teamcenter supplier portal and collaboration setup. Share controlled CAD and BOM data with suppliers securely. PPAP submission and supplier quality management.",
    h1: "Teamcenter Supplier Management",
    tagline: "Controlled data sharing with your supply chain.",
    intro:
      "Teamcenter Supplier Management and collaboration capabilities allow OEMs to share controlled product data — drawings, CAD models, specifications, and BOM extracts — with suppliers through a governed portal. Suppliers can submit PPAP packages, respond to RFQs with technical data, and participate in the change process — all without direct access to the OEM's Teamcenter production environment.",
    keyCapabilities: [
      "Supplier portal — AWC-based web interface for controlled supplier access",
      "Data package creation — curated data packages with controlled content",
      "Drawing and spec release — controlled release to specific suppliers",
      "PPAP submission — suppliers upload PPAP elements directly to TC",
      "RFQ technical data — share technical data with quoting suppliers",
      "Supplier quality records — NCR and SCAR management with supplier visibility",
      "Change notification — notify affected suppliers when engineering changes are released",
      "Data access control — access rights managed per supplier, per data type",
      "Watermarking — released drawings watermarked with supplier name and date",
      "Audit trail — complete record of what was shared with whom and when",
    ],
    implementationNotes:
      "Supplier portal implementation requires careful access control design — which data types each supplier category can see, how data packages are reviewed and approved before transmission, and how supplier-submitted data is incorporated into TC. The security model for external access (authentication, IP restriction, data encryption) must be defined with IT security before implementation begins.",
    commonChallenges: [
      {
        title: "Supplier onboarding friction",
        body: "Suppliers who must learn a new system to access data resist adoption. The portal must be simple enough that suppliers with no PLM experience can submit PPAP documents or download drawings without training.",
      },
    ],
    relatedModules: [
      { label: "Quality Management", href: "/modules/quality-management" },
      { label: "Change Manager", href: "/modules/change-manager" },
    ],
    faq: [
      {
        q: "Does the Teamcenter supplier portal require suppliers to buy licenses?",
        a: "Supplier access through the TC Active Workspace supplier portal uses named user or concurrent licenses managed by the OEM. Suppliers do not need to purchase Teamcenter licenses — the OEM allocates a pool of supplier-access licenses. Licensing model and cost depend on the number of active supplier users.",
      },
    ],
  },

  "service-lifecycle-management": {
    metaTitle: "Teamcenter Service Lifecycle Management (SLM) | Tattva PLM",
    metaDescription:
      "Teamcenter SLM implementation for service BOM, maintenance planning, and technical publications. Manage as-maintained configuration and service parts catalog.",
    h1: "Teamcenter Service Lifecycle Management",
    tagline: "Manage the product after it leaves the factory.",
    intro:
      "Teamcenter Service Lifecycle Management (SLM) extends PLM coverage into the operational phase — managing service BOMs, maintenance task analysis (MTA), illustrated parts catalogs (IPC), and as-maintained configuration for complex fielded products. For aerospace and defence, industrial equipment, and commercial vehicle OEMs, SLM closes the loop between design, manufacturing, and the service organization.",
    keyCapabilities: [
      "Service BOM — as-maintained product structure per serial number",
      "Maintenance task analysis — MTA linked to service BOM and time intervals",
      "Illustrated parts catalog — IPC/IPL publication generated from TC service data",
      "Service bulletin management — service modification instructions with applicability",
      "Spare parts management — service parts identification and supersession tracking",
      "Technical manual authoring — maintenance and overhaul procedure documentation",
      "Installation and removal instructions — step-by-step with 3D visualization",
      "Service change management — retrofit kit design and applicability tracking",
      "Field service reporting — service event records linked to serial number history",
      "Warranty claims — warranty event tracking linked to design and manufacturing records",
    ],
    implementationNotes:
      "SLM implementation requires the as-built BOM to be in place — SLM manages what happens to fielded products, so it needs to know the starting configuration of each serial number. The service BOM and maintenance plan are then built on top of the as-built foundation. S1000D or ATA 100 publication standards may govern the technical manual output format for aerospace and defence programs.",
    commonChallenges: [
      {
        title: "As-built data not available",
        body: "SLM's value depends on accurate as-built BOM data. Organizations that have not implemented as-built capture in manufacturing must first address that gap before SLM can be effective.",
      },
    ],
    relatedModules: [
      { label: "Configuration Management", href: "/modules/configuration-management" },
      { label: "Structure Manager", href: "/modules/structure-manager" },
    ],
    faq: [
      {
        q: "Can Teamcenter SLM generate S1000D technical publications?",
        a: "TC SLM can output structured technical content that is used as the source for S1000D data modules. Direct CSDB-ready S1000D output requires additional publishing configuration and may need a third-party technical publishing tool (e.g., Cortona3D or Arbortext) integrated with TC.",
      },
    ],
  },

  "visualization-mockup": {
    metaTitle: "Teamcenter Visualization Mockup (VMU) | Tattva PLM",
    metaDescription:
      "Teamcenter Visualization Mockup setup for JT-based digital mockup reviews. Configure Vis Mockup for design review, clearance analysis, and 3D collaboration.",
    h1: "Teamcenter Visualization Mockup",
    tagline: "Full-product digital mockup directly from your PLM BOM.",
    intro:
      "Teamcenter Visualization Mockup (VMU) provides a PLM-linked digital mockup environment where multi-CAD assemblies can be loaded, reviewed, and analyzed without requiring CAD authoring seats. JT-format lightweight geometry is streamed from TC to the Mockup environment, enabling cross-functional design reviews, clearance and interference checks, and 3D markup — all linked to TC product structure and change records.",
    keyCapabilities: [
      "Full-product digital mockup — multi-CAD JT assembly up to millions of parts",
      "Interference and clearance analysis — detect clashes without CAD seats",
      "3D markup and annotation — capture review comments linked to TC items",
      "Section cuts and measurements — geometry interrogation in the mockup viewer",
      "BOM-linked navigation — select components from BOM to highlight in 3D",
      "Comparison visualization — compare two revisions with color-coded differences",
      "Large assembly optimization — level-of-detail streaming for performance",
      "DMU review workflow — formalized review process with issue tracking",
      "Snapshot and report generation — capture mockup states for gate review packages",
      "Mobile viewer — JT Stream viewer for tablet-based shop floor review",
    ],
    implementationNotes:
      "VMU performance is determined primarily by JT data quality and the TC Dispatcher configuration that generates JT from CAD. Poor JT — oversized files, missing LOD levels — makes the mockup unusable for large assemblies. The Dispatcher translation pipeline for each CAD format (NX, CATIA, Creo) must be configured and tuned before VMU is deployed to end users.",
    commonChallenges: [
      {
        title: "JT file size and performance",
        body: "Full-vehicle or full-aircraft assemblies with unoptimized JT geometry can reach hundreds of gigabytes. VMU requires LOD (level-of-detail) JT generation configured in Dispatcher, plus hardware-accelerated graphics on client workstations.",
      },
    ],
    relatedModules: [
      { label: "Lifecycle Viewer", href: "/modules/lifecycle-viewer" },
      { label: "Dispatcher", href: "/modules/dispatcher" },
      { label: "Active Workspace", href: "/modules/active-workspace" },
    ],
    faq: [
      {
        q: "What CAD formats does Teamcenter Visualization Mockup support?",
        a: "VMU works with JT format — a Siemens lightweight 3D format. JT is generated from native CAD (NX, CATIA V5/V6, Creo, SolidWorks, STEP) through Teamcenter Dispatcher or the TC integration connectors. Once in JT, the source CAD authoring tool is irrelevant — all formats are displayed in the same VMU environment.",
      },
    ],
  },

  "lifecycle-viewer": {
    metaTitle: "Teamcenter Lifecycle Viewer (Embedded Viewer) | Tattva PLM",
    metaDescription:
      "Teamcenter Lifecycle Viewer configuration for in-browser CAD, drawing, and document viewing. Enable PLM data viewing without CAD licenses across your organization.",
    h1: "Teamcenter Lifecycle Viewer",
    tagline: "View CAD, drawings, and documents inside Teamcenter without CAD seats.",
    intro:
      "Teamcenter Lifecycle Viewer (TcVis) provides embedded viewing of CAD models, engineering drawings, and documents directly within the Teamcenter rich client and Active Workspace — no separate CAD license required. Engineers, manufacturing, quality, purchasing, and management can view 3D models, drawings, and markups for collaboration and review without needing NX, CATIA, or Creo installed.",
    keyCapabilities: [
      "Embedded 3D JT viewer — view NX, CATIA, Creo geometry in TC directly",
      "2D drawing viewer — view and markup engineering drawings in TC",
      "Office document viewer — Excel, Word, and PDF viewing in TC",
      "Markup and redline — create review markups linked to TC items",
      "PMI display — Product Manufacturing Information visible in 3D viewer",
      "BOM-synchronized highlighting — select BOM item to highlight in 3D view",
      "Comparison view — side-by-side 3D comparison of two revisions",
      "Printing — print drawings and documents from TC with access control",
      "Snapshot capture — capture viewer states for change records and reports",
      "Mobile-compatible — JT Stream view compatible with iPad for shop floor",
    ],
    implementationNotes:
      "Lifecycle Viewer configuration requires Dispatcher to be set up for JT generation from each CAD format in your environment. Without properly generated JT, the viewer shows empty geometry. For drawing viewing, drawing PDF generation via Dispatcher must also be configured. The viewer is embedded in both the rich client and AWC — configuration differs slightly for each.",
    commonChallenges: [
      {
        title: "Missing JT for legacy data",
        body: "Historical CAD data uploaded to TC before JT generation was configured shows no 3D geometry in the viewer. A bulk JT backfill job via Dispatcher is required for legacy data to become visible.",
      },
    ],
    relatedModules: [
      { label: "Dispatcher", href: "/modules/dispatcher" },
      { label: "Visualization Mockup", href: "/modules/visualization-mockup" },
      { label: "Active Workspace", href: "/modules/active-workspace" },
    ],
    faq: [
      {
        q: "Can the Teamcenter Lifecycle Viewer replace CAD licenses for non-design users?",
        a: "For viewing and markup only — yes. TcVis allows non-design users (manufacturing, quality, program management) to view 3D models and drawings without NX or CATIA licenses. CAD authoring seats are still required for engineers who create or modify geometry.",
      },
    ],
  },

  dispatcher: {
    metaTitle: "Teamcenter Dispatcher Configuration & Optimization | Tattva PLM",
    metaDescription:
      "Teamcenter Dispatcher setup for automated JT generation, PDF creation, and CAD translation. Expert configuration for NX, CATIA, Creo, and multi-format TC environments.",
    h1: "Teamcenter Dispatcher",
    tagline: "Automated CAD translation and file generation for your TC environment.",
    intro:
      "Teamcenter Dispatcher is the automated translation and processing engine that runs CAD-to-JT conversion, drawing-to-PDF generation, and other file transformation tasks in the background. When a designer checks in a new revision in NX or CATIA, Dispatcher automatically generates JT for visualization, PDF for drawing viewing, and any other derived formats required by downstream systems — without manual intervention.",
    keyCapabilities: [
      "NX-to-JT — automated JT generation from NX part and assembly files",
      "CATIA-to-JT — JT generation from CATIA V5, V6, and 3DX files",
      "Creo-to-JT — JT generation from PTC Creo parametric files",
      "STEP/IGES export — automated neutral format generation on check-in",
      "Drawing-to-PDF — NX and CATIA drawing PDF generation for viewer",
      "Queue management — translation job queuing with priority and retry",
      "Server farm — distributed Dispatcher servers for large CAD environments",
      "Failure alerting — notification when translation jobs fail, with log access",
      "Custom handlers — user-defined translation tasks using Dispatcher framework",
      "Status monitoring — job status dashboard with success/failure history",
    ],
    implementationNotes:
      "Dispatcher configuration requires CAD authoring software installed on the Dispatcher server machines — NX must be installed on the server to generate NX-based JT. This often surprises organizations that expect JT generation to be a pure server-side process. Server sizing, license allocation for server-side CAD runs, and queue throughput must all be planned before Dispatcher deployment.",
    commonChallenges: [
      {
        title: "Server-side CAD licensing",
        body: "Dispatcher needs NX, CATIA, or Creo licenses allocated to the server to generate JT. Organizations often don't budget for these server-side licenses. Batch JT generation of a full product library requires significant license throughput.",
      },
      {
        title: "Translation failure root cause",
        body: "JT translation failures are often caused by CAD file issues — dangling references, missing external features, or memory limits exceeded. Diagnosing failures requires reading Dispatcher logs and understanding the CAD file structure.",
      },
    ],
    relatedModules: [
      { label: "Lifecycle Viewer", href: "/modules/lifecycle-viewer" },
      { label: "Visualization Mockup", href: "/modules/visualization-mockup" },
      { label: "Import Export", href: "/modules/import-export" },
    ],
    faq: [
      {
        q: "How many Dispatcher servers do we need?",
        a: "Dispatcher server sizing depends on the volume of CAD check-ins per day and the required turnaround time for JT generation. For environments with 50–200 active CAD users, one to two Dispatcher servers with 8–16 cores each is typically sufficient. High-volume environments (automotive OEM programs) may need a Dispatcher farm with dedicated servers per CAD format.",
      },
    ],
  },

  "multi-site": {
    metaTitle: "Teamcenter Multi-Site Collaboration (MSC) Setup | Tattva PLM",
    metaDescription:
      "Teamcenter Multi-Site Collaboration implementation for globally distributed PLM. Remote site configuration, data federation, and replication for multi-location programs.",
    h1: "Teamcenter Multi-Site Collaboration",
    tagline: "One PLM environment spanning multiple locations worldwide.",
    intro:
      "Teamcenter Multi-Site Collaboration (MSC) allows geographically distributed organizations to share TC data across multiple site databases while maintaining site autonomy and performance. Remote sites can access and modify TC data owned by other sites, with replication and ownership transfer managed through TC's federated architecture. MSC is the foundation for global PLM programs spanning engineering teams on multiple continents.",
    keyCapabilities: [
      "Multi-site federation — multiple TC databases sharing a common PLM namespace",
      "Remote object access — engineers at any site access data from any site",
      "Ownership transfer — TC data ownership moved between sites for update rights",
      "Site replication — critical data replicated to local sites for performance",
      "Checkout across sites — engineers check out and lock data owned by remote sites",
      "Change propagation — change records and notifications across all sites",
      "Site-specific access control — data visibility rules per site",
      "Periodic synchronization — scheduled replication for offline or low-bandwidth sites",
      "Master site configuration — global administration from a designated master site",
      "Disaster recovery — site-level database failover configuration",
    ],
    implementationNotes:
      "MSC implementation is one of the most complex TC deployments. The network topology — latency, bandwidth, and firewall rules between sites — directly determines MSC performance and architecture choices. High-latency links (>100ms) require replication-heavy strategies; low-latency links can use more live access. MSC should be designed and tested in a staging environment before production rollout.",
    commonChallenges: [
      {
        title: "Ownership contention",
        body: "Multiple sites wanting to edit the same TC object simultaneously leads to ownership conflicts. Clear data ownership rules — which site owns which product areas — must be defined and enforced before go-live.",
      },
      {
        title: "Replication lag",
        body: "Sites working with replicated data may see stale data if replication intervals are too long. Tuning replication frequency versus network load is a continuous operational task in MSC environments.",
      },
    ],
    relatedModules: [
      { label: "Active Workspace", href: "/modules/active-workspace" },
      { label: "Import Export", href: "/modules/import-export" },
    ],
    faq: [
      {
        q: "Can Teamcenter MSC work over a VPN?",
        a: "Yes. TC MSC operates over standard TCP/IP and works over VPN. Performance is determined by VPN throughput and latency. For sites connected only by high-latency VPN (>100ms), a replication-first strategy with less live access is recommended.",
      },
    ],
  },

  "compliance-manager": {
    metaTitle: "Teamcenter Compliance Manager — REACH, RoHS, IMDS | Tattva PLM",
    metaDescription:
      "Teamcenter Compliance Manager for REACH, RoHS, and IMDS product compliance. Automate substance tracking and compliance reporting from your TC BOM.",
    h1: "Teamcenter Compliance Manager",
    tagline: "REACH, RoHS, and IMDS compliance directly from your PLM BOM.",
    intro:
      "Teamcenter Compliance Manager automates product substance compliance — tracking restricted substances per REACH SVHC, RoHS, California Prop 65, and automotive IMDS — directly from the Teamcenter BOM. Instead of manually aggregating compliance data in spreadsheets, Compliance Manager collects material declarations from suppliers, rolls up substance content through the BOM, and generates compliance reports per product configuration.",
    keyCapabilities: [
      "Material declaration collection — supplier substance declarations collected in TC",
      "REACH SVHC tracking — substance identification against current REACH candidate list",
      "RoHS compliance — restricted substance verification against RoHS thresholds",
      "IMDS submission — automotive material data system reporting for OEM submission",
      "BOM-level rollup — substance content aggregated through multi-level BOM",
      "Compliance status dashboard — green/amber/red compliance status per part",
      "Conflict mineral reporting — 3TG substance tracking for Dodd-Frank compliance",
      "Compliance certificates — generate compliance declarations from TC data",
      "Supplier data quality — track supplier declaration completeness and accuracy",
      "Regulation updates — substance lists updated as SVHC candidate list expands",
    ],
    implementationNotes:
      "Compliance Manager implementation requires mapping your BOM items to compliance classes and configuring the material declaration workflow for suppliers. The supplier data collection process — how declarations are requested, submitted, and validated — must be designed before configuration. Initial substance data for existing parts requires either supplier outreach or third-party substance database subscription.",
    commonChallenges: [
      {
        title: "Supplier declaration quality",
        body: "Compliance results are only as good as the supplier declarations. Suppliers who provide incomplete or inaccurate material declarations undermine the compliance rollup. A supplier declaration governance process is required.",
      },
    ],
    relatedModules: [
      { label: "Supplier Management", href: "/modules/supplier-management" },
      { label: "Classification", href: "/modules/classification" },
    ],
    faq: [
      {
        q: "Does Teamcenter Compliance Manager support the latest REACH SVHC list?",
        a: "TC Compliance Manager connects to regularly updated substance databases. Updates to the REACH SVHC candidate list (published twice yearly by ECHA) require updating the substance database subscription. We configure automatic database updates so compliance status reflects the current regulatory list.",
      },
    ],
  },

  "gateway-nx": {
    metaTitle: "Teamcenter Gateway for NX — CAD/PLM Integration | Tattva PLM",
    metaDescription:
      "Teamcenter Gateway for NX configuration for seamless CAD-PLM integration. Managed check-in, revision control, BOM sync, and TC-NX lifecycle management experts.",
    h1: "Teamcenter Gateway for NX",
    tagline: "Native Teamcenter integration for Siemens NX users.",
    intro:
      "Teamcenter Gateway for NX (TCGNX) is the native integration layer between NX CAD and Teamcenter PLM. It is not a connector — it is built into NX and provides direct PLM operations (check-in, check-out, revision management, lifecycle state changes) from within the NX session. For organizations running NX as their primary CAD tool, correct TCGNX configuration is the foundation of every PLM workflow.",
    keyCapabilities: [
      "Managed check-in and check-out — NX files managed with TC revision control",
      "BOM sync — NX assembly structure synchronized to TC product structure",
      "Lifecycle state management — set and query item state from within NX",
      "Attribute synchronization — NX part attributes mapped to TC item attributes",
      "Dataset management — NX part, assembly, and drawing files managed as TC datasets",
      "Clone and revision — correct revision creation from NX without data corruption",
      "BOM compare — compare NX assembly to TC BOM to identify sync drift",
      "Dispatcher trigger — JT generation triggered automatically on check-in from NX",
      "Team Center navigator in NX — browse and open TC objects from within NX",
      "Configuration rules — TC configuration applied to NX assembly open",
    ],
    implementationNotes:
      "TCGNX configuration requires TC environment files to be installed and maintained on all NX workstations. Attribute mapping between NX and TC must be defined in mapping files — inconsistently mapped attributes cause BOM discrepancies. The most common issue is stale environment files after TC upgrades, which cause NX-TC connectivity failures.",
    commonChallenges: [
      {
        title: "Environment file drift after upgrades",
        body: "After TC server upgrades, NX client environment files may become incompatible. A controlled upgrade process with workstation rollout and testing is required to prevent connectivity failures.",
      },
      {
        title: "BOM sync errors",
        body: "NX assembly check-in creates TC product structure — but errors in the mapping configuration lead to missing or duplicated BOM items. Systematic BOM sync validation after each configuration change is essential.",
      },
    ],
    relatedModules: [
      { label: "Structure Manager", href: "/modules/structure-manager" },
      { label: "Dispatcher", href: "/modules/dispatcher" },
      { label: "Active Workspace", href: "/modules/active-workspace" },
    ],
    faq: [
      {
        q: "Can Teamcenter Gateway for NX work with NX in a Citrix/VDI environment?",
        a: "Yes. TC Gateway for NX works in virtualized NX environments (Citrix, VMware Horizon) with appropriate GPU pass-through for 3D graphics. The TC environment configuration approach is the same — the TC server environment files are delivered to the VDI NX session through normal NX configuration mechanisms.",
      },
    ],
  },

  "gateway-catia": {
    metaTitle: "Teamcenter Gateway for CATIA V5/V6 Integration | Tattva PLM",
    metaDescription:
      "Teamcenter Gateway for CATIA V5 and V6 configuration for CAD-PLM integration. Check-in, BOM sync, JT generation, and multi-CAD environments with NX.",
    h1: "Teamcenter Gateway for CATIA",
    tagline: "Seamless CATIA V5 and V6 integration with Teamcenter PLM.",
    intro:
      "Teamcenter Gateway for CATIA (TCGCATIA for V5, SIMULIA for V6/3DX) integrates CATIA CAD operations with Teamcenter lifecycle management. For automotive OEMs and aerospace organizations that use CATIA alongside NX, TCGCATIA is the connector that enables both CAD tools to share the same TC product structure and revision control environment.",
    keyCapabilities: [
      "CATIA V5 check-in and check-out — managed TC revision control from CATIA",
      "BOM sync — CATIA CATProduct assembly linked to TC product structure",
      "Attribute synchronization — CATIA part attributes mapped to TC item master",
      "JT generation — CATIA-to-JT via Dispatcher triggered on check-in",
      "Dataset management — CATProduct, CATPart, and CATDrawing files as TC datasets",
      "Lifecycle state control — manage CATIA part maturity from TC or AWC",
      "Multi-CAD BOM — CATIA and NX components in same TC BOM",
      "CATIA V6/3DX — Teamcenter as PLM backbone with 3DX CAD environment",
      "Drawing PDF — CATIA drawing PDF generation via Dispatcher",
      "Part number synchronization — TC item ID as CATIA part number",
    ],
    implementationNotes:
      "TCGCATIA installation and configuration is CATIA-version-specific. V5 R28 and later have a different connector architecture than earlier releases. For mixed V5/V6 environments, separate gateway configurations are required. The most complex scenario is a program that uses both NX and CATIA — the multi-CAD BOM structure and ownership rules between the two CAD tools must be explicitly designed.",
    commonChallenges: [
      {
        title: "Mixed NX and CATIA BOM",
        body: "Programs that use both NX and CATIA in the same product structure need clear rules for which CAD tool owns which BOM levels. Without these rules, BOM integrity breaks when both teams check in at the same level.",
      },
      {
        title: "CATIA part number management",
        body: "CATIA's internal part number must match the TC item ID. Mismatches between CATIA reference designators and TC item numbers cause BOM sync errors. Number synchronization must be enforced through the gateway configuration.",
      },
    ],
    relatedModules: [
      { label: "Gateway for NX", href: "/modules/gateway-nx" },
      { label: "Structure Manager", href: "/modules/structure-manager" },
      { label: "Dispatcher", href: "/modules/dispatcher" },
    ],
    faq: [
      {
        q: "Does Teamcenter support CATIA V6 and 3DEXPERIENCE integration?",
        a: "Yes. Teamcenter integrates with CATIA V6 and the 3DEXPERIENCE platform through a separate connector set. In some deployments, Teamcenter serves as the enterprise PLM backbone while 3DX provides the CATIA V6 CAD environment. In others, 3DX Enovia replaces Teamcenter entirely. We assess which architecture fits your program before recommending an integration approach.",
      },
    ],
  },

  "import-export": {
    metaTitle: "Teamcenter Import Export & Data Migration Tools | Tattva PLM",
    metaDescription:
      "Teamcenter PLMXML import/export, bulk data migration, and TC-XML exchange implementation. Expert data migration and integration using TC native exchange formats.",
    h1: "Teamcenter Import Export",
    tagline: "Move data in and out of Teamcenter reliably.",
    intro:
      "Teamcenter's import and export capabilities — PLMXML, TC-XML, Excel importers, and the TC Data Exchange framework — provide the foundation for data migration, system integration, and inter-company data exchange. Whether migrating legacy PDM data into TC, publishing BOM data to ERP, or exchanging product structures with a customer or partner, TC import/export is the mechanism.",
    keyCapabilities: [
      "PLMXML export — standard PLM data exchange format for product structure and datasets",
      "TC-XML import — bulk TC object creation from structured XML input",
      "Excel BOM import — import BOM structures from Excel using TC import template",
      "Multi-CAD file import — bulk CAD file ingestion with TC item creation",
      "Dataset export — controlled export of CAD files, drawings, and documents",
      "PLMXML-based integration — data exchange between TC sites or systems",
      "Business Modeler IDE export — type and attribute definition backup and transfer",
      "Bulk attribute update — update TC item attributes in bulk from Excel",
      "Purge and cleanup utilities — remove obsolete or duplicate data",
      "Validation reports — import error logging with field-level failure details",
    ],
    implementationNotes:
      "TC import/export tooling must be matched to the data type and volume. Small BOM imports work well with Excel-based importers. Large-scale data migrations (50,000+ items) require TC-XML batch import with staged validation and rollback planning. PLMXML is the format for structured product structure exchange but has limitations for complex variant data — custom formats may be needed for complex integration scenarios.",
    commonChallenges: [
      {
        title: "Data quality failures",
        body: "Import failures are almost always caused by source data quality issues — missing mandatory attributes, invalid reference data, or format inconsistencies. A data profiling and cleansing step before import is essential for large migration projects.",
      },
      {
        title: "No rollback plan",
        body: "Failed imports that partially create TC objects are difficult to clean up. All large imports should be staged in a test environment first, with a documented rollback procedure ready for production.",
      },
    ],
    relatedModules: [
      { label: "Classification", href: "/modules/classification" },
      { label: "Multi-Site", href: "/modules/multi-site" },
      { label: "Structure Manager", href: "/modules/structure-manager" },
    ],
    faq: [
      {
        q: "Can Teamcenter import data from a legacy PDM system like ENOVIA or Windchill?",
        a: "Yes. Data migration from legacy PDM/PLM systems into TC is a structured project that involves extracting data from the source, transforming it to TC import format, and loading via TC-XML or PLMXML. The complexity depends on the legacy system's data model and the volume of data. We have performed migrations from ENOVIA MatrixOne, Windchill, Agile PLM, and file-based legacy vaults.",
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(modules).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = modules[slug];
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `${SITE_URL}/modules/${slug}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/modules/${slug}`,
    },
  };
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = modules[slug];
  if (!data) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Modules", item: `${SITE_URL}/modules` },
      { "@type": "ListItem", position: 3, name: data.h1, item: `${SITE_URL}/modules/${slug}` },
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
            <Link href="/modules" className="hover:text-white">Modules</Link>
            <span className="mx-2">/</span>
            <span>{data.h1}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{data.h1}</h1>
          <p className="text-xl text-white/80">{data.tagline}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 leading-relaxed">{data.intro}</p>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Key Capabilities</h2>
          <ul className="grid md:grid-cols-2 gap-3">
            {data.keyCapabilities.map((cap, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-brand mt-1 font-bold">✓</span>
                <span className="text-gray-700">{cap}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Implementation Notes */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Implementation Guidance</h2>
          <p className="text-gray-700 leading-relaxed">{data.implementationNotes}</p>
        </div>
      </section>

      {/* Common Challenges */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Common Challenges We Solve</h2>
          <div className="space-y-6">
            {data.commonChallenges.map((ch, i) => (
              <div key={i} className="bg-white rounded-lg p-6 border border-gray-100">
                <h3 className="font-semibold text-navy mb-2">{ch.title}</h3>
                <p className="text-gray-600">{ch.body}</p>
              </div>
            ))}
          </div>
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

      {/* Related Modules */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Related Modules</h2>
          <div className="flex flex-wrap gap-4">
            {data.relatedModules.map((r, i) => (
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
        <h2 className="text-3xl font-bold mb-4">Ready to implement {data.h1}?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Talk to a Teamcenter specialist about configuring this module for your environment.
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
