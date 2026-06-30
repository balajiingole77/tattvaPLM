"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

const megaMenu = [
  {
    label: "Services",
    href: "/solutions",
    columns: [
      {
        heading: "Data & Migration",
        links: [
          { label: "Custom Migration Tool", href: "/solutions/custom-data-migration-tool" },
          { label: "Data Extraction", href: "/solutions/data-extraction" },
          { label: "Migration & Transfer", href: "/solutions/migration-transfer" },
          { label: "Platform Utilities", href: "/solutions/platform-utilities" },
          { label: "TC Data Migration", href: "/solutions/teamcenter-migration" },
          { label: "Work Order System", href: "/solutions/work-order-system" },
        ],
      },
      {
        heading: "Testing & DevOps",
        links: [
          { label: "Playwright AWC Testing", href: "/solutions/playwright-active-workspace" },
          { label: "PLM Engineering Testing", href: "/solutions/plm-engineering-testing" },
          { label: "Test Lab Setup", href: "/solutions/test-lab" },
          { label: "Azure DevOps for TC", href: "/solutions/azure-devops" },
          { label: "YAML Pipeline Config", href: "/solutions/yaml-pipeline" },
          { label: "DevOps Consultation", href: "/solutions/devops-consultation" },
        ],
      },
      {
        heading: "TC Implementation",
        links: [
          { label: "Implementation", href: "/solutions/teamcenter-implementation" },
          { label: "BMIDE Customization", href: "/solutions/bmide-customization" },
          { label: "Active Workspace", href: "/solutions/active-workspace-customization" },
          { label: "SAP Integration", href: "/solutions/teamcenter-sap-integration" },
          { label: "Managed Services", href: "/solutions/teamcenter-managed-services" },
          { label: "All Services →", href: "/solutions" },
        ],
      },
    ],
  },
  {
    label: "Modules",
    href: "/modules",
    columns: [
      {
        heading: "Core Modules",
        links: [
          { label: "Structure Manager", href: "/modules/structure-manager" },
          { label: "Change Manager", href: "/modules/change-manager" },
          { label: "Active Workspace", href: "/modules/active-workspace" },
          { label: "Classification", href: "/modules/classification" },
          { label: "Configuration Mgmt", href: "/modules/configuration-management" },
          { label: "Requirements Mgmt", href: "/modules/requirements-management" },
        ],
      },
      {
        heading: "Manufacturing",
        links: [
          { label: "Manufacturing Process Planner", href: "/modules/manufacturing-process-planner" },
          { label: "Quality Management", href: "/modules/quality-management" },
          { label: "Compliance Manager", href: "/modules/compliance-manager" },
          { label: "Supplier Management", href: "/modules/supplier-management" },
          { label: "Program Management", href: "/modules/program-management" },
        ],
      },
      {
        heading: "CAD & Visualization",
        links: [
          { label: "Gateway for NX", href: "/modules/gateway-nx" },
          { label: "Gateway for CATIA", href: "/modules/gateway-catia" },
          { label: "Visualization Mockup", href: "/modules/visualization-mockup" },
          { label: "Lifecycle Viewer", href: "/modules/lifecycle-viewer" },
          { label: "Dispatcher", href: "/modules/dispatcher" },
          { label: "All Modules →", href: "/modules" },
        ],
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    columns: [
      {
        heading: "Manufacturing",
        links: [
          { label: "Automotive", href: "/industries/automotive" },
          { label: "Commercial Vehicles", href: "/industries/commercial-vehicles" },
          { label: "Industrial Equipment", href: "/industries/industrial-equipment" },
          { label: "Heavy Machinery", href: "/industries/heavy-machinery" },
          { label: "Consumer Electronics", href: "/industries/consumer-electronics" },
        ],
      },
      {
        heading: "Aerospace & Defence",
        links: [
          { label: "Aerospace & Defence", href: "/industries/aerospace-defence" },
          { label: "Defence", href: "/industries/defence" },
          { label: "Shipbuilding", href: "/industries/shipbuilding" },
          { label: "Rail Transportation", href: "/industries/rail-transportation" },
        ],
      },
      {
        heading: "High-Tech & Life Sciences",
        links: [
          { label: "Medical Devices", href: "/industries/medical-devices" },
          { label: "Pharmaceutical", href: "/industries/pharmaceutical" },
          { label: "Semiconductor Equipment", href: "/industries/semiconductor-equipment" },
          { label: "Electronics Manufacturing", href: "/industries/electronics-manufacturing" },
          { label: "Energy", href: "/industries/energy" },
        ],
      },
    ],
  },
  {
    label: "Compare",
    href: "/compare",
    columns: [
      {
        heading: "TC vs Competitors",
        links: [
          { label: "Teamcenter vs Windchill", href: "/compare/teamcenter-vs-windchill" },
          { label: "Teamcenter vs ENOVIA", href: "/compare/teamcenter-vs-enovia" },
          { label: "Teamcenter vs Agile PLM", href: "/compare/teamcenter-vs-agile-plm" },
          { label: "Teamcenter vs Arena", href: "/compare/teamcenter-vs-arena" },
          { label: "Teamcenter vs SAP PLM", href: "/compare/teamcenter-vs-sap-plm" },
        ],
      },
      {
        heading: "More Comparisons",
        links: [
          { label: "TC vs Aras Innovator", href: "/compare/teamcenter-vs-aras-innovator" },
          { label: "TC vs SolidWorks PDM", href: "/compare/teamcenter-vs-solidworks-pdm" },
          { label: "TC vs Dassault 3DX", href: "/compare/teamcenter-vs-dassault-3dx" },
          { label: "TC vs Propel", href: "/compare/teamcenter-vs-propel" },
          { label: "All Comparisons →", href: "/compare" },
        ],
      },
    ],
  },
  {
    label: "Guides",
    href: "/testing",
    columns: [
      {
        heading: "Migrate From",
        links: [
          { label: "Windchill → TC", href: "/migrate-from/windchill-to-teamcenter" },
          { label: "Agile PLM → TC", href: "/migrate-from/agile-to-teamcenter" },
          { label: "ENOVIA → TC", href: "/migrate-from/enovia-to-teamcenter" },
          { label: "SharePoint → TC", href: "/migrate-from/sharepoint-to-teamcenter" },
          { label: "All Migration Guides →", href: "/migrate-from" },
        ],
      },
      {
        heading: "Testing",
        links: [
          { label: "Playwright Test Cases", href: "/testing/playwright-test-cases-active-workspace" },
          { label: "Regression Testing", href: "/testing/regression-testing-teamcenter" },
          { label: "Performance Testing", href: "/testing/performance-testing-teamcenter" },
          { label: "UAT Checklist", href: "/testing/uat-checklist-teamcenter" },
          { label: "All Testing Guides →", href: "/testing" },
        ],
      },
      {
        heading: "DevOps",
        links: [
          { label: "Azure DevOps YAML Pipeline", href: "/devops/azure-devops-yaml-pipeline-teamcenter" },
          { label: "BMIDE CI/CD Pipeline", href: "/devops/bmide-ci-cd-pipeline" },
          { label: "DevOps Maturity Model", href: "/devops/devops-maturity-model-teamcenter" },
          { label: "Git Version Control", href: "/devops/git-version-control-teamcenter-config" },
          { label: "All DevOps Guides →", href: "/devops" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/topics",
    columns: [
      {
        heading: "PLM Topics",
        links: [
          { label: "What Is PLM", href: "/topics/what-is-plm" },
          { label: "What Is Teamcenter", href: "/topics/what-is-teamcenter" },
          { label: "Implementation Cost", href: "/topics/teamcenter-implementation-cost" },
          { label: "Data Migration Cost", href: "/topics/teamcenter-data-migration-cost" },
          { label: "PLM ROI", href: "/topics/plm-roi" },
          { label: "All Topics →", href: "/topics" },
        ],
      },
      {
        heading: "Locations",
        links: [
          { label: "India", href: "/locations/india" },
          { label: "Pune", href: "/locations/pune" },
          { label: "Bangalore", href: "/locations/bangalore" },
          { label: "Chennai", href: "/locations/chennai" },
          { label: "Singapore", href: "/locations/singapore" },
          { label: "All Locations →", href: "/locations" },
        ],
      },
    ],
  },
];

const simpleLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <nav ref={navRef} className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 shrink-0" onClick={() => setActiveMenu(null)}>
          <span className="text-xl font-bold text-navy">Tattva</span>
          <span className="text-xl font-bold text-brand">PLM</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {megaMenu.map((item) => (
            <div key={item.label} className="relative">
              <button
                className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeMenu === item.label
                    ? "bg-blue-50 text-brand"
                    : pathname.startsWith(item.href)
                    ? "bg-blue-50 text-brand"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
                onMouseEnter={() => setActiveMenu(item.label)}
                onClick={() => setActiveMenu(activeMenu === item.label ? null : item.label)}
              >
                {item.label}
                <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Mega-menu dropdown */}
              {activeMenu === item.label && (
                <div
                  className="absolute top-full left-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-5 flex gap-8"
                  style={{ minWidth: item.columns.length >= 3 ? "680px" : "420px" }}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  {item.columns.map((col) => (
                    <div key={col.heading} className="min-w-[160px]">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">{col.heading}</p>
                      <ul className="space-y-1.5">
                        {col.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() => setActiveMenu(null)}
                              className="text-sm text-slate-600 hover:text-brand transition-colors block py-0.5"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {simpleLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                pathname === l.href
                  ? "bg-blue-50 text-brand"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {l.label}
            </Link>
          ))}

          <Link
            href="/contact"
            className="ml-3 px-4 py-2 bg-brand text-white text-sm font-semibold rounded-md hover:bg-blue-700 transition-colors"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 pb-5 max-h-[80vh] overflow-y-auto">
          {megaMenu.map((item) => (
            <div key={item.label} className="border-b border-slate-100 last:border-0">
              <button
                className="flex items-center justify-between w-full px-2 py-3 text-sm font-semibold text-slate-700"
                onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
              >
                {item.label}
                <svg
                  className={`w-4 h-4 transition-transform ${mobileExpanded === item.label ? "rotate-180" : ""}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileExpanded === item.label && (
                <div className="pb-3 space-y-4 pl-2">
                  {item.columns.map((col) => (
                    <div key={col.heading}>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{col.heading}</p>
                      <ul className="space-y-1">
                        {col.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() => { setMobileOpen(false); setMobileExpanded(null); }}
                              className="text-sm text-slate-600 hover:text-brand block py-1"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          {simpleLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block px-2 py-3 text-sm font-semibold text-slate-700 border-b border-slate-100"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 block text-center bg-brand text-white text-sm font-semibold px-4 py-3 rounded-md"
          >
            Get in Touch
          </Link>
        </div>
      )}
    </nav>
  );
}
