import { useState } from "react";
import { color, font, container } from "../theme";

const links = [
  { label: "Home", href: "/" },
  { label: "The Reading List", href: "/menu" },
  { label: "Our Story", href: "/about" },
  { label: "Visit", href: "/contact" },
];

export default function Header({ current = "Home" }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        background: color.bg,
        borderBottom: `1px solid ${color.panelLine}`,
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          ...container,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "84px",
        }}
      >
        <a
          href="/"
          style={{
            fontFamily: font.display,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: "24px",
            color: color.cream,
            textDecoration: "none",
            letterSpacing: "0.01em",
          }}
        >
          The Library
        </a>

        <nav
          style={{
            display: "flex",
            gap: "36px",
            fontFamily: font.mono,
            fontSize: "12px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
          className="lib-nav-desktop"
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                color: l.label === current ? color.accentLight : color.creamDim,
                textDecoration: "none",
                borderBottom:
                  l.label === current
                    ? `1px solid ${color.accentLight}`
                    : "1px solid transparent",
                paddingBottom: "4px",
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="/contact"
          style={{
            fontFamily: font.mono,
            fontSize: "12px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: color.bg,
            background: color.accent,
            padding: "11px 22px",
            borderRadius: "2px",
            textDecoration: "none",
          }}
        >
          Reserve a Table
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            display: "none",
            background: "transparent",
            border: `1px solid ${color.panelLine}`,
            color: color.cream,
            fontSize: "18px",
            padding: "8px 12px",
            borderRadius: "2px",
            cursor: "pointer",
          }}
          className="lib-nav-toggle"
          aria-label="Toggle navigation"
        >
          ☰
        </button>
      </div>

      {open && (
        <div
          style={{
            borderTop: `1px solid ${color.panelLine}`,
            padding: "16px 32px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            fontFamily: font.mono,
            fontSize: "13px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                color: l.label === current ? color.accentLight : color.creamDim,
                textDecoration: "none",
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .lib-nav-desktop { display: none !important; }
          .lib-nav-toggle { display: inline-block !important; }
          header a[href="/contact"] { display: none; }
        }
      `}</style>
    </header>
  );
}
