"use client"

import { useEffect } from "react"
import "./globals.css"

// Показывается, если сломался сам корневой layout, поэтому здесь свои <html> и <body>
export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error("Critical application error:", error)
  }, [error])

  return (
    <html lang="ru" className="dark">
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center" role="alert">
          <h1 className="text-3xl sm:text-4xl">Критическая ошибка</h1>
          <p className="mt-4 max-w-md text-muted-foreground">Произошла критическая ошибка приложения.</p>
          <button
            type="button"
            onClick={reset}
            className="mt-8 inline-flex h-12 items-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg"
          >
            Перезагрузить приложение
          </button>
        </main>
      </body>
    </html>
  )
}
