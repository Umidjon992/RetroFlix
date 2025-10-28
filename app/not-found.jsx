"use client"

import Link from "next/link"
import { useState, useEffect } from "react"

export default function NotFound() {
  const [isDarkTheme, setIsDarkTheme] = useState(true)

  useEffect(() => {
    try {
      const theme = localStorage.getItem("retroflixTheme")
      setIsDarkTheme(theme === "dark")
    } catch (error) {
      console.error("Error loading theme:", error)
    }
  }, [])

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${
        isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="text-center">
        <div className="text-8xl mb-6">🎭</div>
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <h2 className="text-2xl mb-6">Страница не найдена</h2>
        <p className="text-lg mb-8 text-gray-500">Кажется, эта страница ушла в архив вместе с классическими фильмами</p>
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <span className="text-xl">🎬</span>
          <span>Вернуться к каталогу</span>
        </Link>
      </div>
    </div>
  )
}
