import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  title: "PLM for Manufacturing Industries | Teamcenter | Tattva PLM",
  description:
    "Teamcenter PLM implementation expertise across automotive, aerospace, defence, medical devices, rail, energy, shipbuilding, and industrial equipment industries.",
  alternates: { canonical: `${SITE_URL}/industries` },
  openGraph: { title: "PLM by Industry | Tattva PLM", url: `${SITE_URL}/industries` },
};

const industries = [
  { slug: "automotive", title: "Automotive", desc: "Multi-CAD, EBOM/MBOM, APQP/PPAP, and SAP integration for OEMs and Tier 1 suppliers.", icon: "🚗" },
  { slug: "aerospace-defence", title: "Aerospace & Defence", desc: "AS9100, configuration management, and multi-site PLM for aircraft and systems manufacturers.", icon: "✈️" },
  { slug: "defence", title: "Defence", desc: "CMII-aligned configuration management and PLM governance for defence programs.", icon: "🛡️" },
  { slug: "industrial-equipment", title: "Industrial Equipment", desc: "Long-lifecycle product data management for heavy machinery and capital equipment OEMs.", icon: "⚙️" },
  { slug: "medical-devices", title: "Medical Devices", desc: "ISO 13485, DHF, and 510(k)-ready document and change management in Teamcenter.", icon: "🏥" },
  { slug: "commercial-vehicles", title: "Commercial Vehicles", desc: "Truck and bus program PLM — variant management, EBOM/MBOM, and supplier BOMs.", icon: "🚛" },
  { slug: "shipbuilding", title: "Shipbuilding", desc: "Complex product structure management for vessels with multi-discipline CAD environments.", icon: "🚢" },
  { slug: "rail-transportation", title: "Rail Transportation", desc: "EN 50128 and IRIS-aligned PLM for rail vehicle and infrastructure equipment manufacturers.", icon: "🚆" },
  { slug: "energy", title: "Energy", desc: "PLM for turbines, generators, and energy infrastructure with long service lifecycles.", icon: "⚡" },
  { slug: "heavy-machinery", title: "Heavy Machinery", desc: "Construction and mining equipment PLM — complex BOMs, after-sales service lifecycle.", icon: "🏗️" },
  { slug: "pharmaceutical", title: "Pharmaceutical", desc: "GMP-aligned document management and change control for pharma equipment manufacturers.", icon: "💊" },
  { slug: "semiconductor-equipment", title: "Semiconductor Equipment", desc: "High-precision, fast-iteration PLM for wafer fab and semiconductor process equipment.", icon: "🔬" },
  { slug: "electronics-manufacturing", title: "Electronics Manufacturing", desc: "ECAD-MCAD integration and BOM management for electronics product development.", icon: "🖥️" },
  { slug: "consumer-electronics", title: "Consumer Electronics", desc: "Fast NPI, multi-CAD, and supply chain collaboration PLM for consumer product companies.", icon: "📱" },
];

export default function IndustriesPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE_URL}/industries` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand font-semibold uppercase tracking-widest text-sm mb-4">Industries</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">PLM Expertise by Industry</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Teamcenter implementations shaped by the real constraints of your industry — not generic PLM consulting.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="bg-white rounded-xl border border-slate-100 p-6 hover:border-brand hover:shadow-md transition-all group"
              >
                <span className="text-3xl mb-4 block">{ind.icon}</span>
                <h2 className="font-semibold text-navy text-lg mb-2 group-hover:text-brand transition-colors">{ind.title}</h2>
                <p className="text-sm text-slate-500 leading-relaxed">{ind.desc}</p>
                <span className="mt-4 inline-block text-sm text-brand font-medium">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Don&apos;t see your industry?</h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          We work across all discrete and process manufacturing sectors. Tell us about your program.
        </p>
        <Link href="/contact" className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
          Talk to a Specialist
        </Link>
      </section>
    </>
  );
}
