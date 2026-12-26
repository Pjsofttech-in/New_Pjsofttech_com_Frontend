import Link from "next/link";

export default function NotFound() {
  return (
    <section
      className="migration-shell"
      style={{
        padding: "88px 20px",
        textAlign: "center",
        fontFamily: "var(--font-poppins), Poppins, sans-serif",
        maxWidth: "680px",
        margin: "0 auto",
      }}
    >
      <p style={{ color: "#269DD7", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "0.08em", marginBottom: "8px" }}>
        404 — PAGE NOT FOUND
      </p>
      <h1 style={{ color: "#0083B9", fontWeight: 700, fontSize: "2.25rem", marginBottom: "14px" }}>
        Page not found
      </h1>
      <p style={{ color: "#475569", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "28px" }}>
        The requested PJSoftTech page does not exist or may have moved. Use the links below to continue exploring our ERP &amp; CRM software solutions.
      </p>
      <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
        <Link
          href="/"
          style={{
            background: "linear-gradient(135deg, #269DD7 0%, #0083B9 100%)",
            color: "#ffffff",
            padding: "12px 24px",
            borderRadius: "999px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Back to Home
        </Link>
        <Link
          href="/solutions"
          style={{
            border: "2px solid #269DD7",
            color: "#0083B9",
            padding: "10px 22px",
            borderRadius: "999px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Explore Solutions
        </Link>
        <Link
          href="/contact-us"
          style={{
            border: "2px solid #FFBF00",
            color: "#111827",
            background: "#FFBF00",
            padding: "10px 22px",
            borderRadius: "999px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Contact Support
        </Link>
      </div>
    </section>
  );
}
