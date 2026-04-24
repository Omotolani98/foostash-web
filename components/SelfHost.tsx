import { Terminal } from "./Terminal";
import { C } from "./term-colors";

export function SelfHost() {
  return (
    <section
      style={{
        padding: "80px 24px",
        borderTop: "1px solid var(--border)",
        background: "var(--surface)",
      }}
    >
      <div
        style={{
          maxWidth: 860,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 56,
          alignItems: "center",
        }}
      >
        <div>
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
            Self-host
          </div>
          <h2
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "clamp(20px, 3vw, 30px)",
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: "-0.02em",
              marginBottom: 16,
            }}
          >
            Self-host in 30 seconds.
          </h2>
          <p
            style={{
              color: "var(--text2)",
              fontFamily: "var(--font-ibm-plex-sans), sans-serif",
              fontSize: 15,
              lineHeight: 1.6,
              marginBottom: 24,
            }}
          >
            One binary. Docker Compose. Your infrastructure, your rules. No vendor lock-in, ever.
            Self-hosted installs are <strong>unlimited by design</strong> — every paid tier
            feature is unlocked.
          </p>
          <a
            href="/docs/self-hosting"
            style={{
              display: "inline-block",
              color: "#1EA896",
              textDecoration: "none",
              fontFamily: "var(--font-ibm-plex-sans), sans-serif",
              fontSize: 14,
              fontWeight: 500,
              borderBottom: "1px solid #1EA896",
              paddingBottom: 1,
            }}
          >
            Read the self-hosting guide →
          </a>
        </div>
        <div>
          <Terminal
            label="docker-compose.yml"
            copyText={`docker compose up -d
foostash register --server https://foostash.mycompany.com`}
          >
            <div>
              <C.prompt>$ </C.prompt>
              <C.text>docker compose up -d</C.text>
            </div>
            <div>
              <C.success>✓ foostash-server started</C.success>
            </div>
            <div style={{ marginTop: 12 }} />
            <div>
              <C.prompt>$ </C.prompt>
              <C.text>foostash register --server https://foostash.mycompany.com</C.text>
            </div>
            <div>
              <C.success>✓ Organization created. You&apos;re the admin.</C.success>
            </div>
          </Terminal>
        </div>
      </div>
    </section>
  );
}
