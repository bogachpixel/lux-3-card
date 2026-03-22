import React from "react";

const cards = [
  {
    number: "01",
    title: "Опирается на знания",
    description: "Работает на базе лучших книг по бизнесу, психологии и лидерству",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Идеи → действия",
    description: "Превращает мысли в конкретные, понятные шаги к результату",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Глубоко и по сути",
    description: "Кратко, точно — каждый ответ направлен на реальный рост",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
];

const marqueeItems = [
  "ЗНАНИЯ", "◆", "РОСТ", "◆", "СТРАТЕГИЯ", "◆", "РЕЗУЛЬТАТ", "◆",
  "ЛИДЕРСТВО", "◆", "РАЗВИТИЕ", "◆", "УСПЕХ", "◆", "ЭФФЕКТИВНОСТЬ", "◆",
  "ЗНАНИЯ", "◆", "РОСТ", "◆", "СТРАТЕГИЯ", "◆", "РЕЗУЛЬТАТ", "◆",
  "ЛИДЕРСТВО", "◆", "РАЗВИТИЕ", "◆", "УСПЕХ", "◆", "ЭФФЕКТИВНОСТЬ", "◆",
];

export function DarkLuxe() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #0a0a0a;
          font-family: 'Inter', system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .root {
          background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(180,150,60,0.07) 0%, transparent 70%),
                      radial-gradient(ellipse 60% 40% at 20% 80%, rgba(180,150,60,0.04) 0%, transparent 60%),
                      #0a0a0a;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 40px;
          padding: 48px 32px;
          overflow: hidden;
        }

        /* ── Бегущая линия ── */
        .marquee-wrap {
          width: 100%;
          overflow: hidden;
          border-top: 1px solid rgba(180,150,60,0.18);
          border-bottom: 1px solid rgba(180,150,60,0.18);
          padding: 9px 0;
          position: relative;
        }
        .marquee-wrap::before,
        .marquee-wrap::after {
          content: '';
          position: absolute;
          top: 0; bottom: 0;
          width: 80px;
          z-index: 2;
        }
        .marquee-wrap::before { left: 0; background: linear-gradient(to right, #0a0a0a, transparent); }
        .marquee-wrap::after  { right: 0; background: linear-gradient(to left, #0a0a0a, transparent); }

        .marquee-track {
          display: flex;
          gap: 28px;
          width: max-content;
          animation: marquee 38s linear infinite;
        }
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-item {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.22em;
          color: rgba(196,170,100,0.45);
          white-space: nowrap;
          user-select: none;
        }

        /* ── Сетка карточек ── */
        .grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          max-width: 900px;
          width: 100%;
        }

        /* ── Карточка — матовое стекло ── */
        .card {
          position: relative;
          border-radius: 18px;
          border: 1px solid rgba(212,175,55,0.32);
          background: rgba(255,255,255,0.028);
          backdrop-filter: blur(18px) saturate(140%);
          -webkit-backdrop-filter: blur(18px) saturate(140%);
          padding: 28px 24px 24px;
          display: flex;
          flex-direction: column;
          gap: 0;
          overflow: hidden;
          transition: border-color 0.3s ease, background 0.3s ease, transform 0.3s ease;
          cursor: default;
        }
        .card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 18px;
          background: linear-gradient(135deg, rgba(212,175,55,0.06) 0%, transparent 55%);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .card:hover {
          border-color: rgba(212,175,55,0.68);
          background: rgba(255,255,255,0.045);
          transform: translateY(-2px);
        }
        .card:hover::before { opacity: 1; }
        .card:hover .icon-wrap { border-color: rgba(212,175,55,0.7); background: rgba(212,175,55,0.07); }
        .card:hover .icon-wrap svg { color: rgba(212,175,55,0.95); }

        /* ── Номер ── */
        .num {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.14em;
          color: rgba(212,175,55,0.45);
          line-height: 1;
          margin-bottom: 18px;
        }

        /* ── Строка: иконка + заголовок ── */
        .top-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
        }

        /* ── Блок иконки ── */
        .icon-wrap {
          flex-shrink: 0;
          width: 44px;
          height: 44px;
          border-radius: 12px;
          border: 1px solid rgba(212,175,55,0.38);
          background: rgba(212,175,55,0.04);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.3s ease, background 0.3s ease;
        }
        .icon-wrap svg {
          color: rgba(212,175,55,0.72);
          transition: color 0.3s ease;
        }

        /* ── Заголовок ── */
        .title {
          color: #e8e0cc;
          font-size: 15px;
          font-weight: 600;
          line-height: 1.3;
          letter-spacing: -0.02em;
        }

        /* ── Описание ── */
        .desc {
          color: rgba(232,224,204,0.48);
          font-size: 12.5px;
          font-weight: 400;
          line-height: 1.65;
          margin-bottom: 22px;
        }

        /* ── Золотая черта ── */
        .dash {
          width: 22px;
          height: 1px;
          background: linear-gradient(to right, rgba(212,175,55,0.6), rgba(212,175,55,0.1));
          margin-top: auto;
        }

        /* ── Стекло: внутренний блик сверху ── */
        .card::after {
          content: '';
          position: absolute;
          top: 0; left: 10%; right: 10%;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0.12), transparent);
          pointer-events: none;
        }
      `}</style>

      <div className="root">
        {/* Бегущая линия */}
        <div className="marquee-wrap">
          <div className="marquee-track">
            {marqueeItems.map((item, i) => (
              <span key={i} className="marquee-item">{item}</span>
            ))}
          </div>
        </div>

        {/* Сетка карточек */}
        <div className="grid">
          {cards.map((card) => (
            <div key={card.number} className="card">
              <span className="num">{card.number}</span>
              <div className="top-row">
                <div className="icon-wrap">{card.icon}</div>
                <h3 className="title">{card.title}</h3>
              </div>
              <p className="desc">{card.description}</p>
              <div className="dash" />
            </div>
          ))}
        </div>

        {/* Бегущая линия снизу */}
        <div className="marquee-wrap" style={{ transform: "scaleX(-1)" }}>
          <div className="marquee-track">
            {marqueeItems.map((item, i) => (
              <span key={i} className="marquee-item">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
