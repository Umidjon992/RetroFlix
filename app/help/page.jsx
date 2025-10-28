"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function HelpPage() {
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [isRainbow, setIsRainbow] = useState(false)
  const [expandedFaq, setExpandedFaq] = useState(null)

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

  const faqData = [
    {
      question: "Как активировать подписку?",
      answer:
        "Перейдите на страницу подписок и введите промокод в специальное поле. Доступные промокоды: BASIC2025, MEDIUM2025, PRO2025.",
    },
    {
      question: "Как добавить фильм в избранное?",
      answer:
        "Нажмите на иконку сердечка в правом верхнем углу карточки фильма. Фильм автоматически добавится в ваш список избранного.",
    },
    {
      question: "Почему не воспроизводится трейлер?",
      answer:
        "Убедитесь, что у вас есть активная подписка Medium или Pro. Базовая подписка позволяет просматривать только трейлеры на YouTube.",
    },
    {
      question: "Как изменить тему оформления?",
      answer:
        "Нажмите на кнопку переключения темы в правом верхнем углу страницы каталога. Доступны светлая и темная темы.",
    },
    {
      question: "Что делать если фильм не загружается?",
      answer:
        "Проверьте подключение к интернету и обновите страницу. Если проблема сохраняется, обратитесь в техподдержку.",
    },
    {
      question: "Как отменить подписку?",
      answer:
        "В данный момент все подписки активируются промокодами и не требуют отмены. Подписка действует до конца периода.",
    },
  ]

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
              ❓
            </span>
            <span>Помощь и поддержка</span>
          </h1>
          <p
            className={`text-lg ${isDarkTheme && !isRainbow ? "text-gray-400" : isRainbow ? "text-white" : "text-gray-600"}`}
          >
            Ответы на часто задаваемые вопросы
          </p>
        </div>

        {/* FAQ Section */}
        <div className="space-y-4 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Часто задаваемые вопросы</h2>
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`rounded-lg border transition-colors duration-300 ${
                isRainbow
                  ? "bg-white/20 backdrop-blur-sm border-white/30"
                  : isDarkTheme
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-300 shadow-md"
              }`}
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                className="w-full p-4 text-left flex items-center justify-between hover:bg-opacity-80 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-lg"
                type="button"
              >
                <span className="font-semibold">{faq.question}</span>
                <span
                  className={`text-2xl transition-transform duration-300 ${expandedFaq === index ? "rotate-180" : ""}`}
                >
                  ▼
                </span>
              </button>
              {expandedFaq === index && (
                <div className="px-4 pb-4">
                  <p
                    className={`${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
                  >
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div
          className={`p-6 rounded-xl text-center ${
            isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
          }`}
        >
          <h2 className="text-2xl font-bold mb-4">Нужна дополнительная помощь?</h2>
          <p
            className={`mb-6 ${isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white/90" : "text-gray-700"}`}
          >
            Если вы не нашли ответ на свой вопрос, свяжитесь с нашей службой поддержки
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@retroflix.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <span className="text-xl">📧</span>
              <span>support@retroflix.com</span>
            </a>
            <a
              href="tel:+78001234567"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <span className="text-xl">📞</span>
              <span>8 (800) 123-45-67</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
