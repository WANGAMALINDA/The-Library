import { color, font, container, eyebrow } from "../theme";

const columns = [
  {
    title: "Find Us",
    lines: ["14 Bellwether Row", "Pretoria, Gauteng", "South Africa"],
  },
  {
    title: "Hours",
    lines: ["Mon–Fri · 7am – 6pm", "Sat · 8am – 6pm", "Sun · 9am – 3pm"],
  },
  {
    title: "The Reading List",
    lines: ["Filter Coffee", "Espresso & Milk", "Loose Leaf Tea", "Fresh Pastry"],
  },
  {
    title: "Follow Along",
    lines: ["Instagram", "Facebook", "Newsletter"],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: color.bgAlt, borderTop: `1px solid ${color.panelLine}` }}>
      <div style={{ ...container, padding: "72px 32px 40px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr repeat(4, 1fr)",
            gap: "32px",
            paddingBottom: "48px",
          }}
          className="lib-footer-grid"
        >
          <div>
            <div
              style={{
                fontFamily: font.display,
                fontStyle: "italic",
                fontWeight: 600,
                fontSize: "26px",
                color: color.cream,
                marginBottom: "14px",
              }}
            >
              The Library
            </div>
            <p
              style={{
                fontFamily: font.body,
                fontSize: "14px",
                lineHeight: 1.7,
                color: color.textMuted,
                maxWidth: "260px",
              }}
            >
              A coffee shop for people who read the menu twice. Slow brews,
              quiet corners, and a helf worth browsing.
            </p>
          </div>s

          {columns.map((col) => (
            <div key={col.title}>
              <div style={{ ...eyebrow, marginBottom: "18px" }}>{col.title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {col.lines.map((line) => (
                  <span
                    key={line}
                    style={{
                      fontFamily: font.body,
                      fontSize: "14px",
                      color: color.creamDim,
                    }}
                  >
                    {line}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: `1px solid ${color.panelLine}`,
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            fontFamily: font.mono,
            fontSize: "11px",
            letterSpacing: "0.06em",
            color: color.textFaint,
          }}
        >
          <span>© {new Date().getFullYear()} The Library Coffee Shop. All rights reserved.</span>
          <span>Call No. 641.3 — always on the shelf</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .lib-footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 520px) {
          .lib-footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
