import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  title: "Teamcenter PLM Implementation Services | Tattva PLM",
  description:
    "End-to-end Teamcenter PLM services — implementation, BMIDE customization, SAP integration, Active Workspace, migration, upgrade, and managed services for manufacturers.",
  alternates: { canonical: `${SITE_URL}/solutions` },
  openGraph: { title: "Teamcenter PLM Services | Tattva PLM", url: `${SITE_URL}/solutions` },
};

const solutions = [
  {
    slug: "teamcenter-sap-integration",
    title: "Teamcenter SAP Integration",
    desc: "Transfer engineering BOMs, item masters, and change records from TC to SAP S/4HANA or ECC.",
    tag: "Integration",
  },
  {
    slug: "teamcenter-catia-nx-integration",
    title: "CATIA / NX Integration",
    desc: "Multi-CAD BOM management with CATIA V5/V6 and NX connectors in a unified TC environment.",
    tag: "Integration",
  },
  {
    slug: "bmide-customization",
    title: "BMIDE Customization",
    desc: "Custom item types, attributes, relations, and workflows using the Business Modeler IDE.",
    tag: "Customization",
  },
  {
    slug: "active-workspace-customization",
    title: "Active Workspace Customization",
    desc: "Role-based AWC configuration, declarative UI extensions, and custom panel development.",
    tag: "Customization",
  },
  {
    slug: "teamcenter-migration",
    title: "TC Data Migration",
    desc: "Migrate from legacy PDM systems (Windchill, Agile, file vaults) to Teamcenter.",
    tag: "Migration",
  },
  {
    slug: "teamcenter-workflow-customization",
    title: "Workflow Customization",
    desc: "Design and configure TC change, release, and approval workflows for your processes.",
    tag: "Customization",
  },
  {
    slug: "teamcenter-oracle-integration",
    title: "Oracle ERP Integration",
    desc: "Teamcenter integration with Oracle Cloud ERP and Oracle EBS for BOM and item transfer.",
    tag: "Integration",
  },
  {
    slug: "teamcenter-mes-integration",
    title: "MES Integration",
    desc: "Connect Teamcenter manufacturing process plans to Opcenter, AVEVA, or custom MES.",
    tag: "Integration",
  },
  {
    slug: "teamcenter-change-management",
    title: "Change Management",
    desc: "Configure ECR/ECO workflows, impact analysis, and change board processes in TC.",
    tag: "Process",
  },
  {
    slug: "teamcenter-classification",
    title: "TC Classification",
    desc: "Part library, preferred parts, and classification hierarchy for component reuse governance.",
    tag: "Process",
  },
  {
    slug: "teamcenter-document-management",
    title: "Document Management",
    desc: "Controlled engineering document lifecycle with revision, approval, and release workflows.",
    tag: "Process",
  },
  {
    slug: "teamcenter-visualization",
    title: "TC Visualization",
    desc: "JT-based digital mockup, Lifecycle Viewer, and Active Workspace 3D configuration.",
    tag: "Visualization",
  },
  {
    slug: "teamcenter-upgrade-services",
    title: "TC Upgrade Services",
    desc: "Major version upgrade planning, testing, and execution with zero data loss.",
    tag: "Operations",
  },
  {
    slug: "teamcenter-health-check",
    title: "TC Health Check",
    desc: "Audit your TC environment for performance, data quality, and configuration debt.",
    tag: "Operations",
  },
  {
    slug: "teamcenter-training",
    title: "TC Training",
    desc: "End-user, admin, and developer training tailored to your TC configuration.",
    tag: "Operations",
  },
  {
    slug: "teamcenter-managed-services",
    title: "Managed Services",
    desc: "Ongoing TC administration, enhancement sprints, and 24×5 application support.",
    tag: "Operations",
  },
];

const tagColors: Record<string, string> = {
  Integration: "bg-blue-50 text-blue-700",
  Customization: "bg-purple-50 text-purple-700",
  Migration: "bg-amber-50 text-amber-700",
  Process: "bg-green-50 text-green-700",
  Visualization: "bg-cyan-50 text-cyan-700",
  Operations: "bg-slate-100 text-slate-700",
};

export default function SolutionsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Solutions", item: `${SITE_URL}/solutions` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand font-semibold uppercase tracking-widest text-sm mb-4">Services</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Teamcenter PLM Services</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Implementation, integration, customization, and managed services for Siemens Teamcenter — delivered by specialists who work with TC every day.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "16+", label: "Service Areas" },
            { value: "10+", label: "Years TC Experience" },
            { value: "50+", label: "Implementations Delivered" },
            { value: "8", label: "Industries Served" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-navy">{s.value}</p>
              <p className="text-sm text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Solutions grid */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-10">All Teamcenter Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((s) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="bg-white rounded-xl border border-slate-100 p-6 hover:border-brand hover:shadow-md transition-all group"
              >
                <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${tagColors[s.tag]}`}>
                  {s.tag}
                </span>
                <h3 className="font-semibold text-navy text-base mb-2 group-hover:text-brand transition-colors">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Not sure which service you need?</h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          Tell us about your Teamcenter environment and we&apos;ll recommend the right starting point.
        </p>
        <Link href="/contact" className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
          Talk to a Specialist
        </Link>
      </section>
    </>
  );
}
