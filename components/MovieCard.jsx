"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"

export default function MovieCard({ movie, isDarkTheme, onTrailerClick }) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [currentPlan, setCurrentPlan] = useState("basic")
  const [imageError, setImageError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const mountedRef = useRef(true)
  const router = useRouter()

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    if (!movie?.title) {
      if (mountedRef.current) {
        setIsLoading(false)
      }
      return
    }

    const loadData = async () => {
      try {
        const [favs, savedPlan] = await Promise.all([
          new Promise((resolve) => {
            try {
              const data = localStorage.getItem("retroflixFavs")
              resolve(JSON.parse(data || "[]"))
            } catch {
              resolve([])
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
        ])

        if (mountedRef.current) {
          setIsFavorited(Array.isArray(favs) && favs.includes(movie.title))
          setCurrentPlan(savedPlan)
          setIsLoading(false)
        }
      } catch (error) {
        console.error("Error loading movie data:", error)
        if (mountedRef.current) {
          setIsFavorited(false)
          setCurrentPlan("basic")
          setIsLoading(false)
        }
      }
    }

    loadData()
  }, [movie?.title])

  const handleFavoriteClick = useCallback(
    (e) => {
      e.stopPropagation()
      e.preventDefault()

      if (!movie?.title) return

      try {
        const favs = JSON.parse(localStorage.getItem("retroflixFavs") || "[]")
        const validFavs = Array.isArray(favs) ? favs : []
        const newFavs = isFavorited ? validFavs.filter((title) => title !== movie.title) : [...validFavs, movie.title]

        localStorage.setItem("retroflixFavs", JSON.stringify(newFavs))
        setIsFavorited(!isFavorited)

        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("favoritesChanged", {
              detail: { title: movie.title, isFavorited: !isFavorited },
            }),
          )
        }
      } catch (error) {
        console.error("Error updating favorites:", error)
      }
    },
    [isFavorited, movie?.title],
  )

  const handleCardClick = useCallback(() => {
    if (!movie?.title) return

    // Переход на отдельную страницу фильма
    const movieSlug = movie.title
      .toLowerCase()
      .replace(/[^a-zа-я0-9]/g, "-")
      .replace(/-+/g, "-")
    router.push(`/movie/${encodeURIComponent(movieSlug)}`)
  }, [movie?.title, router])

  const handleTrailerClick = useCallback(
    (e) => {
      e.stopPropagation()
      e.preventDefault()

      if (!movie?.trailer || !onTrailerClick) return

      // Логика просмотра: если фильм PRO, то только для платных подписок.
      // Если не PRO, то для базовой подписки только YouTube трейлеры.
      const canWatchContent = movie.isPro
        ? currentPlan !== "basic"
        : currentPlan !== "basic" || (movie.trailer && movie.trailer.includes("youtube"))

      if (!canWatchContent) {
        alert("Для просмотра этого контента необходима подписка Medium, Pro или Ultra.")
        return
      }

      onTrailerClick(movie.trailer)
    },
    [movie?.trailer, movie?.isPro, currentPlan, onTrailerClick],
  )

  const handleImageError = useCallback(() => {
    if (mountedRef.current) {
      setImageError(true)
      setImageLoaded(true)
    }
  }, [])

  const handleImageLoad = useCallback(() => {
    if (mountedRef.current) {
      setImageError(false)
      setImageLoaded(true)
    }
  }, [])

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        handleCardClick()
      }
    },
    [handleCardClick],
  )

  const getStars = useCallback((rating) => {
    if (typeof rating !== "number" || rating < 0 || rating > 5) return "☆☆☆☆☆"

    const fullStars = Math.floor(rating)
    const halfStar = rating - fullStars >= 0.5
    let stars = "⭐".repeat(Math.max(0, fullStars))
    if (halfStar) stars += "✨"
    stars += "☆".repeat(Math.max(0, 5 - Math.ceil(rating)))
    return stars
  }, [])

  if (!movie || typeof movie !== "object") {
    console.warn("Invalid movie data:", movie)
    return null
  }

  const {
    title = "Без названия",
    description = "Описание отсутствует",
    rating = 0,
    img,
    trailer,
    isPro = false,
  } = movie

  // Обновленная логика canWatch:
  // Если фильм PRO, то только для платных подписок.
  // Если не PRO, то для базовой подписки только YouTube трейлеры.
  const canWatch = isPro ? currentPlan !== "basic" : currentPlan !== "basic" || (trailer && trailer.includes("youtube"))

  if (isLoading) {
    return (
      <div
        className={`w-full aspect-[2/3] rounded-lg sm:rounded-xl overflow-hidden shadow-lg animate-pulse ${
          isDarkTheme ? "bg-gray-800" : "bg-gray-200"
        }`}
        role="status"
        aria-label="Загрузка карточки фильма"
      >
        <div className={`w-full h-full ${isDarkTheme ? "bg-gray-700" : "bg-gray-300"}`}></div>
      </div>
    )
  }

  return (
    <article
      className={`
      w-full aspect-[2/3] rounded-lg sm:rounded-xl overflow-hidden shadow-lg relative cursor-pointer
      select-none transition-all duration-300 hover:shadow-red-500/50 hover:scale-105 group
      focus-within:ring-2 focus-within:ring-red-500 focus-within:ring-offset-2
      ${isDarkTheme ? "bg-gray-800 shadow-black/50" : "bg-white shadow-gray-300"}
    `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!canWatch && (
        <div className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-2 py-1 rounded-full z-20 flex items-center gap-1">
          <span className="text-xs" aria-hidden="true">
            👑
          </span>
          <span className="hidden sm:inline">PRO</span>
        </div>
      )}

      <button
        onClick={handleFavoriteClick}
        className={`
          absolute top-2 sm:top-3 right-2 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-lg border-none text-sm sm:text-base cursor-pointer
          transition-all duration-300 z-20 flex items-center justify-center backdrop-blur-sm
          focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
          ${
            isFavorited
              ? "bg-red-500/90 text-white shadow-md transform rotate-12 scale-110"
              : "bg-white/20 text-red-400 hover:bg-red-500/90 hover:text-white hover:scale-110 hover:rotate-12"
          }
        `}
        title={isFavorited ? "Убрать из избранного" : "Добавить в избранное"}
        aria-label={isFavorited ? "Убрать из избранного" : "Добавить в избранное"}
        type="button"
      >
        <svg
          width="14"
          height="14"
          className="sm:w-4 sm:h-4"
          viewBox="0 0 24 24"
          fill={isFavorited ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      <div
        onClick={handleCardClick}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={`Открыть страницу фильма ${title}`}
        className="w-full h-full relative"
      >
        <div className="relative w-full h-full overflow-hidden">
          {imageError ? (
            <div className="w-full h-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
              <span className="text-gray-500 text-2xl" aria-hidden="true">
                🎬
              </span>
            </div>
          ) : (
            <>
              {!imageLoaded && (
                <div
                  className={`absolute inset-0 animate-pulse ${isDarkTheme ? "bg-gray-700" : "bg-gray-300"}`}
                  aria-hidden="true"
                ></div>
              )}
              <img
                src={img || "/placeholder.svg?height=450&width=300&query=movie poster"}
                alt={`Постер фильма ${title}`}
                className={`w-full h-full object-cover transition-all duration-300 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                loading="lazy"
                onError={handleImageError}
                onLoad={handleImageLoad}
              />
            </>
          )}

          {/* Overlay с информацией при ховере */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-3 sm:p-4 transition-all duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <h3 className="text-white text-sm sm:text-base lg:text-lg font-bold mb-1 sm:mb-2 line-clamp-2">{title}</h3>

            <p className="text-gray-200 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-3 leading-tight">{description}</p>

            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div className="flex items-center gap-1">
                <div className="text-xs sm:text-sm" aria-label={`Рейтинг ${rating} из 5 звёзд`}>
                  {getStars(rating)}
                </div>
                <span className="text-gray-300 text-xs ml-1">
                  {typeof rating === "number" ? rating.toFixed(1) : "0.0"}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              {trailer && (
                <button
                  onClick={handleTrailerClick}
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm py-1.5 sm:py-2 px-2 sm:px-3 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                  type="button"
                >
                  ▶️ Трейлер
                </button>
              )}
              <button
                onClick={handleCardClick}
                className="flex-1 bg-gray-600 hover:bg-gray-500 text-white text-xs sm:text-sm py-1.5 sm:py-2 px-2 sm:px-3 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                type="button"
              >
                📖 Подробнее
              </button>
            </div>

            {!canWatch && (
              <div className="mt-2 text-center">
                <div className="inline-flex items-center gap-1 text-xs text-orange-300 font-bold bg-orange-900/50 px-2 py-1 rounded-full">
                  <span className="text-xs" aria-hidden="true">
                    🔒
                  </span>
                  <span>Требуется подписка</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
