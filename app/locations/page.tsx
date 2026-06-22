import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  title: "Teamcenter PLM Consulting Locations | Tattva PLM",
  description:
    "Tattva PLM delivers Teamcenter consulting across India (Pune, Bangalore, Chennai, Hyderabad, Delhi NCR, Mumbai), Singapore, UK, and the US.",
  alternates: { canonical: `${SITE_URL}/locations` },
  openGraph: { title: "PLM Consulting Locations | Tattva PLM", url: `${SITE_URL}/locations` },
};

const locationGroups = [
  {
    region: "India",
    locations: [
      { slug: "india", title: "India", desc: "Primary delivery base — automotive, aerospace, and industrial equipment PLM across all major manufacturing corridors." },
      { slug: "pune", title: "Pune", desc: "Automotive PLM hub — VW India, Mercedes-Benz India, and Tier 1 supplier corridor in Chakan and Ranjangaon." },
      { slug: "bangalore", title: "Bangalore", desc: "Aerospace and defence — HAL, ISRO, Airbus India Engineering, and engineering services delivery centers." },
      { slug: "chennai", title: "Chennai", desc: "Hyundai India, Renault-Nissan, and the Sriperumbudur-Oragadam Tier 1 automotive supplier corridor." },
      { slug: "hyderabad", title: "Hyderabad", desc: "Aerospace SEZ, BHEL Hyderabad, DRDO, and pharmaceutical device manufacturers." },
      { slug: "delhi-ncr", title: "Delhi NCR", desc: "Maruti Suzuki, Hero MotoCorp, JCB India, and the Gurgaon-Manesar Tier 1 supplier corridor." },
      { slug: "mumbai", title: "Mumbai", desc: "L&T Heavy Engineering, oil & gas equipment, EPC, and capital goods manufacturers." },
    ],
  },
  {
    region: "Asia-Pacific & International",
    locations: [
      { slug: "singapore", title: "Singapore", desc: "SIA Engineering, ST Engineering, and Southeast Asia aerospace MRO and precision manufacturing." },
      { slug: "united-kingdom", title: "United Kingdom", desc: "BAE Systems, Rolls-Royce, JLR supply chain — aerospace, defence, and premium automotive PLM." },
      { slug: "united-states", title: "United States", desc: "Boeing/Lockheed supply chain, Detroit automotive Tier 1, and industrial equipment manufacturers." },
    ],
  },
];

export default function LocationsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_URL}/locations` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand font-semibold uppercase tracking-widest text-sm mb-4">Locations</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Teamcenter PLM Consulting Locations</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            India-based delivery with global reach — serving manufacturers across Asia, the UK, and North America.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto space-y-14">
          {locationGroups.map((group) => (
            <div key={group.region}>
              <h2 className="text-xl font-bold text-navy mb-6 pb-2 border-b border-slate-200">{group.region}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.locations.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="bg-white rounded-xl border border-slate-100 p-5 hover:border-brand hover:shadow-md transition-all group"
                  >
                    <h3 className="font-semibold text-navy text-lg mb-2 group-hover:text-brand transition-colors">{loc.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{loc.desc}</p>
                    <span className="mt-3 inline-block text-sm text-brand font-medium">View details →</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Working on a TC project in your region?</h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          We deliver remotely across all time zones with on-site capability at key milestones.
        </p>
        <Link href="/contact" className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
          Get in Touch
        </Link>
      </section>
    </>
  );
}
