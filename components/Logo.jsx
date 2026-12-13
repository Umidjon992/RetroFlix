// Логотип RetroFlix: ретро-телевизор с антеннами и кнопкой «play» на экране.

export function LogoMark({ className = "h-9 w-9", title }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      {/* Антенны */}
      <path d="M17 4.5 24 13l7-8.5" stroke="hsl(var(--accent))" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="17" cy="4.5" r="2.1" fill="hsl(var(--accent))" />
      <circle cx="31" cy="4.5" r="2.1" fill="hsl(var(--accent))" />
      {/* Корпус */}
      <rect x="3" y="12" width="42" height="30" rx="8" fill="hsl(var(--primary))" />
      {/* Экран */}
      <rect x="8" y="17" width="25" height="20" rx="5" fill="#16110d" />
      <path d="M17.5 22.2v9.6a1 1 0 0 0 1.5.86l8.2-4.8a1 1 0 0 0 0-1.72L19 21.34a1 1 0 0 0-1.5.86Z" fill="#fbf3e2" />
      {/* Ручки */}
      <circle cx="39" cy="22" r="2.4" fill="hsl(var(--accent))" />
      <circle cx="39" cy="29.5" r="2.4" fill="#16110d" fillOpacity="0.55" />
      <path d="M36.8 35.5h4.4" stroke="#16110d" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
      {/* Ножки */}
      <path d="M13 42v3M35 42v3" stroke="hsl(var(--accent))" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

export default function Logo({ className = "", markClassName = "h-9 w-9", textClassName = "text-2xl" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={markClassName} />
      <span className={`font-display leading-none tracking-wide ${textClassName}`}>
        Retro<span className="text-primary">Flix</span>
      </span>
    </span>
  )
}
