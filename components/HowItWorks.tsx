import { C } from "./term-colors";

const STEPS = [
  {
    num: "01",
    title: "Set secrets",
    desc: "Push secrets to any project and environment in one command.",
    terminal: (
      <>
        <div>
          <C.prompt>$ </C.prompt>
          <C.text>foostash set </C.text>
          <C.key>API_KEY</C.key>=<C.val>abc123</C.val>
          <C.text> --env dev</C.text>
        </div>
        <div>
          <C.success>✓ Set 1 secret in api/dev</C.success>
        </div>
      </>
    ),
  },
  {
    num: "02",
    title: "Pull anywhere",
    desc: "Export to .env, JSON, or raw format. Works everywhere.",
    terminal: (
      <>
        <div>
          <C.prompt>$ </C.prompt>
          <C.text>foostash pull --env dev --format dotenv</C.text>
        </div>
        <div>
          <C.key>API_KEY</C.key>=<C.val>abc123</C.val>
        </div>
        <div>
          <C.key>DB_HOST</C.key>=<C.val>localhost</C.val>
        </div>
      </>
    ),
  },
  {
    num: "03",
    title: "Run with confidence",
    desc: "Inject secrets into any process without touching your shell.",
    terminal: (
      <>
        <div>
          <C.prompt>$ </C.prompt>
          <C.text>foostash run --env prod -- go run main.go</C.text>
        </div>
        <div>
          <C.success>→ Server started on :8080</C.success>
        </div>
      </>
    ),
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}
    >
      <div style={{ textAlign: "center", marginBottom: 64 }}>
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
          How it works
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
          Three commands. That&apos;s it.
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        {STEPS.map((s) => (
          <div
            key={s.num}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 6,
              padding: 28,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: 11,
                color: "var(--text2)",
                marginBottom: 12,
                letterSpacing: "0.05em",
              }}
            >
              {s.num}
            </div>
            <h3
              style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: 16,
                fontWeight: 600,
                color: "var(--text)",
                marginBottom: 8,
              }}
            >
              {s.title}
            </h3>
            <p
              style={{
                fontSize: 14,
                color: "var(--text2)",
                lineHeight: 1.6,
                marginBottom: 20,
                fontFamily: "var(--font-ibm-plex-sans), sans-serif",
              }}
            >
              {s.desc}
            </p>
            <div
              style={{
                background: "#0A0A0A",
                border: "1px solid #2A2A2A",
                borderRadius: 4,
                padding: "14px 16px",
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: 12.5,
                lineHeight: 1.7,
              }}
            >
              {s.terminal}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
