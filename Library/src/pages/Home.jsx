import Header from "../components/Header";
import Footer from "../components/Footer";
import { color, font, container, button, eyebrow, callNumbers } from "../theme";

const features = [
  {
    call: callNumbers.coffee,
    title: "Single-Origin, Slow Brewed",
    body: "Beans sourced by harvest, not habit. Each batch is logged like an edition of origin, roaster, and tasting notes on the bag.",
  },
  {
    call: callNumbers.hospitality,
    title: "A Table for the Afternoon",
    body: "No rush, no laptops-only rule, no awkward glances at the clock. Order once, stay until the light changes.",
  },
  {
    call: callNumbers.stories,
    title: "A Shelf Worth Browsing",
    body: "Swap a paperback, borrow a chapter, leave one behind. The shelf by the window restocks itself.",
  },
];

const dishes = [
  {
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop",
    name: "Pour-Over Flight",
    desc: "Three origins, side by side, with a card noting altitude and notes.",
  },
  {
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop",
    name: "Cardamom Cold Brew",
    desc: "Steeped eighteen hours, cut with oat milk and orange peel.",
  },
];

const chapters = [
  {
    img: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=900&auto=format&fit=crop",
    tag: "New on the Shelf",
    title: "Autumn Roast, Just In",
    cta: "Read More",
  },
  {
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=900&auto=format&fit=crop",
    tag: "This Weekend",
    title: "Sunday Book Swap",
    cta: "Save Your Seat",
  },
];

export default function Home() {
  return (
    <div style={{ background: color.bg, minHeight: "100vh" }}>
      <Header current="Home" />

      {/* HERO */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url(https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1600&auto=format&fit=crop)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.32)",
          }}
        />
        <div style={{ position: "relative", ...container, padding: "120px 32px 100px" }}>
          <div style={eyebrow}>Call No. {callNumbers.reading} — Open Daily</div>
          <h1
            style={{
              fontFamily: font.display,
              fontStyle: "italic",
              fontWeight: 500,
              color: color.cream,
              fontSize: "58px",
              lineHeight: 1.08,
              margin: "18px 0 22px",
              maxWidth: "640px",
            }}
            className="lib-hero-title"
          >
            Every Cup Has a Chapter
          </h1>
          <p
            style={{
              fontFamily: font.body,
              fontSize: "16px",
              lineHeight: 1.8,
              color: color.creamDim,
              maxWidth: "460px",
              marginBottom: "36px",
            }}
          >
            The Library Coffee Shop is a quiet room for slow mornings hand-brewed
            coffee, food that doesn't rush you, and enough shelf space to lose an hour.
          </p>
          <a href="/menu" style={button.primary}>
            Browse The Reading List
          </a>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: "96px 0 40px" }}>
        <div style={container}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <div style={{ ...eyebrow, justifyContent: "center", display: "flex" }}>
              Call No. {callNumbers.hospitality}
            </div>
            <h2
              style={{
                fontFamily: font.display,
                fontStyle: "italic",
                fontWeight: 500,
                fontSize: "34px",
                color: color.cream,
                margin: "12px 0 0",
              }}
            >
              How We Keep the Room
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "28px",
            }}
            className="lib-features-grid"
          >
            {features.map((f) => (
              <div
                key={f.title}
                style={{
                  background: color.panel,
                  border: `1px solid ${color.panelLine}`,
                  padding: "36px 28px",
                  borderRadius: "3px",
                }}
              >
                <div
                  style={{
                    fontFamily: font.mono,
                    fontSize: "13px",
                    color: color.accent,
                    border: `1px solid ${color.accentDeep}`,
                    display: "inline-block",
                    padding: "4px 10px",
                    borderRadius: "2px",
                    marginBottom: "20px",
                  }}
                >
                  {f.call}
                </div>
                <h3
                  style={{
                    fontFamily: font.display,
                    fontWeight: 600,
                    fontSize: "20px",
                    color: color.cream,
                    margin: "0 0 12px",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontFamily: font.body,
                    fontSize: "14px",
                    lineHeight: 1.75,
                    color: color.textMuted,
                    margin: 0,
                  }}
                >
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU PREVIEW — index-card grid, echoes the reference's 3-dish row */}
      <section style={{ padding: "80px 0" }}>
        <div style={container}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "40px",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <div style={eyebrow}>Call No. {callNumbers.coffee}</div>
              <h2
                style={{
                  fontFamily: font.display,
                  fontStyle: "italic",
                  fontWeight: 500,
                  fontSize: "32px",
                  color: color.cream,
                  margin: "12px 0 0",
                }}
              >
                From This Week's List
              </h2>
            </div>
            <a href="/menu" style={button.ghost}>
              Full Reading List
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "24px",
            }}
            className="lib-dishes-grid"
          >
            {dishes.map((d) => (
              <div key={d.name} style={{ borderRadius: "3px", overflow: "hidden" }}>
                <div
                  style={{
                    height: "220px",
                    backgroundImage: `url(${d.img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div
                  style={{
                    background: color.panel,
                    border: `1px solid ${color.panelLine}`,
                    borderTop: "none",
                    padding: "22px 20px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: font.display,
                      fontWeight: 600,
                      fontSize: "18px",
                      color: color.cream,
                      margin: "0 0 8px",
                    }}
                  >
                    {d.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: font.body,
                      fontSize: "13px",
                      lineHeight: 1.7,
                      color: color.textMuted,
                      margin: 0,
                    }}
                  >
                    {d.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTERS / GALLERY SPLIT — mirrors the reference's promo split section */}
      <section style={{ padding: "40px 0 100px" }}>
        <div style={container}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "0.9fr 1fr 1fr",
              gap: "24px",
              minHeight: "360px",
            }}
            className="lib-split-grid"
          >
            <div
              style={{
                background: color.panel,
                border: `1px solid ${color.panelLine}`,
                padding: "40px 32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <div style={eyebrow}>Table of Contents</div>
              <h2
                style={{
                  fontFamily: font.display,
                  fontStyle: "italic",
                  fontWeight: 500,
                  fontSize: "28px",
                  color: color.cream,
                  margin: "14px 0 16px",
                }}
              >
                Two Reasons to Stop In
              </h2>
              <p
                style={{
                  fontFamily: font.body,
                  fontSize: "14px",
                  lineHeight: 1.8,
                  color: color.textMuted,
                  marginBottom: "24px",
                }}
              >
                New roasts and small gatherings, posted here first.
              </p>
              <a href="/about" style={button.primary}>
                Our Story
              </a>
            </div>

            {chapters.map((c) => (
              <div
                key={c.title}
                style={{
                  position: "relative",
                  borderRadius: "3px",
                  overflow: "hidden",
                  minHeight: "360px",
                  backgroundImage: `linear-gradient(180deg, rgba(23,18,15,0.15), rgba(23,18,15,0.85)), url(${c.img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "28px",
                }}
              >
                <div style={{ ...eyebrow, color: color.accentLight, marginBottom: "10px" }}>
                  {c.tag}
                </div>
                <h3
                  style={{
                    fontFamily: font.display,
                    fontStyle: "italic",
                    fontWeight: 500,
                    fontSize: "22px",
                    color: color.cream,
                    margin: "0 0 16px",
                  }}
                >
                  {c.title}
                </h3>
                <a
                  href="/contact"
                  style={{
                    ...button.ghost,
                    borderColor: color.cream,
                    fontSize: "12px",
                    padding: "10px 18px",
                    width: "fit-content",
                  }}
                >
                  {c.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .lib-features-grid, .lib-dishes-grid { grid-template-columns: 1fr !important; }
          .lib-split-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .lib-hero-title { font-size: 40px !important; }
        }
      `}</style>
    </div>
  );
}
