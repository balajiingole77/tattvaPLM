import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "Teamcenter PLM Migration, Testing & DevOps Services | Tattva PLM",
  },
  description:
    "Custom Teamcenter data migration tools, Playwright AWC testing, Azure DevOps pipelines, platform utilities, and TC implementation. Specialist PLM engineering services.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Teamcenter PLM Engineering Services | Tattva PLM",
    description:
      "Custom data migration tools, Playwright AWC testing, Azure DevOps YAML pipelines, and TC implementation — specialist PLM engineering services.",
    url: "/",
  },
};

const services = [
  {
    icon: "🔄",
    title: "Data Migration & Extraction",
    desc: "Custom-built TC migration tools — purpose-written extractors, validators, and loaders for legacy PDM → Teamcenter migrations with full audit trails.",
    href: "/solutions/custom-data-migration-tool",
  },
  {
    icon: "🧪",
    title: "PLM Testing & Test Lab",
    desc: "Playwright AWC browser automation, structured functional test suites, performance benchmarks, and production-equivalent TC test lab environments.",
    href: "/solutions/plm-engineering-testing",
  },
  {
    icon: "⚙️",
    title: "DevOps & Pipelines",
    desc: "Azure DevOps YAML pipelines for TC — BMIDE deploy automation, Playwright CI integration, release gates, and Git-based configuration management.",
    href: "/solutions/devops-consultation",
  },
];

const stats = [
  { value: "10+", label: "Years Teamcenter expertise" },
  { value: "50+", label: "Engagements delivered" },
  { value: "27+", label: "Specialist service areas" },
  { value: "100%", label: "TC focused" },
];

const industries = ["Automotive", "Aerospace & Defence", "Industrial Equipment", "Consumer Electronics", "Medical Devices"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Teamcenter PLM Engineering Specialists
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight max-w-3xl mb-6">
            Teamcenter Engineering<br />
            <span className="text-blue-400">Done Right</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mb-10 leading-relaxed">
            Custom data migration tools. Playwright AWC testing. Azure DevOps pipelines. Platform utilities. Implementation and modules — specialist TC engineering for every layer of your environment.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 bg-brand text-white font-semibold rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Start a Conversation
            </Link>
            <Link
              href="/services"
              className="px-6 py-3 border border-slate-500 text-slate-200 font-semibold rounded-md hover:border-white hover:text-white transition-colors"
            >
              See Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600 py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center text-white">
              <div className="text-3xl font-bold mb-1">{s.value}</div>
              <div className="text-blue-100 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy mb-3">What We Do</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Three specialist engineering disciplines — migration tooling, automated testing, and DevOps pipelines — built for Teamcenter environments.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="bg-white rounded-xl border border-slate-200 p-7 hover:shadow-md hover:border-blue-200 transition-all group"
              >
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-bold text-navy mb-2 group-hover:text-blue-700 transition-colors">
                  {s.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-navy mb-5">Why Tattva PLM?</h2>
            <ul className="space-y-4">
              {[
                ["Custom tooling, not generic imports", "Our data migration tools are written against your specific source schema and TC BMIDE model — not a universal adapter that misses edge cases."],
                ["Automated testing built in", "We deliver Playwright AWC regression suites alongside every implementation — so changes are validated automatically on every deployment."],
                ["DevOps-native delivery", "BMIDE config in Git, Azure DevOps YAML pipelines, and automated environment promotion — TC delivered like software, not like a manual process."],
                ["TC-only specialists", "We work exclusively with Teamcenter — every engagement, every engineer. Not a generalist IT firm that dabbles in PLM."],
              ].map(([title, body]) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <div>
                    <span className="font-semibold text-navy">{title} — </span>
                    <span className="text-slate-500 text-sm">{body}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
            <h3 className="font-semibold text-navy mb-4 text-lg">Industries We Serve</h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {industries.map((ind) => (
                <span key={ind} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                  {ind}
                </span>
              ))}
            </div>
            <div className="border-t border-slate-200 pt-6">
              <p className="text-slate-500 text-sm mb-4">Ready to talk about your PLM project?</p>
              <Link
                href="/contact"
                className="inline-block px-5 py-2.5 bg-navy text-white font-semibold rounded-md text-sm hover:bg-blue-900 transition-colors cursor-pointer"
              >
                Contact Us →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hub section — all page categories */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy mb-3">Explore Everything</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              200+ pages of Teamcenter expertise — modules, integrations, migration guides, testing, DevOps, and more.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                href: "/solutions",
                label: "PLM Services",
                count: "27 services",
                desc: "Migration tooling, testing, DevOps, implementation, customization, and managed services.",
                color: "bg-blue-50 text-blue-700",
              },
              {
                href: "/migrate-from",
                label: "Migration Guides",
                count: "12 source systems",
                desc: "Source-specific guidance for moving to Teamcenter from Windchill, Agile, ENOVIA, and more.",
                color: "bg-orange-50 text-orange-700",
              },
              {
                href: "/testing",
                label: "Testing Guides",
                count: "15 guides",
                desc: "Playwright automation, regression, performance testing, and CI/CD test gates for TC.",
                color: "bg-rose-50 text-rose-700",
              },
              {
                href: "/devops",
                label: "DevOps Guides",
                count: "15 guides",
                desc: "YAML pipelines, BMIDE CI/CD, infrastructure as code, and release management.",
                color: "bg-indigo-50 text-indigo-700",
              },
              {
                href: "/modules",
                label: "TC Modules",
                count: "20 modules",
                desc: "Deep-dive guides for every Teamcenter module — configuration, capabilities, and pitfalls.",
                color: "bg-purple-50 text-purple-700",
              },
              {
                href: "/integrations",
                label: "Integrations",
                count: "25 systems",
                desc: "CAD, ERP, MES, ALM, and DevOps/testing tool integrations with Teamcenter.",
                color: "bg-amber-50 text-amber-700",
              },
              {
                href: "/industries",
                label: "Industries",
                count: "14 industries",
                desc: "Automotive, aerospace, defence, medical devices, rail, energy, and more.",
                color: "bg-green-50 text-green-700",
              },
              {
                href: "/compare",
                label: "Comparisons",
                count: "20 comparisons",
                desc: "PLM platforms, testing tools, CI/CD platforms, and migration approaches compared.",
                color: "bg-red-50 text-red-700",
              },
              {
                href: "/topics",
                label: "PLM Topics",
                count: "33 guides",
                desc: "Implementation, migration, testing ROI, DevOps adoption, BOM management, and more.",
                color: "bg-cyan-50 text-cyan-700",
              },
              {
                href: "/locations",
                label: "Locations",
                count: "10 regions",
                desc: "Teamcenter consulting in India, Singapore, UK, and the US.",
                color: "bg-slate-100 text-slate-700",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="bg-white rounded-xl border border-slate-200 p-6 hover:border-brand hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-navy text-lg group-hover:text-brand transition-colors">{item.label}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${item.color}`}>{item.count}</span>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                <span className="mt-4 inline-block text-sm text-brand font-medium">Browse all →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured solutions */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy mb-3">Most Requested Services</h2>
            <p className="text-slate-500 max-w-xl mx-auto">The Teamcenter engagements we deliver most often.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { href: "/solutions/custom-data-migration-tool", label: "Custom Migration Tool", tag: "Migration" },
              { href: "/solutions/playwright-active-workspace", label: "Playwright AWC Testing", tag: "Testing" },
              { href: "/solutions/azure-devops", label: "Azure DevOps for TC", tag: "DevOps" },
              { href: "/solutions/yaml-pipeline", label: "YAML Pipeline Config", tag: "DevOps" },
              { href: "/solutions/test-lab", label: "TC Test Lab", tag: "Testing" },
              { href: "/solutions/data-extraction", label: "Data Extraction", tag: "Migration" },
              { href: "/solutions/devops-consultation", label: "DevOps Consultation", tag: "DevOps" },
              { href: "/solutions/plm-engineering-testing", label: "PLM Engineering Testing", tag: "Testing" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border border-slate-200 rounded-lg p-4 hover:border-brand hover:bg-blue-50/30 transition-all group"
              >
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">{item.tag}</span>
                <p className="font-semibold text-navy mt-1 text-sm group-hover:text-brand transition-colors">{item.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand py-16 px-4">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to engineer your Teamcenter environment properly?</h2>
          <p className="text-blue-100 mb-8">
            Whether you need a migration tool, Playwright test coverage, an Azure DevOps pipeline, or a full TC implementation — we can help.
          </p>
          <Link
            href="/contact"
            className="px-8 py-3 bg-white text-blue-700 font-bold rounded-md hover:bg-blue-50 transition-colors cursor-pointer"
          >
            Get a Free Discovery Call
          </Link>
        </div>
      </section>
    </>
  );
}
