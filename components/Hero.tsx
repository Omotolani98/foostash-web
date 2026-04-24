import Link from "next/link";
import { Terminal } from "./Terminal";
import { C } from "./term-colors";

const HEADLINE = "Secrets management that stays out of your way.";

export function Hero() {
  return (
    <section
      className="grid-bg"
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 80px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 20%, var(--bg) 80%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ maxWidth: 800, width: "100%", textAlign: "center", position: "relative" }}>
        <div
          className="fade-up fade-up-1"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: "1px solid var(--border)",
            borderRadius: 4,
            padding: "5px 12px",
            marginBottom: 36,
            fontSize: 12,
            fontFamily: "var(--font-jetbrains-mono), monospace",
            color: "var(--text2)",
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#1EA896",
              display: "inline-block",
            }}
          />
          Open source &amp; self-hostable
        </div>

        <h1
          className="fade-up fade-up-2"
          style={{
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "clamp(28px, 5vw, 54px)",
            fontWeight: 700,
            lineHeight: 1.15,
            color: "var(--text)",
            letterSpacing: "-0.03em",
            marginBottom: 24,
            textWrap: "pretty",
          }}
        >
          {HEADLINE}
        </h1>

        <p
          className="fade-up fade-up-3"
          style={{
            fontSize: "clamp(15px, 2vw, 19px)",
            color: "var(--text2)",
            lineHeight: 1.65,
            maxWidth: 600,
            margin: "0 auto 40px",
            fontFamily: "var(--font-ibm-plex-sans), sans-serif",
            fontWeight: 400,
            textWrap: "pretty",
          }}
        >
          Set. Pull. Run. Stop copy-pasting{" "}
          <code
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "0.9em",
              background: "var(--surface)",
              padding: "1px 6px",
              borderRadius: 3,
              color: "#1EA896",
            }}
          >
            .env
          </code>{" "}
          files. Encrypted, versioned, and diffable — from your terminal.
        </p>

        <div
          className="fade-up fade-up-4"
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: 56,
          }}
        >
          <Link
            href="/dashboard"
            style={{
              background: "var(--color-accent, #FF715B)",
              color: "#fff",
              textDecoration: "none",
              padding: "12px 28px",
              borderRadius: 4,
              fontSize: 14,
              fontFamily: "var(--font-ibm-plex-sans), sans-serif",
              fontWeight: 600,
              transition: "opacity 0.15s",
            }}
          >
            Get Started — Free
          </Link>
          <a
            href="https://github.com/Omotolani98/foostash"
            style={{
              color: "var(--text)",
              textDecoration: "none",
              padding: "12px 28px",
              borderRadius: 4,
              fontSize: 14,
              fontFamily: "var(--font-ibm-plex-sans), sans-serif",
              fontWeight: 600,
              border: "1px solid var(--border)",
              transition: "border-color 0.15s",
            }}
          >
            View on GitHub →
          </a>
        </div>

        <div
          className="fade-up fade-up-5"
          style={{ maxWidth: 640, margin: "0 auto", textAlign: "left" }}
        >
          <Terminal
            label="bash"
            copyText={`foostash set DB_HOST=localhost STRIPE_KEY=sk_live_abc --env prod
foostash run --env prod -- go run main.go`}
          >
            <div>
              <C.prompt>$ </C.prompt>
              <C.text>foostash set </C.text>
              <C.key>DB_HOST</C.key>=<C.val>localhost</C.val>{" "}
              <C.key>STRIPE_KEY</C.key>=<C.val>sk_live_abc</C.val>{" "}
              <C.text>--env prod</C.text>
            </div>
            <div>
              <C.success>✓ Set 2 secrets in </C.success>
              <C.text>payments-api/prod</C.text>
            </div>
            <div style={{ marginTop: 12 }} />
            <div>
              <C.prompt>$ </C.prompt>
              <C.text>foostash run --env prod -- go run main.go</C.text>
            </div>
            <div>
              <C.success>→ Server started on </C.success>
              <C.text>:8080</C.text>
              <span className="cursor" style={{ color: "#FF715B", marginLeft: 1 }}>
                ▋
              </span>
            </div>
          </Terminal>
        </div>
      </div>
    </section>
  );
}
