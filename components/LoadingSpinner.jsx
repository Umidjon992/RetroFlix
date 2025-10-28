"use client"

import { useState, useEffect } from "react"

export default function LoadingSpinner({
  type = "default",
  isDarkTheme = true,
  message = "Загрузка...",
  showProgress = false,
  progress = 0,
}) {
  const [dots, setDots] = useState("")
  const [filmStrip, setFilmStrip] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev === "...") return ""
        return prev + "."
      })
    }, 500)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (type === "catalog") {
      const interval = setInterval(() => {
        setFilmStrip((prev) => (prev + 1) % 8)
      }, 200)
      return () => clearInterval(interval)
    }
  }, [type])

  const getLoadingAnimation = () => {
    switch (type) {
      case "catalog":
        return (
          <div className="flex flex-col items-center space-y-6">
            {/* Кинопленка */}
            <div className="relative">
              <div
                className={`w-32 h-8 rounded-lg border-2 overflow-hidden ${
                  isDarkTheme ? "border-gray-600 bg-gray-800" : "border-gray-300 bg-white"
                }`}
              >
                <div className="flex h-full">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 transition-all duration-200 ${
                        i === filmStrip ? "bg-red-500" : isDarkTheme ? "bg-gray-700" : "bg-gray-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Простой спиннер */}
            <div className="relative">
              <div
                className={`w-12 h-12 border-4 border-t-transparent rounded-full animate-spin ${
                  isDarkTheme ? "border-red-500" : "border-red-600"
                }`}
              />
            </div>
          </div>
        )

      case "favorites":
        return (
          <div className="flex flex-col items-center space-y-6">
            {/* Простое сердце */}
            <div className="text-4xl animate-pulse">❤️</div>

            {/* Точки загрузки */}
            <div className="flex space-x-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full animate-bounce ${isDarkTheme ? "bg-red-500" : "bg-red-600"}`}
                  style={{
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )

      case "subscription":
        return (
          <div className="flex flex-col items-center space-y-6">
            {/* Простой алмаз */}
            <div className="relative">
              <div className="w-12 h-12 transform rotate-45 animate-spin bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg">
                <div className="absolute inset-2 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-sm"></div>
              </div>
            </div>

            {/* Простые иконки */}
            <div className="flex space-x-2">
              {["🆓", "⭐", "👑"].map((icon, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${
                    isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
                  }`}
                  style={{
                    animation: `bounce 1s infinite ${i * 0.3}s`,
                  }}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>
        )

      case "movie":
        return (
          <div className="flex flex-col items-center space-y-6">
            {/* Простой проектор */}
            <div className="relative">
              <div
                className={`w-16 h-10 rounded-lg ${
                  isDarkTheme ? "bg-gray-800" : "bg-gray-200"
                } flex items-center justify-center`}
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 animate-pulse"></div>
              </div>
            </div>

            {/* Простая иконка */}
            <div className="text-3xl animate-pulse">🎭</div>
          </div>
        )

      default:
        return (
          <div className="flex flex-col items-center space-y-6">
            {/* Классический спиннер */}
            <div className="relative">
              <div
                className={`w-12 h-12 border-4 border-t-transparent rounded-full animate-spin ${
                  isDarkTheme ? "border-red-500" : "border-red-600"
                }`}
              />
            </div>

            {/* Точки */}
            <div className="flex space-x-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full animate-bounce ${isDarkTheme ? "bg-red-500" : "bg-red-600"}`}
                  style={{
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )
    }
  }

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center ${
        isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="text-center">
        {getLoadingAnimation()}

        <div className="mt-8 space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold">
            {message}
            {dots}
          </h2>

          {showProgress && (
            <div className="w-64 mx-auto">
              <div className={`w-full h-2 rounded-full overflow-hidden ${isDarkTheme ? "bg-gray-800" : "bg-gray-200"}`}>
                <div
                  className="h-full bg-gradient-to-r from-red-500 to-red-600 transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className={`text-sm mt-2 ${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>{progress}%</p>
            </div>
          )}
        </div>

        {/* Простая информация */}
        <div className={`mt-6 text-sm ${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>RetroFlix загружается...</span>
          </div>
        </div>
      </div>
    </div>
  )
}
