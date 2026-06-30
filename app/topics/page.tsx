import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  title: "PLM & Teamcenter Topics — Expert Guides | Tattva PLM",
  description:
    "Practitioner guides on Teamcenter implementation cost, timeline, ROI, cloud deployment, EBOM/MBOM, BOM management, user adoption, and more from Tattva PLM.",
  alternates: { canonical: `${SITE_URL}/topics` },
  openGraph: { title: "PLM Topics & Guides | Tattva PLM", url: `${SITE_URL}/topics` },
};

const topicGroups = [
  {
    category: "Planning & Business Case",
    topics: [
      { slug: "what-is-plm", title: "What Is PLM?", desc: "Product Lifecycle Management explained — what it manages, who needs it, and how it differs from ERP and PDM." },
      { slug: "what-is-teamcenter", title: "What Is Teamcenter?", desc: "Siemens Teamcenter overview — modules, architecture, ecosystem, and who uses it." },
      { slug: "plm-roi", title: "PLM ROI", desc: "How to quantify PLM return on investment — engineering efficiency, BOM accuracy, and change cycle time." },
      { slug: "plm-readiness-assessment", title: "PLM Readiness Assessment", desc: "Four dimensions of PLM readiness — process maturity, data quality, IT infrastructure, and change readiness." },
      { slug: "how-to-choose-plm-implementation-partner", title: "How to Choose a PLM Partner", desc: "Evaluation criteria, red flags, and the right selection process for a Teamcenter implementation partner." },
      { slug: "plm-implementation-checklist", title: "PLM Implementation Checklist", desc: "Phase-by-phase checklist covering pre-project, discovery, configuration, testing, and go-live readiness." },
    ],
  },
  {
    category: "Implementation",
    topics: [
      { slug: "teamcenter-implementation-cost", title: "Teamcenter Implementation Cost", desc: "Realistic budget ranges for software, services, infrastructure, and operations across project sizes." },
      { slug: "teamcenter-implementation-timeline", title: "Implementation Timeline", desc: "Phase-by-phase timelines for mid-market and enterprise Teamcenter deployments." },
      { slug: "greenfield-plm-implementation", title: "Greenfield PLM Implementation", desc: "Starting TC from scratch — process design, data strategy, pilot approach, and common mistakes." },
      { slug: "rescue-failed-plm-implementation", title: "Rescue a Failed PLM Project", desc: "How to diagnose and recover a failing Teamcenter implementation before it's too late." },
      { slug: "teamcenter-user-adoption", title: "TC User Adoption", desc: "Why PLM adoption fails and what actually works — governance, super-users, and AWC as the adoption lever." },
    ],
  },
  {
    category: "Go-Live & Operations",
    topics: [
      { slug: "teamcenter-go-live-support", title: "Go-Live Support", desc: "War room setup, hypercare planning, cutover checklist, and first-week issues in TC deployments." },
      { slug: "teamcenter-post-go-live-support", title: "Post Go-Live Support", desc: "AMS retainers, enhancement sprints, and TC upgrade lifecycle management after go-live." },
      { slug: "teamcenter-performance-tuning", title: "Performance Tuning", desc: "Database tuning, JVM settings, BOM load optimization, and AWC performance fixes." },
    ],
  },
  {
    category: "Deployment & Architecture",
    topics: [
      { slug: "teamcenter-cloud-deployment", title: "Cloud Deployment", desc: "TC on AWS, Azure, Siemens SaaS, and Railway — options, trade-offs, and migration from on-premise." },
      { slug: "teamcenter-on-premise-deployment", title: "On-Premise Deployment", desc: "Server architecture, sizing, database, file storage, and HA configuration for TC on-premise." },
    ],
  },
  {
    category: "BOM & Product Data",
    topics: [
      { slug: "ebom-mbom-management", title: "EBOM to MBOM Management", desc: "How engineering BOM becomes manufacturing BOM in Teamcenter — transformation, change, and ERP transfer." },
      { slug: "bom-management-best-practices", title: "BOM Management Best Practices", desc: "Part numbering, single source of truth, revision governance, completeness standards, and BOM audits." },
      { slug: "bom-data-validation-migration", title: "BOM Data Validation for Migration", desc: "Structural integrity checks and quantity reconciliation before cutover." },
    ],
  },
  {
    category: "Data Migration",
    topics: [
      { slug: "teamcenter-data-migration-cost", title: "Data Migration Cost", desc: "Budget ranges by source system, data volume, and cleanup scope." },
      { slug: "teamcenter-migration-timeline", title: "Migration Timeline", desc: "Realistic phase-by-phase timelines for PLM data migration." },
      { slug: "data-migration-risk-assessment", title: "Migration Risk Assessment", desc: "Data quality scoring and structural mapping ambiguity evaluation." },
      { slug: "choosing-migration-tool-vendor", title: "Choosing a Migration Tool/Vendor", desc: "Custom tooling vs. generic ETL vs. vendor platforms." },
      { slug: "legacy-pdm-data-cleanup", title: "Legacy PDM Data Cleanup", desc: "Deduplication, metadata reconstruction, and what to leave behind." },
      { slug: "migration-cutover-strategy", title: "Migration Cutover Strategy", desc: "Freeze windows, delta migration, and rollback planning." },
    ],
  },
  {
    category: "Testing & DevOps",
    topics: [
      { slug: "plm-test-automation-roi", title: "PLM Test Automation ROI", desc: "Quantifying what automated testing actually saves." },
      { slug: "test-coverage-teamcenter", title: "Test Coverage Strategy", desc: "Risk-weighted coverage instead of chasing 100%." },
      { slug: "shift-left-testing-plm", title: "Shift-Left Testing for PLM", desc: "Catching configuration defects while they're cheap to fix." },
      { slug: "azure-devops-for-plm-roi", title: "Azure DevOps for PLM ROI", desc: "Building the business case for DevOps investment." },
      { slug: "teamcenter-devops-adoption", title: "DevOps Adoption Roadmap", desc: "Sequencing change so it actually takes hold." },
      { slug: "ci-cd-maturity-plm", title: "CI/CD Maturity Assessment", desc: "A practical self-assessment across four dimensions." },
    ],
  },
  {
    category: "Platform & Integration",
    topics: [
      { slug: "platform-utility-scripts-teamcenter", title: "Platform Utility Scripts", desc: "Bulk updates, orphan detection, and environment comparison." },
      { slug: "work-order-integration-patterns", title: "Work Order Integration Patterns", desc: "Keeping work orders aligned with released configuration." },
    ],
  },
];

export default function TopicsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Topics", item: `${SITE_URL}/topics` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand font-semibold uppercase tracking-widest text-sm mb-4">Knowledge Base</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">PLM & Teamcenter Topics</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Practitioner guides written from real implementation experience — not vendor documentation or generic PLM theory.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto space-y-14">
          {topicGroups.map((group) => (
            <div key={group.category}>
              <h2 className="text-xl font-bold text-navy mb-6 pb-2 border-b border-slate-200">{group.category}</h2>
              <div className="grid md:grid-cols-2 gap-5">
                {group.topics.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/topics/${t.slug}`}
                    className="bg-white rounded-xl border border-slate-100 p-5 hover:border-brand hover:shadow-md transition-all group"
                  >
                    <h3 className="font-semibold text-navy mb-2 group-hover:text-brand transition-colors">{t.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{t.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Have a PLM question not covered here?</h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          Ask a Teamcenter specialist directly.
        </p>
        <Link href="/contact" className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
          Ask a Question
        </Link>
      </section>
    </>
  );
}
