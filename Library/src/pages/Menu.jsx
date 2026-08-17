import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { color, font, container, eyebrow, callNumbers } from "../theme";

const sections = [
  {
    key: "coffee",
    label: "Espresso & Milk",
    call: "641.33",
    items: [
      { name: "House Espresso", price: "R32", desc: "Double shot, our current single-origin roast." },
      { name: "Flat White", price: "R42", desc: "Espresso, steamed milk, thin microfoam." },
      { name: "Cardamom Latte", price: "R48", desc: "House-steeped cardamom syrup, oat or dairy." },
      { name: "Cortado", price: "R38", desc: "Equal parts espresso and warm milk." },
    ],
  },
  {
    key: "brew",
    label: "Filter & Pour-Over",
    call: "641.34",
    items: [
      { name: "Pour-Over, Rotating Origin", price: "R45", desc: "Ask what's open on the shelf this week." },
      { name: "Cold Brew", price: "R40", desc: "Eighteen-hour steep, served over ice." },
      { name: "Batch Filter", price: "R28", desc: "Drip brewed, refills half price before noon." },
    ],
  },
  {
    key: "tea",
    label: "Loose Leaf Tea",
    call: "641.35",
    items: [
      { name: "Rooibos, Vanilla Bean", price: "R30", desc: "Grown in the Cederberg, steeped six minutes." },
      { name: "Green Tea, Jasmine", price: "R32", desc: "Light and floral, best without milk." },
      { name: "Chai, House Blend", price: "R38", desc: "Steamed with cinnamon, clove, and black pepper." },
    ],
  },
  {
    key: "food",
    label: "Toast & Pastry",
    call: "641.5",
    items: [
      { name: "Fig & Rosemary Toast", price: "R58", desc: "Sourdough, whipped ricotta, fig preserve." },
      { name: "Almond Croissant", price: "R42", desc: "Baked each morning, finished with flaked almond." },
      { name: "Baked Eggs, Sourdough", price: "R72", desc: "Two eggs, chili butter, herbs, toasted sourdough." },
      { name: "Granola Bowl", price: "R55", desc: "House granola, yoghurt, seasonal fruit, honey." },
    ],
  },
];

export default function Menu() {
  const [active, setActive] = useState(sections[0].key);
  const current = sections.find((s) => s.key === active);

  return (
    <div style={{ background: color.bg, minHeight: "100vh" }}>
      <Header current="The Reading List" />

      <section style={{ padding: "80px 0 30px", textAlign: "center" }}>
        <div style={{ ...container }}>
          <div style={{ ...eyebrow, justifyContent: "center", display: "flex" }}>
            Call No. {callNumbers.reading}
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
            The Reading List
          </h1>
          <p
            style={{
              fontFamily: font.body,
              fontSize: "15px",
              lineHeight: 1.8,
              color: color.textMuted,
              maxWidth: "480px",
              margin: "0 auto",
            }}
          >
            Filed by category, like everything else on our shelves. Prices in Rand,
            subject to whatever the roaster sends us this month.
          </p>
        </div>
      </section>

      <section style={{ padding: "24px 0 0" }}>
        <div
          style={{
            ...container,
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {sections.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              style={{
                fontFamily: font.mono,
                fontSize: "12px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: active === s.key ? color.bg : color.creamDim,
                background: active === s.key ? color.accent : "transparent",
                border: `1px solid ${active === s.key ? color.accent : color.panelLine}`,
                borderRadius: "2px",
                padding: "10px 18px",
                cursor: "pointer",
              }}
            >
              {s.call} · {s.label}
            </button>
          ))}
        </div>
      </section>


      <section style={{ padding: "56px 0 100px" }}>
        <div style={{ ...container, maxWidth: "820px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1px",
              background: color.panelLine,
              border: `1px solid ${color.panelLine}`,
            }}
          >
            {current.items.map((item) => (
              <div
                key={item.name}
                style={{
                  background: color.panel,
                  padding: "24px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "24px",
                  alignItems: "baseline",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: font.display,
                      fontWeight: 600,
                      fontSize: "18px",
                      color: color.cream,
                      margin: "0 0 6px",
                    }}
                  >
                    {item.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: font.body,
                      fontSize: "13px",
                      lineHeight: 1.6,
                      color: color.textMuted,
                      margin: 0,
                      maxWidth: "440px",
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
                <div
                  style={{
                    fontFamily: font.mono,
                    fontSize: "15px",
                    color: color.accentLight,
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
