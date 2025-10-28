"use client"

import { useEffect } from "react"

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Application error:", error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-gray-100">
      <div className="text-center">
        <div className="text-8xl mb-6">⚠️</div>
        <h1 className="text-4xl font-bold mb-4">Что-то пошло не так</h1>
        <p className="text-lg mb-8 text-gray-400">Произошла ошибка при загрузке страницы</p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            🔄 Попробовать снова
          </button>
          <a
            href="/catalog"
            className="px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-colors duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            🏠 На главную
          </a>
        </div>
      </div>
    </div>
  )
}
