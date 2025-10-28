"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function TermsPage() {
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [isRainbow, setIsRainbow] = useState(false)

  useEffect(() => {
    try {
      const theme = localStorage.getItem("retroflixTheme")
      const rainbow = localStorage.getItem("retroflixRainbow")
      setIsDarkTheme(theme === "dark")
      setIsRainbow(rainbow === "true")
    } catch (error) {
      console.error("Error loading settings:", error)
    }
  }, [])

  const containerClass = isRainbow
    ? "min-h-screen bg-gradient-to-br from-red-400 via-yellow-400 via-green-400 via-blue-400 to-purple-400 animate-pulse"
    : `min-h-screen transition-colors duration-300 ${isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`

  return (
    <div className={containerClass}>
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

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 flex items-center justify-center gap-2">
            <span className="text-3xl" aria-hidden="true">
              📋
            </span>
            <span>Условия использования</span>
          </h1>
          <p
            className={`text-lg ${isDarkTheme && !isRainbow ? "text-gray-400" : isRainbow ? "text-white" : "text-gray-600"}`}
          >
            Последнее обновление: 1 января 2025 года
          </p>
        </div>

        <div className={`prose max-w-none ${isRainbow ? "prose-invert" : isDarkTheme ? "prose-invert" : "prose-gray"}`}>
          <div
            className={`p-6 rounded-xl mb-6 ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">1. Принятие условий</h2>
            <p
              className={`${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              Используя сервис RetroFlix, вы соглашаетесь с данными условиями использования. Если вы не согласны с
              какими-либо условиями, пожалуйста, не используйте наш сервис.
            </p>
          </div>

          <div
            className={`p-6 rounded-xl mb-6 ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">2. Описание сервиса</h2>
            <p
              className={`mb-4 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              RetroFlix предоставляет доступ к коллекции классических фильмов, сериалов и мультфильмов. Сервис включает:
            </p>
            <ul
              className={`list-disc pl-6 space-y-2 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              <li>Просмотр трейлеров и полных фильмов</li>
              <li>Создание списка избранного</li>
              <li>Различные уровни подписки</li>
              <li>Персонализированные рекомендации</li>
            </ul>
          </div>

          <div
            className={`p-6 rounded-xl mb-6 ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">3. Подписки и платежи</h2>
            <ul
              className={`list-disc pl-6 space-y-2 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              <li>
                <strong>Basic (Бесплатно):</strong> Доступ к трейлерам и базовому каталогу
              </li>
              <li>
                <strong>Medium (299₽/мес):</strong> Просмотр фильмов в HD качестве
              </li>
              <li>
                <strong>Pro (499₽/мес):</strong> 4K качество и эксклюзивный контент
              </li>
              <li>
                <strong>Ultra (999₽/мес):</strong> Максимальные возможности и VIP поддержка
              </li>
            </ul>
          </div>

          <div
            className={`p-6 rounded-xl mb-6 ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">4. Правила использования</h2>
            <p
              className={`mb-4 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              Пользователи обязуются:
            </p>
            <ul
              className={`list-disc pl-6 space-y-2 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              <li>Использовать сервис только в личных целях</li>
              <li>Не распространять контент третьим лицам</li>
              <li>Не нарушать авторские права</li>
              <li>Не использовать автоматизированные средства доступа</li>
              <li>Соблюдать законодательство РФ</li>
            </ul>
          </div>

          <div
            className={`p-6 rounded-xl mb-6 ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">5. Ограничение ответственности</h2>
            <p
              className={`${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              RetroFlix не несет ответственности за временные перебои в работе сервиса, потерю данных или любые
              косвенные убытки, связанные с использованием платформы.
            </p>
          </div>

          <div
            className={`p-6 rounded-xl mb-6 ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">6. Изменения условий</h2>
            <p
              className={`${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              RetroFlix оставляет за собой право изменять данные условия в любое время. Пользователи будут уведомлены о
              существенных изменениях.
            </p>
          </div>

          <div
            className={`p-6 rounded-xl ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">7. Контактная информация</h2>
            <p
              className={`mb-4 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              По вопросам условий использования обращайтесь:
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:legal@retroflix.com"
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors duration-300"
              >
                <span>📧</span>
                <span>legal@retroflix.com</span>
              </a>
              <a
                href="tel:+78001234567"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors duration-300"
              >
                <span>📞</span>
                <span>8 (800) 123-45-67</span>
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
