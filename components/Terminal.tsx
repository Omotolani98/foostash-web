"use client";

import { useState, type ReactNode } from "react";

type Props = {
  label?: string;
  copyText?: string;
  children: ReactNode;
  className?: string;
};

export function Terminal({ label, copyText, children, className = "" }: Props) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    if (!copyText) return;
    navigator.clipboard.writeText(copyText).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={className}
      style={{
        background: "#0A0A0A",
        border: "1px solid #2A2A2A",
        borderRadius: 6,
        overflow: "hidden",
        fontFamily: "var(--font-jetbrains-mono), JetBrains Mono, monospace",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 16px",
          background: "#141414",
          borderBottom: "1px solid #2A2A2A",
        }}
      >
        <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
          <span style={dot("#FF5F57")} />
          <span style={dot("#FFBD2E")} />
          <span style={dot("#28CA41")} />
        </div>
        {label ? (
          <span style={{ color: "#666", fontSize: 11, letterSpacing: "0.05em" }}>{label}</span>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={onCopy}
          disabled={!copyText}
          style={{
            background: "none",
            border: "none",
            cursor: copyText ? "pointer" : "default",
            color: copied ? "#1EA896" : "#555",
            fontSize: 11,
            fontFamily: "inherit",
            padding: "2px 6px",
            borderRadius: 3,
            transition: "color 0.15s",
            visibility: copyText ? "visible" : "hidden",
          }}
        >
          {copied ? "✓ copied" : "copy"}
        </button>
      </div>
      <div style={{ padding: "20px 24px", fontSize: 13.5, lineHeight: 1.7, overflowX: "auto" }}>
        {children}
      </div>
    </div>
  );
}

function dot(background: string): React.CSSProperties {
  return { width: 11, height: 11, borderRadius: "50%", background, display: "inline-block" };
}
