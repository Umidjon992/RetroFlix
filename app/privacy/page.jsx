"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function PrivacyPage() {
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
              🔒
            </span>
            <span>Политика конфиденциальности</span>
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
            <h2 className="text-2xl font-bold mb-4">1. Сбор информации</h2>
            <p
              className={`mb-4 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              RetroFlix собирает следующую информацию:
            </p>
            <ul
              className={`list-disc pl-6 space-y-2 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              <li>Информация о просмотренных фильмах и предпочтениях</li>
              <li>Данные об использовании сервиса (время просмотра, частота использования)</li>
              <li>Техническая информация (IP-адрес, тип устройства, браузер)</li>
              <li>Информация о подписке и платежах</li>
            </ul>
          </div>

          <div
            className={`p-6 rounded-xl mb-6 ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">2. Использование информации</h2>
            <p
              className={`mb-4 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              Мы используем собранную информацию для:
            </p>
            <ul
              className={`list-disc pl-6 space-y-2 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              <li>Предоставления персонализированных рекомендаций</li>
              <li>Улучшения качества сервиса</li>
              <li>Обработки платежей и управления подписками</li>
              <li>Связи с пользователями по вопросам поддержки</li>
              <li>Анализа использования платформы</li>
            </ul>
          </div>

          <div
            className={`p-6 rounded-xl mb-6 ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">3. Защита данных</h2>
            <p
              className={`mb-4 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              RetroFlix принимает серьезные меры для защиты ваших персональных данных:
            </p>
            <ul
              className={`list-disc pl-6 space-y-2 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              <li>Шифрование данных при передаче и хранении</li>
              <li>Регулярные аудиты безопасности</li>
              <li>Ограниченный доступ к персональным данным</li>
              <li>Соблюдение международных стандартов безопасности</li>
            </ul>
          </div>

          <div
            className={`p-6 rounded-xl mb-6 ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">4. Ваши права</h2>
            <p
              className={`mb-4 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              Вы имеете право:
            </p>
            <ul
              className={`list-disc pl-6 space-y-2 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              <li>Запросить доступ к своим персональным данным</li>
              <li>Исправить неточную информацию</li>
              <li>Удалить свои данные</li>
              <li>Ограничить обработку данных</li>
              <li>Перенести данные к другому провайдеру</li>
            </ul>
          </div>

          <div
            className={`p-6 rounded-xl mb-6 ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">5. Cookies</h2>
            <p
              className={`mb-4 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              Мы используем cookies для улучшения работы сайта. Вы можете управлять настройками cookies в своем
              браузере.
            </p>
          </div>

          <div
            className={`p-6 rounded-xl ${
              isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4">6. Контакты</h2>
            <p
              className={`mb-4 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
            >
              По вопросам конфиденциальности обращайтесь:
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="mailto:privacy@retroflix.com"
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors duration-300"
              >
                <span>📧</span>
                <span>privacy@retroflix.com</span>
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
