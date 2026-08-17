import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { color, font, container, button, eyebrow, callNumbers } from "../theme";

const inputStyle = {
  width: "100%",
  fontFamily: font.body,
  fontSize: "14px",
  color: color.cream,
  background: color.bgAlt,
  border: `1px solid ${color.panelLine}`,
  borderRadius: "2px",
  padding: "13px 14px",
  outline: "none",
  boxSizing: "border-box",
};

const labelStyle = {
  fontFamily: font.mono,
  fontSize: "11px",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: color.textFaint,
  display: "block",
  marginBottom: "8px",
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", date: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div style={{ background: color.bg, minHeight: "100vh" }}>
      <Header current="Visit" />

      <section style={{ padding: "80px 0 30px", textAlign: "center" }}>
        <div style={container}>
          <div style={{ ...eyebrow, justifyContent: "center", display: "flex" }}>
            Call No. {callNumbers.hospitality}
          </div>
          <h1
            style={{
              fontFamily: font.display,
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: "44px",
              color: color.cream,
              margin: "14px 0 16px",
            }}
          >
            Come Sit With Us
          </h1>
          <p
            style={{
              fontFamily: font.body,
              fontSize: "15px",
              lineHeight: 1.8,
              color: color.textMuted,
              maxWidth: "460px",
              margin: "0 auto",
            }}
          >
            Reserve a table, ask about the shelf, or just let us know you're coming.
            We'll hold the corner seat if we can.
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0 100px" }}>
        <div
          style={{
            ...container,
            display: "grid",
            gridTemplateColumns: "1fr 1.1fr",
            gap: "56px",
          }}
          className="lib-contact-grid"
        >
          {/* Info column */}
          <div>
            <div style={{ marginBottom: "36px" }}>
              <div style={labelStyle}>Address</div>
              <p style={{ fontFamily: font.body, fontSize: "15px", color: color.cream, lineHeight: 1.7, margin: 0 }}>
                14 Bellwether Row, Pretoria, Gauteng, South Africa
              </p>
            </div>
            <div style={{ marginBottom: "36px" }}>
              <div style={labelStyle}>Hours</div>
              <p style={{ fontFamily: font.body, fontSize: "15px", color: color.cream, lineHeight: 1.9, margin: 0 }}>
                Monday – Friday · 7:00 – 18:00<br />
                Saturday · 8:00 – 18:00<br />
                Sunday · 9:00 – 15:00
              </p>
            </div>
            <div style={{ marginBottom: "36px" }}>
              <div style={labelStyle}>Reach Us</div>
              <p style={{ fontFamily: font.body, fontSize: "15px", color: color.cream, lineHeight: 1.7, margin: 0 }}>
                wangamalinda4@gmail.com<br />
                066 494 8899
              </p>
            </div>

            <div
              style={{
                height: "220px",
                borderRadius: "3px",
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=900&auto=format&fit=crop)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>

          {/* Form column */}
          <div
            style={{
              background: color.panel,
              border: `1px solid ${color.panelLine}`,
              borderRadius: "3px",
              padding: "40px",
            }}
          >
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontFamily: font.mono, fontSize: "13px", color: color.accentLight, marginBottom: "12px" }}>
                  Filed.
                </div>
                <h3
                  style={{
                    fontFamily: font.display,
                    fontStyle: "italic",
                    fontWeight: 500,
                    fontSize: "24px",
                    color: color.cream,
                    margin: "0 0 12px",
                  }}
                >
                  Your table is noted
                </h3>
                <p style={{ fontFamily: font.body, fontSize: "14px", color: color.textMuted, margin: 0 }}>
                  We'll confirm by email shortly. See you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>Name</label>
                  <input style={inputStyle} type="text" value={form.name} onChange={update("name")} required />
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>Email</label>
                  <input style={inputStyle} type="email" value={form.email} onChange={update("email")} required />
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>Preferred Date</label>
                  <input style={inputStyle} type="date" value={form.date} onChange={update("date")} />
                </div>
                <div style={{ marginBottom: "28px" }}>
                  <label style={labelStyle}>Message</label>
                  <textarea
                    style={{ ...inputStyle, resize: "vertical", minHeight: "110px" }}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Party size, seating preference, anything we should know."
                  />
                </div>
                <button type="submit" style={{ ...button.primary, border: "none", width: "100%" }}>
                  Send Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 860px) {
          .lib-contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
