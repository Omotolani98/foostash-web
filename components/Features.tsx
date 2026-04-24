"use client";

const FEATS = [
  {
    icon: "⬡",
    title: "AES-256-GCM Encryption",
    desc: "Secrets encrypted at rest. Your master key never leaves your server.",
  },
  {
    icon: "⊞",
    title: "Project → Environment",
    desc: "Organize by project and environment. foostash diff dev staging just works.",
  },
  {
    icon: "◈",
    title: "Global Vault",
    desc: "Org-wide shared secrets. Every project inherits them automatically.",
  },
  {
    icon: "⌗",
    title: "SSH-First Auth",
    desc: "No passwords. No tokens. Authenticate with your SSH key, like Git.",
  },
  {
    icon: "▣",
    title: "SSH TUI",
    desc: "ssh foosta.sh for a full terminal UI. Browse, edit, diff — no browser needed.",
  },
  {
    icon: "◷",
    title: "Version History",
    desc: "Every change tracked. Rollback any secret to any version.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      style={{
        padding: "80px 24px",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "var(--surface)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: 11,
              color: "#1EA896",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Features
          </div>
          <h2
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "clamp(22px, 3vw, 36px)",
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: "-0.02em",
            }}
          >
            Everything you need. Nothing you don&apos;t.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 1,
            border: "1px solid var(--border)",
            borderRadius: 6,
            overflow: "hidden",
          }}
        >
          {FEATS.map((f, i) => (
            <div
              key={f.title}
              style={{
                background: "var(--bg)",
                padding: "28px 28px",
                borderRight: i % 3 < 2 ? "1px solid var(--border)" : undefined,
                borderBottom: i < 3 ? "1px solid var(--border)" : undefined,
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface2)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--bg)")}
            >
              <div
                style={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: 20,
                  color: "#1EA896",
                  marginBottom: 12,
                }}
              >
                {f.icon}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: "var(--text)",
                  marginBottom: 8,
                  letterSpacing: "-0.01em",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontSize: 13.5,
                  color: "var(--text2)",
                  lineHeight: 1.6,
                  fontFamily: "var(--font-ibm-plex-sans), sans-serif",
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
