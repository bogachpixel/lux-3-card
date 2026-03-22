import React from "react";

const GOLD = "rgba(212, 175, 55, 0.45)";
const GOLD_HOVER = "rgba(212, 175, 55, 0.8)";
const GOLD_TEXT = "rgba(212, 175, 55, 0.6)";
const CREAM = "#e8e0cc";
const CREAM_DIM = "rgba(232, 224, 204, 0.5)";

const cards = [
  {
    number: "01",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="18" rx="1" />
        <rect x="14" y="3" width="7" height="18" rx="1" />
      </svg>
    ),
    title: "Опирается на знания",
    description: "Работает на базе лучших книг по бизнесу, психологии и лидерству",
  },
  {
    number: "02",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21h6" />
        <path d="M12 3C8.5 3 6 5.5 6 9c0 2.4 1.3 4.5 3.3 5.6L10 17h4l.7-2.4C16.7 13.5 18 11.4 18 9c0-3.5-2.5-6-6-6z" />
      </svg>
    ),
    title: "Идеи → действия",
    description: "Превращает мысли в конкретные, понятные шаги к результату",
  },
  {
    number: "03",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    title: "Глубоко и по сути",
    description: "Кратко, точно — каждый ответ направлен на реальный рост",
  },
];

export function DarkLuxe() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0a0a0a; }
        .card {
          border: 1px solid ${GOLD};
          border-radius: 14px;
          padding: 28px 26px 24px;
          background: transparent;
          transition: border-color 0.22s ease, background-color 0.22s ease;
          display: flex;
          flex-direction: column;
          gap: 0;
          cursor: default;
        }
        .card:hover {
          border-color: ${GOLD_HOVER};
          background-color: rgba(212, 175, 55, 0.025);
        }
        .card:hover .icon-box {
          border-color: rgba(212, 175, 55, 0.75);
        }
        .icon-box {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: 1px solid ${GOLD};
          border-radius: 10px;
          color: rgba(212, 175, 55, 0.75);
          flex-shrink: 0;
          transition: border-color 0.22s ease;
        }
        .divider {
          width: 22px;
          height: 1px;
          background: rgba(212, 175, 55, 0.45);
          margin-top: auto;
        }
      `}</style>
      <div
        style={{
          backgroundColor: "#0a0a0a",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px 40px",
          fontFamily: "'Inter', system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "18px",
            maxWidth: "860px",
            width: "100%",
          }}
        >
          {cards.map((card) => (
            <div key={card.number} className="card">
              <span
                style={{
                  color: GOLD_TEXT,
                  fontSize: "10.5px",
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  lineHeight: 1,
                  marginBottom: "18px",
                }}
              >
                {card.number}
              </span>

              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <div className="icon-box">{card.icon}</div>
                <h3
                  style={{
                    color: CREAM,
                    fontSize: "15px",
                    fontWeight: 600,
                    lineHeight: 1.3,
                    letterSpacing: "-0.015em",
                  }}
                >
                  {card.title}
                </h3>
              </div>

              <p
                style={{
                  color: CREAM_DIM,
                  fontSize: "13px",
                  fontWeight: 400,
                  lineHeight: 1.65,
                  marginBottom: "22px",
                }}
              >
                {card.description}
              </p>

              <div className="divider" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
