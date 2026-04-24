"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const LINKS: { label: string; href: string }[] = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "/docs" },
  { label: "GitHub", href: "https://github.com/Omotolani98/foostash" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const h = () => setScrolled(window.scrollY > 10);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const dark = resolvedTheme === "dark";

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled
          ? "color-mix(in srgb, var(--bg) 95%, transparent)"
          : "transparent",
        borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`,
        backdropFilter: scrolled ? "blur(8px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(8px)" : "none",
        transition: "all 0.2s",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link href="/" style={{ textDecoration: "none" }}>
          <span
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: 17,
              fontWeight: 600,
              color: "var(--text)",
              letterSpacing: "-0.02em",
            }}
          >
            foo<span style={{ color: "var(--color-accent, #FF715B)" }}>s</span>tash
          </span>
        </Link>

        <div className="hidden md:flex" style={{ gap: 32, alignItems: "center" }}>
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                color: "var(--text2)",
                textDecoration: "none",
                fontSize: 14,
                fontFamily: "var(--font-ibm-plex-sans), sans-serif",
                fontWeight: 500,
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text2)")}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={() => setTheme(dark ? "light" : "dark")}
            style={{
              background: "none",
              border: "1px solid var(--border)",
              borderRadius: 4,
              width: 34,
              height: 34,
              cursor: "pointer",
              color: "var(--text2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 15,
              transition: "all 0.15s",
            }}
          >
            {mounted ? (dark ? "☀" : "◑") : " "}
          </button>
          <Link
            href="/dashboard"
            style={{
              background: "var(--color-accent, #FF715B)",
              color: "#fff",
              textDecoration: "none",
              padding: "7px 18px",
              borderRadius: 4,
              fontSize: 13,
              fontFamily: "var(--font-ibm-plex-sans), sans-serif",
              fontWeight: 600,
              letterSpacing: "0.01em",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
