import type { Metadata } from "next";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

export const metadata: Metadata = {
  title: "Teamcenter Integration Services — CAD, ERP, MES | Tattva PLM",
  description:
    "Teamcenter integration with SAP, Oracle, Infor LN, NX, CATIA, Creo, Altium, IBM DOORS, Jira, and more. Expert TC integration architects for every system in your stack.",
  alternates: { canonical: `${SITE_URL}/integrations` },
  openGraph: { title: "Teamcenter Integrations | Tattva PLM", url: `${SITE_URL}/integrations` },
};

const integrationGroups = [
  {
    category: "ECAD & Electronics",
    items: [
      { slug: "altium-designer", title: "Altium Designer", desc: "PCB schematic/layout files, ECAD BOM, and component library integration with TC." },
      { slug: "cadence-allegro", title: "Cadence Allegro", desc: "Allegro PCB and OrCAD Capture CIS integration with Teamcenter PLM." },
      { slug: "zuken", title: "Zuken CR-8000 & E3", desc: "PCB and wire harness design integration — TC dataset management and BOM sync." },
      { slug: "matlab-simulink", title: "MATLAB Simulink", desc: "Model lifecycle management — Simulink files, requirements traceability, and code gen." },
    ],
  },
  {
    category: "Mechanical CAD",
    items: [
      { slug: "solidworks", title: "SolidWorks", desc: "SolidWorks PDM migration to Teamcenter and ongoing TC-SolidWorks connector." },
      { slug: "creo-parametric", title: "PTC Creo Parametric", desc: "Full TC-Creo integration for organizations choosing TC over Windchill." },
    ],
  },
  {
    category: "ALM & Requirements",
    items: [
      { slug: "ibm-doors", title: "IBM DOORS / DOORS Next", desc: "Bi-directional requirements traceability between DOORS NG and TC via OSLC." },
      { slug: "jira", title: "Jira", desc: "Hardware PLM change records linked to Agile software Jira issues." },
      { slug: "sharepoint", title: "SharePoint / Microsoft 365", desc: "Publish controlled TC documents to SharePoint for cross-org access." },
    ],
  },
  {
    category: "ERP Systems",
    items: [
      { slug: "sap-s4hana", title: "SAP S/4HANA", desc: "The most-deployed PLM-ERP integration — BOM, material master, routing, and ECO." },
      { slug: "oracle-cloud-erp", title: "Oracle Cloud ERP", desc: "TC integration with Oracle Fusion for item master and BOM transfer." },
      { slug: "infor-ln", title: "Infor LN", desc: "PLM-ERP integration for Infor LN discrete manufacturers via ION middleware." },
      { slug: "ifs-applications", title: "IFS Applications", desc: "TC-IFS integration for aerospace, defence, and project manufacturing." },
    ],
  },
  {
    category: "Manufacturing Execution",
    items: [
      { slug: "delmia-opcenter", title: "Delmia Opcenter", desc: "TC manufacturing BOMs and routings published to Opcenter for shop floor execution." },
      { slug: "aveva-mes", title: "AVEVA MES", desc: "TC engineering definitions transferred to AVEVA MES for industrial manufacturing." },
    ],
  },
  {
    category: "DevOps & CI/CD",
    items: [
      { slug: "jenkins", title: "Jenkins", desc: "Jenkinsfile pipelines for BMIDE deployment and test automation." },
      { slug: "github-actions", title: "GitHub Actions", desc: "GitHub-native CI/CD workflows for TC configuration delivery." },
      { slug: "gitlab-ci", title: "GitLab CI", desc: "Multi-stage .gitlab-ci.yml pipelines for BMIDE build, deploy, and test." },
      { slug: "circleci", title: "CircleCI", desc: "Cloud-native CI/CD for TC test automation and deployment validation." },
      { slug: "sonarqube", title: "SonarQube", desc: "Static code analysis for custom ITK/SOA extension code." },
      { slug: "azure-boards", title: "Azure Boards", desc: "Linking PLM change records to DevOps work item tracking." },
    ],
  },
  {
    category: "Test Management",
    items: [
      { slug: "testrail", title: "TestRail", desc: "Centralized test case management and execution tracking." },
      { slug: "selenium", title: "Selenium", desc: "Browser automation for legacy and hybrid AWC test suites." },
      { slug: "postman", title: "Postman", desc: "API exploration and test design for TC SOA services." },
      { slug: "jira-xray", title: "Jira Xray", desc: "Requirements-to-test traceability inside Jira." },
    ],
  },
];

export default function IntegrationsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Integrations", item: `${SITE_URL}/integrations` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand font-semibold uppercase tracking-widest text-sm mb-4">Integrations</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Teamcenter Integration Services</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Connect Teamcenter to every system in your engineering and manufacturing stack — CAD, ERP, MES, ALM, and more.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto space-y-14">
          {integrationGroups.map((group) => (
            <div key={group.category}>
              <h2 className="text-xl font-bold text-navy mb-6 pb-2 border-b border-slate-200">{group.category}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/integrations/${item.slug}`}
                    className="bg-white rounded-xl border border-slate-100 p-5 hover:border-brand hover:shadow-md transition-all group"
                  >
                    <h3 className="font-semibold text-navy mb-2 group-hover:text-brand transition-colors">{item.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                    <span className="mt-3 inline-block text-sm text-brand font-medium">Integration guide →</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-brand text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Need a custom TC integration?</h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          Don&apos;t see your system? We build custom TC integrations using TC ITK, REST APIs, and industry middleware.
        </p>
        <Link href="/contact" className="inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
          Discuss Your Integration
        </Link>
      </section>
    </>
  );
}
