import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

type IndustryData = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  challenges: { title: string; body: string }[];
  howWeHelp: { heading: string; items: string[] };
  relevantServices: { label: string; href: string; desc: string }[];
  stats: { value: string; label: string }[];
};

const industries: Record<string, IndustryData> = {
  automotive: {
    metaTitle: "Teamcenter PLM for Automotive Manufacturers | Tattva PLM",
    metaDescription:
      "Teamcenter PLM implementation and consulting for automotive OEMs and Tier 1 suppliers. MBOM/EBOM, multi-CAD, supplier collaboration, and ERP integration specialists.",
    h1: "Teamcenter PLM for Automotive",
    tagline: "PLM infrastructure for the complexity of modern vehicle programs.",
    intro:
      "Automotive programs are among the most PLM-intensive projects in manufacturing. Multi-CAD environments spanning NX and CATIA, supplier BOM contributions, complex variant configurations, and SAP integration for production BOM handoff — all running under tight APQP timelines. We implement and optimize Teamcenter for automotive OEMs and Tier 1 suppliers who need all of this to work reliably.",
    challenges: [
      {
        title: "Multi-CAD across vehicle programs",
        body: "Automotive organizations routinely have NX for body and chassis, CATIA for exterior and class-A surfaces, and legacy CATIA V5 data alongside 3DX. Managing these across programs in Teamcenter — with consistent BOM structure and revision control — requires careful connector configuration and multi-CAD BOM strategy.",
      },
      {
        title: "Variant and configuration management",
        body: "A vehicle platform with thousands of option combinations requires Teamcenter's variant management (option sets, effectivity, and configuration expressions) to be correctly modeled. An incorrect configuration setup leads to wrong BOM outputs and failed SAP transfers.",
      },
      {
        title: "Supplier BOM contributions",
        body: "Tier 1 suppliers need to contribute CAD data and BOM positions to OEM Teamcenter programs — but direct TC access is rarely feasible. Managing the supplier data exchange, format conversion, and integration into the OEM BOM requires a structured approach.",
      },
      {
        title: "APQP timeline pressure",
        body: "Automotive product development runs on APQP gate reviews. PLM data readiness — released BOMs, drawing packages, PPAP documentation — is gated and audited. A Teamcenter deployment that doesn't enforce gate-based release workflows creates compliance risk.",
      },
    ],
    howWeHelp: {
      heading: "What we deliver for automotive programs",
      items: [
        "Multi-CAD environment setup — NX + CATIA V5/V6 connectors with cross-tool BOM structure",
        "EBOM/MBOM separation and manufacturing BOM handoff to SAP PP",
        "Variant configuration modeling — option sets, effectivity rules, variant BOMs",
        "APQP-aligned workflow implementation — gate reviews, release states, and PPAP document management",
        "CAD visualization — JT generation, cross-section views, and design review markup in AWC",
        "Change management (ECR/ECO) with multi-department approval routing",
        "Supplier collaboration setup — supplier data exchange processes and import workflows",
      ],
    },
    relevantServices: [
      {
        label: "Implementation & Rollout",
        href: "/services#implementation",
        desc: "End-to-end Teamcenter deployment for automotive programs.",
      },
      {
        label: "Teamcenter SAP Integration",
        href: "/solutions/teamcenter-sap-integration",
        desc: "EBOM-to-MBOM sync and material master transfer to SAP.",
      },
      {
        label: "CAD Integration — NX & CATIA",
        href: "/solutions/teamcenter-catia-nx-integration",
        desc: "Multi-CAD connector configuration for automotive environments.",
      },
    ],
    stats: [
      { value: "Multi-CAD", label: "NX + CATIA + Creo in single BOM" },
      { value: "TC10–TC14", label: "Versions supported" },
      { value: "APQP", label: "Gate-aligned workflows" },
      { value: "SAP PP/MM", label: "ERP integration" },
    ],
  },

  "aerospace-defence": {
    metaTitle: "Teamcenter PLM for Aerospace & Defence | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for aerospace & defence manufacturers. AS9100 lifecycle traceability, EBOM/SBOM management, document control, and configuration management specialists.",
    h1: "Teamcenter PLM for Aerospace & Defence",
    tagline: "Configuration control and traceability for AS9100 compliance.",
    intro:
      "Aerospace & defence programs run under regulatory and contractual requirements that make PLM configuration control non-negotiable. Serialized item tracking, configuration baselines, document revision control with AS9100 traceability, and government/customer data rights management — Teamcenter is capable of all of this, but only when implemented with A&D requirements in mind from the start.",
    challenges: [
      {
        title: "Configuration baseline management",
        body: "A&D programs require formal configuration baselines at design maturity gates (PDR, CDR, PCA/FCA). Teamcenter must track which revision of each item was released at each baseline — and re-baselining after an ECO must be auditable.",
      },
      {
        title: "Serialized and lot-tracked items",
        body: "Unlike most industries, A&D tracks individual manufactured instances. Teamcenter's As-Built/As-Maintained BOM structures (using Structure Manager and Manufacturing Process Planner) must be configured for serialized item management.",
      },
      {
        title: "Document control under AS9100",
        body: "Engineering documents (drawings, specifications, test procedures) require controlled release, revision history, distribution lists, and obsolescence management under AS9100. TC document management needs to be configured to match your QMS, not just any generic document workflow.",
      },
      {
        title: "Data rights and export control",
        body: "ITAR/EAR-controlled data and customer-proprietary information must be access-controlled at the object level in Teamcenter — not just at the folder level. This requires careful group/role security configuration.",
      },
    ],
    howWeHelp: {
      heading: "What we deliver for aerospace & defence",
      items: [
        "Configuration baseline management — formal design baselines with change-controlled structure",
        "As-Designed/As-Built/As-Maintained BOM structures for serialized item tracking",
        "Document control with AS9100-aligned release workflows (Draft → Review → Released → Obsolete)",
        "ITAR/EAR access control — object-level security for export-controlled data",
        "ECR/ECO process with formal disposition and Configuration Control Board (CCB) workflow",
        "Requirements traceability — linking specifications to design items and test evidence",
        "Audit trail configuration — full change history with date, user, and authorization records",
      ],
    },
    relevantServices: [
      {
        label: "PLM Consulting",
        href: "/services#consulting",
        desc: "Process design and governance framework for A&D compliance.",
      },
      {
        label: "BMIDE Customization",
        href: "/solutions/bmide-customization",
        desc: "Custom types for serialized items, configuration baselines, and document classes.",
      },
      {
        label: "Implementation & Rollout",
        href: "/services#implementation",
        desc: "Full TC deployment with A&D-specific configuration.",
      },
    ],
    stats: [
      { value: "AS9100", label: "Compliant release workflows" },
      { value: "As-Built", label: "Serialized BOM structures" },
      { value: "CCB", label: "Configuration control workflows" },
      { value: "ITAR/EAR", label: "Object-level access control" },
    ],
  },

  "industrial-equipment": {
    metaTitle: "Teamcenter PLM for Industrial Equipment OEMs | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for industrial equipment and machinery OEMs. Configure-to-order BOM management, service BOM, spare parts catalog, and ERP integration specialists.",
    h1: "Teamcenter PLM for Industrial Equipment",
    tagline: "PLM for complex machinery programs with long service lives.",
    intro:
      "Industrial equipment OEMs face a PLM challenge distinct from automotive or aerospace: high product variety from configure-to-order, long product lifetimes requiring decades of spare parts support, and engineering change management that must account for field-installed base. Teamcenter, configured correctly, is well-suited to this — but the configuration must match the business model.",
    challenges: [
      {
        title: "Configure-to-order BOM complexity",
        body: "Industrial equipment is frequently sold in hundreds of variants — different power ratings, optional modules, market-specific certifications. Managing this through Teamcenter variant configuration (option sets and rules) rather than maintaining separate BOMs for each variant is essential at scale.",
      },
      {
        title: "Service BOM and spare parts",
        body: "The engineering BOM is the starting point. The service BOM — which parts can be replaced in the field, at what assembly level, with what tools — is a separate deliverable that needs its own structure in Teamcenter, connected to the engineering design but maintained independently.",
      },
      {
        title: "Long product lifecycle management",
        body: "A machine sold in 2010 may still be in the field in 2040. Engineering changes to current models must be cross-referenced against installed-base configurations. Teamcenter's effectivity management can handle this — but only if the installation data is in the system.",
      },
      {
        title: "ERP integration for order-driven BOM",
        body: "Sales orders in SAP or Oracle drive customer-specific BOM configurations. Getting the PLM-defined option rules to translate into order-specific BOMs in ERP — without manual reconciliation — requires a well-designed integration layer.",
      },
    ],
    howWeHelp: {
      heading: "What we deliver for industrial equipment OEMs",
      items: [
        "Product family and variant configuration — option sets, effectivity rules, configurable BOMs",
        "Service BOM structure — separate from EBOM but traceable back to engineering design",
        "Spare parts catalog management — service item classification, replacement rules, interchangeability",
        "As-Installed/As-Maintained BOM for field service and warranty tracking",
        "ERP integration for configure-to-order BOM transfer to SAP or Oracle",
        "Change management with installed-base impact analysis",
        "Drawing and document management — wiring diagrams, installation manuals, CE certification documents",
      ],
    },
    relevantServices: [
      {
        label: "Teamcenter SAP Integration",
        href: "/solutions/teamcenter-sap-integration",
        desc: "EBOM-to-MBOM and configure-to-order BOM transfer to SAP.",
      },
      {
        label: "BMIDE Customization",
        href: "/solutions/bmide-customization",
        desc: "Service BOM types, spare parts classification, and installation record types.",
      },
      {
        label: "Custom Development",
        href: "/services#development",
        desc: "Configure-to-order rules engine and ERP integration.",
      },
    ],
    stats: [
      { value: "CTO", label: "Configure-to-order BOM support" },
      { value: "Service BOM", label: "Separate from engineering BOM" },
      { value: "As-Installed", label: "Field asset tracking" },
      { value: "30+ yrs", label: "Product lifecycle supported" },
    ],
  },

  "medical-devices": {
    metaTitle: "Teamcenter PLM for Medical Device Manufacturers | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for medical device companies. FDA 21 CFR Part 820 DHF/DMR structure, design controls, CAPA integration, and IEC 62304 software lifecycle management specialists.",
    h1: "Teamcenter PLM for Medical Devices",
    tagline: "Design controls and DHF traceability built into Teamcenter from day one.",
    intro:
      "Medical device manufacturers operate under regulatory frameworks — FDA 21 CFR Part 820, ISO 13485, EU MDR — where PLM is not optional. The Design History File (DHF) and Device Master Record (DMR) must be complete, controlled, and auditable. Teamcenter can be the system of record for both — but only when implemented with regulatory structure as a first-class requirement.",
    challenges: [
      {
        title: "DHF structure and design controls",
        body: "21 CFR Part 820 requires a Design History File that documents the entire development process — design inputs, outputs, verification, validation, review records, and change history. Teamcenter must be configured to enforce this structure as a gated workflow, not just a folder hierarchy.",
      },
      {
        title: "Requirements to design traceability",
        body: "ISO 13485 and FDA design controls require bidirectional traceability: from user needs to design inputs to design outputs to verification and validation activities. Teamcenter's requirements management capabilities must be configured to maintain this traceability matrix.",
      },
      {
        title: "Software lifecycle under IEC 62304",
        body: "Medical devices with embedded software require Software of Unknown Provenance (SOUP) tracking, software release baselines, and software change management under IEC 62304. This intersects with hardware PLM in Teamcenter.",
      },
      {
        title: "Electronic signature and 21 CFR Part 11",
        body: "For electronic records under FDA 21 CFR Part 11, Teamcenter's electronic signature capabilities must be correctly configured and validated — with audit trail, user authentication, and signing reason recorded for every signature event.",
      },
    ],
    howWeHelp: {
      heading: "What we deliver for medical device companies",
      items: [
        "DHF/DMR structure configuration — gated item types with design stage attribute and release workflow",
        "Design controls workflow — design input/output items, verification/validation records, design review records",
        "Requirements traceability — TC requirements objects linked to design items and V&V activities",
        "21 CFR Part 11 electronic signature configuration and validation documentation (IQ/OQ/PQ)",
        "CAPA integration — linking corrective actions to design history and engineering changes",
        "Labeling and artwork management — controlled label documents with revision history",
        "Supplier documentation control — approved supplier list integration with TC document management",
        "CSV export for regulatory submissions — structured DHF and DMR extraction for FDA submissions",
      ],
    },
    relevantServices: [
      {
        label: "PLM Consulting",
        href: "/services#consulting",
        desc: "Regulatory-aligned PLM process design and governance framework.",
      },
      {
        label: "BMIDE Customization",
        href: "/solutions/bmide-customization",
        desc: "Custom types for DHF structure, design controls, and CAPA records.",
      },
      {
        label: "Implementation & Rollout",
        href: "/services#implementation",
        desc: "Full TC deployment with 21 CFR Part 820 and ISO 13485 alignment.",
      },
    ],
    stats: [
      { value: "DHF/DMR", label: "FDA-structured design history" },
      { value: "21 CFR P11", label: "Electronic signature compliant" },
      { value: "ISO 13485", label: "Quality system aligned" },
      { value: "IEC 62304", label: "Software lifecycle support" },
    ],
  },

  "consumer-electronics": {
    metaTitle: "Teamcenter PLM for Consumer Electronics | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for consumer electronics and high-tech product companies. Fast NPI cycles, ECAD/MCAD integration, BOM management, and ERP handoff for electronics manufacturers.",
    h1: "Teamcenter PLM for Consumer Electronics",
    tagline: "PLM for fast NPI cycles and complex multi-domain BOMs.",
    intro:
      "Consumer electronics product development runs at a pace that exposes every inefficiency in the engineering-to-manufacturing handoff. A 12-month NPI cycle with simultaneous ECAD and MCAD development, supplier BOM contributions, and weekly engineering changes demands a PLM system that keeps up — not one that adds overhead. We configure Teamcenter to accelerate electronics NPI, not slow it down.",
    challenges: [
      { title: "ECAD/MCAD concurrent development", body: "Consumer electronics products require simultaneous electrical and mechanical design — PCB layout in Altium or Cadence alongside SolidWorks or Creo for enclosure and mechanical assembly. Managing the ECAD-MCAD interface and maintaining a single multi-domain BOM in Teamcenter requires specific configuration." },
      { title: "Component and AVL management", body: "Electronics manufacturers manage thousands of components — MPNs, AVLs, lifecycle status, RoHS/REACH compliance, and alternate sources. This component library must be in Teamcenter, synchronized with ERP, and kept current against component obsolescence." },
      { title: "Fast-moving BOM with frequent changes", body: "Consumer electronics programs see weekly or daily BOM changes during NPI. A Teamcenter change management process that requires days of approval overhead will be bypassed. The ECR/ECO process must be fast — automated routing for low-risk changes, escalated routing for high-risk." },
      { title: "ERP handoff for production BOM", body: "Manufacturing BOM release to ERP must happen on a predictable schedule. Manual export-import is error-prone at electronics BOM complexity (500–5,000 line items for a smartphone PCB assembly)." },
    ],
    howWeHelp: {
      heading: "What we deliver for consumer electronics companies",
      items: [
        "ECAD/MCAD integration — Teamcenter connectors for Altium, Cadence, Zuken, SolidWorks, and Creo",
        "Multi-domain BOM — unified ECAD + MCAD BOM in Teamcenter with domain-specific views",
        "Component library management — MPN library, AVL structure, RoHS/REACH classification",
        "Fast-track ECR/ECO process — tiered approval routing by change risk level",
        "ERP integration for BOM release — scheduled and event-triggered BOM transfer to SAP or Oracle",
        "NPI milestone tracking — design phase gating linked to TC release states",
        "Supplier collaboration — component qualification data and engineering change notification to suppliers",
        "Regulatory attribute management — RoHS, REACH, conflict minerals tracking in TC",
      ],
    },
    relevantServices: [
      { label: "Custom Development", href: "/services#development", desc: "ECAD integration, component library sync, and ERP BOM transfer." },
      { label: "Teamcenter SAP Integration", href: "/solutions/teamcenter-sap-integration", desc: "Electronics BOM transfer to SAP MM/PP with AVL and component data." },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization", desc: "Component library types, AVL structure, and RoHS/REACH attributes." },
    ],
    stats: [
      { value: "ECAD/MCAD", label: "Multi-domain BOM in Teamcenter" },
      { value: "AVL", label: "Approved vendor list management" },
      { value: "RoHS/REACH", label: "Compliance attribute tracking" },
      { value: "Fast ECO", label: "Risk-tiered approval routing" },
    ],
  },

  "defence": {
    metaTitle: "Teamcenter PLM for Defence Electronics & Systems | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for defence electronics and systems integrators. Configuration management, ITAR/EAR compliance, secure data handling, and As-Built BOM traceability specialists.",
    h1: "Teamcenter PLM for Defence",
    tagline: "Configuration control and security for defence program requirements.",
    intro:
      "Defence programs demand PLM capabilities that commercial deployments rarely exercise: formal configuration baselines tied to contract deliverables, ITAR-controlled data access at the object level, government source data rights management, and As-Built BOM traceability linked to individual serial numbers. We configure Teamcenter for defence electronics manufacturers and systems integrators who work under these requirements.",
    challenges: [
      { title: "Program configuration control", body: "Defence programs require formal Configuration Identification, Control, Status Accounting, and Audit (CICSA) processes. Teamcenter must be configured to enforce these — not just document them — with CCB-gated change approval, formal disposition tracking, and baseline re-issue on every approved change." },
      { title: "ITAR/EAR data segregation", body: "Defence organizations often hold data under multiple classification levels and data rights categories. ITAR-controlled technical data must be access-controlled at the TC object level — group-based ACLs alone are insufficient when the same server holds uncontrolled commercial data." },
      { title: "Contractor-furnished and government-furnished data", body: "Defence programs routinely mix contractor-developed items with government-furnished equipment (GFE) and vendor items. Managing the provenance, data rights, and approval authority for each type within a single Teamcenter BOM requires specific type configuration." },
      { title: "Audit evidence for DID deliverables", body: "Defence contracts require Data Item Descriptions (DIDs) — formal deliverables that include current BOMs, drawing packages, test reports, and interface control documents — at specific program milestones. Teamcenter must be configured to produce these deliverables on demand, not assemble them manually." },
    ],
    howWeHelp: {
      heading: "What we deliver for defence programs",
      items: [
        "Configuration Management Plan implementation — CI identification, baseline management, status accounting",
        "Object-level access control for ITAR/EAR classified data",
        "Government Furnished Equipment (GFE) and contractor item type segregation",
        "As-Designed/As-Built/As-Maintained BOM for serialized unit tracking",
        "CCB workflow — formal Configuration Control Board approval routing",
        "DID deliverable generation — BOM extraction, drawing packages, and configuration status accounting reports",
        "Secure data exchange with prime contractors and government customers",
      ],
    },
    relevantServices: [
      { label: "PLM Consulting", href: "/services#consulting", desc: "Configuration management plan and governance framework." },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization", desc: "Custom types for CI, GFE, vendor items, and configuration baselines." },
      { label: "Teamcenter Change Management", href: "/solutions/teamcenter-change-management", desc: "CCB-gated ECO process with disposition and audit trail." },
    ],
    stats: [
      { value: "ITAR/EAR", label: "Object-level data control" },
      { value: "CCB", label: "Formal change board workflows" },
      { value: "As-Built", label: "Serial unit BOM traceability" },
      { value: "CICSA", label: "Configuration management process" },
    ],
  },

  "shipbuilding": {
    metaTitle: "Teamcenter PLM for Shipbuilding & Marine Industry | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for shipbuilding and marine manufacturers. Ship structure BOM, outfitting management, class society compliance, and multi-discipline product structure specialists.",
    h1: "Teamcenter PLM for Shipbuilding",
    tagline: "Managing ship product structure across hull, outfitting, and systems.",
    intro:
      "Shipbuilding programs involve product structures of extraordinary complexity — hull blocks, outfitting systems (piping, HVAC, electrical), marine equipment, and thousands of vendor items — all managed across multi-year programs with strict class society certification requirements. Teamcenter provides the enterprise PLM backbone for managing this complexity, but it requires a shipbuilding-specific configuration that accounts for block-based construction, zone-based structure navigation, and classification society approval workflows.",
    challenges: [
      { title: "Multi-discipline product structure", body: "A ship BOM spans structural, mechanical, piping, electrical, and outfitting domains. Each discipline has its own design tools and BOM conventions. Integrating these into a coherent Teamcenter product structure — while maintaining discipline-specific views — requires careful architecture." },
      { title: "Class society approval documentation", body: "Class societies (Lloyd's, DNV, Bureau Veritas) require approval for major structural and safety-critical systems. The approval workflow — submission, review, condition, approval — must be tracked in Teamcenter with the associated technical documentation." },
      { title: "Block and zone-based construction", body: "Ships are built block-by-block, not assembly-by-assembly. Teamcenter's BOM structure must support zone and block-based navigation views alongside the traditional hierarchical assembly view — a configuration challenge that generic deployments rarely address." },
      { title: "Long program timelines and change volume", body: "A large shipbuilding program spans 3–7 years with thousands of engineering changes. Managing change history, effectivity, and as-built deviation records across this timeline requires a mature TC change management configuration with robust reporting." },
    ],
    howWeHelp: {
      heading: "What we deliver for shipbuilding programs",
      items: [
        "Ship product structure — functional, physical, and zone-based BOM views",
        "Hull, outfitting, and systems BOM integration in a unified TC structure",
        "Class society approval workflow — submission tracking, condition management, certificate storage",
        "Block-based construction view — parallel to hierarchical BOM, linked to production planning",
        "Vendor item and free-issue material management in TC",
        "Interoperability with TRIBON/Aveva Marine and Cadmatic for structural data exchange",
        "Long-program change management with deviation and waiver tracking",
      ],
    },
    relevantServices: [
      { label: "PLM Consulting", href: "/services#consulting", desc: "Shipbuilding-specific PLM process design and BOM architecture." },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization", desc: "Custom types for ship systems, outfitting items, and class certificates." },
      { label: "Implementation & Rollout", href: "/services#implementation", desc: "Full TC deployment configured for shipbuilding program structure." },
    ],
    stats: [
      { value: "Multi-domain", label: "Hull + outfitting + systems BOM" },
      { value: "Class society", label: "Approval workflow management" },
      { value: "Block-based", label: "Construction view navigation" },
      { value: "7+ yrs", label: "Long program lifecycle support" },
    ],
  },

  "rail-transportation": {
    metaTitle: "Teamcenter PLM for Rail & Transportation OEMs | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for rail rolling stock and transportation OEMs. EN 50126 RAMS management, safety case documentation, electrical-mechanical integration, and homologation specialists.",
    h1: "Teamcenter PLM for Rail & Transportation",
    tagline: "PLM for safety-critical rail systems with certification requirements.",
    intro:
      "Rail rolling stock development sits at the intersection of mechanical engineering, electrical systems, and functional safety. EN 50126 (RAMS), EN 50128 (software safety), and homologation requirements for each operating country create a documentation and traceability burden that a properly configured Teamcenter can absorb — but not in its default state. We configure TC for rolling stock OEMs and systems suppliers who need PLM to be a compliance asset, not a compliance liability.",
    challenges: [
      { title: "RAMS and functional safety documentation", body: "Rail programs require Reliability, Availability, Maintainability, and Safety (RAMS) analysis linked to design items. EN 50126 compliance means traceability from safety requirements to design decisions to verification evidence — a requirements traceability challenge that TC RM can address." },
      { title: "Mechanical and electrical system integration", body: "Rolling stock products integrate mechanical assemblies, traction systems, signaling interfaces, and interior outfitting — each from different design tools. Maintaining a coherent multi-discipline BOM in Teamcenter requires careful type hierarchy and interface management configuration." },
      { title: "Country-specific homologation", body: "A trainset sold across multiple European markets requires homologation for each national railway authority. Managing the variant-specific safety documentation, approval records, and drawing deliverables per market requires a structured TC approach to configuration and document management." },
      { title: "Maintenance BOM and field support", body: "Railway operators maintain fleets for 30–40 years. As-Maintained BOM accuracy is critical for maintenance planning and spare parts supply. TC must be configured to track the as-installed configuration of each vehicle and propagate approved changes to the as-maintained record." },
    ],
    howWeHelp: {
      heading: "What we deliver for rail programs",
      items: [
        "Multi-discipline product structure — mechanical, electrical, and software systems in unified TC BOM",
        "RAMS traceability — safety requirements linked to design items and verification evidence",
        "Homologation document management — market-specific variants, approval records, certificates",
        "EN 50128 software lifecycle integration — software configuration item management in TC",
        "As-Maintained BOM for fleet lifecycle management",
        "Interface control documents (ICD) management — system boundary definitions and versions",
        "Change management with safety impact assessment routing",
      ],
    },
    relevantServices: [
      { label: "PLM Consulting", href: "/services#consulting", desc: "Functional safety and homologation-aligned PLM process design." },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization", desc: "Custom types for RAMS items, homologation variants, and safety evidence." },
      { label: "Teamcenter Change Management", href: "/solutions/teamcenter-change-management", desc: "Safety-impact-classified change routing and approval." },
    ],
    stats: [
      { value: "EN 50126", label: "RAMS compliance support" },
      { value: "Multi-nation", label: "Homologation management" },
      { value: "As-Maintained", label: "Fleet lifecycle BOM" },
      { value: "30+ yrs", label: "Vehicle operational lifecycle" },
    ],
  },

  "energy": {
    metaTitle: "Teamcenter PLM for Energy & Oil Gas Industry | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for energy, oil & gas, and renewables manufacturers. Long-life asset BOM, hazardous area classification, MRO documentation, and EPC integration specialists.",
    h1: "Teamcenter PLM for Energy & Oil Gas",
    tagline: "PLM for complex, long-life assets in demanding environments.",
    intro:
      "Energy sector equipment — offshore platforms, subsea systems, gas turbines, wind turbines — operates in demanding environments for decades. PLM for this sector must manage hazardous area classification, pressure equipment certification, extended maintenance BOMs, and EPC contractor data handoff in addition to standard engineering lifecycle management. Teamcenter handles all of this, configured correctly for energy industry workflows.",
    challenges: [
      { title: "Hazardous area and pressure certification", body: "Equipment for ATEX/NEC hazardous areas and pressure-rated systems requires certification documentation linked to specific item revisions. This documentation must be managed in Teamcenter alongside the design data and flagged when changes affect certification validity." },
      { title: "EPC contractor data exchange", body: "Energy projects involve Engineering, Procurement, and Construction (EPC) contractors who manage project BOMs in separate tools. Exchanging design data, tag-based equipment lists, and document packages with EPC systems requires a structured TC data exchange approach." },
      { title: "Long asset lifecycle and MRO", body: "A gas platform or wind farm operates for 20–30 years. Maintaining accurate As-Installed BOMs and propagating design changes to installed assets for maintenance and replacement planning is a lifecycle management challenge that requires TC to function as an asset register, not just a design tool." },
      { title: "Regulatory certification and inspection records", body: "Energy equipment is subject to periodic inspection by third-party certifying bodies. Inspection records, Non-Destructive Testing (NDT) results, and pressure test certificates must be linked to the TC BOM position and accessible during the equipment's operational life." },
    ],
    howWeHelp: {
      heading: "What we deliver for energy sector programs",
      items: [
        "Hazardous area classification attributes — ATEX/NEC zone, category, and certification linkage",
        "Pressure equipment certification document management — PED, ASME documentation linked to items",
        "Tag-based equipment BOM — functional tag structure aligned with P&ID and instrumentation data",
        "As-Installed BOM for long-life asset tracking and MRO planning",
        "EPC data exchange — TC export formats compatible with SmartPlant, AVEVA, and Intergraph",
        "Inspection and certification record management — linked to BOM positions by serial number",
        "Change management with certification impact assessment",
      ],
    },
    relevantServices: [
      { label: "BMIDE Customization", href: "/solutions/bmide-customization", desc: "Hazardous area attributes, certification types, and tag-based item types." },
      { label: "PLM Consulting", href: "/services#consulting", desc: "Energy industry PLM process design and governance framework." },
      { label: "Teamcenter Document Management", href: "/solutions/teamcenter-document-management", desc: "Pressure certificates, inspection records, and regulatory documentation." },
    ],
    stats: [
      { value: "ATEX/NEC", label: "Hazardous area classification" },
      { value: "As-Installed", label: "Long-life asset BOM" },
      { value: "EPC", label: "Contractor data exchange" },
      { value: "25+ yrs", label: "Asset operational lifecycle" },
    ],
  },

  "heavy-machinery": {
    metaTitle: "Teamcenter PLM for Heavy Machinery & Equipment | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for heavy machinery OEMs — excavators, cranes, mining equipment. Configure-to-order BOM, service lifecycle, dealer parts catalog, and ERP integration specialists.",
    h1: "Teamcenter PLM for Heavy Machinery",
    tagline: "PLM for equipment built to order and maintained for decades.",
    intro:
      "Heavy machinery manufacturers — producing excavators, mobile cranes, mining trucks, and agricultural equipment — combine high product complexity with configure-to-order business models and decades-long aftermarket obligations. PLM must handle variant-rich engineering BOMs, dealer-facing parts catalogs, and field service BOMs that diverge from the engineering design. We configure Teamcenter for heavy machinery OEMs who need all three to coexist in one system.",
    challenges: [
      { title: "Configure-to-order variant explosion", body: "A large excavator platform can have thousands of valid configurations — different undercarriages, engine tiers, attachments, and market-specific certifications. Maintaining separate BOMs per configuration is unsustainable. Teamcenter's variant configuration must model the option rules correctly." },
      { title: "Dealer parts catalog management", body: "Heavy equipment dealers need parts catalogs with exploded views, part numbers, and ordering information. This catalog must stay synchronized with the engineering BOM but presented in a simplified format — a separate deliverable that TC can generate but must be maintained in parallel." },
      { title: "Field retrofit and upgrade kits", body: "Machines sold years ago can be upgraded with new engine tier kits, cab safety upgrades, or attachment options. Managing these retrofit kits in Teamcenter — linked to the original machine configuration — requires a service BOM approach that most generic implementations miss." },
      { title: "Warranty and claims traceability", body: "When a field failure occurs under warranty, the OEM needs to know the exact configuration of the machine at the time of failure — which options were installed, which software version was running, which revision of the failing component was current. TC As-Built records enable this, but only if the sales order configuration is captured at delivery." },
    ],
    howWeHelp: {
      heading: "What we deliver for heavy machinery OEMs",
      items: [
        "Product family and option-based BOM — variant configuration with market-specific rules",
        "Service BOM — field-replaceable assemblies with interchangeability and supersession rules",
        "Dealer parts catalog — structured export from TC service BOM with exploded view links",
        "Retrofit and upgrade kit management — linked to base machine configurations",
        "As-Delivered BOM capture — sales order configuration recorded against each machine serial number",
        "Warranty traceability — As-Delivered BOM linked to field failure and warranty claim records",
        "ERP integration — configure-to-order BOM transfer to SAP or Oracle for production planning",
      ],
    },
    relevantServices: [
      { label: "Teamcenter SAP Integration", href: "/solutions/teamcenter-sap-integration", desc: "Configure-to-order BOM and material master transfer to SAP." },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization", desc: "Retrofit kit types, As-Delivered BOM, and dealer catalog item types." },
      { label: "Custom Development", href: "/services#development", desc: "Dealer catalog export, warranty traceability, and sales order BOM capture." },
    ],
    stats: [
      { value: "CTO", label: "Configure-to-order BOM" },
      { value: "Dealer catalog", label: "Parts catalog from TC" },
      { value: "As-Delivered", label: "Machine serial BOM capture" },
      { value: "20+ yrs", label: "Aftermarket parts lifecycle" },
    ],
  },

  "pharmaceutical": {
    metaTitle: "Teamcenter PLM for Pharma & Life Sciences | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for pharmaceutical and life sciences manufacturers. Drug-device combination products, CMC documentation, 21 CFR Part 820, and GMP-aligned change control specialists.",
    h1: "Teamcenter PLM for Pharma & Life Sciences",
    tagline: "GMP-aligned PLM for combination products and delivery devices.",
    intro:
      "Life sciences manufacturers producing combination products, drug delivery devices, and laboratory equipment operate under overlapping FDA and EU regulatory frameworks. PLM must support GMP-compliant document control, 21 CFR Part 820 design history for the device component, and change control processes that satisfy both pharmaceutical and medical device regulatory bodies. Teamcenter can be configured to meet these requirements — with the right data model and validated workflow design.",
    challenges: [
      { title: "Combination product classification and dual compliance", body: "Drug-device combination products (autoinjectors, inhaled drug devices, implantable infusion systems) must comply with both drug GMPs (21 CFR Part 211) and device quality systems (21 CFR Part 820). PLM must support design controls for the device component while linking to the drug substance specifications." },
      { title: "CMC documentation management", body: "Chemistry, Manufacturing, and Controls (CMC) documentation — process descriptions, validation protocols, and stability data — must be managed in a controlled system linked to the product design. TC can serve as the system of record for device-component CMC documentation when configured for regulatory submission format." },
      { title: "GMP change control", body: "Changes to device designs in life sciences are not just engineering changes — they are regulatory events. A change that affects the device's approved specifications may require a prior approval supplement before implementation. TC change workflows must enforce this classification and routing." },
      { title: "Supplier qualification documentation", body: "Life sciences suppliers are subject to qualification and auditing requirements. Approved Supplier Lists (ASL), supplier qualification records, and audit findings must be linked to the TC items that use those suppliers — and flagged when supplier qualification expires or lapses." },
    ],
    howWeHelp: {
      heading: "What we deliver for pharma and life sciences",
      items: [
        "Device Design History File (DHF) configuration — gated workflow from design input to design validation",
        "CMC document management — specification types, version control, and regulatory submission export",
        "GMP change control — change classification (like-for-like, significant, major) with regulatory routing",
        "21 CFR Part 11 electronic signature configuration and IQ/OQ/PQ validation documentation",
        "Approved Supplier List (ASL) integration with TC component library",
        "CAPA and deviation management linked to product design records",
        "Combination product BOM — device, drug, and combination product assembly structures",
      ],
    },
    relevantServices: [
      { label: "PLM Consulting", href: "/services#consulting", desc: "GMP and 21 CFR Part 820 compliant PLM process design." },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization", desc: "CMC document types, device DHF structure, and CAPA record types." },
      { label: "Teamcenter Document Management", href: "/solutions/teamcenter-document-management", desc: "GMP-controlled document release with 21 CFR Part 11 signatures." },
    ],
    stats: [
      { value: "21 CFR 820", label: "Device design history" },
      { value: "GMP", label: "Change control compliance" },
      { value: "CMC", label: "Regulatory documentation" },
      { value: "21 CFR P11", label: "Electronic signature validated" },
    ],
  },

  "commercial-vehicles": {
    metaTitle: "Teamcenter PLM for Commercial Vehicles & Trucks | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for commercial vehicle manufacturers — trucks, buses, and special vehicles. Variant configuration, homologation, bodybuilder data, and ERP integration specialists.",
    h1: "Teamcenter PLM for Commercial Vehicles",
    tagline: "PLM for high-variant truck and bus programs with global homologation.",
    intro:
      "Commercial vehicle programs are characterized by extreme option variety, chassis-cab-body separation, global homologation requirements, and bodybuilder ecosystems that add third-party assemblies to the base vehicle. Teamcenter must manage all of this — chassis-level BOMs, cab variants, powertrain options, bodybuilder interfaces, and country-specific type approvals — in a configuration that production planning and ERP can actually consume.",
    challenges: [
      { title: "Chassis and cab variant management", body: "A commercial vehicle range typically offers multiple wheelbases, cab configurations (day cab, sleeper, crew cab), axle configurations, and powertrain options. Each combination needs to produce a valid manufacturing BOM — managed through Teamcenter's option set and effectivity framework, not separate BOMs per variant." },
      { title: "Bodybuilder interface management", body: "Trucks and buses are completed by third-party bodybuilders (van bodies, refrigeration units, bus bodies). The OEM must provide a defined Body Builder Interface (BBI) specification — dimensions, structural loads, electrical interfaces — that is version-controlled and linked to chassis releases." },
      { title: "Type approval and homologation", body: "Commercial vehicles require type approval (EU Whole Vehicle Type Approval, India AIS, etc.) for each market variant. Type approval documentation — test reports, declaration of conformity, technical files — must be linked to specific vehicle configurations and updated when the configuration changes." },
      { title: "Aftermarket and fleet management integration", body: "Fleet operators need accurate vehicle configuration data for maintenance planning. The as-delivered BOM — chassis, cab, body, and options — must be captured at order configuration and available for the vehicle's service lifetime." },
    ],
    howWeHelp: {
      heading: "What we deliver for commercial vehicle programs",
      items: [
        "Chassis-cab-body BOM architecture — separate but linked structures for vehicle completion",
        "Option set and effectivity modeling — valid configuration rules for all market variants",
        "Bodybuilder Interface (BBI) documentation management — versioned interface specifications",
        "Type approval document management — linked to vehicle configuration, updated on change",
        "Homologation workflow — approval routing for type approval submissions by market",
        "As-Ordered BOM capture — chassis configuration recorded at sales order for fleet lifecycle",
        "SAP integration — order-driven BOM transfer for production scheduling",
      ],
    },
    relevantServices: [
      { label: "Teamcenter SAP Integration", href: "/solutions/teamcenter-sap-integration", desc: "Order-driven BOM transfer for commercial vehicle production." },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization", desc: "Variant option types, BBI specifications, and homologation document types." },
      { label: "PLM Consulting", href: "/services#consulting", desc: "Commercial vehicle variant strategy and PLM governance." },
    ],
    stats: [
      { value: "High-variant", label: "Chassis + cab + body BOM" },
      { value: "Type approval", label: "Multi-market homologation" },
      { value: "BBI", label: "Bodybuilder interface specs" },
      { value: "As-Ordered", label: "Fleet configuration tracking" },
    ],
  },

  "semiconductor-equipment": {
    metaTitle: "Teamcenter PLM for Semiconductor Equipment OEMs | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for wafer fab equipment and semiconductor equipment manufacturers. Precision assembly BOM, cleanroom compliance, customer-specific configurations, and service BOM specialists.",
    h1: "Teamcenter PLM for Semiconductor Equipment",
    tagline: "PLM for high-precision equipment in customer-specific configurations.",
    intro:
      "Semiconductor equipment manufacturers produce among the most complex and precise products in any industry — wafer scanners, etch systems, deposition tools — each configured to customer specifications and maintained under strict uptime SLAs. PLM must manage customer-specific configurations, cleanroom-qualified material specifications, precision component revision control, and the As-Installed BOM for each tool across its operational life. We configure Teamcenter for semiconductor equipment OEMs with these requirements.",
    challenges: [
      { title: "Customer-specific tool configurations", body: "Each wafer fab equipment tool is configured to the customer's process recipe, wafer size, and integration requirements. Managing hundreds of customer-specific configurations — derived from a common platform — requires Teamcenter's variant and effectivity framework to be precisely calibrated." },
      { title: "Cleanroom material qualification", body: "Semiconductor equipment components must use only cleanroom-qualified materials and surface treatments. Tracking which parts are on the approved materials list, which suppliers are qualified for cleanroom manufacturing, and which revisions maintain qualification status requires explicit attribute management in TC." },
      { title: "Sub-angstrom tolerance change control", body: "Precision optical and mechanical components in lithography and metrology equipment have tolerances where a single unauthorized revision can affect performance. Change control must be extremely rigorous — any change to a flight-critical assembly requires full qualification testing before production release." },
      { title: "Field service and MTTR optimization", body: "Semiconductor fabs measure tool availability in percentages and demand rapid field service. Accurate As-Installed BOM records at the tool serial number level — updated with every field replacement — enable predictive maintenance and rapid spare parts supply." },
    ],
    howWeHelp: {
      heading: "What we deliver for semiconductor equipment OEMs",
      items: [
        "Customer-specific configuration management — platform BOM with per-customer option sets",
        "Cleanroom material qualification tracking — approved materials list linked to component items",
        "Precision change control — full qualification gate on changes to critical assemblies",
        "As-Installed BOM by tool serial number — updated on every field service event",
        "Supplier qualification management — cleanroom-certified supplier status in TC",
        "Service BOM and field replacement part management",
        "Customer data package generation — as-delivered configuration documentation for each tool shipment",
      ],
    },
    relevantServices: [
      { label: "BMIDE Customization", href: "/solutions/bmide-customization", desc: "Customer config types, material qualification attributes, and As-Installed BOM types." },
      { label: "Teamcenter Change Management", href: "/solutions/teamcenter-change-management", desc: "Qualification-gated change control for precision assemblies." },
      { label: "PLM Consulting", href: "/services#consulting", desc: "Semiconductor equipment PLM architecture and governance framework." },
    ],
    stats: [
      { value: "Per-tool", label: "Customer-specific BOM configs" },
      { value: "Cleanroom", label: "Material qualification tracking" },
      { value: "As-Installed", label: "Field service BOM by serial" },
      { value: "Zero-defect", label: "Precision change control gate" },
    ],
  },

  "electronics-manufacturing": {
    metaTitle: "Teamcenter PLM for Electronics Manufacturing Services | Tattva PLM",
    metaDescription:
      "Teamcenter PLM for EMS and contract electronics manufacturers. Multi-customer BOM management, NPI handoff, component qualification, and customer data isolation specialists.",
    h1: "Teamcenter PLM for Electronics Manufacturing Services",
    tagline: "PLM for contract manufacturers managing multiple customer BOMs.",
    intro:
      "Electronics Manufacturing Services (EMS) and contract manufacturers face a PLM challenge that OEMs rarely encounter: managing confidential engineering data from multiple competing customers in a single PLM environment, each with their own part numbering conventions, BOM formats, and engineering change processes. Teamcenter can handle multi-customer data isolation, NPI handoff processing, and component qualification — but the access control and data model must be set up specifically for a contract manufacturing context.",
    challenges: [
      { title: "Multi-customer data isolation", body: "Customer A must never see Customer B's design data. In a shared Teamcenter instance, this requires group-based access control configured at item level — not just folder-level — with separate BMIDE type namespaces per customer to prevent inadvertent cross-customer data access." },
      { title: "NPI package ingestion and validation", body: "EMS companies receive NPI packages from customers in various formats — ODB++, IPC-2581, Gerber, BOM CSV — that must be validated against approved component libraries and converted to internal TC format before production can begin. This ingestion process needs to be structured and auditable." },
      { title: "Component qualification across customers", body: "The same physical component may appear in multiple customers' BOMs under different part numbers. Managing the internal component library, approved vendor list, and qualification status — across customers using the same component — requires a component equivalence model that generic TC deployments don't include." },
      { title: "Customer-driven engineering changes", body: "EMS manufacturers implement customer engineering changes without control over the change schedule. TC must be configured to receive customer ECOs, validate them against in-production BOMs, and route them through internal review before implementation — distinguishing customer-originated changes from internal corrections." },
    ],
    howWeHelp: {
      heading: "What we deliver for EMS companies",
      items: [
        "Multi-customer data isolation — group-based ACL and type namespace separation per customer",
        "NPI package ingestion workflow — automated BOM import, validation, and TC Item creation",
        "Internal component library with cross-customer equivalence mapping",
        "Customer ECO ingestion and internal review workflow",
        "Approved Vendor List (AVL) management with component qualification status",
        "Production BOM management — customer engineering master BOM to internal manufacturing BOM",
        "Customer data export — controlled data packages for customer audits and NPI handoffs",
      ],
    },
    relevantServices: [
      { label: "BMIDE Customization", href: "/solutions/bmide-customization", desc: "Multi-customer type namespaces, component library, and NPI package types." },
      { label: "Custom Development", href: "/services#development", desc: "NPI ingestion automation, BOM import, and customer data export." },
      { label: "Teamcenter Change Management", href: "/solutions/teamcenter-change-management", desc: "Customer ECO ingestion and internal implementation routing." },
    ],
    stats: [
      { value: "Multi-tenant", label: "Customer data isolation" },
      { value: "NPI", label: "Automated package ingestion" },
      { value: "Cross-customer", label: "Component equivalence library" },
      { value: "Customer ECO", label: "Ingestion and review workflow" },
    ],
  },
};

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return Object.keys(industries).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries[slug];
  if (!ind) return {};
  return {
    title: { absolute: ind.metaTitle },
    description: ind.metaDescription,
    alternates: { canonical: `/industries/${slug}` },
    openGraph: {
      title: ind.metaTitle,
      description: ind.metaDescription,
      url: `/industries/${slug}`,
    },
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const ind = industries[slug];
  if (!ind) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE_URL}/industries` },
      { "@type": "ListItem", position: 3, name: ind.h1, item: `${SITE_URL}/industries/${slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="bg-navy text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Industry</p>
          <h1 className="text-4xl font-bold mb-3">{ind.h1}</h1>
          <p className="text-slate-300 max-w-2xl text-lg">{ind.tagline}</p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600 py-8 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {ind.stats.map((s) => (
            <div key={s.label} className="text-center text-white">
              <div className="text-xl font-bold mb-1">{s.value}</div>
              <div className="text-blue-100 text-xs">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 px-4 border-b border-slate-200">
        <div className="max-w-3xl mx-auto">
          <p className="text-slate-600 text-lg leading-relaxed">{ind.intro}</p>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Industry PLM challenges we solve</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {ind.challenges.map((c) => (
              <div key={c.title} className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="font-bold text-navy mb-2">{c.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we help + Relevant services */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-navy mb-6">{ind.howWeHelp.heading}</h2>
            <ul className="space-y-3">
              {ind.howWeHelp.items.map((item) => (
                <li key={item} className="flex gap-3 text-slate-600">
                  <svg className="w-4 h-4 text-blue-500 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy mb-6">Relevant services</h2>
            <div className="space-y-4">
              {ind.relevantServices.map((svc) => (
                <Link
                  key={svc.label}
                  href={svc.href}
                  className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-200 hover:shadow-sm transition-all group"
                >
                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <div className="font-semibold text-navy group-hover:text-blue-700 transition-colors text-sm mb-0.5">{svc.label}</div>
                    <div className="text-slate-500 text-xs">{svc.desc}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16 px-4">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-2xl font-bold mb-3">
            Working on a Teamcenter project in {ind.h1.replace("Teamcenter PLM for ", "")}?
          </h2>
          <p className="text-slate-400 mb-8">
            Tell us about your current setup and we&apos;ll outline an approach — no obligation.
          </p>
          <Link
            href="/contact"
            className="px-8 py-3 bg-brand text-white font-bold rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Talk to a Specialist
          </Link>
        </div>
      </section>
    </>
  );
}
