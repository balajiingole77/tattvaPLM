import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  title: "Teamcenter & Active Workspace Testing Guides | Tattva PLM",
  description:
    "Practitioner guides for testing Teamcenter and Active Workspace — Playwright automation, regression, performance, UAT, security, and CI/CD test gates.",
  alternates: { canonical: `${SITE_URL}/testing` },
  openGraph: { title: "PLM Testing Guides | Tattva PLM", url: `${SITE_URL}/testing` },
};

const guideGroups = [
  {
    category: "Automation & Frameworks",
    guides: [
      { slug: "playwright-test-cases-active-workspace", title: "Playwright Test Cases for AWC", desc: "Login, search, BOM, and workflow coverage patterns." },
      { slug: "test-automation-framework-teamcenter", title: "Test Automation Framework", desc: "Architecture that survives BMIDE changes." },
      { slug: "cross-browser-testing-active-workspace", title: "Cross-Browser Testing", desc: "Which browsers matter and how to prioritize coverage." },
      { slug: "api-testing-teamcenter-soa", title: "API Testing (SOA Services)", desc: "Testing TC's business logic layer directly." },
    ],
  },
  {
    category: "Regression & Functional",
    guides: [
      { slug: "regression-testing-teamcenter", title: "Regression Testing", desc: "Risk-based regression strategy for upgrades and changes." },
      { slug: "functional-testing-bmide", title: "Functional Testing for BMIDE", desc: "Catching configuration defects before production." },
      { slug: "smoke-testing-teamcenter-upgrade", title: "Smoke Testing for Upgrades", desc: "Fast checks that gate every upgrade step." },
      { slug: "integration-testing-teamcenter-sap", title: "Integration Testing (TC-SAP)", desc: "Validating data at the integration boundary." },
    ],
  },
  {
    category: "Performance & Scale",
    guides: [
      { slug: "performance-testing-teamcenter", title: "Performance Testing", desc: "Concurrent user simulation and capacity planning." },
      { slug: "load-testing-active-workspace", title: "Load Testing AWC", desc: "AWC's many-small-requests architecture, load-tested properly." },
    ],
  },
  {
    category: "Process & Governance",
    guides: [
      { slug: "uat-checklist-teamcenter", title: "UAT Checklist", desc: "Getting genuine end-user participation before go-live." },
      { slug: "test-data-management-teamcenter", title: "Test Data Management", desc: "Scripted fixtures and masked production clones." },
      { slug: "ci-cd-test-gates-teamcenter", title: "CI/CD Test Gates", desc: "Deciding what blocks deployment vs. runs informationally." },
      { slug: "security-testing-teamcenter", title: "Security Testing", desc: "ACL boundaries and export-control validation." },
      { slug: "accessibility-testing-active-workspace", title: "Accessibility Testing", desc: "WCAG compliance for customized AWC panels." },
    ],
  },
];

export default function TestingHubPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Testing", item: `${SITE_URL}/testing` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand font-semibold uppercase tracking-widest text-sm mb-4">Testing Guides</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Teamcenter & Active Workspace Testing</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Playwright automation, regression strategy, performance testing, and CI/CD gates — built specifically for Teamcenter environments.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto space-y-14">
          {guideGroups.map((group) => (
            <div key={group.category}>
              <h2 className="text-xl font-bold text-navy mb-6 pb-2 border-b border-slate-200">{group.category}</h2>
              <div className="grid md:grid-cols-2 gap-5">
                {group.guides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/testing/${g.slug}`}
                    className="bg-white rounded-xl border border-slate-100 p-5 hover:border-brand hover:shadow-md transition-all group"
                  >
                    <h3 className="font-semibold text-navy mb-2 group-hover:text-brand transition-colors">{g.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{g.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Need a test strategy, not just test cases?</h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          We design and build complete Teamcenter test programs — from Playwright suites to CI/CD gates.
        </p>
        <Link href="/contact" className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
          Talk to a Specialist
        </Link>
      </section>
    </>
  );
}
