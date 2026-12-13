"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { Film, Gem, Heart, Moon, Sun } from "lucide-react"
import Logo from "@/components/Logo"
import { useFavorites, useHydrated, usePlan } from "@/lib/store"

const PLAN_LABELS = { medium: "Medium", pro: "Pro", ultra: "Ultra" }

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const hydrated = useHydrated()
  const isDark = !hydrated || resolvedTheme !== "light"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Включить светлую тему" : "Включить тёмную тему"}
      title={isDark ? "Светлая тема" : "Тёмная тема"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-200 hover:border-accent hover:text-accent active:scale-95"
    >
      {isDark ? <Sun className="h-[18px] w-[18px]" aria-hidden="true" /> : <Moon className="h-[18px] w-[18px]" aria-hidden="true" />}
    </button>
  )
}

export default function SiteHeader() {
  const pathname = usePathname()
  const hydrated = useHydrated()
  const { favorites } = useFavorites()
  const { plan } = usePlan()

  const links = [
    { href: "/catalog", label: "Каталог", icon: Film },
    {
      href: "/favorites",
      label: "Избранное",
      icon: Heart,
      badge: hydrated && favorites.length > 0 ? String(favorites.length) : null,
    },
    {
      href: "/subscription",
      label: "Подписка",
      icon: Gem,
      badge: hydrated ? PLAN_LABELS[plan] || null : null,
    },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        <Link href="/catalog" aria-label="RetroFlix — в каталог" className="shrink-0 rounded-lg">
          <Logo markClassName="h-9 w-9" textClassName="hidden text-2xl min-[420px]:inline" />
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Основная навигация" className="flex items-center gap-1">
            {links.map(({ href, label, icon: Icon, badge }) => {
              const active = pathname === href || pathname?.startsWith(`${href}/`)
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  aria-label={badge ? `${label} (${badge})` : label}
                  className={`relative flex h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors duration-200 ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  <span className="hidden md:inline">{label}</span>
                  {badge && (
                    <span
                      aria-hidden="true"
                      className={`absolute -right-1 -top-1 rounded-full px-1.5 py-px text-[10px] font-bold leading-4 md:static md:py-0.5 ${
                        active ? "bg-primary-foreground text-primary" : "bg-accent text-accent-foreground"
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
