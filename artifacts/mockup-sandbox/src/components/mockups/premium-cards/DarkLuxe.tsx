import React from "react";

const cards = [
  {
    number: "01",
    title: "Опирается на знания",
    description: "Работает на базе лучших книг по бизнесу, психологии и лидерству",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Персональный подход",
    description: "Адаптируется под ваш стиль мышления и личные цели",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Высокое качество",
    description: "Ответы на уровне лучших экспертов и коучей мирового класса",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Разбор вашей ситуации",
    description: "Точный анализ — каждая рекомендация под ваш конкретный запрос",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

export function DarkLuxe() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .root {
          font-family: 'Inter', system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 36px;
          background:
            radial-gradient(ellipse 70% 55% at 15% 20%, rgba(210,185,120,0.28) 0%, transparent 65%),
            radial-gradient(ellipse 60% 50% at 85% 80%, rgba(200,170,100,0.2) 0%, transparent 60%),
            radial-gradient(ellipse 80% 70% at 50% 50%, rgba(235,215,170,0.15) 0%, transparent 80%),
            #f0e6d2;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          max-width: 900px;
          width: 100%;
        }

        .card {
          position: relative;
          border-radius: 16px;
          border: 1px solid rgba(190,155,80,0.28);
          background: rgba(255,252,245,0.55);
          backdrop-filter: blur(20px) saturate(150%);
          -webkit-backdrop-filter: blur(20px) saturate(150%);
          padding: 20px 20px 22px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          cursor: pointer;
          transition:
            border-color 0.28s ease,
            background 0.28s ease,
            box-shadow 0.28s ease,
            transform 0.28s ease;
          overflow: hidden;
        }

        /* single top gloss line */
        .card::after {
          content: '';
          position: absolute;
          top: 0; left: 12%; right: 12%;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0.75), transparent);
          pointer-events: none;
        }

        .card:hover {
          border-color: rgba(190,155,80,0.55);
          background: rgba(235,210,155,0.35);
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(160,120,40,0.08);
        }

        .card:hover .icon-circle {
          border-color: rgba(180,145,65,0.65);
          background: rgba(210,175,90,0.14);
        }

        /* top row: icon + title */
        .top-row {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .icon-circle {
          flex-shrink: 0;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          border: 1px solid rgba(180,145,65,0.38);
          background: rgba(210,175,90,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(155,120,50,0.85);
          transition: border-color 0.28s ease, background 0.28s ease;
        }

        .title {
          color: rgba(60,45,20,0.88);
          font-size: 14px;
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: -0.01em;
        }

        .desc {
          color: rgba(80,60,25,0.52);
          font-size: 12.5px;
          font-weight: 400;
          line-height: 1.65;
          padding-left: 2px;
        }

        .num {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.1em;
          color: rgba(170,135,65,0.5);
          line-height: 1;
          margin-bottom: -4px;
        }
      `}</style>

      <div className="root">
        <div className="grid">
          {cards.map((card) => (
            <div key={card.number} className="card">
              <span className="num">{card.number}</span>
              <div className="top-row">
                <div className="icon-circle">{card.icon}</div>
                <h3 className="title">{card.title}</h3>
              </div>
              <p className="desc">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
