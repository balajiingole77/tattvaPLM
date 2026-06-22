import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  title: "Teamcenter Modules — Complete Guide | Tattva PLM",
  description:
    "Deep-dive guides for every Teamcenter PLM module — Structure Manager, Change Manager, MPP, Active Workspace, Classification, Quality, SLM, and more.",
  alternates: { canonical: `${SITE_URL}/modules` },
  openGraph: { title: "Teamcenter Modules Guide | Tattva PLM", url: `${SITE_URL}/modules` },
};

const moduleGroups = [
  {
    category: "Core PLM",
    modules: [
      { slug: "structure-manager", title: "Structure Manager", desc: "EBOM/MBOM/SBOM management, BOM views, variants, and effectivity." },
      { slug: "change-manager", title: "Change Manager", desc: "ECR/ECO/ECN workflows, impact analysis, and deviation management." },
      { slug: "active-workspace", title: "Active Workspace (AWC)", desc: "Modern web UI — role-based, browser-based, no thick client required." },
      { slug: "classification", title: "Classification", desc: "Part libraries, preferred parts, and attribute-based search." },
      { slug: "configuration-management", title: "Configuration Management", desc: "Baselines, as-designed/as-built/as-maintained, and serialized effectivity." },
      { slug: "requirements-management", title: "Requirements Management", desc: "Requirements traceability, Polarion integration, and verification status." },
    ],
  },
  {
    category: "Manufacturing",
    modules: [
      { slug: "manufacturing-process-planner", title: "Manufacturing Process Planner", desc: "EBOM→MBOM transformation, routing, and work instruction authoring." },
      { slug: "quality-management", title: "Quality Management", desc: "APQP, PPAP, FMEA, control plan, and nonconformance management." },
      { slug: "product-cost-management", title: "Product Cost Management", desc: "Should-cost analysis directly linked to your TC BOM and CAD geometry." },
      { slug: "compliance-manager", title: "Compliance Manager", desc: "REACH, RoHS, IMDS, and conflict mineral substance compliance from BOM." },
      { slug: "supplier-management", title: "Supplier Management", desc: "Controlled data sharing, PPAP portal, and supplier quality management." },
      { slug: "program-management", title: "Program Management", desc: "Gate reviews, milestone tracking, and PLM-linked deliverable management." },
    ],
  },
  {
    category: "Visualization & CAD",
    modules: [
      { slug: "gateway-nx", title: "Gateway for NX", desc: "Native NX-Teamcenter integration — check-in, BOM sync, and lifecycle." },
      { slug: "gateway-catia", title: "Gateway for CATIA", desc: "CATIA V5/V6 integration with TC for multi-CAD BOM environments." },
      { slug: "visualization-mockup", title: "Visualization Mockup", desc: "JT-based full-product digital mockup and interference analysis." },
      { slug: "lifecycle-viewer", title: "Lifecycle Viewer", desc: "Embedded CAD and drawing viewer inside TC — no CAD seat required." },
      { slug: "dispatcher", title: "Dispatcher", desc: "Automated JT generation, PDF creation, and CAD translation pipeline." },
    ],
  },
  {
    category: "Enterprise",
    modules: [
      { slug: "service-lifecycle-management", title: "Service Lifecycle Management", desc: "Service BOMs, maintenance tasks, technical publications, and as-maintained." },
      { slug: "multi-site", title: "Multi-Site Collaboration", desc: "Federated TC across global sites with replication and ownership management." },
      { slug: "import-export", title: "Import / Export", desc: "PLMXML, TC-XML, and bulk data migration tools for TC data exchange." },
    ],
  },
];

export default function ModulesPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Modules", item: `${SITE_URL}/modules` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand font-semibold uppercase tracking-widest text-sm mb-4">Modules</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Teamcenter PLM Modules</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Implementation guidance, configuration best practices, and common pitfalls for every Teamcenter module.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto space-y-14">
          {moduleGroups.map((group) => (
            <div key={group.category}>
              <h2 className="text-xl font-bold text-navy mb-6 pb-2 border-b border-slate-200">{group.category}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.modules.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/modules/${m.slug}`}
                    className="bg-white rounded-xl border border-slate-100 p-5 hover:border-brand hover:shadow-md transition-all group"
                  >
                    <h3 className="font-semibold text-navy mb-2 group-hover:text-brand transition-colors">{m.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{m.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Need help selecting the right modules?</h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          Not every TC module is right for every organization. We help you choose the right starting scope.
        </p>
        <Link href="/contact" className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
          Talk to a Specialist
        </Link>
      </section>
    </>
  );
}
