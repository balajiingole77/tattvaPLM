import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

type LocationData = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  whyHere: string[];
  clientProfile: string;
  servicesOffered: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

const locations: Record<string, LocationData> = {
  india: {
    metaTitle: "Teamcenter PLM Consulting Services in India | Tattva PLM",
    metaDescription:
      "Tattva PLM provides Teamcenter PLM implementation and consulting services across India. Automotive, aerospace, and industrial equipment clients. Talk to our team.",
    h1: "Teamcenter PLM Consulting in India",
    tagline: "India's Teamcenter PLM specialists — deep domain, zero offshore lag.",
    intro:
      "India is the largest market for Teamcenter PLM services in Asia, driven by automotive Tier 1 suppliers, aerospace component manufacturers, and large industrial equipment OEMs headquartered in Pune, Bangalore, Chennai, and Hyderabad. Tattva PLM serves manufacturing clients across India with implementation, customization, integration, and managed services for Siemens Teamcenter.",
    whyHere: [
      "Large concentration of Teamcenter users in Indian automotive and aerospace supply chains",
      "Indian operations of global OEMs (VW, BMW, GE, Honeywell) require local TC expertise",
      "Cost-competitive delivery with no offshore handoff — our team is India-based",
      "Deep familiarity with Indian manufacturing regulatory context (IATF 16949, AS9100 India certification)",
      "Strong TC talent pool enabling rapid team scaling for large programs",
      "Time zone alignment with Asian and Middle East clients for real-time collaboration",
    ],
    clientProfile:
      "Our India client base includes Tier 1 automotive suppliers delivering to Maruti Suzuki, Tata Motors, Mahindra, and Hyundai India; aerospace component manufacturers in the DGCA-regulated MRO and defence supply chain; industrial equipment OEMs in the construction equipment, agricultural equipment, and power generation sectors; and Indian subsidiaries of global manufacturers aligning to their parent company's Teamcenter standard.",
    servicesOffered: [
      { label: "Teamcenter Implementation", href: "/solutions/teamcenter-implementation" },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
      { label: "SAP Integration", href: "/solutions/teamcenter-sap-integration" },
      { label: "Active Workspace Customization", href: "/solutions/active-workspace-customization" },
      { label: "TC Training", href: "/solutions/teamcenter-training" },
      { label: "Managed Services", href: "/solutions/teamcenter-managed-services" },
    ],
    faq: [
      {
        q: "Does Tattva PLM serve clients across all of India or only specific cities?",
        a: "We serve clients across India. Our primary delivery hubs are Pune and Bangalore, with project delivery teams that travel to client sites in Chennai, Hyderabad, Delhi NCR, Mumbai, and other manufacturing centers as required. For remote-deliverable work (configuration, development, training), we work with clients nationwide.",
      },
      {
        q: "What industries do you serve in India?",
        a: "Our India client base spans automotive (Tier 1 and Tier 2 suppliers), aerospace and defence (component manufacturers and MRO), industrial equipment (construction, agricultural, power generation), and consumer electronics manufacturing. We have the deepest experience in automotive PLM for the Indian supply chain.",
      },
    ],
  },

  pune: {
    metaTitle: "Teamcenter PLM Consulting in Pune | Tattva PLM",
    metaDescription:
      "Teamcenter PLM implementation and consulting in Pune. Serving automotive Tier 1 suppliers, engineering firms, and manufacturing companies in the Pune-Pimpri-Chinchwad belt.",
    h1: "Teamcenter PLM Consulting in Pune",
    tagline: "PLM expertise at the center of India's automotive manufacturing belt.",
    intro:
      "Pune is the automotive capital of India — home to Tata Motors, Bajaj Auto, Mercedes-Benz India, Volkswagen India, and hundreds of Tier 1 and Tier 2 suppliers in the Pimpri-Chinchwad and Chakan corridors. It is also a major center for engineering services companies with global delivery mandates. Tattva PLM's primary delivery hub is Pune, and we serve the dense concentration of Teamcenter users across the region.",
    whyHere: [
      "Pune hosts the highest concentration of automotive PLM users in India",
      "Volkswagen India, Mercedes-Benz India, and Force Motors all run Teamcenter in Pune",
      "Engineering services firms (Tata Technologies, KPIT, Persistent) require TC expertise for their OEM clients",
      "Tier 1 suppliers in Chakan, Ranjangaon, and Talegaon need TC support aligned to OEM programs",
      "On-site delivery within Pune and 60 km radius — no travel overhead for local projects",
      "Strong local TC talent pipeline from Pune's engineering colleges and manufacturing sector",
    ],
    clientProfile:
      "Pune clients include automotive Tier 1 suppliers delivering to VW India and Mercedes-Benz India programs; engineering services companies delivering TC-based PLM development to global OEMs; industrial equipment manufacturers (Bajaj, Force Motors) with multi-CAD environments; and defence PSUs and contractors in the Pune corridor requiring AS9100 and CMMI-aligned PLM governance.",
    servicesOffered: [
      { label: "Teamcenter Implementation", href: "/solutions/teamcenter-implementation" },
      { label: "NX Integration", href: "/integrations/gateway-nx" },
      { label: "SAP Integration", href: "/solutions/teamcenter-sap-integration" },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
      { label: "TC Training", href: "/solutions/teamcenter-training" },
      { label: "Health Check", href: "/solutions/teamcenter-health-check" },
    ],
    faq: [
      {
        q: "Do you provide on-site Teamcenter support in Pune?",
        a: "Yes. For Pune-based clients, we provide on-site consulting, implementation delivery, and training at your facility. Our Pune team is available for on-site engagement without travel cost markup for locations within the Pune metropolitan area including Pimpri-Chinchwad, Chakan, Talegaon, and Ranjangaon.",
      },
      {
        q: "Can you support automotive PLM programs running on VW or Mercedes-Benz standards?",
        a: "Yes. We have experience implementing and supporting TC environments aligned to VW Group PLM standards (VW-PLM, KOLA) and Mercedes-Benz engineering standards. Supplier-side TC deployments must align to OEM configuration standards, and we have delivered this alignment for Tier 1 suppliers in the Pune corridor.",
      },
    ],
  },

  bangalore: {
    metaTitle: "Teamcenter PLM Consulting in Bangalore | Tattva PLM",
    metaDescription:
      "Teamcenter PLM implementation and consulting in Bangalore. Serving aerospace, defence, industrial electronics, and engineering services companies in the Bangalore technology corridor.",
    h1: "Teamcenter PLM Consulting in Bangalore",
    tagline: "PLM for Bangalore's aerospace, defence, and technology manufacturing sector.",
    intro:
      "Bangalore is India's aerospace and defence manufacturing hub — home to HAL, ISRO, DRDO, Airbus India Engineering Centre, Boeing India, GE Aerospace India, and a dense cluster of aerospace Tier 1 suppliers. It is also the base for major engineering services firms (Infosys Engineering, Wipro Engineering, HCL Technologies) with global PLM delivery mandates. Tattva PLM serves Bangalore's technology manufacturing sector with Teamcenter expertise aligned to aerospace and defence program requirements.",
    whyHere: [
      "Bangalore hosts India's largest concentration of aerospace and defence manufacturers",
      "HAL, ISRO, and Airbus India Engineering Centre all use Siemens PLM tools",
      "Engineering services firms in Whitefield, Electronics City, and Manyata need TC talent",
      "AS9100, NADCAP, and DGCA compliance requirements need PLM governance expertise",
      "Industrial electronics manufacturers (ABB, Siemens India, Bosch Bangalore) run TC",
      "Proximity to defence corridors in Tumkur and Dobbaspete",
    ],
    clientProfile:
      "Bangalore clients include aerospace component manufacturers supplying to HAL and Airbus India; engineering services companies delivering PLM solutions to global aerospace OEMs; industrial automation and electronics manufacturers with Teamcenter deployments; defence equipment suppliers requiring CMII configuration management and AS9100 quality management in TC; and IT product companies with mechatronic product development needing PLM governance.",
    servicesOffered: [
      { label: "Configuration Management", href: "/modules/configuration-management" },
      { label: "Requirements Management", href: "/modules/requirements-management" },
      { label: "Quality Management (APQP/PPAP)", href: "/modules/quality-management" },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
      { label: "Active Workspace Customization", href: "/solutions/active-workspace-customization" },
      { label: "Managed Services", href: "/solutions/teamcenter-managed-services" },
    ],
    faq: [
      {
        q: "Do you support AS9100 and NADCAP-compliant PLM implementations in Bangalore?",
        a: "Yes. For aerospace and defence clients in Bangalore, we configure Teamcenter to support AS9100 and AS9102 (First Article Inspection) requirements, including formal baseline management, change control board workflows, configuration status accounting, and document control aligned to AS9100 Section 7.5. NADCAP process-specific quality record management requires additional configuration specific to the NADCAP commodity.",
      },
      {
        q: "Can you support defence PSU PLM implementations in Bangalore?",
        a: "Yes. We have experience working with defence PSUs and their technology partners on Teamcenter implementations that must comply with government data handling requirements and information security policies applicable to classified or sensitive defence programs.",
      },
    ],
  },

  chennai: {
    metaTitle: "Teamcenter PLM Consulting in Chennai | Tattva PLM",
    metaDescription:
      "Teamcenter PLM implementation and consulting in Chennai. Serving automotive OEMs, component manufacturers, and engineering firms in the Chennai-Sriperumbudur corridor.",
    h1: "Teamcenter PLM Consulting in Chennai",
    tagline: "PLM for Chennai's automotive OEM and component manufacturing sector.",
    intro:
      "Chennai is one of India's top automotive manufacturing centers — home to Hyundai India, Renault-Nissan India, BMW India, Ford India's former operations, and a large cluster of Tier 1 and Tier 2 suppliers in the Sriperumbudur, Oragadam, and Ambattur corridors. It is also a major engineering services hub. Tattva PLM serves Chennai's automotive and industrial manufacturing sector with Teamcenter implementation and support aligned to OEM program requirements.",
    whyHere: [
      "Chennai hosts Hyundai India, Renault-Nissan India, and BMW India — all Teamcenter users",
      "Sriperumbudur and Oragadam corridors have dense Tier 1 supplier concentration",
      "Engineering services firms in Tidel Park and OMR need TC PLM expertise",
      "Shipbuilding and port equipment manufacturers (L&T Shipbuilding) use TC for complex product data",
      "Defense and aerospace suppliers around Avadi require AS9100-aligned PLM",
      "Rail and mass transit manufacturing (ICF, BEML) creates TC demand in the region",
    ],
    clientProfile:
      "Chennai clients include automotive Tier 1 suppliers aligned to Hyundai India and Renault-Nissan programs; component manufacturers supplying to the Chennai OEM corridor; engineering services companies delivering TC-based solutions; shipbuilding and heavy equipment manufacturers requiring complex BOM and configuration management; and rail transportation suppliers needing EN 50128 and IRIS-aligned quality management in PLM.",
    servicesOffered: [
      { label: "Teamcenter Implementation", href: "/solutions/teamcenter-implementation" },
      { label: "CATIA Integration", href: "/integrations/gateway-catia" },
      { label: "SAP Integration", href: "/solutions/teamcenter-sap-integration" },
      { label: "Change Management", href: "/modules/change-manager" },
      { label: "TC Training", href: "/solutions/teamcenter-training" },
      { label: "Health Check", href: "/solutions/teamcenter-health-check" },
    ],
    faq: [
      {
        q: "Do you support Hyundai-specific PLM configurations for Tier 1 suppliers in Chennai?",
        a: "Yes. Hyundai India suppliers often need to align their Teamcenter configuration to Hyundai's global PLM standards for design data exchange and BOM submission. We have configured TC environments aligned to customer-specific requirements (CSR) for Korean OEM supply chain programs.",
      },
    ],
  },

  hyderabad: {
    metaTitle: "Teamcenter PLM Consulting in Hyderabad | Tattva PLM",
    metaDescription:
      "Teamcenter PLM implementation and consulting in Hyderabad. Serving aerospace, pharmaceutical, and industrial equipment manufacturers in the Hyderabad technology corridor.",
    h1: "Teamcenter PLM Consulting in Hyderabad",
    tagline: "PLM expertise for Hyderabad's aerospace, pharma, and industrial manufacturing sector.",
    intro:
      "Hyderabad has emerged as a significant aerospace and technology manufacturing center — home to the Aerospace SEZ at Shamshabad, BHEL Hyderabad, DRDO DRDL, and the headquarters of several mid-size industrial equipment and pharmaceutical manufacturers. Engineering services firms in HITEC City also manage global TC implementations for OEM clients. Tattva PLM serves the Hyderabad region with Teamcenter expertise aligned to these industries.",
    whyHere: [
      "Hyderabad Aerospace SEZ hosts multiple aerospace component manufacturers using Siemens tools",
      "BHEL Hyderabad runs Teamcenter for large power equipment product data management",
      "DRDO and defence contractors in the region need PLM aligned to defence data requirements",
      "Engineering services companies in HITEC City manage global OEM PLM programs",
      "Pharmaceutical device manufacturers require ISO 13485-compliant document and change management",
      "Strong talent market for TC skills in Hyderabad's technology sector",
    ],
    clientProfile:
      "Hyderabad clients include aerospace component manufacturers in the Shamshabad SEZ; engineering services firms managing global TC programs from HITEC City delivery centers; BHEL suppliers and power equipment manufacturers requiring complex BOM and project-based PLM; defence equipment suppliers requiring configuration management aligned to defence data management standards; and pharmaceutical device manufacturers needing ISO 13485-compliant TC document management.",
    servicesOffered: [
      { label: "Teamcenter Implementation", href: "/solutions/teamcenter-implementation" },
      { label: "Document Management", href: "/solutions/teamcenter-document-management" },
      { label: "Quality Management", href: "/modules/quality-management" },
      { label: "Configuration Management", href: "/modules/configuration-management" },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
      { label: "Managed Services", href: "/solutions/teamcenter-managed-services" },
    ],
    faq: [
      {
        q: "Can Tattva PLM support pharmaceutical device manufacturers in Hyderabad?",
        a: "Yes. For pharmaceutical device and medical equipment manufacturers in Hyderabad, we configure Teamcenter for ISO 13485-compliant document management, change management with traceability to risk management records, and audit-ready DHF (Design History File) management. This requires specific TC configuration for regulatory submission readiness.",
      },
    ],
  },

  "delhi-ncr": {
    metaTitle: "Teamcenter PLM Consulting in Delhi NCR | Tattva PLM",
    metaDescription:
      "Teamcenter PLM implementation and consulting in Delhi NCR (Gurgaon, Noida, Faridabad). Serving automotive, defence, and industrial manufacturers in the National Capital Region.",
    h1: "Teamcenter PLM Consulting in Delhi NCR",
    tagline: "PLM for the National Capital Region's automotive and defence manufacturing base.",
    intro:
      "The Delhi NCR — spanning Gurgaon, Noida, Faridabad, and Manesar — is home to Maruti Suzuki India, Hero MotoCorp, JCB India, and a significant concentration of defence equipment suppliers. The region also hosts the Indian operations of global engineering software companies and Tier 1 automotive suppliers serving Maruti and Hero programs. Tattva PLM serves the NCR manufacturing corridor with Teamcenter PLM services.",
    whyHere: [
      "Maruti Suzuki India (Manesar) and Hero MotoCorp (Gurgaon) drive large TC user bases",
      "JCB India, Escorts, and BEML Gurgaon operate in construction and agricultural equipment",
      "Defence production corridor in Ghaziabad-Noida-Faridabad has active PLM demand",
      "Gurgaon hosts Indian headquarters of global engineering software firms",
      "Faridabad and Manesar Tier 1 cluster needs OEM-aligned TC configurations",
      "NCR's IT talent base provides TC development capacity for complex integrations",
    ],
    clientProfile:
      "NCR clients include automotive Tier 1 suppliers serving Maruti Suzuki and Hero MotoCorp programs; construction and agricultural equipment OEMs (JCB India, Escorts, SAME Deutz-Fahr); defence equipment suppliers and PSUs in the Ghaziabad-Kanpur corridor; engineering services companies managing TC implementations from Gurgaon and Noida delivery centers; and industrial equipment manufacturers requiring ERP-PLM integration with SAP S/4HANA.",
    servicesOffered: [
      { label: "Teamcenter Implementation", href: "/solutions/teamcenter-implementation" },
      { label: "SAP Integration", href: "/solutions/teamcenter-sap-integration" },
      { label: "Change Management", href: "/modules/change-manager" },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
      { label: "TC Training", href: "/solutions/teamcenter-training" },
      { label: "Health Check", href: "/solutions/teamcenter-health-check" },
    ],
    faq: [
      {
        q: "Can you support Maruti Suzuki supplier PLM alignment in the NCR?",
        a: "Yes. Maruti Suzuki suppliers in the Manesar and Gurgaon corridor often need to exchange PLM data (CAD, BOM, PPAP documentation) aligned to Maruti's engineering standards. We configure supplier-side TC environments for data exchange compatibility with OEM systems.",
      },
    ],
  },

  mumbai: {
    metaTitle: "Teamcenter PLM Consulting in Mumbai | Tattva PLM",
    metaDescription:
      "Teamcenter PLM implementation and consulting in Mumbai. Serving process industries, engineering firms, and manufacturing companies in the Mumbai-Navi Mumbai-Thane corridor.",
    h1: "Teamcenter PLM Consulting in Mumbai",
    tagline: "PLM expertise for Mumbai's engineering, process, and capital goods sector.",
    intro:
      "Mumbai and the surrounding Thane-Navi Mumbai-Panvel corridor host India's largest concentration of process industry engineering companies, capital goods manufacturers, and EPC contractors. Larsen & Toubro (heavy engineering, shipbuilding, defence), Bharat Petroleum, ONGC engineering teams, and numerous pharmaceutical and chemical process equipment manufacturers are headquartered in the region. Tattva PLM serves this sector with Teamcenter expertise for complex, long-lifecycle product management.",
    whyHere: [
      "L&T Heavy Engineering, L&T Shipbuilding, and L&T Defence are TC users in the region",
      "Oil & gas and petrochemical equipment manufacturers manage large TC instances in Mumbai",
      "Pharmaceutical equipment manufacturers require ISO 13485 and GMP-aligned document management",
      "EPC contractors managing complex project-based product data need robust PLM",
      "Mumbai's financial headquarters concentration means budget sign-off decisions happen here",
      "Port equipment, marine, and offshore engineering companies have complex BOM requirements",
    ],
    clientProfile:
      "Mumbai clients include heavy engineering and EPC companies managing large capital equipment programs; oil and gas equipment suppliers with complex, long-lifecycle product configurations; pharmaceutical and chemical process equipment manufacturers with regulatory document control requirements; shipbuilding and marine engineering companies managing multi-year vessel programs; and defence equipment companies with configuration management requirements for complex platforms.",
    servicesOffered: [
      { label: "Teamcenter Implementation", href: "/solutions/teamcenter-implementation" },
      { label: "Configuration Management", href: "/modules/configuration-management" },
      { label: "Document Management", href: "/solutions/teamcenter-document-management" },
      { label: "Service Lifecycle Management", href: "/modules/service-lifecycle-management" },
      { label: "SAP Integration", href: "/solutions/teamcenter-sap-integration" },
      { label: "Managed Services", href: "/solutions/teamcenter-managed-services" },
    ],
    faq: [
      {
        q: "Can Teamcenter support project-based manufacturing common in Mumbai EPC companies?",
        a: "Yes. Teamcenter supports project-based BOM management — where each project has its own product configuration and BOM — through project-specific BOM views and effectivity. For EPC and capital equipment companies that manufacture unique configurations per customer order, TC's project and program management capabilities provide structured product data governance per project.",
      },
    ],
  },

  singapore: {
    metaTitle: "Teamcenter PLM Consulting in Singapore | Tattva PLM",
    metaDescription:
      "Teamcenter PLM implementation and consulting in Singapore. Serving aerospace MRO, electronics, and precision manufacturing companies across Southeast Asia.",
    h1: "Teamcenter PLM Consulting in Singapore",
    tagline: "Teamcenter PLM expertise for Singapore and Southeast Asia.",
    intro:
      "Singapore is Southeast Asia's hub for aerospace MRO, precision manufacturing, and electronics manufacturing. SIA Engineering, ST Engineering, Rolls-Royce Singapore, and Pratt & Whitney Singapore are significant aerospace MRO operators with complex Teamcenter implementations. Electronics and semiconductor equipment manufacturers in Jurong and Woodlands also run TC for product lifecycle governance. Tattva PLM delivers Teamcenter services to Singapore-based manufacturers and their ASEAN operations.",
    whyHere: [
      "Singapore hosts major aerospace MRO operators — all require AS9100/EASA Part 145 PLM alignment",
      "ST Engineering and Singapore Technologies run TC for defence and aerospace programs",
      "Electronics and semiconductor equipment manufacturers use TC for complex product structures",
      "Singapore's status as ASEAN business hub means regional program decisions are made here",
      "Strong English-language business environment for documentation and training delivery",
      "Time zone alignment with India delivery team for real-time project collaboration",
    ],
    clientProfile:
      "Singapore clients include aerospace MRO operators requiring TC SLM and as-maintained configuration management; precision engineering companies supplying to aerospace and semiconductor equipment OEMs; electronics manufacturing services (EMS) companies managing complex product BOMs; defence and security equipment suppliers to Singapore Armed Forces and regional militaries; and regional headquarters of global manufacturers managing ASEAN PLM deployments from Singapore.",
    servicesOffered: [
      { label: "Service Lifecycle Management", href: "/modules/service-lifecycle-management" },
      { label: "Configuration Management", href: "/modules/configuration-management" },
      { label: "Quality Management", href: "/modules/quality-management" },
      { label: "Active Workspace Customization", href: "/solutions/active-workspace-customization" },
      { label: "TC Training", href: "/solutions/teamcenter-training" },
      { label: "Managed Services", href: "/solutions/teamcenter-managed-services" },
    ],
    faq: [
      {
        q: "Can Tattva PLM support ASEAN-wide TC deployments from Singapore?",
        a: "Yes. For organizations managing regional PLM deployments from a Singapore headquarters, we provide program management and technical delivery across ASEAN — including Indonesia, Malaysia, Thailand, Vietnam, and Philippines. Delivery is primarily remote with on-site visits to Singapore headquarters as required.",
      },
      {
        q: "Do you support EASA Part 145 compliance in Teamcenter for Singapore MRO operators?",
        a: "Yes. For EASA Part 145 and CAAS-approved MRO operators, we configure TC Service Lifecycle Management to manage maintenance task documentation, service bulletin applicability, component traceability, and maintenance record retention aligned to Part 145 document control requirements.",
      },
    ],
  },

  "united-kingdom": {
    metaTitle: "Teamcenter PLM Consulting in the UK | Tattva PLM",
    metaDescription:
      "Teamcenter PLM implementation and consulting for UK manufacturers. Aerospace, defence, automotive, and rail sector expertise for UK-based Teamcenter deployments.",
    h1: "Teamcenter PLM Consulting in the United Kingdom",
    tagline: "Teamcenter expertise for UK aerospace, defence, automotive, and rail manufacturers.",
    intro:
      "The United Kingdom has a significant Teamcenter user base across aerospace and defence (BAE Systems, Rolls-Royce, Leonardo, Airbus UK), automotive (Jaguar Land Rover, Aston Martin, McLaren, Bentley), and rail (Alstom UK, Bombardier, Hitachi Rail). For UK manufacturers engaging global PLM implementation resources, Tattva PLM delivers remote-first Teamcenter services with UK project governance and on-site travel capability for milestone engagements.",
    whyHere: [
      "UK aerospace and defence sector is one of the world's largest Teamcenter user communities",
      "Rolls-Royce, BAE Systems, and Leonardo UK all run enterprise Teamcenter deployments",
      "Jaguar Land Rover and premium automotive OEMs are significant TC users",
      "UK rail sector (HS2, Hitachi Rail, Alstom UK) has active PLM deployment activity",
      "Defence programs under MOD contract require rigorous configuration management in TC",
      "Post-Brexit regulatory complexity increases PLM governance requirements for dual-market manufacturers",
    ],
    clientProfile:
      "UK engagement profile includes prime contractor and Tier 1 supplier organizations in the UK aerospace and defence sector requiring AS9100, DEF STAN, and CMII configuration management in TC; Tier 1 and Tier 2 automotive suppliers in the Midlands and North West needing IATF 16949 quality management and OEM-aligned TC configurations; rail equipment manufacturers requiring EN 50128, EN 50657, and IRIS-aligned PLM; and UK operations of global manufacturers aligning to their parent TC standard.",
    servicesOffered: [
      { label: "Configuration Management", href: "/modules/configuration-management" },
      { label: "Requirements Management", href: "/modules/requirements-management" },
      { label: "Quality Management", href: "/modules/quality-management" },
      { label: "Change Management", href: "/modules/change-manager" },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
      { label: "TC Health Check", href: "/solutions/teamcenter-health-check" },
    ],
    faq: [
      {
        q: "How does Tattva PLM deliver services to UK clients from India?",
        a: "We deliver remotely for the majority of engagement activities — configuration, development, testing, and training — using secure collaboration tools and TC remote access. On-site visits to UK client facilities are available for discovery workshops, UAT, and go-live support. The UK-India time zone overlap (afternoon UK / evening India) provides 3–4 hours of real-time collaboration per day.",
      },
      {
        q: "Can you support DEF STAN-compliant configuration management in Teamcenter for UK defence clients?",
        a: "Yes. For UK MOD programmes and their supply chain, we configure Teamcenter to support DEF STAN 05-57 and 05-61 configuration management requirements — including configuration identification, change control authority, configuration status accounting, and formal configuration audit documentation.",
      },
    ],
  },

  "united-states": {
    metaTitle: "Teamcenter PLM Consulting for US Manufacturers | Tattva PLM",
    metaDescription:
      "Teamcenter PLM implementation and consulting services for US manufacturers. Aerospace, defence, automotive, and industrial equipment sector expertise. Remote and on-site delivery.",
    h1: "Teamcenter PLM Consulting for US Manufacturers",
    tagline: "Teamcenter PLM expertise for US aerospace, defence, and manufacturing.",
    intro:
      "The United States is the world's largest Teamcenter market, with major deployments at Boeing, Lockheed Martin, General Dynamics, General Electric, Ford, GM, and thousands of their supply chain companies. US manufacturers engaging Tattva PLM benefit from cost-competitive delivery from our India base, with US Eastern and Central time zone coverage for real-time collaboration and on-site travel capability for key milestones.",
    whyHere: [
      "US aerospace and defence is the largest Teamcenter vertical globally — high demand for TC expertise",
      "ITAR-compliant program management available for US defence supply chain engagements",
      "Automotive suppliers to Detroit OEMs and Japanese transplants require IATF 16949 TC expertise",
      "Engineering services companies (Capgemini Engineering, Wipro Engineering) manage US OEM TC programs",
      "Cost-effective offshore delivery for configuration and development — 40–60% savings vs US rates",
      "EST and CST overlap with India business hours for real-time morning collaboration",
    ],
    clientProfile:
      "US engagement profile includes aerospace and defence Tier 1 and Tier 2 suppliers in the Boeing and Lockheed supply chain requiring AS9100 and CMII-aligned TC configuration management; automotive suppliers to Detroit OEMs and Toyota, Honda, and Nissan transplants requiring IATF 16949 quality management in TC; industrial equipment manufacturers (heavy equipment, power generation, oil and gas) requiring complex BOM and ERP integration; and engineering services firms delivering TC-based PLM development for US OEM clients.",
    servicesOffered: [
      { label: "Teamcenter Implementation", href: "/solutions/teamcenter-implementation" },
      { label: "Configuration Management", href: "/modules/configuration-management" },
      { label: "Quality Management (APQP/PPAP)", href: "/modules/quality-management" },
      { label: "SAP Integration", href: "/solutions/teamcenter-sap-integration" },
      { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
      { label: "TC Managed Services", href: "/solutions/teamcenter-managed-services" },
    ],
    faq: [
      {
        q: "Can Tattva PLM handle ITAR-sensitive Teamcenter projects for US defence suppliers?",
        a: "ITAR (International Traffic in Arms Regulations) restricts the export of defence-related technical data. For ITAR-controlled programs, we work within ITAR compliance frameworks — using US-based resources for access to controlled data, with India-based resources limited to non-ITAR-controlled portions of the project. We do not access ITAR-controlled data from India. Specific ITAR compliance arrangements are defined per engagement.",
      },
      {
        q: "What time zone coverage do you provide for US clients?",
        a: "Our India-based team operates in IST (UTC+5:30), which provides real-time overlap with US Eastern time from 8:00–12:00 EST and with US Central time from 8:00–11:00 CST. Morning US hours are covered in real time. For afternoon US coverage or urgent support, we can arrange extended-hours arrangements for specific project phases.",
      },
      {
        q: "How do you deliver on-site services to US clients?",
        a: "For engagements requiring on-site presence — discovery workshops, UAT, go-live support — we deploy team members to the US client site. Travel is planned at key project milestones (typically discovery, UAT, and go-live) to maximize on-site value. Routine delivery (configuration, development, training) is remote.",
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(locations).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = locations[slug];
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `${SITE_URL}/locations/${slug}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/locations/${slug}`,
    },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = locations[slug];
  if (!data) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_URL}/locations` },
      { "@type": "ListItem", position: 3, name: data.h1, item: `${SITE_URL}/locations/${slug}` },
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Tattva PLM",
    description: data.metaDescription,
    url: `${SITE_URL}/locations/${slug}`,
    areaServed: data.h1,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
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
            <Link href="/locations" className="hover:text-white">Locations</Link>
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

      {/* Why Here */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Why This Market Matters for PLM</h2>
          <ul className="space-y-3">
            {data.whyHere.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-brand mt-1 font-bold">→</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Client Profile */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Who We Work With Here</h2>
          <p className="text-gray-700 leading-relaxed">{data.clientProfile}</p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Services We Deliver</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {data.servicesOffered.map((s, i) => (
              <Link
                key={i}
                href={s.href}
                className="bg-white border border-gray-200 rounded-lg px-5 py-4 text-brand font-medium hover:border-brand transition-colors"
              >
                {s.label}
              </Link>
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

      {/* CTA */}
      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Working on a Teamcenter project in this region?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Talk to our team about your PLM requirements.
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
