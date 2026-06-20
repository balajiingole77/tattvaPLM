import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Tattva PLM — Talk to a Teamcenter Expert",
  },
  description:
    "Reach out to Tattva PLM for Teamcenter PLM project inquiries. Implementation, consulting, or custom development — we respond within one business day.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Tattva PLM — Talk to a Teamcenter Expert",
    description:
      "Reach out for Teamcenter PLM project inquiries. Implementation, consulting, or custom development — we respond within one business day.",
    url: "/contact",
  },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tattvaplm.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How quickly does Tattva PLM respond to inquiries?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We respond to all project inquiries within one business day.",
      },
    },
    {
      "@type": "Question",
      name: "What happens after I contact Tattva PLM?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We respond within 1 business day, then schedule a 30-minute discovery call to understand your Teamcenter situation. We then propose a scope and approach at no obligation.",
      },
    },
    {
      "@type": "Question",
      name: "Is Tattva PLM the right fit for our company?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tattva PLM works best with companies that use or plan to use Siemens Teamcenter, are in manufacturing or engineering, need expert help rather than a body-shop, and want direct access to senior consultants.",
      },
    },
    {
      "@type": "Question",
      name: "What Teamcenter versions does Tattva PLM support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We have hands-on experience with Teamcenter TC10 through TC14, covering a wide range of deployment versions across manufacturing industries.",
      },
    },
    {
      "@type": "Question",
      name: "What industries does Tattva PLM serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We serve manufacturers in automotive, aerospace & defence, industrial equipment, consumer electronics, and medical devices.",
      },
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <section className="bg-navy text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Talk to Us</p>
          <h1 className="text-4xl font-bold mb-4">Contact Tattva PLM</h1>
          <p className="text-slate-300 max-w-xl text-lg">
            Tell us about your Teamcenter project. We respond within one business day.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-xl font-bold text-navy mb-6">Send us a message</h2>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="first-name" className="block text-sm font-medium text-slate-700 mb-1.5">First name</label>
                  <input
                    id="first-name"
                    type="text"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Raj"
                  />
                </div>
                <div>
                  <label htmlFor="last-name" className="block text-sm font-medium text-slate-700 mb-1.5">Last name</label>
                  <input
                    id="last-name"
                    type="text"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Kumar"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="work-email" className="block text-sm font-medium text-slate-700 mb-1.5">Work email</label>
                <input
                  id="work-email"
                  type="email"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="raj@company.com"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-1.5">Company</label>
                <input
                  id="company"
                  type="text"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Acme Manufacturing"
                />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1.5">What are you looking for?</label>
                <select
                  id="service"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-700 bg-white"
                >
                  <option value="">Select a service</option>
                  <option value="implementation">Implementation & Rollout</option>
                  <option value="consulting">PLM Consulting</option>
                  <option value="development">Custom Development</option>
                  <option value="other">Not sure yet</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Tell us about your Teamcenter setup, what you're trying to achieve, and any timelines..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-brand text-white font-semibold rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-navy mb-6">Or reach us directly</h2>
              <div className="space-y-4">
                {[
                  { label: "Email", value: "hello@tattvaplm.com", href: "mailto:hello@tattvaplm.com", icon: "✉️" },
                  { label: "LinkedIn", value: "linkedin.com/company/tattva-plm", href: "#", icon: "💼" },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-200 transition-colors group"
                  >
                    <span className="text-2xl">{c.icon}</span>
                    <div>
                      <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-0.5">{c.label}</div>
                      <div className="text-sm font-medium text-slate-700 group-hover:text-blue-700 transition-colors">{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl border border-blue-100 p-6">
              <h3 className="font-bold text-navy mb-2">What happens after you reach out?</h3>
              <ol className="space-y-3 text-sm text-slate-600">
                {[
                  "We respond within 1 business day.",
                  "We schedule a 30-min discovery call to understand your situation.",
                  "We propose a scope and approach — no obligation.",
                ].map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-200 text-blue-800 text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-slate-50 rounded-xl border border-slate-200 p-6">
              <h3 className="font-bold text-navy mb-3">Good fit checklist</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  "You use or plan to use Siemens Teamcenter",
                  "You're in manufacturing, engineering, or product development",
                  "You need expert help, not a body-shop",
                  "You want direct access to senior consultants",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
