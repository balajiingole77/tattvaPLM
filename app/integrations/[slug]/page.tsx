import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

type IntegrationData = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  whatWeIntegrate: string[];
  integrationApproach: string;
  commonIssues: { title: string; body: string }[];
  relatedIntegrations: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

const integrations: Record<string, IntegrationData> = {
  "altium-designer": {
    metaTitle: "Teamcenter Altium Designer Integration | Tattva PLM",
    metaDescription:
      "Integrate Altium Designer with Teamcenter PLM for ECAD-MCAD co-design. Sync PCB schematics, BOMs, and component libraries between Altium and TC.",
    h1: "Teamcenter + Altium Designer Integration",
    tagline: "ECAD-MCAD collaboration between Altium Designer and Teamcenter.",
    intro:
      "Altium Designer is widely used for PCB schematic capture and layout in electronics product development. Integrating Altium with Teamcenter PLM connects ECAD component data, schematic datasets, and PCB BOMs with the mechanical CAD, product structure, and change management workflows in TC. The result is a single product BOM that spans both mechanical and electronic content — and a change process that captures both ECAD and MCAD changes.",
    whatWeIntegrate: [
      "Altium PCB schematic and layout files managed as TC datasets with revision control",
      "ECAD BOM synchronized to TC product structure as child BOM items",
      "Altium component library linked to TC Classification preferred parts library",
      "New component requests — Altium engineers request new TC item creation from within Altium",
      "Change notification — released TC ECO triggers ECAD design update notification",
      "JT/STEP export — PCB 3D body published to TC for mechanical clearance check in NX",
      "Lifecycle state — Altium design files locked in TC when released to manufacturing",
    ],
    integrationApproach:
      "Altium-TC integration is implemented using the IDX (IPC-2581 Derivative Exchange) format for BOM exchange and the Altium-TC connector for dataset management. The connector enables Altium designers to check in and check out PCB design files directly from within Altium. Component library synchronization uses the TC-Altium component bridge, which pushes preferred parts from TC Classification into the Altium component library.",
    commonIssues: [
      {
        title: "Duplicate component creation",
        body: "Without a governed component request workflow, ECAD engineers create new Altium library components that duplicate existing TC items. The TC-Altium library sync and a new-component approval workflow eliminate this duplication.",
      },
      {
        title: "BOM format mismatch",
        body: "Altium BOM exports list components by reference designator; TC BOM is structured by item number. The IDX exchange format bridges this, but custom mapping may be needed for non-standard Altium BOM configurations.",
      },
    ],
    relatedIntegrations: [
      { label: "Cadence Allegro", href: "/integrations/cadence-allegro" },
      { label: "Zuken", href: "/integrations/zuken" },
      { label: "MATLAB Simulink", href: "/integrations/matlab-simulink" },
    ],
    faq: [
      {
        q: "Does Teamcenter support ECAD-MCAD collaboration with Altium and NX?",
        a: "Yes. TC manages both Altium PCB data and NX mechanical data under the same product structure. The PCB 3D body exported from Altium (as STEP) can be imported into the NX mechanical assembly for enclosure design and clearance verification. Changes to either the ECAD or MCAD model trigger cross-domain review using TC Change Manager.",
      },
      {
        q: "Which Altium Designer versions does the Teamcenter integration support?",
        a: "The Altium-TC connector supports Altium Designer 20 and later. Specific version compatibility depends on the TC release. We verify connector compatibility for your exact TC and Altium version combination before implementation.",
      },
    ],
  },

  "cadence-allegro": {
    metaTitle: "Teamcenter Cadence Allegro Integration | Tattva PLM",
    metaDescription:
      "Integrate Cadence Allegro PCB Designer with Teamcenter. Manage ECAD datasets, PCB BOMs, and component libraries in TC with ECAD-MCAD collaboration.",
    h1: "Teamcenter + Cadence Allegro Integration",
    tagline: "PLM-managed ECAD workflows for Cadence Allegro users.",
    intro:
      "Cadence Allegro is a leading PCB design tool used in semiconductor, consumer electronics, and telecom product development. Integrating Allegro with Teamcenter brings ECAD design files under PLM lifecycle control — with revision history, release workflow, and BOM synchronization into the TC product structure. Electronics companies running Allegro alongside NX for mechanical design benefit from a unified product record spanning both domains.",
    whatWeIntegrate: [
      "Allegro DSN (schematic) and BRD (board) files managed as TC datasets",
      "PCB BOM extracted from Allegro and synchronized to TC product structure",
      "Cadence OrCAD Capture CIS component database linked to TC Classification",
      "New part request — engineers request TC item creation from within Cadence",
      "STEP 3D PCB export published to TC for MCAD clearance and enclosure design",
      "Revision control — Allegro files locked in TC when design is released to fabrication",
      "Change notification — TC ECO release triggers ECAD review task",
    ],
    integrationApproach:
      "Cadence Allegro integration with Teamcenter uses the IPC-2581 or ODB++ BOM exchange format for structured BOM transfer and a TC dataset type for Allegro native files. The OrCAD CIS component database can be synchronized with TC Classification to enforce preferred parts usage. For organizations using Cadence Virtuoso alongside Allegro, the integration scope extends to IC-level schematic data.",
    commonIssues: [
      {
        title: "CIS vs TC component governance",
        body: "Cadence CIS has its own component governance model that may conflict with TC Classification. Establishing a single source of truth — TC Classification as master, CIS as synchronized library — requires a governance decision and data synchronization setup.",
      },
      {
        title: "Board revision vs part revision",
        body: "Cadence Allegro has its own revision scheme inside BRD files. Aligning Allegro internal revision labels with TC item revision identifiers (A, B, C...) requires configuration and discipline from ECAD designers.",
      },
    ],
    relatedIntegrations: [
      { label: "Altium Designer", href: "/integrations/altium-designer" },
      { label: "Zuken", href: "/integrations/zuken" },
      { label: "MATLAB Simulink", href: "/integrations/matlab-simulink" },
    ],
    faq: [
      {
        q: "Can Teamcenter manage Cadence OrCAD and Allegro together?",
        a: "Yes. Both OrCAD Capture (schematic) and Allegro PCB (layout) files are managed as TC datasets linked to the same TC item. The full ECAD design chain — schematic to layout to fabrication output — is captured under TC revision control.",
      },
    ],
  },

  zuken: {
    metaTitle: "Teamcenter Zuken CR-8000 & E3 Integration | Tattva PLM",
    metaDescription:
      "Teamcenter integration with Zuken CR-8000 and E3.series for PCB and wire harness PLM. ECAD BOM sync, dataset management, and lifecycle control.",
    h1: "Teamcenter + Zuken Integration",
    tagline: "PLM lifecycle management for Zuken ECAD designs.",
    intro:
      "Zuken's CR-8000 (PCB design) and E3.series (electrical and wire harness design) are widely used in automotive and industrial electronics development. Integrating Zuken tools with Teamcenter PLM connects electrical and harness design data with the mechanical product structure and change management workflow. For automotive Tier 1 suppliers using Zuken for wire harness alongside NX for body structure, this integration closes the gap between electrical and mechanical design in a unified PLM environment.",
    whatWeIntegrate: [
      "CR-8000 Design Force and Design Gateway files managed as TC datasets",
      "E3.series wire harness design files under TC revision control",
      "Harness BOM — E3 component list synchronized to TC electrical BOM",
      "Connector and wire specifications from TC Classification pushed to Zuken libraries",
      "Change notification — TC ECO release triggers E3 harness review",
      "2D/3D harness drawing export linked to TC item as dataset",
      "Lifecycle gate — Zuken design files locked when released to TC",
    ],
    integrationApproach:
      "Zuken E3.series integration with TC uses TC's open dataset framework for native E3 file management and IPC-2581 or XML for BOM exchange. For wire harness, the KBL (Kabelbaumliste) or VEC format is the preferred exchange format for structured harness data. CR-8000 integration follows the same connector architecture as other ECAD tools — dataset check-in/out from within the Zuken authoring environment.",
    commonIssues: [
      {
        title: "Wire harness BOM complexity",
        body: "Wire harness BOMs contain connector instances, wire cut lengths, and variants not easily represented in a standard flat BOM format. The TC data model for harness must handle these entities differently from mechanical part items.",
      },
      {
        title: "Variant harness configurations",
        body: "Automotive harness programs often have hundreds of configuration-specific harness variants. The variant model in TC must be designed to handle harness option codes without creating separate items for each variant.",
      },
    ],
    relatedIntegrations: [
      { label: "Altium Designer", href: "/integrations/altium-designer" },
      { label: "Cadence Allegro", href: "/integrations/cadence-allegro" },
    ],
    faq: [
      {
        q: "Does Teamcenter support KBL format for wire harness data exchange?",
        a: "Yes. TC can import and export KBL (Kabelbaumliste) format for wire harness data exchange. KBL is the standard format for automotive harness data exchange between OEMs and Tier 1 suppliers. We configure the KBL import/export pipeline and validate the harness data model before production use.",
      },
    ],
  },

  solidworks: {
    metaTitle: "Teamcenter SolidWorks Integration (SPDM) | Tattva PLM",
    metaDescription:
      "Teamcenter SolidWorks PDM integration and full TC-SolidWorks connector setup. Migrate from SolidWorks PDM to Teamcenter or run TC as PLM with SolidWorks as CAD.",
    h1: "Teamcenter + SolidWorks Integration",
    tagline: "SolidWorks CAD managed under Teamcenter PLM lifecycle control.",
    intro:
      "SolidWorks is the dominant CAD tool in small-to-mid-market manufacturing. As organizations outgrow SolidWorks PDM and need enterprise PLM capabilities — multi-site access, complex BOM management, ERP integration, or cross-CAD collaboration — Teamcenter becomes the PLM backbone while SolidWorks continues as the CAD authoring tool. We configure the TC-SolidWorks connector for seamless check-in, BOM sync, and lifecycle management.",
    whatWeIntegrate: [
      "SolidWorks part and assembly files (SLDPRT, SLDASM, SLDDRW) as TC datasets",
      "SolidWorks BOM synchronized to TC product structure on check-in",
      "Revision control — SolidWorks files managed with TC revisions, not internal SW revisions",
      "JT generation — SolidWorks files converted to JT via Dispatcher for TC visualization",
      "PDF drawings — SolidWorks drawings published as PDF to TC on release",
      "SolidWorks PDM migration — existing PDM vault data migrated to Teamcenter",
      "Lifecycle state — SolidWorks files locked in TC when items are released",
    ],
    integrationApproach:
      "The TC-SolidWorks integration uses the Teamcenter Engineering Desktop (TCED) connector installed in SolidWorks. This adds a Teamcenter panel within SolidWorks for check-in, check-out, and search operations. Attribute mapping between SolidWorks custom properties and TC item attributes is configured through mapping files. BOM synchronization occurs on check-in of SolidWorks assemblies.",
    commonIssues: [
      {
        title: "SolidWorks external references",
        body: "SolidWorks assemblies with external references (in-context design) require careful handling during check-in — all referenced files must be available in TC at the time of assembly check-in.",
      },
      {
        title: "SolidWorks PDM data migration",
        body: "Migrating from SolidWorks PDM to Teamcenter involves extracting file metadata and revision history from PDM and recreating TC item revisions with linked datasets. Revision history fidelity depends on PDM data completeness.",
      },
    ],
    relatedIntegrations: [
      { label: "Creo Parametric", href: "/integrations/creo-parametric" },
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
    ],
    faq: [
      {
        q: "Do SolidWorks users need to learn Teamcenter to use the integration?",
        a: "Minimal learning is required. The TC-SolidWorks connector adds a TC panel inside SolidWorks — designers check in, check out, and search TC items from within their familiar SolidWorks environment. Workflow-heavy operations (change requests, approvals) may require AWC access, but day-to-day CAD management happens inside SolidWorks.",
      },
    ],
  },

  "creo-parametric": {
    metaTitle: "Teamcenter PTC Creo Parametric Integration | Tattva PLM",
    metaDescription:
      "Teamcenter Creo Parametric integration for TC-Creo connector setup, BOM sync, and MCAD lifecycle management. Expert Creo-TC integration for PTC users adopting Siemens PLM.",
    h1: "Teamcenter + Creo Parametric Integration",
    tagline: "PTC Creo CAD data under Teamcenter PLM lifecycle control.",
    intro:
      "Organizations that use PTC Creo as their CAD tool but require enterprise PLM capabilities beyond Windchill often choose Teamcenter as their PLM platform. TC-Creo integration provides check-in, revision control, BOM synchronization, and lifecycle management for Creo part and assembly files — all from within the Creo authoring environment.",
    whatWeIntegrate: [
      "Creo PRT and ASM files managed as TC datasets with revision control",
      "Creo assembly BOM synchronized to TC product structure on check-in",
      "Creo drawing DRW files published as PDF to TC on release",
      "JT generation from Creo files via Dispatcher for TC visualization",
      "Lifecycle gate — Creo files locked when TC item reaches Released state",
      "Attribute mapping — Creo parameters mapped to TC item attributes",
      "Family table management — Creo family table instances handled as separate TC items",
    ],
    integrationApproach:
      "TC-Creo integration uses the Teamcenter Creo Connector installed as a Creo add-in. This adds TC operations (check-in, check-out, search, lifecycle) accessible from the Creo menu. Configuration involves defining the attribute mapping file, BOM structure rules, and dataset type assignment for Creo file types. Family tables — Creo's parametric configuration mechanism — require specific handling in the TC data model.",
    commonIssues: [
      {
        title: "Creo family table handling",
        body: "Creo family tables create multiple instances from a single master part. TC must create separate item revisions for each family table instance, or represent the family table as a classification. The approach depends on whether instances are individually released and tracked.",
      },
      {
        title: "Windchill-to-TC migration",
        body: "Organizations migrating from Windchill+Creo to TC+Creo must extract Windchill product structure, file revisions, and workflow history and recreate them in TC. Creo files themselves migrate without modification — the PLM metadata is the challenge.",
      },
    ],
    relatedIntegrations: [
      { label: "SolidWorks", href: "/integrations/solidworks" },
      { label: "IBM DOORS", href: "/integrations/ibm-doors" },
    ],
    faq: [
      {
        q: "Is the Teamcenter-Creo integration as good as Windchill-Creo?",
        a: "The TC-Creo connector is a mature, production-grade integration that handles the same core workflows as Windchill. The difference is ecosystem: Windchill and Creo share the PTC ecosystem and have deeper out-of-the-box integration in some areas. TC-Creo is the right choice when TC is your enterprise PLM standard and you need to extend its governance to Creo users.",
      },
    ],
  },

  "matlab-simulink": {
    metaTitle: "Teamcenter MATLAB Simulink Integration | Tattva PLM",
    metaDescription:
      "Integrate MATLAB Simulink models with Teamcenter PLM for model-based systems engineering. Version control Simulink models, link to requirements, and manage releases.",
    h1: "Teamcenter + MATLAB Simulink Integration",
    tagline: "Simulink model lifecycle management in Teamcenter PLM.",
    intro:
      "MATLAB and Simulink are used for algorithm development, system simulation, and code generation in embedded software, control systems, and mechatronic product development. Integrating Simulink with Teamcenter PLM brings simulation models under the same revision control, change management, and release governance as mechanical CAD and electrical design — enabling model-based systems engineering (MBSE) practices across the full product lifecycle.",
    whatWeIntegrate: [
      "Simulink MDL and SLX files managed as TC datasets with revision control",
      "MATLAB M-file scripts and toolbox configurations as TC datasets",
      "Simulink model links to TC system requirements (via Polarion or TC RM)",
      "Generated code outputs (Embedded Coder) linked to the Simulink model revision",
      "Model release workflow — Simulink model released via TC change process",
      "Simulation result datasets — simulation output files stored against model revision",
      "Model parameter linking — TC item attributes linked to Simulink model parameters",
    ],
    integrationApproach:
      "Simulink-TC integration is implemented through TC's open dataset framework — Simulink files are defined as TC datasets and managed through the TC rich client or AWC. Model linking to requirements is done through TC RM or Polarion, with trace links from requirement objects to specific Simulink model versions. For automated test and simulation pipelines, TC workflow can trigger Simulink batch runs via Dispatcher custom handlers.",
    commonIssues: [
      {
        title: "Model dependency management",
        body: "Simulink models reference library blocks and subsystem models from external files. All dependencies must be checked in to TC together, or the model cannot be loaded from TC in isolation.",
      },
      {
        title: "Generated code traceability",
        body: "Organizations using Embedded Coder for auto-code generation need to trace the generated code back to the Simulink model revision. TC can store generated code as a dataset linked to the model revision, but the code generation pipeline must be automated.",
      },
    ],
    relatedIntegrations: [
      { label: "IBM DOORS", href: "/integrations/ibm-doors" },
      { label: "Jira", href: "/integrations/jira" },
    ],
    faq: [
      {
        q: "Can Teamcenter store Simulink test harnesses and simulation results?",
        a: "Yes. TC can store any file type as a dataset. Simulink test harnesses, simulation configuration sets, and result data files (MAT files, logs) are all managed as TC datasets linked to the model revision they were run against. This provides a complete audit trail of what was tested with which model version.",
      },
    ],
  },

  "ibm-doors": {
    metaTitle: "Teamcenter IBM DOORS / DOORS Next Integration | Tattva PLM",
    metaDescription:
      "Integrate IBM DOORS and DOORS Next Generation with Teamcenter PLM. Requirements traceability from DOORS to PLM design data, change records, and verification evidence.",
    h1: "Teamcenter + IBM DOORS Integration",
    tagline: "Requirements from DOORS — traceability in Teamcenter.",
    intro:
      "IBM DOORS (legacy) and DOORS Next Generation (NG) are the most widely deployed requirements management tools in aerospace, defence, automotive, and rail industries. Integrating DOORS with Teamcenter PLM creates bi-directional traceability between requirements in DOORS and the design items, change records, and verification evidence in TC — enabling end-to-end requirements lifecycle management without manually duplicating data.",
    whatWeIntegrate: [
      "DOORS requirements imported into TC RM or Polarion with link preservation",
      "Bi-directional traceability — DOORS requirement linked to TC design item or BOM position",
      "Requirement change notification — DOORS requirement change triggers TC impact review",
      "Verification evidence — TC test records linked to DOORS requirement for closure",
      "Compliance matrix — requirements vs. design coverage view spanning both systems",
      "DOORS NG / Teamcenter — OSLC-based link synchronization between systems",
      "Requirement export — TC RM requirements exported to DOORS format for customer delivery",
    ],
    integrationApproach:
      "DOORS Next Generation integrates with Teamcenter via OSLC (Open Services for Lifecycle Collaboration) — a standard that allows bi-directional links between requirements in DOORS NG and items in TC or Polarion. Legacy DOORS integrates via DOORS Extensions (DXL) scripts and TC-DOORS connector or manual export/import. For Polarion-centric deployments, Polarion-DOORS NG OSLC linking is the standard approach.",
    commonIssues: [
      {
        title: "DOORS module structure not mapped",
        body: "DOORS organizes requirements in modules and baselines. When importing into TC or Polarion, the DOORS module hierarchy must be mapped to the TC/Polarion project structure — otherwise requirements become a flat, unnavigable list.",
      },
      {
        title: "Link maintenance after DOORS baseline",
        body: "When DOORS requirements are baselined for a program phase, the links to TC design items must reference the baseline version, not the current version. Link versioning across systems is the most complex aspect of the integration.",
      },
    ],
    relatedIntegrations: [
      { label: "MATLAB Simulink", href: "/integrations/matlab-simulink" },
      { label: "Jira", href: "/integrations/jira" },
    ],
    faq: [
      {
        q: "Does the DOORS-Teamcenter integration work for both legacy DOORS 9.x and DOORS Next?",
        a: "Yes, but via different mechanisms. DOORS 9.x uses a custom connector or DXL-based export/import. DOORS Next Generation uses OSLC, which provides a more robust, standards-based link that works with both TC and Polarion. We implement both approaches — the choice depends on which DOORS version your customer or program requires.",
      },
    ],
  },

  jira: {
    metaTitle: "Teamcenter Jira Integration for PLM & Agile | Tattva PLM",
    metaDescription:
      "Integrate Teamcenter PLM with Jira for cross-team traceability. Link Jira issues to TC change records, requirements, and PLM items for hardware-software alignment.",
    h1: "Teamcenter + Jira Integration",
    tagline: "Connect hardware PLM change management with Agile software tracking.",
    intro:
      "Software development teams use Jira for sprint planning, bug tracking, and feature delivery while hardware engineering runs change management in Teamcenter PLM. Integrating Jira and TC creates traceability between software issues and hardware change records — enabling true system-level impact analysis when either hardware design or software behavior changes.",
    whatWeIntegrate: [
      "Jira issue linked to TC Change Request or Change Order for cross-domain traceability",
      "TC ECO triggers Jira story creation for software impact assessment",
      "Jira defect linked to TC item and revision it applies to",
      "Software release version in Jira linked to TC product baseline",
      "TC workflow notification triggers Jira ticket creation for software team review",
      "Bi-directional status — Jira issue closed updates TC task completion",
      "Traceability report — combined hardware/software traceability matrix",
    ],
    integrationApproach:
      "Jira-TC integration is implemented using Jira's REST API (for Jira Cloud or Server) and TC's BMIDE-defined integration services. Webhooks on the Jira side trigger TC record creation, and TC workflow transitions can call Jira APIs to update issue status. For Polarion-centric deployments, Polarion-Jira integration handles the ALM side while TC-Polarion handles the PLM connection.",
    commonIssues: [
      {
        title: "Workflow state mismatch",
        body: "Jira's Agile workflow (To Do → In Progress → Done) doesn't map cleanly to TC's gate-based change process. Clear rules for what Jira state corresponds to which TC workflow state must be defined before implementation.",
      },
      {
        title: "Ownership ambiguity",
        body: "When a hardware change impacts software and vice versa, it's unclear who owns the integration ticket. Cross-domain ownership rules must be defined as part of the integration design — not left to individual teams.",
      },
    ],
    relatedIntegrations: [
      { label: "IBM DOORS", href: "/integrations/ibm-doors" },
      { label: "SharePoint", href: "/integrations/sharepoint" },
    ],
    faq: [
      {
        q: "Can the Teamcenter-Jira integration work with Jira Cloud?",
        a: "Yes. Jira Cloud exposes the same REST API as Jira Server. The integration uses webhooks and REST calls — the same approach works for both. Authentication differs (Jira Cloud uses OAuth 2.0 or API tokens; Jira Server uses basic auth or OAuth 1.0) and is handled in the connector configuration.",
      },
    ],
  },

  sharepoint: {
    metaTitle: "Teamcenter SharePoint Integration | Tattva PLM",
    metaDescription:
      "Integrate Teamcenter PLM with Microsoft SharePoint for document management alignment. Publish controlled TC documents to SharePoint and link SharePoint content to PLM records.",
    h1: "Teamcenter + SharePoint Integration",
    tagline: "Bridging PLM document control with SharePoint collaboration.",
    intro:
      "Many organizations use SharePoint as their enterprise content management and collaboration platform while Teamcenter manages controlled engineering documents. The tension between these two systems — SharePoint's open collaboration model and TC's controlled release model — requires a clear integration strategy that defines which documents belong in each system and how controlled TC documents are published to SharePoint for broader organizational access.",
    whatWeIntegrate: [
      "Controlled TC document published to SharePoint on release — read-only copy",
      "SharePoint document linked to TC item as an external dataset reference",
      "Program document packages — gate review packages exported from TC to SharePoint",
      "TC search federation — find TC documents from SharePoint search (via connector)",
      "SharePoint lists synchronized with TC item attribute data for reporting",
      "Regulatory submission packages assembled from TC data and published to SharePoint",
      "Automatic obsolescence — when TC revision supersedes, SharePoint copy marked obsolete",
    ],
    integrationApproach:
      "TC-SharePoint integration is typically one-directional: released TC documents are published as read-only copies to SharePoint for consumption by non-TC users (finance, operations, quality). The publish trigger is a TC workflow action on item release. SharePoint document libraries are organized to mirror TC classification or product structure hierarchy.",
    commonIssues: [
      {
        title: "Document version confusion",
        body: "Publishing TC documents to SharePoint creates two copies — the TC-controlled master and the SharePoint copy. Users editing the SharePoint copy instead of updating TC creates version divergence. Strict read-only permissions on the SharePoint copy must be enforced.",
      },
      {
        title: "Integration maintenance after O365 updates",
        body: "SharePoint Online (O365) updates its API regularly. Integration connectors built on older SharePoint APIs may break after Microsoft updates. Using Microsoft Graph API rather than legacy SOAP APIs provides a more stable integration foundation.",
      },
    ],
    relatedIntegrations: [
      { label: "Jira", href: "/integrations/jira" },
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
    ],
    faq: [
      {
        q: "Should engineering documents be in Teamcenter or SharePoint?",
        a: "Controlled engineering documents — drawings, specifications, test reports, and BOMs subject to release control — belong in Teamcenter. Collaboration documents — meeting notes, draft proposals, and project communications — belong in SharePoint. The integration publishes TC-released documents to SharePoint as read-only artifacts for cross-organizational access.",
      },
    ],
  },

  "infor-ln": {
    metaTitle: "Teamcenter Infor LN Integration | Tattva PLM",
    metaDescription:
      "Teamcenter Infor LN ERP integration for BOM transfer, item master sync, and engineering change propagation. Connect PLM and ERP for discrete manufacturers.",
    h1: "Teamcenter + Infor LN Integration",
    tagline: "PLM-to-ERP integration for Infor LN discrete manufacturers.",
    intro:
      "Infor LN (formerly Baan IV/V and LN) is widely used in aerospace, defence, industrial equipment, and project manufacturing. Integrating Teamcenter with Infor LN connects the engineering BOM and item master in TC with the production BOM, item master, and routing in LN — ensuring that released engineering changes propagate into ERP without manual re-entry and transcription errors.",
    whatWeIntegrate: [
      "TC item master synchronized to Infor LN item master on release",
      "Engineering BOM transferred to Infor LN production BOM on ECO release",
      "Routing data from TC MPP published to LN production routing",
      "Engineering change notification — TC ECO triggers LN engineering change workflow",
      "Part number alignment — TC item IDs and LN item numbers synchronized",
      "Unit of measure synchronization between TC and LN item records",
      "Document links — TC released drawings and specs referenced in LN",
    ],
    integrationApproach:
      "TC-Infor LN integration is implemented using Infor ION (Integration Operating Network) as the middleware and Teamcenter's Business Modeler IDE (BMIDE) integration services on the TC side. ION provides the message broker and mapping framework. For organizations without ION, direct SOAP/REST integration between TC and LN via TC's ITK (Integration Toolkit) is an alternative.",
    commonIssues: [
      {
        title: "BOM structure differences",
        body: "TC EBOM structures often don't match LN production BOM structure directly. Phantom assemblies, manufactured vs. purchased item coding, and unit of measure differences require BOM transformation rules in the integration layer.",
      },
      {
        title: "Item master attribute alignment",
        body: "TC item attributes and LN item master fields use different naming conventions and value lists. Attribute mapping tables must be maintained as both systems evolve.",
      },
    ],
    relatedIntegrations: [
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
      { label: "Oracle Cloud ERP", href: "/integrations/oracle-cloud-erp" },
    ],
    faq: [
      {
        q: "Does Teamcenter have a native connector for Infor LN?",
        a: "Teamcenter does not have an out-of-the-box certified connector for Infor LN (unlike SAP, which has a Siemens-built TC-SAP integration framework). TC-LN integration is implemented using Infor ION and TC's ITK integration services, or via a custom middleware layer. We have built several TC-LN integration projects and have reusable integration components.",
      },
    ],
  },

  "sap-s4hana": {
    metaTitle: "Teamcenter SAP S/4HANA Integration | Tattva PLM",
    metaDescription:
      "Teamcenter SAP S/4HANA integration for BOM transfer, material master sync, and engineering change propagation. Expert TC-SAP integration services for manufacturers.",
    h1: "Teamcenter + SAP S/4HANA Integration",
    tagline: "The most deployed PLM-ERP integration in manufacturing.",
    intro:
      "Teamcenter and SAP are the most common PLM-ERP combination in discrete manufacturing. The TC-SAP integration transfers engineering BOMs, material masters, routings, and engineering changes from Teamcenter to SAP — eliminating manual re-entry of released engineering data into ERP. Siemens provides an official TC-SAP integration framework (NX Open / TC-SAP) with SAP Business Add-Ins (BAdIs) for the SAP side, making this one of the best-supported PLM-ERP integrations in the market.",
    whatWeIntegrate: [
      "Material master creation in SAP triggered by TC item release",
      "Engineering BOM transferred to SAP as production BOM on ECO release",
      "Routing transfer — TC manufacturing process plan exported to SAP PP routing",
      "SAP classification update from TC Classification data",
      "Engineering change management — TC ECO triggers SAP ECM change record",
      "Plant assignment — TC BOM transferred to specific SAP plants",
      "Unit of measure and material type mapping between TC and SAP",
      "SAP CO-PC cost center linkage for make vs. buy cost rollup",
    ],
    integrationApproach:
      "The TC-SAP integration uses the Siemens-provided TC-SAP Integration framework, which includes TC ITK services on the TC side and SAP BAPI/BAdI configurations on the SAP side. The integration middleware can be Siemens SIEVERT, IBM MQ, MuleSoft, or direct RFC/BAPI calls. The SAP side requires SAP basis configuration to enable the TC-SAP BAdI enhancements.",
    commonIssues: [
      {
        title: "EBOM to MBOM to SAP BOM mapping",
        body: "TC Engineering BOM does not map directly to SAP Production BOM without transformation. The EBOM must pass through TC Manufacturing Process Planner to create the MBOM before transfer to SAP — or an ERP BOM transformation step must be included in the integration.",
      },
      {
        title: "SAP master data pre-requisites",
        body: "TC item release triggering SAP material master creation requires SAP master data pre-conditions (profit center, material type, MRP profile) to be defined. Missing master data causes integration failures that must be debugged in both systems.",
      },
    ],
    relatedIntegrations: [
      { label: "Oracle Cloud ERP", href: "/integrations/oracle-cloud-erp" },
      { label: "Infor LN", href: "/integrations/infor-ln" },
      { label: "Delmia Opcenter", href: "/integrations/delmia-opcenter" },
    ],
    faq: [
      {
        q: "How long does a Teamcenter SAP integration project take?",
        a: "A TC-SAP integration covering material master, BOM transfer, and routing typically takes 4 to 6 months for a single plant. Multi-plant rollouts or complex BOM transformation requirements add time. The SAP side (BAdI configuration and testing) is often the critical path, as it requires SAP basis and ABAP resources.",
      },
      {
        q: "Does the integration work with SAP S/4HANA Cloud?",
        a: "The TC-SAP integration is validated for SAP S/4HANA on-premise. SAP S/4HANA Cloud (public edition) has restricted BAPI/RFC access, which limits the integration options. SAP S/4HANA Private Cloud (RISE with SAP) maintains the on-premise extension model and is compatible with the standard TC-SAP integration framework.",
      },
    ],
  },

  "oracle-cloud-erp": {
    metaTitle: "Teamcenter Oracle Cloud ERP Integration | Tattva PLM",
    metaDescription:
      "Teamcenter integration with Oracle Cloud ERP (Fusion) for BOM transfer and item master sync. PLM-ERP integration for Oracle Fusion manufacturers.",
    h1: "Teamcenter + Oracle Cloud ERP Integration",
    tagline: "PLM-to-ERP data flow for Oracle Fusion manufacturers.",
    intro:
      "Oracle Cloud ERP (Fusion Applications) — including Oracle Manufacturing Cloud, Product Hub, and SCM Cloud — is increasingly adopted by mid-to-large manufacturers migrating from Oracle EBS or JD Edwards. Integrating Teamcenter with Oracle Cloud ERP connects the PLM item master and BOM with Oracle's Item Definition and Bill of Materials modules, ensuring released engineering data flows into ERP without manual re-entry.",
    whatWeIntegrate: [
      "TC item master synchronized to Oracle Product Hub on item release",
      "Engineering BOM transferred to Oracle Manufacturing BOM on ECO release",
      "Item categories and item class mapping between TC Classification and Oracle",
      "UOM synchronization between TC and Oracle item master",
      "Engineering change management — TC ECO status propagated to Oracle ECO record",
      "Product structure organization assignment in Oracle from TC site data",
      "Document management — TC released drawings referenced in Oracle item definitions",
    ],
    integrationApproach:
      "TC-Oracle Cloud ERP integration uses Oracle's REST APIs (Oracle Integration Cloud or OIC) on the Oracle side and TC's ITK integration services on the TC side. Oracle Integration Cloud provides the middleware with pre-built Oracle connectors. TC publishes events to OIC via REST or JMS, and OIC maps these to Oracle Cloud ERP API calls.",
    commonIssues: [
      {
        title: "Oracle item master complexity",
        body: "Oracle's item master structure (item organizations, item categories, template-based attributes) is more complex than SAP's material master. Mapping TC item types and attributes to the correct Oracle item templates requires detailed Oracle configuration knowledge.",
      },
    ],
    relatedIntegrations: [
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
      { label: "Infor LN", href: "/integrations/infor-ln" },
    ],
    faq: [
      {
        q: "Is there a certified Teamcenter connector for Oracle Cloud ERP?",
        a: "Unlike SAP, Siemens does not provide an out-of-the-box certified TC-Oracle Cloud ERP connector. Integration is built using TC's ITK APIs and Oracle's REST APIs via an integration middleware (Oracle Integration Cloud, MuleSoft, or Azure Logic Apps). We have built TC-Oracle Cloud integrations and have reusable integration patterns.",
      },
    ],
  },

  "ifs-applications": {
    metaTitle: "Teamcenter IFS Applications Integration | Tattva PLM",
    metaDescription:
      "Teamcenter IFS Applications ERP integration for BOM, item master, and engineering change synchronization. PLM-ERP for aerospace and defence IFS users.",
    h1: "Teamcenter + IFS Applications Integration",
    tagline: "PLM-ERP integration for IFS Applications manufacturers.",
    intro:
      "IFS Applications is widely used in aerospace, defence, field service, and project manufacturing. For organizations running Teamcenter PLM alongside IFS, integrating the two systems ensures that released engineering BOMs, item masters, and change records flow from TC into IFS — eliminating duplicate data entry and keeping engineering and operations aligned.",
    whatWeIntegrate: [
      "TC item master synchronized to IFS Part record on release",
      "Engineering BOM transferred to IFS Product Structure on ECO release",
      "IFS Manufacturing Routing created from TC MPP process plan data",
      "Engineering change — TC ECO triggers IFS Engineering Change Order",
      "Serial number tracking — TC configuration data linked to IFS asset and serial records",
      "Service BOM — TC service BOM published to IFS Service Management module",
      "Document links — TC released drawings referenced in IFS Part records",
    ],
    integrationApproach:
      "TC-IFS integration uses IFS Connect (IFS's integration framework) on the IFS side and TC ITK/REST services on the TC side. IFS Connect supports both event-driven and scheduled synchronization modes. For aerospace programs, the integration may also cover IFS MRO (Maintenance, Repair, and Overhaul) with TC Service Lifecycle Management data.",
    commonIssues: [
      {
        title: "IFS project BOM vs standard BOM",
        body: "IFS distinguishes between project-specific BOMs and standard product BOMs. TC EBOM structures must be mapped correctly to the appropriate IFS BOM type depending on whether the product is project-manufactured or standard catalog.",
      },
    ],
    relatedIntegrations: [
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
      { label: "Infor LN", href: "/integrations/infor-ln" },
    ],
    faq: [
      {
        q: "Does the Teamcenter IFS integration support aerospace MRO workflows?",
        a: "Yes. For aerospace and defence customers using IFS MRO, the integration can extend to TC Service Lifecycle Management data — as-maintained configuration, service BOMs, and retrofit records — synchronized to IFS MRO asset and maintenance records. This requires IFS MRO module configuration in addition to the standard BOM/item integration.",
      },
    ],
  },

  "delmia-opcenter": {
    metaTitle: "Teamcenter Delmia Opcenter MES Integration | Tattva PLM",
    metaDescription:
      "Teamcenter integration with Dassault Delmia Opcenter MES for manufacturing BOM and routing transfer. Connect PLM process plans to MES execution.",
    h1: "Teamcenter + Delmia Opcenter Integration",
    tagline: "PLM-to-MES: manufacturing process plans into Opcenter execution.",
    intro:
      "Delmia Opcenter (formerly Dassault Systèmes DELMIA Ortems and Apriso) is an MES platform used for shop floor execution in automotive, aerospace, and high-tech manufacturing. Integrating Teamcenter with Opcenter bridges PLM process plan authoring with MES runtime execution — approved TC manufacturing BOMs and routings become Opcenter work orders without manual re-entry.",
    whatWeIntegrate: [
      "TC Manufacturing BOM published to Opcenter product structure on release",
      "TC MPP process plan transferred to Opcenter routing as operation sequence",
      "Work instructions from TC linked to Opcenter operation steps",
      "Engineering change — TC ECO triggers Opcenter routing revision for review",
      "Serial number — Opcenter production orders linked to TC as-built BOM",
      "Quality plan — TC quality steps from PFMEA linked to Opcenter operations",
      "Resource definition — TC resource master synchronized to Opcenter resource catalog",
    ],
    integrationApproach:
      "TC-Opcenter integration uses Opcenter's REST API or the Opcenter-Teamcenter connector (where available for specific Opcenter versions). TC publishes manufacturing BOM and process plan data on ECO release via integration services. The integration middleware (MuleSoft, Azure Integration, or custom) handles the format transformation between TC MPP data structures and Opcenter product and routing definitions.",
    commonIssues: [
      {
        title: "Operation granularity mismatch",
        body: "TC MPP operations are designed at an engineering level; Opcenter operations are at the shop-floor execution level. The mapping between TC process plan operations and Opcenter operation steps is rarely 1:1 and requires business process alignment.",
      },
    ],
    relatedIntegrations: [
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
      { label: "Aveva MES", href: "/integrations/aveva-mes" },
    ],
    faq: [
      {
        q: "Can Teamcenter MPP replace Opcenter for process planning?",
        a: "TC MPP and Opcenter serve different purposes. MPP is a PLM-side tool for engineering process plan authoring — defining what operations are needed and in what sequence. Opcenter is an MES for real-time shop floor execution — scheduling, dispatch, tracking, and data collection. They are complementary, not alternatives.",
      },
    ],
  },

  "aveva-mes": {
    metaTitle: "Teamcenter AVEVA MES Integration | Tattva PLM",
    metaDescription:
      "Teamcenter integration with AVEVA MES (formerly Wonderware) for PLM-to-MES manufacturing BOM and process data transfer. Industrial manufacturing connectivity.",
    h1: "Teamcenter + AVEVA MES Integration",
    tagline: "From PLM engineering to AVEVA MES shop floor.",
    intro:
      "AVEVA MES (formerly Wonderware MES and Schneider Electric AMPLA) is widely used in process and discrete manufacturing across oil and gas, power, food and beverage, and industrial equipment sectors. Integrating Teamcenter with AVEVA MES connects engineering product definitions in TC with manufacturing execution in AVEVA — ensuring that released product and process data is available on the shop floor without duplicate data maintenance.",
    whatWeIntegrate: [
      "TC item master and released BOM published to AVEVA product definition",
      "TC MPP process plan transferred to AVEVA operation definitions",
      "Material specification and quality limits from TC published to AVEVA",
      "Engineering change — TC ECO triggers AVEVA product revision workflow",
      "Actual production data from AVEVA linked to TC as-built records",
      "Equipment data from AVEVA linked to TC resource definitions",
      "Quality results from AVEVA MES linked to TC quality records",
    ],
    integrationApproach:
      "TC-AVEVA integration uses AVEVA's OMI (Operations Management Interface) or REST APIs on the AVEVA side and TC ITK services on the TC side. The integration middleware handles format transformation and event routing. For process industries with batch manufacturing, the integration must handle batch record linkage between TC product revisions and AVEVA batch records.",
    commonIssues: [
      {
        title: "Process vs discrete BOM model",
        body: "AVEVA MES serves both process (recipe-based) and discrete (routing-based) manufacturing. TC Engineering BOM is discrete by nature. Organizations using TC for discrete design but AVEVA for process batch execution need a BOM transformation to recipe format.",
      },
    ],
    relatedIntegrations: [
      { label: "Delmia Opcenter", href: "/integrations/delmia-opcenter" },
      { label: "SAP S/4HANA", href: "/integrations/sap-s4hana" },
    ],
    faq: [
      {
        q: "Does AVEVA MES have a native connector for Teamcenter?",
        a: "AVEVA does not provide a certified out-of-the-box Teamcenter connector. Integration is built using AVEVA's OMI APIs and TC's ITK or REST integration services, with a middleware layer handling event routing and format transformation. We have built TC-AVEVA integrations for industrial manufacturers and can share integration architecture patterns.",
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(integrations).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = integrations[slug];
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `${SITE_URL}/integrations/${slug}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/integrations/${slug}`,
    },
  };
}

export default async function IntegrationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = integrations[slug];
  if (!data) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Integrations", item: `${SITE_URL}/integrations` },
      { "@type": "ListItem", position: 3, name: data.h1, item: `${SITE_URL}/integrations/${slug}` },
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
            <Link href="/integrations" className="hover:text-white">Integrations</Link>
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

      {/* What We Integrate */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">What We Connect</h2>
          <ul className="space-y-3">
            {data.whatWeIntegrate.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-brand mt-1 font-bold">→</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Integration Approach */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Integration Approach</h2>
          <p className="text-gray-700 leading-relaxed">{data.integrationApproach}</p>
        </div>
      </section>

      {/* Common Issues */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Common Integration Challenges</h2>
          <div className="space-y-6">
            {data.commonIssues.map((issue, i) => (
              <div key={i} className="bg-white rounded-lg p-6 border border-gray-100">
                <h3 className="font-semibold text-navy mb-2">{issue.title}</h3>
                <p className="text-gray-600">{issue.body}</p>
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

      {/* Related Integrations */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Related Integrations</h2>
          <div className="flex flex-wrap gap-4">
            {data.relatedIntegrations.map((r, i) => (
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
        <h2 className="text-3xl font-bold mb-4">Ready to build this integration?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Talk to a Teamcenter integration specialist about connecting your tools.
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
