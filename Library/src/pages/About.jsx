import Header from "../components/Header";
import Footer from "../components/Footer";
import CeoImg from "../Assets/ceo.jpg"
import { color, font, container, eyebrow, callNumbers } from "../theme";

const timeline = [
  { year: "2018", text: "Opened in a single room with six seats and a secondhand roaster." },
  { year: "2020", text: "Started the shelf-swap — a paperback exchange that outgrew its corner." },
  { year: "2023", text: "Knocked through to the room next door for the reading nook." },
  { year: "2026", text: "Still filing coffee the same way: by origin, not by trend." },
];

const team = [
  {
    name: "Wanga Malinda",
    role: "Founder a& CEO",
    img: ` ${CeoImg}?q=80&w=600&auto=format&fit=crop`,
  },
];

export default function About() {
  return (
    <div style={{ background: color.bg, minHeight: "100vh" }}>
      <Header current="Our Story" />

      {/* Intro */}
      <section style={{ padding: "80px 0 60px" }}>
        <div style={{ ...container, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px", alignItems: "center" }} className="lib-about-grid">
          <div>
            <div style={eyebrow}>Call No. {callNumbers.stories}</div>
            <h1
              style={{
                fontFamily: font.display,
                fontStyle: "italic",
                fontWeight: 500,
                fontSize: "42px",
                color: color.cream,
                margin: "14px 0 20px",
                lineHeight: 1.15,
              }}
            >
              A Room Built for Reading Slowly
            </h1>
            <p
              style={{
                fontFamily: font.body,
                fontSize: "15px",
                lineHeight: 1.85,
                color: color.textMuted,
                marginBottom: "16px",
              }}
            >
              The Library started as a joke between two former booksellers who missed
              the smell of a good shop and couldn't afford the lease on one. The coffee
              came first out of necessity, you can't run a shop on tea alone and it
              turned out to matter just as much as the shelves.
            </p>
            <p
              style={{
                fontFamily: font.body,
                fontSize: "15px",
                lineHeight: 1.85,
                color: color.textMuted,
              }}
            >
              We still buy beans the way we used to buy stock: in small runs, by
              recommendation, from people we trust. Everything on the shelf and on the
              menu is here because someone on staff vouched for it.
            </p>
          </div>
          <div
            style={{
              height: "420px",
              borderRadius: "3px",
              backgroundImage:
                "url(https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=900&auto=format&fit=crop)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: "60px 0" }}>
        <div style={container}>
          <div style={{ ...eyebrow, justifyContent: "center", display: "flex" }}>
            Call No. {callNumbers.events}
          </div>
          <h2
            style={{
              fontFamily: font.display,
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: "32px",
              color: color.cream,
              textAlign: "center",
              margin: "12px 0 56px",
            }}
          >
            The Ledger
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "24px",
            }}
            className="lib-timeline-grid"
          >
            {timeline.map((t) => (
              <div
                key={t.year}
                style={{
                  borderTop: `2px solid ${color.accent}`,
                  paddingTop: "18px",
                }}
              >
                <div
                  style={{
                    fontFamily: font.mono,
                    fontSize: "20px",
                    color: color.accentLight,
                    marginBottom: "10px",
                  }}
                >
                  {t.year}
                </div>
                <p
                  style={{
                    fontFamily: font.body,
                    fontSize: "14px",
                    lineHeight: 1.75,
                    color: color.textMuted,
                    margin: 0,
                  }}
                >
                  {t.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: "80px 0 100px" }}>
        <div style={container}>
          <div style={{ ...eyebrow, justifyContent: "center", display: "flex" }}>
            Call No. {callNumbers.community}
          </div>
          <h2
            style={{
              fontFamily: font.display,
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: "32px",
              color: color.cream,
              textAlign: "center",
              margin: "12px 0 56px",
            }}
          >
            Who's Behind the Library
          </h2>

          <div
            style={{
              display: "flex",
              gap: "28px",
            }}
            className="lib-team-grid"
          >
            {team.map((p) => (
              <div key={p.name} style={{ textAlign: "center" }}>
                <div
                  style={{
                    height: "260px",
                    borderRadius: "3px",
                    marginBottom: "18px",
                    backgroundImage: `url(${p.img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <h3
                  style={{
                    fontFamily: font.display,
                    fontWeight: 600,
                    fontSize: "18px",
                    color: color.cream,
                    margin: "0 0 4px",
                  }}
                >
                  {p.name}
                </h3>
                <div
                  style={{
                    fontFamily: font.mono,
                    fontSize: "12px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: color.accent,
                  }}
                >
                  {p.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .lib-about-grid { grid-template-columns: 1fr !important; }
          .lib-timeline-grid { grid-template-columns: 1fr 1fr !important; }
          .lib-team-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
