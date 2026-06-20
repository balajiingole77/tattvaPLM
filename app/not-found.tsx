import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-32 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-7xl font-bold text-navy mb-4">404</p>
        <h1 className="text-2xl font-bold text-navy mb-3">Page Not Found</h1>
        <p className="text-slate-500 mb-10 text-lg">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 bg-brand text-white font-semibold rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Go Home
          </Link>
          <Link
            href="/services"
            className="px-6 py-3 border border-slate-300 text-slate-700 font-semibold rounded-md hover:border-navy hover:text-navy transition-colors"
          >
            Our Services
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 border border-slate-300 text-slate-700 font-semibold rounded-md hover:border-navy hover:text-navy transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
