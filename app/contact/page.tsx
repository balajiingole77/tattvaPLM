import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Tattva PLM",
  description: "Get in touch with Tattva PLM for Teamcenter PLM services.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#0f2040] text-white py-20 px-4">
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
            <h2 className="text-xl font-bold text-[#0f2040] mb-6">Send us a message</h2>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">First name</label>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Raj"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Last name</label>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Kumar"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Work email</label>
                <input
                  type="email"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="raj@company.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Company</label>
                <input
                  type="text"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Acme Manufacturing"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">What are you looking for?</label>
                <select className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-700 bg-white">
                  <option value="">Select a service</option>
                  <option value="implementation">Implementation & Rollout</option>
                  <option value="consulting">PLM Consulting</option>
                  <option value="development">Custom Development</option>
                  <option value="other">Not sure yet</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
                <textarea
                  rows={5}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Tell us about your Teamcenter setup, what you're trying to achieve, and any timelines..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-[#2563eb] text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-[#0f2040] mb-6">Or reach us directly</h2>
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
              <h3 className="font-bold text-[#0f2040] mb-2">What happens after you reach out?</h3>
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
              <h3 className="font-bold text-[#0f2040] mb-3">Good fit checklist</h3>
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
