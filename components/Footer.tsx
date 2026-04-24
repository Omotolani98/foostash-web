const LINKS: { label: string; href: string }[] = [
  { label: "GitHub", href: "https://github.com/Omotolani98/foostash" },
  { label: "Docs", href: "/docs" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Status", href: "https://status.foosta.sh" },
];

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "48px 24px" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 24,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: 15,
            fontWeight: 600,
            color: "var(--text)",
          }}
        >
          foo<span style={{ color: "#FF715B" }}>s</span>tash
        </span>
        <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                color: "var(--text2)",
                textDecoration: "none",
                fontSize: 13,
                fontFamily: "var(--font-ibm-plex-sans), sans-serif",
                transition: "color 0.15s",
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 4,
          }}
        >
          <span
            style={{
              fontSize: 13,
              color: "var(--text2)",
              fontFamily: "var(--font-ibm-plex-sans), sans-serif",
            }}
          >
            Made with care in Lagos 🇳🇬
          </span>
          <span
            style={{
              fontSize: 12,
              color: "var(--text2)",
              fontFamily: "var(--font-ibm-plex-sans), sans-serif",
              opacity: 0.6,
            }}
          >
            © 2026 Foostash
          </span>
        </div>
      </div>
    </footer>
  );
}
