"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Film, RotateCcw, TriangleAlert } from "lucide-react"

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Application error:", error)
  }, [error])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center" role="alert">
      <TriangleAlert className="mb-5 h-16 w-16 text-accent" aria-hidden="true" />
      <h1 className="text-3xl sm:text-4xl">Что-то пошло не так</h1>
      <p className="mt-4 max-w-md text-muted-foreground">Произошла ошибка при загрузке страницы.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Попробовать снова
        </button>
        <Link
          href="/catalog"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
        >
          <Film className="h-4 w-4" aria-hidden="true" />
          В каталог
        </Link>
      </div>
    </main>
  )
}
