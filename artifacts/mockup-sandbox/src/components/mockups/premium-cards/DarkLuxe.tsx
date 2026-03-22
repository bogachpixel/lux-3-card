import React from "react";

const cards = [
  {
    number: "01",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
    title: "Опирается на знания",
    description: "Работает на базе лучших книг по бизнесу, психологии и лидерству",
  },
  {
    number: "02",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <circle cx="12" cy="16" r="0.5" fill="currentColor" />
      </svg>
    ),
    title: "Идеи → действия",
    description: "Превращает мысли в конкретные, понятные шаги к результату",
  },
  {
    number: "03",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
      </svg>
    ),
    title: "Глубоко и по сути",
    description: "Кратко, точно — каждый ответ направлен на реальный рост",
  },
  {
    number: "04",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Персональный подход",
    description: "Адаптируется под ваш стиль мышления и цели",
  },
  {
    number: "05",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: "Высокое качество",
    description: "Ответы на уровне лучших экспертов и коучей мирового класса",
  },
  {
    number: "06",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Безопасно и конфиденциально",
    description: "Ваши данные защищены и никогда не передаются третьим лицам",
  },
];

export function DarkLuxe() {
  return (
    <div
      style={{
        backgroundColor: "#0a0a0a",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 32px",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          maxWidth: "900px",
          width: "100%",
        }}
      >
        {cards.map((card) => (
          <Card key={card.number} card={card} />
        ))}
      </div>
    </div>
  );
}

function Card({ card }: { card: typeof cards[0] }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? "rgba(212, 175, 55, 0.75)" : "rgba(212, 175, 55, 0.45)"}`,
        borderRadius: "12px",
        padding: "24px",
        backgroundColor: hovered ? "rgba(212, 175, 55, 0.03)" : "transparent",
        transition: "border-color 0.25s ease, background-color 0.25s ease",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <span
        style={{
          color: "rgba(212, 175, 55, 0.5)",
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "0.08em",
          lineHeight: 1,
        }}
      >
        {card.number}
      </span>

      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "36px",
          height: "36px",
          border: "1px solid rgba(212, 175, 55, 0.45)",
          borderRadius: "8px",
          color: "rgba(212, 175, 55, 0.8)",
          flexShrink: 0,
        }}
      >
        {card.icon}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <h3
          style={{
            margin: 0,
            color: "#e8e0cc",
            fontSize: "15px",
            fontWeight: 600,
            lineHeight: 1.35,
            letterSpacing: "-0.01em",
          }}
        >
          {card.title}
        </h3>

        <p
          style={{
            margin: 0,
            color: "rgba(232, 224, 204, 0.55)",
            fontSize: "13px",
            fontWeight: 400,
            lineHeight: 1.6,
          }}
        >
          {card.description}
        </p>
      </div>

      <div
        style={{
          width: "24px",
          height: "1px",
          backgroundColor: "rgba(212, 175, 55, 0.4)",
          marginTop: "auto",
        }}
      />
    </div>
  );
}
