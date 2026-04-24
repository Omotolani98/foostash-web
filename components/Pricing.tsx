type Plan = {
  name: string;
  price: string;
  period?: string;
  badge?: string;
  recommended?: boolean;
  features: string[];
  cta: string;
  variant?: "pro" | "team" | "lifetime";
};

const PLANS: Plan[] = [
  {
    name: "Free",
    price: "$0",
    badge: "Self-host forever",
    features: ["2 projects", "3 environments", "2 users", "CLI + SSH TUI", "Community support"],
    cta: "Start free",
  },
  {
    name: "Pro",
    price: "$8",
    period: "/mo",
    recommended: true,
    features: [
      "Unlimited projects",
      "Unlimited environments",
      "10 users",
      "Audit logs",
      "Email support",
    ],
    cta: "Get started",
    variant: "pro",
  },
  {
    name: "Team",
    price: "$20",
    period: "/mo",
    features: [
      "Unlimited everything",
      "Unlimited users",
      "Priority support",
      "SSO (coming soon)",
      "Custom retention",
    ],
    cta: "Get started",
    variant: "team",
  },
  {
    name: "Lifetime",
    price: "$150",
    period: " one-time",
    features: [
      "All Pro features",
      "Forever",
      "Priority support",
      "No subscription",
      "Lock in now",
    ],
    cta: "Buy lifetime",
    variant: "lifetime",
  },
];

export function Pricing() {
  return (
    <section id="pricing" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: 11,
              color: "#FF715B",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Pricing
          </div>
          <h2
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "clamp(22px, 3vw, 36px)",
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: "-0.02em",
              marginBottom: 12,
            }}
          >
            Simple, honest pricing.
          </h2>
          <p
            style={{
              color: "var(--text2)",
              fontFamily: "var(--font-ibm-plex-sans), sans-serif",
              fontSize: 15,
            }}
          >
            Self-host for free forever. Paid plans apply on foosta.sh only.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {PLANS.map((p) => {
            const href = p.variant
              ? `/api/checkout?variant=${p.variant}`
              : "/docs/self-hosting";
            return (
              <div
                key={p.name}
                style={{
                  background: p.recommended ? "var(--surface)" : "var(--bg)",
                  border: p.recommended
                    ? "1px solid #FF715B"
                    : "1px solid var(--border)",
                  borderRadius: 6,
                  padding: "28px 24px",
                  position: "relative",
                }}
              >
                {p.recommended && (
                  <div
                    style={{
                      position: "absolute",
                      top: -11,
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "#FF715B",
                      color: "#fff",
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      fontSize: 10,
                      padding: "3px 10px",
                      borderRadius: 3,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Recommended
                  </div>
                )}
                {p.badge && (
                  <div
                    style={{
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      fontSize: 10,
                      color: "#1EA896",
                      border: "1px solid #1EA896",
                      padding: "2px 8px",
                      borderRadius: 3,
                      display: "inline-block",
                      marginBottom: 12,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {p.badge}
                  </div>
                )}
                <div
                  style={{
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                    fontSize: 14,
                    color: "var(--text2)",
                    marginBottom: 8,
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 2,
                    marginBottom: 20,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      fontSize: 32,
                      fontWeight: 700,
                      color: "var(--text)",
                    }}
                  >
                    {p.price}
                  </span>
                  {p.period && (
                    <span
                      style={{
                        fontFamily: "var(--font-ibm-plex-sans), sans-serif",
                        fontSize: 13,
                        color: "var(--text2)",
                      }}
                    >
                      {p.period}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    borderTop: "1px solid var(--border)",
                    paddingTop: 20,
                    marginBottom: 24,
                  }}
                >
                  {p.features.map((f) => (
                    <div
                      key={f}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 10,
                      }}
                    >
                      <span style={{ color: "#1EA896", fontSize: 12 }}>✓</span>
                      <span
                        style={{
                          fontFamily: "var(--font-ibm-plex-sans), sans-serif",
                          fontSize: 13.5,
                          color: "var(--text2)",
                        }}
                      >
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
                <a
                  href={href}
                  style={{
                    display: "block",
                    textAlign: "center",
                    width: "100%",
                    padding: 10,
                    borderRadius: 4,
                    fontFamily: "var(--font-ibm-plex-sans), sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.15s",
                    background: p.recommended ? "#FF715B" : "transparent",
                    color: p.recommended ? "#fff" : "var(--text)",
                    border: p.recommended ? "none" : "1px solid var(--border)",
                    textDecoration: "none",
                  }}
                >
                  {p.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
