import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  title: "PLM Migration Guides — Move to Teamcenter | Tattva PLM",
  description:
    "Source-system migration guides for moving to Siemens Teamcenter from Windchill, Agile, ENOVIA, Aras, SharePoint, file vaults, Excel BOMs, and more.",
  alternates: { canonical: `${SITE_URL}/migrate-from` },
  openGraph: { title: "PLM Migration Guides | Tattva PLM", url: `${SITE_URL}/migrate-from` },
};

const guides = [
  { slug: "windchill-to-teamcenter", title: "Windchill → Teamcenter", desc: "PTC Windchill data, CAD, and workflow migration to Teamcenter." },
  { slug: "agile-to-teamcenter", title: "Agile PLM → Teamcenter", desc: "Oracle Agile item master and change history migration." },
  { slug: "enovia-to-teamcenter", title: "ENOVIA → Teamcenter", desc: "Dassault ENOVIA/3DEXPERIENCE to Teamcenter, with CATIA considerations." },
  { slug: "aras-to-teamcenter", title: "Aras Innovator → Teamcenter", desc: "Scaling up from Aras's low-code platform to enterprise TC." },
  { slug: "sharepoint-to-teamcenter", title: "SharePoint → Teamcenter", desc: "First-time PLM adoption — moving documents from SharePoint into governed PLM." },
  { slug: "file-vault-to-teamcenter", title: "File Vault / Shared Drive → Teamcenter", desc: "Bringing structure to CAD files scattered across network drives." },
  { slug: "excel-boms-to-teamcenter", title: "Excel BOMs → Teamcenter", desc: "Converting spreadsheet BOMs into governed product structures." },
  { slug: "solidworks-pdm-to-teamcenter", title: "SolidWorks PDM → Teamcenter", desc: "Scaling up from SolidWorks PDM vaults to enterprise TC." },
  { slug: "propel-to-teamcenter", title: "Propel → Teamcenter", desc: "Moving off Salesforce-native Propel PLM as you scale." },
  { slug: "arena-to-teamcenter", title: "Arena PLM → Teamcenter", desc: "Scaling from cloud-native Arena PLM to enterprise Teamcenter." },
  { slug: "sap-plm-to-teamcenter", title: "SAP PLM (DMS) → Teamcenter", desc: "Separating engineering PLM from SAP DMS while keeping SAP as ERP." },
  { slug: "oracle-agile-to-teamcenter", title: "Oracle Agile Cloud → Teamcenter", desc: "Cloud API-based extraction and migration from Agile Cloud PLM." },
];

export default function MigrateFromPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Migrate From", item: `${SITE_URL}/migrate-from` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand font-semibold uppercase tracking-widest text-sm mb-4">Migration Guides</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Move to Teamcenter From Any PLM System</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Source-specific migration guidance — data mapping, structural translation, and cutover planning for every system we migrate from.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/migrate-from/${g.slug}`}
                className="bg-white rounded-xl border border-slate-100 p-5 hover:border-brand hover:shadow-md transition-all group"
              >
                <h3 className="font-semibold text-navy mb-2 group-hover:text-brand transition-colors">{g.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{g.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Don&apos;t see your source system?</h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          We build custom migration tooling for any legacy PLM, PDM, or file-based engineering data source.
        </p>
        <Link href="/contact" className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
          Discuss Your Migration
        </Link>
      </section>
    </>
  );
}
