"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Link from "next/link"
import LoadingSpinner from "@/components/LoadingSpinner"

const subscriptionCodes = {
  BASIC2025: "basic",
  MEDIUM2025: "medium",
  PRO2025: "pro",
}

const secretCodes = {
  "1488MEAT": "secret",
  AMERICA: "secret",
  YAGOOD: "secret",
  NIGHT: "secret",
  GOODNIGHT: "secret",
  TOMANDJERR: "secret",
  "TOM AND JERR": "secret",
  "START DOING IT": "clicker",
  "I AM ABSALUTE": "rainbow",
}

const adminCodes = {
  ULTRA2025: "ultra",
  ADMIN1488: "ultra",
}

const subscriptionPlans = {
  basic: {
    name: "Basic",
    price: "Бесплатно",
    features: ["Просмотр трейлеров", "Добавление в избранное", "Базовый каталог"],
    icon: "🆓",
    color: "from-gray-500 to-gray-600",
  },
  medium: {
    name: "Medium",
    price: "299₽/мес",
    features: ["Все функции Basic", "Просмотр фильмов", "HD качество", "Без рекламы"],
    icon: "⭐",
    color: "from-blue-500 to-blue-600",
  },
  pro: {
    name: "Pro",
    price: "499₽/мес",
    features: ["Все функции Medium", "4K качество", "Эксклюзивный контент", "Скачивание фильмов"],
    icon: "👑",
    color: "from-purple-500 to-purple-600",
  },
  ultra: {
    name: "Ultra",
    price: "999₽/мес",
    features: [
      "Все функции Pro",
      "8K качество",
      "VIP поддержка",
      "Доступ к будущим релизам",
      "Подарки от RetroFlix",
      "Приоритетная поддержка",
    ],
    icon: "🚀",
    color: "from-yellow-400 to-yellow-600",
  },
}

export default function SubscriptionPage() {
  const [currentPlan, setCurrentPlan] = useState("basic")
  const [promoCode, setPromoCode] = useState("")
  const [message, setMessage] = useState("")
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [showAdminModal, setShowAdminModal] = useState(false)
  const [adminCode, setAdminCode] = useState("")
  const [showSecretModal, setShowSecretModal] = useState(false)
  const [showClicker, setShowClicker] = useState(false)
  const [clickCount, setClickCount] = useState(0)
  const [isRainbow, setIsRainbow] = useState(false)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false)
  const [showUltraPlan, setShowUltraPlan] = useState(false)
  const messageTimeoutRef = useRef(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      if (messageTimeoutRef.current) {
        clearTimeout(messageTimeoutRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        // Симуляция загрузки подписок
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const [savedTheme, savedPlan, savedClicker, savedRainbow, savedClickCount, savedAdmin] = await Promise.all([
          new Promise((resolve) => {
            try {
              const theme = localStorage.getItem("retroflixTheme")
              resolve(theme || "dark")
            } catch {
              resolve("dark")
            }
          }),
          new Promise((resolve) => {
            try {
              const plan = localStorage.getItem("retroflixPlan")
              resolve(plan || "basic")
            } catch {
              resolve("basic")
            }
          }),
          new Promise((resolve) => {
            try {
              const clicker = localStorage.getItem("retroflixClicker")
              resolve(clicker === "true")
            } catch {
              resolve(false)
            }
          }),
          new Promise((resolve) => {
            try {
              const rainbow = localStorage.getItem("retroflixRainbow")
              resolve(rainbow === "true")
            } catch {
              resolve(false)
            }
          }),
          new Promise((resolve) => {
            try {
              const count = localStorage.getItem("retroflixClickCount")
              resolve(Number.parseInt(count) || 0)
            } catch {
              resolve(0)
            }
          }),
          new Promise((resolve) => {
            try {
              const admin = localStorage.getItem("retroflixAdmin")
              resolve(admin === "true")
            } catch {
              resolve(false)
            }
          }),
        ])

        if (mountedRef.current) {
          setIsDarkTheme(savedTheme === "dark")
          setCurrentPlan(savedPlan)
          setShowClicker(savedClicker)
          setIsRainbow(savedRainbow)
          setClickCount(savedClickCount)
          setIsAdminAuthenticated(savedAdmin)
          setShowUltraPlan(savedAdmin || savedPlan === "ultra")
        }
      } catch (error) {
        console.error("Error loading settings:", error)
      } finally {
        if (mountedRef.current) {
          setIsLoading(false)
        }
      }
    }

    loadInitialData()
  }, [])

  const showMessage = useCallback((msg) => {
    if (!mountedRef.current) return

    setMessage(msg)

    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current)
    }

    messageTimeoutRef.current = setTimeout(() => {
      if (mountedRef.current) {
        setMessage("")
      }
    }, 3000)
  }, [])

  const activateCode = useCallback(() => {
    const trimmedCode = promoCode.trim().toUpperCase()

    if (!trimmedCode) {
      showMessage("❌ Введите промокод.")
      return
    }

    // Проверяем обычные коды подписок
    const plan = subscriptionCodes[trimmedCode]
    if (plan && subscriptionPlans[plan]) {
      try {
        setCurrentPlan(plan)
        localStorage.setItem("retroflixPlan", plan)
        showMessage(`✅ Подписка ${subscriptionPlans[plan].name} успешно активирована!`)
        setPromoCode("")
      } catch (error) {
        console.error("Error saving plan:", error)
        showMessage("❌ Ошибка при сохранении подписки.")
      }
      return
    }

    // Проверяем админ коды (только если админ авторизован)
    if (isAdminAuthenticated) {
      const adminPlan = adminCodes[trimmedCode]
      if (adminPlan && subscriptionPlans[adminPlan]) {
        try {
          setCurrentPlan(adminPlan)
          localStorage.setItem("retroflixPlan", adminPlan)
          showMessage(`🚀 Подписка ${subscriptionPlans[adminPlan].name} успешно активирована!`)
          setPromoCode("")
        } catch (error) {
          console.error("Error saving admin plan:", error)
          showMessage("❌ Ошибка при сохранении подписки.")
        }
        return
      }
    }

    // Проверяем секретные коды
    const secretType = secretCodes[trimmedCode]
    if (secretType) {
      if (secretType === "secret") {
        setShowSecretModal(true)
        setPromoCode("")
      } else if (secretType === "clicker") {
        setShowClicker(true)
        localStorage.setItem("retroflixClicker", "true")
        showMessage("🎮 Кликер активирован!")
        setPromoCode("")
      } else if (secretType === "rainbow") {
        setIsRainbow(true)
        localStorage.setItem("retroflixRainbow", "true")
        showMessage("🌈 Радужный режим активирован!")
        setPromoCode("")
      }
      return
    }

    showMessage("❌ Неверный промокод. Попробуйте еще раз.")
  }, [promoCode, showMessage, isAdminAuthenticated])

  const handleAdminSubmit = useCallback(() => {
    if (adminCode.trim().toLowerCase() === "ultra1488") {
      setIsAdminAuthenticated(true)
      setShowUltraPlan(true)
      localStorage.setItem("retroflixAdmin", "true")
      showMessage("🔓 Админ-панель активирована!")
      setShowAdminModal(false)
      setAdminCode("")
    } else {
      showMessage("❌ Неверный пароль администратора.")
    }
  }, [adminCode, showMessage])

  const handleKeyPress = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault()
        activateCode()
      }
    },
    [activateCode],
  )

  const handlePromoCodeChange = useCallback((e) => {
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9\s]/g, "")
    setPromoCode(value)
  }, [])

  const copyPromoCode = useCallback(
    (code) => {
      setPromoCode(code)
      showMessage(`📋 Промокод ${code} скопирован`)
    },
    [showMessage],
  )

  const handleClickerClick = useCallback(() => {
    const newCount = clickCount + 1
    setClickCount(newCount)
    localStorage.setItem("retroflixClickCount", newCount.toString())
  }, [clickCount])

  if (isLoading) {
    return <LoadingSpinner type="subscription" isDarkTheme={isDarkTheme} message="Загрузка подписок" />
  }

  const containerClass = isRainbow
    ? "min-h-screen bg-gradient-to-br from-red-400 via-yellow-400 via-green-400 via-blue-400 to-purple-400 animate-pulse"
    : `min-h-screen transition-colors duration-300 ${isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`

  // Определяем какие планы показывать
  const visiblePlans = showUltraPlan
    ? subscriptionPlans
    : Object.fromEntries(Object.entries(subscriptionPlans).filter(([key]) => key !== "ultra"))

  return (
    <div className={containerClass}>
      {/* Кликер в правом верхнем углу */}
      {showClicker && (
        <div className="fixed top-4 right-16 sm:right-20 z-30 flex items-center gap-2">
          <div
            className={`px-3 py-1 rounded-full text-sm font-bold shadow-lg ${
              isDarkTheme && !isRainbow ? "bg-gray-800 text-white" : "bg-white text-gray-900"
            }`}
          >
            {clickCount}
          </div>
          <button
            onClick={handleClickerClick}
            className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-400 hover:to-blue-400 text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center text-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            aria-label="Кликер"
            type="button"
          >
            +
          </button>
        </div>
      )}

      <header
        className={`p-4 sm:p-5 text-center sticky top-0 z-10 transition-colors duration-300 shadow-lg ${
          isRainbow
            ? "bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500"
            : isDarkTheme
              ? "bg-black text-gray-100"
              : "bg-white text-gray-900"
        }`}
      >
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 text-lg sm:text-xl lg:text-2xl font-bold tracking-wider hover:text-red-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-lg px-2 py-1"
        >
          <span className="text-xl sm:text-2xl" aria-hidden="true">
            ←
          </span>
          <span>RetroFlix</span>
        </Link>
      </header>

      <main className="p-4 sm:p-5 lg:p-6 max-w-7xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 flex items-center justify-center gap-2">
            <span className="text-2xl sm:text-3xl" aria-hidden="true">
              💎
            </span>
            <span>Подписки</span>
            {isAdminAuthenticated && (
              <span className="text-lg bg-red-500 text-white px-2 py-1 rounded-full text-sm">ADMIN</span>
            )}
          </h1>
          <p
            className={`text-sm sm:text-base ${
              isDarkTheme && !isRainbow ? "text-gray-400" : isRainbow ? "text-white" : "text-gray-600"
            }`}
          >
            Выберите подходящий план для просмотра
          </p>
        </div>

        <div
          className={`mb-6 sm:mb-8 p-4 sm:p-6 rounded-lg sm:rounded-xl border-2 border-red-500 text-center ${
            isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-red-500/10" : "bg-red-50"
          }`}
          role="status"
          aria-live="polite"
        >
          <h2 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Текущая подписка</h2>
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <span className="text-2xl sm:text-3xl" aria-hidden="true">
              {subscriptionPlans[currentPlan]?.icon || "🆓"}
            </span>
            <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-red-500">
              {subscriptionPlans[currentPlan]?.name || "Basic"}
            </span>
          </div>
          <p
            className={`text-sm sm:text-base mt-2 ${
              isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white" : "text-gray-600"
            }`}
          >
            {subscriptionPlans[currentPlan]?.price || "Бесплатно"}
          </p>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${showUltraPlan ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-4 sm:gap-6 mb-6 sm:mb-8`}
        >
          {Object.entries(visiblePlans).map(([key, plan]) => (
            <div
              key={key}
              className={`p-4 sm:p-6 rounded-lg sm:rounded-xl border-2 transition-all duration-300 ${
                currentPlan === key
                  ? "border-red-500 bg-red-500/10 scale-105"
                  : isRainbow
                    ? "border-white/50 bg-white/10 backdrop-blur-sm hover:bg-white/20"
                    : isDarkTheme
                      ? "border-gray-600 bg-gray-800 hover:border-gray-500"
                      : "border-gray-300 bg-white hover:border-gray-400 shadow-md"
              } ${key === "ultra" ? "ring-2 ring-yellow-400 ring-opacity-50" : ""}`}
              role="article"
              aria-labelledby={`plan-${key}-title`}
            >
              <div className="text-center mb-4">
                <div
                  className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center text-white text-xl sm:text-2xl shadow-lg ${key === "ultra" ? "animate-pulse" : ""}`}
                  aria-hidden="true"
                >
                  {plan.icon}
                </div>
                <h3 id={`plan-${key}-title`} className="text-lg sm:text-xl font-bold mb-1">
                  {plan.name}
                  {key === "ultra" && <span className="text-xs bg-yellow-500 text-black px-1 rounded ml-1">VIP</span>}
                </h3>
                <p className="text-xl sm:text-2xl font-bold text-red-500 mb-2">{plan.price}</p>
                {currentPlan === key && (
                  <div className="inline-flex items-center gap-1 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                    <span aria-hidden="true">✓</span>
                    <span>Активна</span>
                  </div>
                )}
              </div>

              <ul className="space-y-2 sm:space-y-3" role="list">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm sm:text-base">
                    <span className="text-green-500 mt-0.5 flex-shrink-0" aria-hidden="true">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className={`p-4 sm:p-6 rounded-lg sm:rounded-xl transition-colors duration-300 mb-6 ${
            isRainbow
              ? "bg-white/20 backdrop-blur-sm border border-white/30"
              : isDarkTheme
                ? "bg-gray-800"
                : "bg-white border border-gray-300 shadow-md"
          }`}
        >
          <h2 className="text-lg sm:text-xl font-bold mb-4 text-center sm:text-left">Активировать промокод</h2>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
            <div className="flex-1">
              <label htmlFor="promo-code" className="sr-only">
                Промокод
              </label>
              <input
                id="promo-code"
                type="text"
                value={promoCode}
                onChange={handlePromoCodeChange}
                onKeyPress={handleKeyPress}
                placeholder="Введите промокод"
                maxLength={20}
                className={`w-full px-4 py-3 sm:py-2 rounded-lg border text-sm sm:text-base transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 ${
                  isRainbow
                    ? "bg-white/20 border-white/30 text-white placeholder-white/70 backdrop-blur-sm"
                    : isDarkTheme
                      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                }`}
                aria-describedby="promo-code-help"
              />
              <div id="promo-code-help" className="sr-only">
                Введите промокод для активации подписки
              </div>
            </div>
            <button
              onClick={activateCode}
              disabled={!promoCode.trim()}
              className={`px-6 py-3 sm:py-2 rounded-lg transition-colors duration-300 font-medium text-sm sm:text-base whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 ${
                !promoCode.trim()
                  ? "bg-gray-400 cursor-not-allowed text-gray-200"
                  : "bg-red-600 hover:bg-red-500 text-white shadow-lg"
              }`}
              type="button"
            >
              Активировать
            </button>
          </div>

          {message && (
            <div
              className={`text-center font-bold mb-4 p-3 rounded-lg transition-all duration-300 ${
                message.includes("✅") || message.includes("🚀")
                  ? "text-green-600 bg-green-100 dark:bg-green-900/30"
                  : message.includes("📋") || message.includes("🔓")
                    ? "text-blue-600 bg-blue-100 dark:bg-blue-900/30"
                    : message.includes("🎮") || message.includes("🌈")
                      ? "text-purple-600 bg-purple-100 dark:bg-purple-900/30"
                      : "text-red-500 bg-red-100 dark:bg-red-900/30"
              }`}
              role="status"
              aria-live="polite"
            >
              {message}
            </div>
          )}

          <div
            className={`p-4 rounded-lg ${
              isRainbow ? "bg-white/10 backdrop-blur-sm" : isDarkTheme ? "bg-blue-500/10" : "bg-blue-50"
            }`}
          >
            <h3 className="font-bold mb-3 text-center sm:text-left text-sm sm:text-base">
              {isAdminAuthenticated ? "Доступные промокоды:" : "Тестовые промокоды:"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm">
              {/* Обычные промокоды */}
              {Object.entries(subscriptionCodes).map(([code, planKey]) => (
                <div key={code} className="text-center sm:text-left">
                  <button
                    onClick={() => copyPromoCode(code)}
                    className={`w-full px-2 py-1 rounded font-mono cursor-pointer hover:bg-opacity-80 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isRainbow
                        ? "bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                        : isDarkTheme
                          ? "bg-gray-600 hover:bg-gray-500"
                          : "bg-gray-200 hover:bg-gray-300"
                    }`}
                    title="Нажмите чтобы скопировать"
                    type="button"
                  >
                    {code}
                  </button>
                  <p
                    className={`mt-1 ${
                      isDarkTheme && !isRainbow ? "text-gray-400" : isRainbow ? "text-white/80" : "text-gray-600"
                    }`}
                  >
                    {subscriptionPlans[planKey]?.name || "Unknown"} подписка
                  </p>
                </div>
              ))}

              {/* Админ промокоды (только для авторизованных админов) */}
              {isAdminAuthenticated &&
                Object.entries(adminCodes).map(([code, planKey]) => (
                  <div key={code} className="text-center sm:text-left">
                    <button
                      onClick={() => copyPromoCode(code)}
                      className={`w-full px-2 py-1 rounded font-mono cursor-pointer hover:bg-opacity-80 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 border border-yellow-400 ${
                        isRainbow
                          ? "bg-yellow-400/20 hover:bg-yellow-400/30 backdrop-blur-sm"
                          : isDarkTheme
                            ? "bg-yellow-600/20 hover:bg-yellow-600/30"
                            : "bg-yellow-200 hover:bg-yellow-300"
                      }`}
                      title="Админ промокод - нажмите чтобы скопировать"
                      type="button"
                    >
                      {code}
                    </button>
                    <p
                      className={`mt-1 text-yellow-500 font-bold ${
                        isDarkTheme && !isRainbow
                          ? "text-yellow-400"
                          : isRainbow
                            ? "text-yellow-200"
                            : "text-yellow-600"
                      }`}
                    >
                      {subscriptionPlans[planKey]?.name || "Unknown"} подписка (VIP)
                    </p>
                  </div>
                ))}
            </div>

            {/* Секретные промокоды (только для админов) */}
            {isAdminAuthenticated && (
              <div className="mt-4 pt-4 border-t border-gray-400">
                <h4 className="font-bold mb-2 text-purple-500">Секретные промокоды:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <button
                      onClick={() => copyPromoCode("I AM ABSALUTE")}
                      className="w-full px-2 py-1 rounded font-mono bg-purple-600/20 hover:bg-purple-600/30 border border-purple-400"
                      type="button"
                    >
                      I AM ABSALUTE
                    </button>
                    <p className="mt-1 text-purple-400">Радужный режим</p>
                  </div>
                  <div>
                    <button
                      onClick={() => copyPromoCode("START DOING IT")}
                      className="w-full px-2 py-1 rounded font-mono bg-green-600/20 hover:bg-green-600/30 border border-green-400"
                      type="button"
                    >
                      START DOING IT
                    </button>
                    <p className="mt-1 text-green-400">Кликер</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Кнопка администратора */}
        {!isAdminAuthenticated && (
          <div className="text-center">
            <button
              onClick={() => setShowAdminModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white rounded-lg font-medium transition-colors duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
              type="button"
            >
              🔐 Администратор
            </button>
          </div>
        )}
      </main>

      {/* Модальное окно администратора */}
      {showAdminModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            className={`w-full max-w-md p-6 rounded-xl shadow-2xl ${
              isRainbow ? "bg-white/90 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white"
            }`}
          >
            <h3 className="text-xl font-bold mb-4 text-center">Пароль администратора</h3>
            <input
              type="password"
              value={adminCode}
              onChange={(e) => setAdminCode(e.target.value)}
              placeholder="Введите пароль"
              className={`w-full px-4 py-3 rounded-lg border mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors duration-300 ${
                isRainbow
                  ? "bg-white/50 border-gray-300"
                  : isDarkTheme
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 placeholder-gray-500"
              }`}
              onKeyPress={(e) => e.key === "Enter" && handleAdminSubmit()}
            />
            <div className="flex gap-3">
              <button
                onClick={handleAdminSubmit}
                className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                type="button"
              >
                Подтвердить
              </button>
              <button
                onClick={() => {
                  setShowAdminModal(false)
                  setAdminCode("")
                }}
                className="flex-1 bg-gray-600 hover:bg-gray-500 text-white py-2 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
                type="button"
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Модальное окно с секретным изображением */}
      {showSecretModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setShowSecretModal(false)}
              className="absolute -top-12 right-0 text-white text-3xl hover:text-red-500 transition-colors duration-300 z-10 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-full w-10 h-10 flex items-center justify-center bg-black/50"
              type="button"
              aria-label="Закрыть"
            >
              ×
            </button>
            <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
              <img
                src="/secret-easter-egg.png"
                alt="Секретное изображение"
                className="w-full h-auto max-h-[80vh] object-contain"
                onError={(e) => {
                  e.target.src = "/hidden-easter-egg.png"
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
