import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "About Tattva PLM | Teamcenter PLM Specialists India",
  },
  description:
    "Tattva PLM is a specialist Teamcenter PLM services firm founded by practitioners with 15+ years of combined TC experience across automotive, aerospace, and industrial manufacturing.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Tattva PLM | Teamcenter PLM Specialists India",
    description:
      "Specialist Teamcenter PLM services firm. Founded by practitioners with 15+ years of combined TC experience across automotive, aerospace, and industrial manufacturing.",
    url: "/about",
  },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
  ],
};

const values = [
  { title: "Depth over breadth", body: "We chose to be Teamcenter specialists, not generalist IT consultants. Every engagement benefits from years of focused TC experience." },
  { title: "Honest scope", body: "We tell clients what's realistic, not what they want to hear. Scope creep and vague timelines are how projects fail." },
  { title: "Outcome-driven", body: "We measure success by your go-live and adoption rate — not billable hours logged." },
  { title: "Long-term partnership", body: "Our goal isn't one project. It's to become your trusted PLM partner as your business and your TC deployment evolve." },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Header */}
      <section className="bg-navy text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Who We Are</p>
          <h1 className="text-4xl font-bold mb-4">About Tattva PLM</h1>
          <p className="text-slate-300 max-w-2xl text-lg">
            A specialist PLM services firm founded by Teamcenter practitioners — built to deliver what larger SIs can&apos;t: deep expertise, fast execution, and direct access to senior consultants.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold text-navy mb-4">Our Story</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Tattva PLM was founded by engineers who spent years inside Teamcenter implementations — seeing firsthand what separates successful deployments from expensive, unused installations.
              </p>
              <p>
                The pattern was consistent: technical capability wasn&apos;t the problem. The gaps were in process alignment, stakeholder engagement, and the absence of someone who understood both engineering workflows and Teamcenter architecture deeply enough to bridge them.
              </p>
              <p>
                We built Tattva PLM to be exactly that bridge — a small, specialist team that brings senior-level Teamcenter expertise to manufacturers who need it, without the overhead of a large system integrator.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Founded", value: "2024" },
              { label: "TC Versions", value: "TC10–TC14" },
              { label: "Engagements", value: "20+" },
              { label: "Industries", value: "5+" },
            ].map((s) => (
              <div key={s.label} className="bg-slate-50 rounded-xl border border-slate-200 p-6 text-center">
                <div className="text-2xl font-bold text-navy mb-1">{s.value}</div>
                <div className="text-sm text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-10 text-center">How We Work</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="font-bold text-navy mb-2">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-3">The Team</h2>
          <p className="text-slate-500 mb-10 max-w-xl">
            A founding team of Teamcenter practitioners with backgrounds spanning automotive, aerospace, and industrial manufacturing.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Founding Team",
                role: "PLM Architects & Developers",
                bio: "Combined 15+ years of hands-on Teamcenter experience across implementation, BMIDE customization, and ERP integration.",
                expertise: ["TC Implementation", "BMIDE / ITK", "SAP Integration", "NX & CATIA CAD"],
              },
            ].map((m) => (
              <div key={m.name} className="bg-slate-50 rounded-xl border border-slate-200 p-7 col-span-1 sm:col-span-2 lg:col-span-1">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xl font-bold mb-4">
                  TP
                </div>
                <h3 className="font-bold text-navy text-lg mb-1">{m.name}</h3>
                <p className="text-blue-600 text-sm font-medium mb-3">{m.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{m.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {m.expertise.map((e) => (
                    <span key={e} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">{e}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16 px-4">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Want to work with us?</h2>
          <p className="text-slate-400 mb-8">
            Whether you&apos;re a client or a Teamcenter expert looking to join the team — reach out.
          </p>
          <Link
            href="/contact"
            className="px-8 py-3 bg-brand text-white font-bold rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
