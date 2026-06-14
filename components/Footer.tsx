import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0f2040] text-slate-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-1 mb-3">
              <span className="text-lg font-bold text-white">Tattva</span>
              <span className="text-lg font-bold text-blue-400">PLM</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Expert Teamcenter PLM services for manufacturers — implementation, consulting, and custom development.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services#implementation" className="hover:text-white transition-colors">Implementation & Rollout</Link></li>
              <li><Link href="/services#consulting" className="hover:text-white transition-colors">PLM Consulting</Link></li>
              <li><Link href="/services#development" className="hover:text-white transition-colors">Custom Development</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><a href="mailto:hello@tattvapm.com" className="hover:text-white transition-colors">hello@tattvapm.com</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Tattva PLM. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
