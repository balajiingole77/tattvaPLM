"use client";

export default function GlobalError({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        <div style={{ padding: "4rem 2rem", textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#0f2040", marginBottom: "1rem" }}>
            Critical Error
          </h1>
          <p style={{ color: "#64748b", marginBottom: "2rem" }}>
            Something went seriously wrong. Please refresh the page or contact us at hello@tattvaplm.com.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              padding: "0.75rem 1.5rem",
              backgroundColor: "#2563eb",
              color: "white",
              fontWeight: "600",
              borderRadius: "0.375rem",
              border: "none",
              cursor: "pointer",
            }}
          >
            Refresh page
          </button>
        </div>
      </body>
    </html>
  );
}
