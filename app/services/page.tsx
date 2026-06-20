import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "Teamcenter PLM Services — Implementation, Dev & Consulting",
  },
  description:
    "Three Teamcenter PLM service lines: end-to-end implementation & rollout, PLM process consulting, and custom BMIDE/ITK development. Get a scoped proposal today.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Teamcenter PLM Services — Implementation, Dev & Consulting | Tattva PLM",
    description:
      "Three Teamcenter PLM service lines: implementation & rollout, PLM consulting, and custom BMIDE/ITK development for manufacturers.",
    url: "/services",
  },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
  ],
};

const services = [
  {
    id: "implementation",
    icon: "⚙️",
    title: "Implementation & Rollout",
    tagline: "From design to go-live, end-to-end.",
    desc: "We manage the full Teamcenter deployment lifecycle — scoping, infrastructure setup, configuration, data migration, CAD integrations, user training, and production go-live. Suitable for both greenfield deployments and migrations from legacy PDM systems.",
    deliverables: [
      "Project scoping & architecture design",
      "TC server installation & configuration",
      "BMIDE data model setup",
      "CAD connector setup (NX, CATIA, Creo, SolidWorks)",
      "Data migration from legacy PDM/PLM",
      "User acceptance testing & go-live",
      "Post-go-live hypercare support",
    ],
    suitable: "Manufacturers new to Teamcenter or migrating from legacy systems like ENOVIA, Windchill, or shared drives.",
  },
  {
    id: "consulting",
    icon: "🗺️",
    title: "PLM Consulting",
    tagline: "Strategy before software.",
    desc: "Many PLM projects fail not because of the tool, but because of poor process design. We help you get the fundamentals right — mapping your engineering workflows, defining your PLM governance model, and building the business case before a single license is purchased.",
    deliverables: [
      "PLM readiness assessment",
      "Current-state process mapping (BOM, ECM, MBOM/EBOM)",
      "Future-state workflow design",
      "Vendor selection support (TC vs. Windchill vs. ENOVIA)",
      "Governance & change management framework",
      "ROI modeling & business case development",
      "Phased rollout roadmap",
    ],
    suitable: "Engineering leaders exploring PLM for the first time, or organizations with stalled/underperforming PLM implementations.",
  },
  {
    id: "development",
    icon: "💻",
    title: "Custom Development",
    tagline: "Teamcenter built around your processes.",
    desc: "Out-of-the-box Teamcenter rarely fits complex manufacturing workflows. We build custom solutions using BMIDE, ITK, SOA, and RAC APIs — from simple workflow extensions to full ERP/MES bidirectional integrations.",
    deliverables: [
      "BMIDE customization (types, properties, forms, LOVs)",
      "Custom workflow handlers & rules (ITK / SOA)",
      "Active Workspace (AWC) UI customization",
      "ERP integration (SAP, Oracle, Microsoft D365)",
      "MES / shop-floor integration",
      "Teamcenter–ECAD/MCAD bidirectional sync",
      "Reporting & dashboard solutions",
    ],
    suitable: "Organizations that have TC deployed but need it to talk to other systems, or need custom business logic beyond standard configuration.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Header */}
      <section className="bg-navy text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">What We Offer</p>
          <h1 className="text-4xl font-bold mb-4">Teamcenter PLM Services</h1>
          <p className="text-slate-300 max-w-2xl text-lg">
            Three focused service lines — built entirely around Siemens Teamcenter — to cover every stage of your PLM journey.
          </p>
        </div>
      </section>

      {/* Service details */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {services.map((s, i) => (
            <div
              key={s.id}
              id={s.id}
              className={`grid md:grid-cols-2 gap-10 items-start ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <div>
                <div className="text-4xl mb-4">{s.icon}</div>
                <h2 className="text-2xl font-bold text-navy mb-1">{s.title}</h2>
                <p className="text-blue-600 font-medium mb-4">{s.tagline}</p>
                <p className="text-slate-600 leading-relaxed mb-6">{s.desc}</p>
                <div className="bg-blue-50 rounded-lg p-4 text-sm text-slate-600">
                  <span className="font-semibold text-navy">Best for: </span>
                  {s.suitable}
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-7">
                <h3 className="font-semibold text-navy mb-4 text-sm uppercase tracking-wider">What&apos;s included</h3>
                <ul className="space-y-3">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex gap-3 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 border-t border-slate-200 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-navy mb-3">Not sure which service fits?</h2>
          <p className="text-slate-500 mb-8">
            Tell us about your situation and we&apos;ll recommend the right starting point — no sales pressure.
          </p>
          <Link
            href="/contact"
            className="px-8 py-3 bg-brand text-white font-bold rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Talk to an Expert
          </Link>
        </div>
      </section>
    </>
  );
}
