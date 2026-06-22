import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

const solutionSlugs = [
  "custom-data-migration-tool",
  "data-extraction",
  "migration-transfer",
  "platform-utilities",
  "playwright-active-workspace",
  "plm-engineering-testing",
  "test-lab",
  "azure-devops",
  "yaml-pipeline",
  "devops-consultation",
  "work-order-system",
  "teamcenter-sap-integration",
  "teamcenter-catia-nx-integration",
  "bmide-customization",
  "active-workspace-customization",
  "teamcenter-migration",
  "teamcenter-workflow-customization",
  "teamcenter-oracle-integration",
  "teamcenter-mes-integration",
  "teamcenter-change-management",
  "teamcenter-classification",
  "teamcenter-document-management",
  "teamcenter-visualization",
  "teamcenter-upgrade-services",
  "teamcenter-health-check",
  "teamcenter-training",
  "teamcenter-managed-services",
];

const industrySlugs = [
  "automotive",
  "aerospace-defence",
  "industrial-equipment",
  "medical-devices",
  "consumer-electronics",
  "defence",
  "shipbuilding",
  "rail-transportation",
  "energy",
  "heavy-machinery",
  "pharmaceutical",
  "commercial-vehicles",
  "semiconductor-equipment",
  "electronics-manufacturing",
];

const compareSlugs = [
  "teamcenter-vs-windchill",
  "teamcenter-vs-enovia",
  "teamcenter-vs-agile-plm",
  "teamcenter-vs-arena",
  "teamcenter-vs-sap-plm",
  "teamcenter-vs-aras-innovator",
  "teamcenter-vs-solidworks-pdm",
  "teamcenter-vs-dassault-3dx",
  "teamcenter-vs-aras-vs-windchill",
  "teamcenter-vs-propel",
];

const moduleSlugs = [
  "structure-manager",
  "manufacturing-process-planner",
  "active-workspace",
  "classification",
  "change-manager",
  "requirements-management",
  "product-cost-management",
  "program-management",
  "quality-management",
  "configuration-management",
  "supplier-management",
  "service-lifecycle-management",
  "visualization-mockup",
  "lifecycle-viewer",
  "dispatcher",
  "multi-site",
  "compliance-manager",
  "gateway-nx",
  "gateway-catia",
  "import-export",
];

const integrationSlugs = [
  "altium-designer",
  "cadence-allegro",
  "zuken",
  "solidworks",
  "creo-parametric",
  "matlab-simulink",
  "ibm-doors",
  "jira",
  "sharepoint",
  "infor-ln",
  "sap-s4hana",
  "oracle-cloud-erp",
  "ifs-applications",
  "delmia-opcenter",
  "aveva-mes",
];

const topicSlugs = [
  "teamcenter-implementation-cost",
  "teamcenter-implementation-timeline",
  "plm-roi",
  "plm-readiness-assessment",
  "greenfield-plm-implementation",
  "rescue-failed-plm-implementation",
  "teamcenter-user-adoption",
  "teamcenter-go-live-support",
  "teamcenter-post-go-live-support",
  "teamcenter-cloud-deployment",
  "teamcenter-on-premise-deployment",
  "ebom-mbom-management",
  "bom-management-best-practices",
  "how-to-choose-plm-implementation-partner",
  "teamcenter-performance-tuning",
  "what-is-plm",
  "what-is-teamcenter",
  "plm-implementation-checklist",
];

const locationSlugs = [
  "india",
  "pune",
  "bangalore",
  "chennai",
  "hyderabad",
  "delhi-ncr",
  "mumbai",
  "singapore",
  "united-kingdom",
  "united-states",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date().toISOString().split("T")[0];

  const corePages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: today, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/services`, lastModified: today, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/contact`, lastModified: today, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: today, changeFrequency: "monthly", priority: 0.7 },
  ];

  const solutionPages: MetadataRoute.Sitemap = solutionSlugs.map((slug) => ({
    url: `${SITE_URL}/solutions/${slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const industryPages: MetadataRoute.Sitemap = industrySlugs.map((slug) => ({
    url: `${SITE_URL}/industries/${slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const comparePages: MetadataRoute.Sitemap = compareSlugs.map((slug) => ({
    url: `${SITE_URL}/compare/${slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const modulePages: MetadataRoute.Sitemap = moduleSlugs.map((slug) => ({
    url: `${SITE_URL}/modules/${slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const integrationPages: MetadataRoute.Sitemap = integrationSlugs.map((slug) => ({
    url: `${SITE_URL}/integrations/${slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const topicPages: MetadataRoute.Sitemap = topicSlugs.map((slug) => ({
    url: `${SITE_URL}/topics/${slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const locationPages: MetadataRoute.Sitemap = locationSlugs.map((slug) => ({
    url: `${SITE_URL}/locations/${slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [
    ...corePages,
    ...solutionPages,
    ...industryPages,
    ...comparePages,
    ...modulePages,
    ...integrationPages,
    ...topicPages,
    ...locationPages,
  ];
}
