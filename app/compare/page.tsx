import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  title: "Teamcenter Comparisons — Platforms, Tools & Tooling | Tattva PLM",
  description:
    "Honest comparisons of Teamcenter against other PLM platforms, plus testing tools, CI/CD platforms, and migration approaches — Windchill, ENOVIA, Playwright, Jenkins, and more.",
  alternates: { canonical: `${SITE_URL}/compare` },
  openGraph: { title: "Teamcenter Comparisons | Tattva PLM", url: `${SITE_URL}/compare` },
};

const comparisons = [
  { slug: "teamcenter-vs-windchill", vs: "PTC Windchill", desc: "The two most-deployed enterprise PLM platforms. Which fits your CAD ecosystem and manufacturing BOM needs?" },
  { slug: "teamcenter-vs-enovia", vs: "Dassault ENOVIA", desc: "Siemens TC vs. DS ENOVIA/3DEXPERIENCE — comparing platforms, ecosystem fit, and implementation complexity." },
  { slug: "teamcenter-vs-agile-plm", vs: "Oracle Agile PLM", desc: "TC vs. Oracle Agile — for organizations evaluating Agile PLM migration or replacement options." },
  { slug: "teamcenter-vs-arena", vs: "Arena PLM", desc: "Enterprise TC vs. Arena cloud PLM — scale, electronics BOM, and supply chain collaboration compared." },
  { slug: "teamcenter-vs-sap-plm", vs: "SAP PLM", desc: "Using SAP PLM (cProjects / ECTR) vs. Teamcenter alongside SAP ERP. When to separate PLM from ERP." },
  { slug: "teamcenter-vs-aras-innovator", vs: "Aras Innovator", desc: "Teamcenter vs. Aras open-source PLM — configuration flexibility, TCO, and enterprise readiness." },
  { slug: "teamcenter-vs-solidworks-pdm", vs: "SolidWorks PDM", desc: "Growing beyond SolidWorks PDM to full TC PLM — when to make the move and what it involves." },
  { slug: "teamcenter-vs-dassault-3dx", vs: "Dassault 3DX", desc: "Teamcenter vs. 3DEXPERIENCE platform — comparing CATIA V6, manufacturing, and enterprise scope." },
  { slug: "teamcenter-vs-aras-vs-windchill", vs: "Aras vs Windchill", desc: "Three-way comparison: Teamcenter, Aras, and Windchill for mid-to-large manufacturers." },
  { slug: "teamcenter-vs-propel", vs: "Propel PLM", desc: "TC vs. Propel Salesforce-native PLM — enterprise manufacturing vs. high-tech product companies." },
  { slug: "playwright-vs-selenium-teamcenter", vs: "Playwright vs Selenium", desc: "Which browser automation framework fits Active Workspace testing better." },
  { slug: "manual-vs-automated-testing-plm", vs: "Manual vs Automated Testing", desc: "Neither approach alone is sufficient — how mature TC programs split the two." },
  { slug: "azure-devops-vs-jenkins-teamcenter", vs: "Azure DevOps vs Jenkins", desc: "Two capable CI/CD platforms — the right choice depends on existing toolchain." },
  { slug: "custom-migration-tool-vs-vendor-tool", vs: "Custom Tool vs Vendor Platform", desc: "Building specifically for your migration vs configuring a general-purpose platform." },
  { slug: "in-house-vs-outsourced-plm-testing", vs: "In-House vs Outsourced Testing", desc: "Building TC testing capability internally vs partnering with specialists." },
  { slug: "yaml-vs-classic-pipelines-azure-devops", vs: "YAML vs Classic Pipelines", desc: "Why pipeline definition format matters for TC delivery governance." },
  { slug: "git-vs-perforce-bmide", vs: "Git vs Perforce", desc: "Choosing a version control system for TC's XML-based configuration artifacts." },
  { slug: "devops-vs-traditional-it-plm", vs: "DevOps vs Traditional IT", desc: "Two different philosophies for managing change in a TC environment." },
  { slug: "etl-vs-custom-script-migration", vs: "ETL Platform vs Custom Script", desc: "Two technical approaches to moving data from a legacy system into Teamcenter." },
  { slug: "teamcenter-migration-tool-vs-manual-migration", vs: "Migration Tool vs Manual Entry", desc: "For very small migrations, is building automated tooling even worth it?" },
];

export default function ComparePage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand font-semibold uppercase tracking-widest text-sm mb-4">Comparisons</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Teamcenter vs Other PLM Platforms</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Honest, experience-based comparisons — not vendor marketing. Find out where Teamcenter wins and where it doesn&apos;t.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {comparisons.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="bg-white rounded-xl border border-slate-100 p-6 hover:border-brand hover:shadow-md transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 bg-navy text-white text-xs font-bold px-2.5 py-1.5 rounded-md mt-0.5">TC</div>
                  <div>
                    <h2 className="font-semibold text-navy mb-1 group-hover:text-brand transition-colors">
                      Teamcenter vs {c.vs}
                    </h2>
                    <p className="text-sm text-slate-500 leading-relaxed">{c.desc}</p>
                    <span className="mt-3 inline-block text-sm text-brand font-medium">Read comparison →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-navy mb-4">Need help choosing a PLM platform?</h2>
          <p className="text-slate-600 mb-8">
            We help manufacturers evaluate PLM platforms based on their specific CAD ecosystem, ERP platform, industry, and program complexity — not generic feature matrices.
          </p>
          <Link href="/contact" className="inline-block bg-brand text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Get a Free Platform Assessment
          </Link>
        </div>
      </section>
    </>
  );
}
