import { Terminal } from "./Terminal";
import { C } from "./term-colors";

export function DiffDemo() {
  return (
    <section style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: 11,
              color: "#9CA3AF",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Live diff
          </div>
          <h2
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "clamp(20px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--text)",
              letterSpacing: "-0.02em",
              marginBottom: 12,
            }}
          >
            Compare any two environments instantly.
          </h2>
          <p
            style={{
              color: "var(--text2)",
              fontFamily: "var(--font-ibm-plex-sans), sans-serif",
              fontSize: 15,
            }}
          >
            No more guessing what&apos;s different between dev and prod.
          </p>
        </div>

        <Terminal label="foostash diff dev staging" copyText="foostash diff dev staging">
          <div>
            <C.prompt>$ </C.prompt>
            <C.text>foostash diff dev staging</C.text>
          </div>
          <div style={{ marginTop: 12 }} />
          <div style={{ color: "#555", marginBottom: 8 }}>
            {"  Key          dev              staging"}
          </div>
          <div style={{ color: "#333", marginBottom: 12 }}>
            {"  ─────────────────────────────────────────"}
          </div>
          <div>
            <C.add>+ SENTRY_DSN</C.add>
            {"   "}
            <C.neutral>—</C.neutral>
            {"                "}
            <C.add>dsn://prod...</C.add>
          </div>
          <div>
            <C.remove>- DEBUG_MODE</C.remove>
            {"   "}
            <C.remove>true</C.remove>
            {"             "}
            <C.neutral>—</C.neutral>
          </div>
          <div>
            <C.change>~ DB_HOST</C.change>
            {"     "}
            <C.change>localhost</C.change>
            {"        "}
            <C.change>staging-db.internal</C.change>
          </div>
          <div>
            <C.neutral>= APP_NAME</C.neutral>
            {"    "}
            <C.neutral>myapp</C.neutral>
            {"            "}
            <C.neutral>myapp</C.neutral>
          </div>
        </Terminal>
      </div>
    </section>
  );
}
