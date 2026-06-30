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
  "playwright-vs-selenium-teamcenter",
  "manual-vs-automated-testing-plm",
  "azure-devops-vs-jenkins-teamcenter",
  "custom-migration-tool-vs-vendor-tool",
  "in-house-vs-outsourced-plm-testing",
  "yaml-vs-classic-pipelines-azure-devops",
  "git-vs-perforce-bmide",
  "devops-vs-traditional-it-plm",
  "etl-vs-custom-script-migration",
  "teamcenter-migration-tool-vs-manual-migration",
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
  "jenkins",
  "github-actions",
  "gitlab-ci",
  "testrail",
  "selenium",
  "sonarqube",
  "azure-boards",
  "circleci",
  "postman",
  "jira-xray",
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
  "teamcenter-data-migration-cost",
  "teamcenter-migration-timeline",
  "data-migration-risk-assessment",
  "plm-test-automation-roi",
  "azure-devops-for-plm-roi",
  "teamcenter-devops-adoption",
  "choosing-migration-tool-vendor",
  "legacy-pdm-data-cleanup",
  "bom-data-validation-migration",
  "migration-cutover-strategy",
  "test-coverage-teamcenter",
  "shift-left-testing-plm",
  "ci-cd-maturity-plm",
  "platform-utility-scripts-teamcenter",
  "work-order-integration-patterns",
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

const migrateFromSlugs = [
  "windchill-to-teamcenter",
  "agile-to-teamcenter",
  "enovia-to-teamcenter",
  "aras-to-teamcenter",
  "sharepoint-to-teamcenter",
  "file-vault-to-teamcenter",
  "excel-boms-to-teamcenter",
  "solidworks-pdm-to-teamcenter",
  "propel-to-teamcenter",
  "arena-to-teamcenter",
  "sap-plm-to-teamcenter",
  "oracle-agile-to-teamcenter",
];

const testingSlugs = [
  "playwright-test-cases-active-workspace",
  "regression-testing-teamcenter",
  "performance-testing-teamcenter",
  "uat-checklist-teamcenter",
  "test-automation-framework-teamcenter",
  "functional-testing-bmide",
  "integration-testing-teamcenter-sap",
  "smoke-testing-teamcenter-upgrade",
  "load-testing-active-workspace",
  "test-data-management-teamcenter",
  "ci-cd-test-gates-teamcenter",
  "cross-browser-testing-active-workspace",
  "api-testing-teamcenter-soa",
  "security-testing-teamcenter",
  "accessibility-testing-active-workspace",
];

const devopsSlugs = [
  "azure-devops-yaml-pipeline-teamcenter",
  "bmide-ci-cd-pipeline",
  "git-version-control-teamcenter-config",
  "environment-promotion-teamcenter",
  "automated-deployment-bmide",
  "infrastructure-as-code-teamcenter",
  "devops-maturity-model-teamcenter",
  "release-management-teamcenter",
  "branching-strategy-bmide",
  "automated-rollback-teamcenter",
  "devsecops-teamcenter",
  "monitoring-observability-teamcenter",
  "blue-green-deployment-teamcenter",
  "devops-team-structure-plm",
  "github-actions-vs-azure-devops-teamcenter",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date().toISOString().split("T")[0];

  const corePages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: today, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/services`, lastModified: today, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/contact`, lastModified: today, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: today, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/migrate-from`, lastModified: today, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/testing`, lastModified: today, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/devops`, lastModified: today, changeFrequency: "monthly", priority: 0.75 },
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

  const migrateFromPages: MetadataRoute.Sitemap = migrateFromSlugs.map((slug) => ({
    url: `${SITE_URL}/migrate-from/${slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const testingPages: MetadataRoute.Sitemap = testingSlugs.map((slug) => ({
    url: `${SITE_URL}/testing/${slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const devopsPages: MetadataRoute.Sitemap = devopsSlugs.map((slug) => ({
    url: `${SITE_URL}/devops/${slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.7,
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
    ...migrateFromPages,
    ...testingPages,
    ...devopsPages,
  ];
}
