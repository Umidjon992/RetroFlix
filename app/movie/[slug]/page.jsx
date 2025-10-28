"use client"

import { useState, useEffect, useCallback } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import LoadingSpinner from "@/components/LoadingSpinner"
import { filmsData } from "@/data/filmsData"

export default function MoviePage() {
  const params = useParams()
  const router = useRouter()
  const [movie, setMovie] = useState(null)
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [isFavorited, setIsFavorited] = useState(false)
  const [currentPlan, setCurrentPlan] = useState("basic")
  const [isRainbow, setIsRainbow] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        // Симуляция загрузки фильма
        await new Promise((resolve) => setTimeout(resolve, 1200))

        const [savedTheme, savedPlan, savedRainbow] = await Promise.all([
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
              const rainbow = localStorage.getItem("retroflixRainbow")
              resolve(rainbow === "true")
            } catch {
              resolve(false)
            }
          }),
        ])

        setIsDarkTheme(savedTheme === "dark")
        setCurrentPlan(savedPlan)
        setIsRainbow(savedRainbow)

        // Ищем фильм по slug
        const slug = params.slug
        if (!slug) {
          router.push("/catalog")
          return
        }

        let foundMovie = null
        Object.values(filmsData).forEach((movies) => {
          movies.forEach((m) => {
            const movieSlug = m.title
              .toLowerCase()
              .replace(/[^a-zа-я0-9]/g, "-")
              .replace(/-+/g, "-")
            if (encodeURIComponent(movieSlug) === slug) {
              foundMovie = m
            }
          })
        })

        if (!foundMovie) {
          router.push("/catalog")
          return
        }

        setMovie(foundMovie)

        // Проверяем избранное
        const favs = JSON.parse(localStorage.getItem("retroflixFavs") || "[]")
        setIsFavorited(Array.isArray(favs) && favs.includes(foundMovie.title))
      } catch (error) {
        console.error("Error loading movie:", error)
        router.push("/catalog")
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [params.slug, router])

  const handleFavoriteClick = useCallback(() => {
    if (!movie?.title) return

    try {
      const favs = JSON.parse(localStorage.getItem("retroflixFavs") || "[]")
      const validFavs = Array.isArray(favs) ? favs : []
      const newFavs = isFavorited ? validFavs.filter((title) => title !== movie.title) : [...validFavs, movie.title]

      localStorage.setItem("retroflixFavs", JSON.stringify(newFavs))
      setIsFavorited(!isFavorited)

      window.dispatchEvent(
        new CustomEvent("favoritesChanged", {
          detail: { title: movie.title, isFavorited: !isFavorited },
        }),
      )
    } catch (error) {
      console.error("Error updating favorites:", error)
    }
  }, [isFavorited, movie?.title])

  const getStars = useCallback((rating) => {
    if (typeof rating !== "number" || rating < 0 || rating > 5) return "☆☆☆☆☆"
    const fullStars = Math.floor(rating)
    const halfStar = rating - fullStars >= 0.5
    let stars = "⭐".repeat(Math.max(0, fullStars))
    if (halfStar) stars += "✨"
    stars += "☆".repeat(Math.max(0, 5 - Math.ceil(rating)))
    return stars
  }, [])

  if (isLoading) {
    return <LoadingSpinner type="movie" isDarkTheme={isDarkTheme} message="Загрузка фильма" />
  }

  if (!movie) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="text-center">
          <div className="text-6xl mb-6">❌</div>
          <h1 className="text-2xl font-bold mb-4">Фильм не найден</h1>
          <Link
            href="/catalog"
            className="mt-4 inline-block px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-colors duration-300 shadow-lg"
          >
            🎬 Вернуться к каталогу
          </Link>
        </div>
      </div>
    )
  }

  // Обновленная логика canWatch:
  // Если фильм PRO, то только для платных подписок.
  // Если не PRO, то для базовой подписки только YouTube трейлеры.
  const canWatch = movie.isPro
    ? currentPlan !== "basic"
    : currentPlan !== "basic" || (movie.trailer && movie.trailer.includes("youtube"))

  const containerClass = isRainbow
    ? "min-h-screen bg-gradient-to-br from-red-400 via-yellow-400 via-green-400 via-blue-400 to-purple-400 animate-pulse"
    : `min-h-screen ${isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`

  return (
    <div className={containerClass}>
      {/* Header */}
      <header
        className={`p-4 sm:p-5 sticky top-0 z-10 shadow-lg ${
          isRainbow
            ? "bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500"
            : isDarkTheme
              ? "bg-black/90 backdrop-blur-sm"
              : "bg-white/90 backdrop-blur-sm"
        }`}
      >
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 text-lg sm:text-xl font-bold hover:text-red-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-lg px-2 py-1"
        >
          <span className="text-xl sm:text-2xl">←</span>
          <span>Назад к каталогу</span>
        </Link>
      </header>

      {/* Movie Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Movie Poster */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={movie.img || "/placeholder.svg?height=600&width=400&query=movie poster"}
                  alt={`Постер фильма ${movie.title}`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                {!canWatch && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">🔒</div>
                      <p className="font-bold">Требуется подписка</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Movie Info */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {/* Title and Rating */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">{movie.title}</h1>
                  <button
                    onClick={handleFavoriteClick}
                    className={`self-start sm:self-center w-12 h-12 rounded-full border-none text-xl cursor-pointer transition-all duration-300 flex items-center justify-center hover:scale-110 focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      isFavorited
                        ? "bg-red-500 text-white shadow-lg transform rotate-12 scale-110"
                        : "bg-gray-200 dark:bg-gray-700 text-red-400 hover:bg-red-500 hover:text-white hover:rotate-12"
                    }`}
                    title={isFavorited ? "Убрать из избранного" : "Добавить в избранное"}
                    type="button"
                  >
                    ❤️
                  </button>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="text-2xl" aria-label={`Рейтинг ${movie.rating} из 5 звёзд`}>
                      {getStars(movie.rating)}
                    </div>
                    <span className="text-xl font-bold text-red-500">
                      {typeof movie.rating === "number" ? movie.rating.toFixed(1) : "0.0"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div
                className={`p-6 rounded-xl ${
                  isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
                }`}
              >
                <h2 className="text-xl font-bold mb-3">Описание</h2>
                <p
                  className={`text-base sm:text-lg leading-relaxed ${
                    isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white" : "text-gray-700"
                  }`}
                >
                  {movie.description}
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                {movie.trailer && (
                  <button
                    onClick={() => {
                      if (canWatch) {
                        window.open(movie.trailer, "_blank", "noopener,noreferrer")
                      } else {
                        alert("Для просмотра этого контента необходима подписка Medium, Pro или Ultra.")
                      }
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-medium text-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                      canWatch
                        ? "bg-red-600 hover:bg-red-500 text-white focus:ring-red-500"
                        : "bg-gray-400 cursor-not-allowed text-gray-200"
                    }`}
                    disabled={!canWatch}
                    type="button"
                  >
                    <span className="text-2xl">▶️</span>
                    <span>Смотреть трейлер</span>
                  </button>
                )}

                <Link
                  href="/subscription"
                  className="flex-1 flex items-center justify-center gap-2 py-4 px-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-xl font-medium text-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                >
                  <span className="text-2xl">💎</span>
                  <span>Подписки</span>
                </Link>
              </div>

              {/* Additional Info */}
              <div
                className={`p-6 rounded-xl ${
                  isRainbow ? "bg-white/20 backdrop-blur-sm" : isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
                }`}
              >
                <h2 className="text-xl font-bold mb-4">Дополнительная информация</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-1">Жанр</h3>
                    <p
                      className={
                        isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white" : "text-gray-700"
                      }
                    >
                      Классика
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Рейтинг</h3>
                    <p
                      className={
                        isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white" : "text-gray-700"
                      }
                    >
                      {typeof movie.rating === "number" ? movie.rating.toFixed(1) : "0.0"}/5.0
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Доступность</h3>
                    <p className={`${canWatch ? "text-green-500" : "text-orange-500"}`}>
                      {canWatch ? "Доступно для просмотра" : "Требуется подписка"}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Платформа</h3>
                    <p
                      className={
                        isDarkTheme && !isRainbow ? "text-gray-300" : isRainbow ? "text-white" : "text-gray-700"
                      }
                    >
                      RetroFlix
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
