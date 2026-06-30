import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  title: "Teamcenter DevOps Guides — CI/CD for PLM | Tattva PLM",
  description:
    "Practitioner guides for bringing DevOps discipline to Teamcenter — YAML pipelines, BMIDE CI/CD, infrastructure as code, and release management for PLM teams.",
  alternates: { canonical: `${SITE_URL}/devops` },
  openGraph: { title: "PLM DevOps Guides | Tattva PLM", url: `${SITE_URL}/devops` },
};

const guideGroups = [
  {
    category: "Pipelines & Deployment",
    guides: [
      { slug: "azure-devops-yaml-pipeline-teamcenter", title: "Azure DevOps YAML Pipeline", desc: "BMIDE deploy stages, test gates, environment promotion." },
      { slug: "bmide-ci-cd-pipeline", title: "BMIDE CI/CD Pipeline Design", desc: "Versioning the data model and continuous validation." },
      { slug: "automated-deployment-bmide", title: "Automated BMIDE Deployment", desc: "Scripted export/import instead of manual clicks." },
      { slug: "github-actions-vs-azure-devops-teamcenter", title: "GitHub Actions vs Azure DevOps", desc: "Which CI/CD platform fits TC delivery better." },
    ],
  },
  {
    category: "Version Control & Branching",
    guides: [
      { slug: "git-version-control-teamcenter-config", title: "Git Version Control for TC Config", desc: "What belongs in source control beyond custom code." },
      { slug: "branching-strategy-bmide", title: "Branching Strategy for BMIDE", desc: "Why trunk-based development beats GitFlow here." },
      { slug: "release-management-teamcenter", title: "Release Management", desc: "Cadence, batching, and business calendar coordination." },
    ],
  },
  {
    category: "Environments & Infrastructure",
    guides: [
      { slug: "environment-promotion-teamcenter", title: "Environment Promotion Strategy", desc: "Dev/test/staging/production gates that hold up." },
      { slug: "infrastructure-as-code-teamcenter", title: "Infrastructure as Code", desc: "Terraform/ARM templates for TC server tiers." },
      { slug: "blue-green-deployment-teamcenter", title: "Blue-Green Deployment", desc: "What's feasible for a stateful, database-backed app." },
      { slug: "automated-rollback-teamcenter", title: "Automated Rollback", desc: "What rolls back cleanly and what needs a forward-fix." },
    ],
  },
  {
    category: "Maturity, Security & Operations",
    guides: [
      { slug: "devops-maturity-model-teamcenter", title: "DevOps Maturity Model", desc: "Four levels from manual config to full CI/CD." },
      { slug: "devsecops-teamcenter", title: "DevSecOps for TC Pipelines", desc: "Security checks built into the pipeline, not bolted on." },
      { slug: "monitoring-observability-teamcenter", title: "Monitoring & Observability", desc: "TC-specific health signals worth tracking." },
      { slug: "devops-team-structure-plm", title: "DevOps Team Structure", desc: "Roles and skills a TC DevOps capability needs." },
    ],
  },
];

export default function DevOpsHubPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "DevOps", item: `${SITE_URL}/devops` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand font-semibold uppercase tracking-widest text-sm mb-4">DevOps Guides</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">DevOps for Teamcenter</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            YAML pipelines, BMIDE CI/CD, infrastructure as code, and release management — bringing software delivery discipline to PLM configuration.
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
                    href={`/devops/${g.slug}`}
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
        <h2 className="text-3xl font-bold mb-4">Ready to automate your TC delivery?</h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          We design and build complete CI/CD pipelines for Teamcenter — from BMIDE automation to release management.
        </p>
        <Link href="/contact" className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
          Talk to a Specialist
        </Link>
      </section>
    </>
  );
}
