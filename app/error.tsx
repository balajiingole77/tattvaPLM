"use client";

export default function Error({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="py-32 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-slate-400 text-sm font-semibold uppercase tracking-widest mb-4">
          Something went wrong
        </p>
        <h2 className="text-2xl font-bold text-navy mb-3">An error occurred</h2>
        <p className="text-slate-500 mb-8 text-lg">
          We&apos;ve been notified. Please try again or{" "}
          <a href="/contact" className="text-brand underline hover:no-underline">
            contact us
          </a>{" "}
          if the problem persists.
        </p>
        <button
          type="button"
          onClick={reset}
          className="px-6 py-3 bg-brand text-white font-semibold rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
