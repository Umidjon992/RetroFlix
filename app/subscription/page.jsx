"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Check, CircleCheck, CircleX, Crown, Gem, Info, KeyRound, Plus, Popcorn, Rocket, Star, X } from "lucide-react"
import Footer from "@/components/Footer"
import SiteHeader from "@/components/SiteHeader"
import { KEYS, useFlag, useHydrated, usePlan, useStoredValue, writeStored } from "@/lib/store"

// Промокоды подписок
const subscriptionCodes = {
  BASIC2025: "basic",
  MEDIUM2025: "medium",
  PRO2025: "pro",
}

// Секретные промокоды-пасхалки
const secretCodes = {
  MEAT: "secret",
  AMERICA: "secret",
  YAGOOD: "secret",
  NIGHT: "secret",
  GOODNIGHT: "secret",
  TOMANDJERR: "secret",
  "TOM AND JERR": "secret",
  "START DOING IT": "clicker",
  "I AM ABSALUTE": "rainbow",
}

// Доступны только после входа администратора
const adminCodes = {
  ULTRA2025: "ultra",
  ADMIN2025: "ultra",
}

const ADMIN_PASSWORD = "ultra2025"

const subscriptionPlans = {
  basic: {
    name: "Basic",
    price: "Бесплатно",
    features: ["Просмотр трейлеров", "Добавление в избранное", "Базовый каталог"],
    icon: Popcorn,
  },
  medium: {
    name: "Medium",
    price: "299 ₽/мес",
    features: ["Все функции Basic", "Просмотр фильмов", "HD качество", "Без рекламы"],
    icon: Star,
  },
  pro: {
    name: "Pro",
    price: "499 ₽/мес",
    features: ["Все функции Medium", "4K качество", "Эксклюзивный контент", "Скачивание фильмов"],
    icon: Crown,
  },
  ultra: {
    name: "Ultra",
    price: "999 ₽/мес",
    features: [
      "Все функции Pro",
      "8K качество",
      "VIP поддержка",
      "Доступ к будущим релизам",
      "Подарки от RetroFlix",
      "Приоритетная поддержка",
    ],
    icon: Rocket,
  },
}

const MESSAGE_STYLES = {
  success: { icon: CircleCheck, className: "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  error: { icon: CircleX, className: "border-destructive/40 bg-destructive/10 text-destructive" },
  info: { icon: Info, className: "border-accent/40 bg-accent/10 text-accent" },
}

function CodeChip({ code, hint, onPick }) {
  return (
    <div>
      <button
        type="button"
        onClick={() => onPick(code)}
        title="Подставить промокод в поле"
        className="w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
      >
        {code}
      </button>
      <p className="mt-1 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  )
}

export default function SubscriptionPage() {
  const hydrated = useHydrated()
  const { plan: currentPlan, setPlan } = usePlan()
  const isAdmin = useFlag(KEYS.admin)
  const isRainbow = useFlag(KEYS.rainbow)
  const showClicker = useFlag(KEYS.clicker)
  const clickCount = Number.parseInt(useStoredValue(KEYS.clickCount, "0"), 10) || 0

  const [promoCode, setPromoCode] = useState("")
  const [message, setMessage] = useState(null)
  const [showAdminModal, setShowAdminModal] = useState(false)
  const [adminPassword, setAdminPassword] = useState("")
  const [adminError, setAdminError] = useState("")
  const [showSecretModal, setShowSecretModal] = useState(false)
  const messageTimeoutRef = useRef(null)

  useEffect(() => () => clearTimeout(messageTimeoutRef.current), [])

  // Закрытие модальных окон по Escape
  useEffect(() => {
    if (!showAdminModal && !showSecretModal) return
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowAdminModal(false)
        setShowSecretModal(false)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [showAdminModal, showSecretModal])

  const showMessage = useCallback((type, text) => {
    setMessage({ type, text })
    clearTimeout(messageTimeoutRef.current)
    messageTimeoutRef.current = setTimeout(() => setMessage(null), 4000)
  }, [])

  const activateCode = useCallback(() => {
    const code = promoCode.trim().toUpperCase()

    if (!code) {
      showMessage("error", "Введите промокод.")
      return
    }

    const plan = subscriptionCodes[code] || (isAdmin ? adminCodes[code] : undefined)
    if (plan) {
      setPlan(plan)
      setPromoCode("")
      showMessage("success", `Подписка ${subscriptionPlans[plan].name} успешно активирована!`)
      return
    }

    const secret = secretCodes[code]
    if (secret === "secret") {
      setShowSecretModal(true)
      setPromoCode("")
      return
    }
    if (secret === "clicker") {
      writeStored(KEYS.clicker, "true")
      setPromoCode("")
      showMessage("info", "Кликер активирован!")
      return
    }
    if (secret === "rainbow") {
      writeStored(KEYS.rainbow, "true")
      setPromoCode("")
      showMessage("info", "Радужный режим активирован!")
      return
    }

    showMessage("error", "Неверный промокод. Попробуйте ещё раз.")
  }, [promoCode, isAdmin, setPlan, showMessage])

  const submitAdmin = useCallback(
    (e) => {
      e.preventDefault()
      if (adminPassword.trim().toLowerCase() === ADMIN_PASSWORD) {
        writeStored(KEYS.admin, "true")
        setShowAdminModal(false)
        setAdminPassword("")
        setAdminError("")
        showMessage("info", "Режим администратора включён.")
      } else {
        setAdminError("Неверный пароль администратора.")
      }
    },
    [adminPassword, showMessage],
  )

  const pickCode = useCallback((code) => setPromoCode(code), [])

  const showUltra = isAdmin || currentPlan === "ultra"
  const visiblePlans = Object.entries(subscriptionPlans).filter(([key]) => key !== "ultra" || showUltra)
  const current = subscriptionPlans[currentPlan] || subscriptionPlans.basic
  const CurrentIcon = current.icon
  const MessageIcon = message ? MESSAGE_STYLES[message.type].icon : null

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="inline-flex items-center gap-3 text-3xl sm:text-4xl">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Gem className="h-6 w-6" aria-hidden="true" />
            </span>
            Подписки
            {isAdmin && (
              <span className="rounded-full bg-primary px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-primary-foreground">
                Admin
              </span>
            )}
          </h1>
          <p className="mt-2 text-muted-foreground">Выберите подходящий план для просмотра</p>
        </div>

        {/* Текущая подписка */}
        <div
          className="mb-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-primary/50 bg-primary/10 p-5 sm:flex-row sm:p-6"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
              <CurrentIcon className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Текущая подписка</p>
              <p className="font-display text-3xl">{hydrated ? current.name : "…"}</p>
            </div>
          </div>
          <p className="text-lg font-bold text-primary">{hydrated ? current.price : ""}</p>
        </div>

        {/* Тарифы */}
        <div className={`mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 ${showUltra ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {visiblePlans.map(([key, plan]) => {
            const Icon = plan.icon
            const active = hydrated && currentPlan === key
            return (
              <article
                key={key}
                aria-labelledby={`plan-${key}-title`}
                className={`relative flex flex-col rounded-2xl border bg-card p-6 transition-all duration-300 ${
                  active ? "border-primary shadow-xl shadow-primary/15" : "border-border hover:border-primary/50"
                }`}
              >
                {active && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Активна
                  </span>
                )}
                <span
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${
                    key === "ultra" ? "bg-accent text-accent-foreground" : "bg-primary/15 text-primary"
                  }`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 id={`plan-${key}-title`} className="text-2xl">
                  {plan.name}
                </h2>
                <p className="mt-1 text-xl font-bold text-primary">{plan.price}</p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        {/* Промокод */}
        <section aria-labelledby="promo-title" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h2 id="promo-title" className="mb-4 text-2xl">
            Активировать промокод
          </h2>

          <form
            className="flex flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault()
              activateCode()
            }}
          >
            <label htmlFor="promo-code" className="sr-only">
              Промокод
            </label>
            <input
              id="promo-code"
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value.toUpperCase().replace(/[^A-Z0-9\s]/g, ""))}
              placeholder="Введите промокод"
              maxLength={20}
              autoComplete="off"
              className="h-12 flex-1 rounded-full border border-border bg-background px-5 font-mono text-sm tracking-wider placeholder:font-sans placeholder:tracking-normal placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              type="submit"
              disabled={!promoCode.trim()}
              className="h-12 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-200 hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:hover:scale-100"
            >
              Активировать
            </button>
          </form>

          <div className="mt-4 min-h-[3rem]" role="status" aria-live="polite">
            {message && (
              <p
                className={`animate-fade-in flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold ${MESSAGE_STYLES[message.type].className}`}
              >
                <MessageIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {message.text}
              </p>
            )}
          </div>

          <div className="rounded-xl bg-muted/60 p-4">
            <h3 className="mb-3 font-sans text-sm font-bold">{isAdmin ? "Доступные промокоды" : "Тестовые промокоды"}</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {Object.entries(subscriptionCodes).map(([code, planKey]) => (
                <CodeChip key={code} code={code} hint={`Подписка ${subscriptionPlans[planKey].name}`} onPick={pickCode} />
              ))}
              {isAdmin &&
                Object.entries(adminCodes).map(([code, planKey]) => (
                  <CodeChip
                    key={code}
                    code={code}
                    hint={`Подписка ${subscriptionPlans[planKey].name} (VIP)`}
                    onPick={pickCode}
                  />
                ))}
              {isAdmin && <CodeChip code="I AM ABSALUTE" hint="Радужный режим" onPick={pickCode} />}
              {isAdmin && <CodeChip code="START DOING IT" hint="Кликер" onPick={pickCode} />}
            </div>
          </div>
        </section>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {!isAdmin ? (
            <button
              type="button"
              onClick={() => setShowAdminModal(true)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold text-muted-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              Администратор
            </button>
          ) : (
            <button
              type="button"
              onClick={() => writeStored(KEYS.admin, null)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              Выйти из режима администратора
            </button>
          )}
          {isRainbow && (
            <button
              type="button"
              onClick={() => writeStored(KEYS.rainbow, null)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Выключить радужный режим
            </button>
          )}
          {showClicker && (
            <button
              type="button"
              onClick={() => writeStored(KEYS.clicker, null)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Убрать кликер
            </button>
          )}
        </div>
      </main>

      <Footer />

      {/* Пасхалка: кликер */}
      {showClicker && (
        <div className="fixed bottom-5 left-5 z-30 flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-4 pr-1.5 shadow-xl">
          <span className="min-w-[2ch] text-center text-sm font-bold tabular-nums" aria-live="polite">
            {clickCount}
          </span>
          <button
            type="button"
            onClick={() => writeStored(KEYS.clickCount, String(clickCount + 1))}
            aria-label="Кликер: прибавить один"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-150 hover:scale-110 active:scale-90"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Вход администратора */}
      {showAdminModal && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAdminModal(false)
          }}
        >
          <form
            onSubmit={submitAdmin}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-title"
            className="animate-slide-up w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
          >
            <h2 id="admin-title" className="mb-4 flex items-center gap-2 text-2xl">
              <KeyRound className="h-5 w-5 text-accent" aria-hidden="true" />
              Пароль администратора
            </h2>
            <input
              type="password"
              value={adminPassword}
              onChange={(e) => {
                setAdminPassword(e.target.value)
                setAdminError("")
              }}
              placeholder="Введите пароль"
              aria-label="Пароль администратора"
              aria-invalid={Boolean(adminError)}
              autoFocus
              className="h-12 w-full rounded-full border border-border bg-background px-5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <p className="mt-2 min-h-[1.25rem] text-sm text-destructive" role="alert">
              {adminError}
            </p>
            <div className="mt-3 flex gap-3">
              <button
                type="submit"
                className="h-11 flex-1 rounded-full bg-primary text-sm font-bold text-primary-foreground transition-transform duration-200 hover:scale-[1.02] active:scale-95"
              >
                Подтвердить
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAdminModal(false)
                  setAdminPassword("")
                  setAdminError("")
                }}
                className="h-11 flex-1 rounded-full border border-border text-sm font-bold transition-colors hover:bg-muted"
              >
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Пасхалка: секретное изображение */}
      {showSecretModal && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSecretModal(false)
          }}
        >
          <div role="dialog" aria-modal="true" aria-label="Секретное изображение" className="relative w-full max-w-4xl">
            <button
              type="button"
              onClick={() => setShowSecretModal(false)}
              aria-label="Закрыть"
              autoFocus
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
              <img
                src="/secret-easter-egg.png"
                alt="Секретное изображение"
                className="max-h-[80vh] w-full object-contain"
                onError={(e) => {
                  // Подменяем картинку только один раз, чтобы не зациклиться
                  if (!e.currentTarget.dataset.fallback) {
                    e.currentTarget.dataset.fallback = "true"
                    e.currentTarget.src = "/hidden-easter-egg.png"
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
