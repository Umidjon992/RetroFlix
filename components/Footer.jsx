import Link from "next/link"
import { CircleHelp, FileText, Film, Gem, Heart, Mail, ShieldCheck } from "lucide-react"
import Logo from "@/components/Logo"
import { GENRES } from "@/lib/genres"

const navigation = [
  { href: "/catalog", label: "Каталог", icon: Film },
  { href: "/favorites", label: "Избранное", icon: Heart },
  { href: "/subscription", label: "Подписки", icon: Gem },
]

const support = [
  { href: "/help", label: "Помощь", icon: CircleHelp },
  { href: "/privacy", label: "Конфиденциальность", icon: ShieldCheck },
  { href: "/terms", label: "Условия использования", icon: FileText },
]

const linkClass = "inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-card/60">
      <div className="film-strip" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Платформа для просмотра классических фильмов, сериалов и мультфильмов. Окунитесь в мир золотого века
              кинематографа.
            </p>
          </div>

          <nav aria-label="Разделы сайта" className="space-y-3">
            <h2 className="font-sans text-sm font-bold uppercase tracking-wider">Навигация</h2>
            <ul className="space-y-2.5">
              {navigation.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Жанры" className="space-y-3">
            <h2 className="font-sans text-sm font-bold uppercase tracking-wider">Жанры</h2>
            <ul className="space-y-2.5">
              {GENRES.map(({ key, title, icon: Icon }) => (
                <li key={key}>
                  <Link href={`/catalog#${key}`} className={linkClass}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Поддержка" className="space-y-3">
            <h2 className="font-sans text-sm font-bold uppercase tracking-wider">Поддержка</h2>
            <ul className="space-y-2.5">
              <li>
                <a href="mailto:support@retroflix.com" className={linkClass}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Техподдержка
                </a>
              </li>
              {support.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} RetroFlix. Все права защищены.</p>
          <p>Сделано для любителей классического кино</p>
        </div>
      </div>
    </footer>
  )
}
