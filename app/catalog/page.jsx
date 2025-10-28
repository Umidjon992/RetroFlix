"use client"

import { useState, useEffect, useMemo, useCallback, useRef } from "react"
import Navigation from "@/components/Navigation"
import SearchFilter from "@/components/SearchFilter"
import MovieSection from "@/components/MovieSection"
import TrailerModal from "@/components/TrailerModal"
import ScrollToTop from "@/components/ScrollToTop"
import Footer from "@/components/Footer"
import LoadingSpinner from "@/components/LoadingSpinner"
import { filmsData } from "@/data/filmsData"

// Swiper imports
import { Autoplay, Navigation as SwiperNavigation, Pagination, Scrollbar, A11y } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

// Swiper styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "swiper/css/scrollbar"

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("all")
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [trailerUrl, setTrailerUrl] = useState("")
  const [showTrailer, setShowTrailer] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [error, setError] = useState(null)
  const [isRainbow, setIsRainbow] = useState(false)
  const mountedRef = useRef(true)
  const parallaxRefs = useRef([useRef(null), useRef(null), useRef(null)])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        // Симуляция загрузки с прогрессом
        const steps = [
          { message: "Проверка данных фильмов...", progress: 20 },
          { message: "Загрузка настроек...", progress: 40 },
          { message: "Инициализация каталога...", progress: 60 },
          { message: "Подготовка интерфейса...", progress: 80 },
          { message: "Завершение загрузки...", progress: 100 },
        ]

        for (const step of steps) {
          if (!mountedRef.current) return
          setLoadingProgress(step.progress)
          await new Promise((resolve) => setTimeout(resolve, 300))
        }

        if (!filmsData || typeof filmsData !== "object") {
          throw new Error("Данные фильмов недоступны")
        }

        const hasValidData = Object.values(filmsData).some((items) => Array.isArray(items) && items.length > 0)
        if (!hasValidData) {
          throw new Error("Нет доступных фильмов")
        }

        const [savedTheme, savedRainbow] = await Promise.all([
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
              const rainbow = localStorage.getItem("retroflixRainbow")
              resolve(rainbow === "true")
            } catch {
              resolve(false)
            }
          }),
        ])

        if (mountedRef.current) {
          setIsDarkTheme(savedTheme === "dark")
          setIsRainbow(savedRainbow)
        }
      } catch (error) {
        console.error("Error loading initial data:", error)
        if (mountedRef.current) {
          setError(error.message)
        }
      } finally {
        if (mountedRef.current) {
          setIsLoading(false)
        }
      }
    }

    loadInitialData()
  }, [])

  // Parallax effect for video backgrounds
  useEffect(() => {
    const handleScroll = () => {
      parallaxRefs.current.forEach((ref) => {
        if (ref.current) {
          const videoElement = ref.current.querySelector("video")
          if (videoElement) {
            const scrollY = window.scrollY
            // Adjust this multiplier for stronger/weaker parallax
            const parallaxValue = scrollY * 0.3
            videoElement.style.transform = `translateY(${parallaxValue}px)`
          }
        }
      })
    }

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleScroll, { passive: true })
      // Initial call to set position if already scrolled
      handleScroll()
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", handleScroll)
      }
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setIsDarkTheme((prev) => {
      const newTheme = !prev
      try {
        localStorage.setItem("retroflixTheme", newTheme ? "dark" : "light")
      } catch (error) {
        console.error("Error saving theme:", error)
      }
      return newTheme
    })
  }, [])

  const openTrailer = useCallback((url) => {
    if (typeof url === "string" && url.trim()) {
      const cleanUrl = url.trim()
      try {
        new URL(cleanUrl)
        setTrailerUrl(cleanUrl)
        setShowTrailer(true)
      } catch {
        console.error("Invalid trailer URL:", url)
        alert("Ошибка: некорректная ссылка на трейлер")
      }
    }
  }, [])

  const closeTrailer = useCallback(() => {
    setTrailerUrl("")
    setShowTrailer(false)
  }, [])

  const handleSearchChange = useCallback((query) => {
    if (typeof query === "string") {
      setSearchQuery(query.trim())
    }
  }, [])

  const handleGenreChange = useCallback((genre) => {
    if (typeof genre === "string" && (genre === "all" || filmsData[genre])) {
      setSelectedGenre(genre)
    }
  }, [])

  const resetFilters = useCallback(() => {
    setSearchQuery("")
    setSelectedGenre("all")
  }, [])

  const filteredData = useMemo(() => {
    if (!filmsData || typeof filmsData !== "object") {
      return {}
    }

    const normalizedQuery = searchQuery.toLowerCase()

    return Object.entries(filmsData).reduce((acc, [genre, items]) => {
      if (typeof genre !== "string") {
        console.warn("Invalid genre:", genre)
        return acc
      }

      if (selectedGenre !== "all" && genre !== selectedGenre) {
        return acc
      }

      if (!Array.isArray(items)) {
        console.warn(`Invalid items for genre ${genre}:`, items)
        return acc
      }

      const filteredItems = items.filter((item) => {
        if (!item || typeof item !== "object" || typeof item.title !== "string") {
          console.warn("Invalid item:", item)
          return false
        }

        if (normalizedQuery) {
          return item.title.toLowerCase().includes(normalizedQuery)
        }

        return true
      })

      if (filteredItems.length > 0) {
        acc[genre] = filteredItems
      }

      return acc
    }, {})
  }, [searchQuery, selectedGenre])

  const hasResults = Object.keys(filteredData).length > 0

  if (isLoading) {
    return (
      <LoadingSpinner
        type="catalog"
        isDarkTheme={isDarkTheme}
        message="Загрузка каталога"
        showProgress={true}
        progress={loadingProgress}
      />
    )
  }

  if (error) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="text-center" role="alert">
          <div className="text-6xl mb-6" aria-hidden="true">
            ⚠️
          </div>
          <h1 className="text-2xl font-bold mb-4">Ошибка загрузки</h1>
          <p className="mb-6 text-lg">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            type="button"
          >
            🔄 Перезагрузить страницу
          </button>
        </div>
      </div>
    )
  }

  const containerClass = isRainbow
    ? "min-h-screen bg-gradient-to-br from-red-400 via-yellow-400 via-green-400 via-blue-400 to-purple-400 animate-pulse"
    : `min-h-screen transition-colors duration-300 ${isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`

  return (
    <div className={containerClass}>
      {/* Swiper Header */}
      <Swiper
        modules={[Autoplay, SwiperNavigation, Pagination, Scrollbar, A11y]}
        loop={true}
        spaceBetween={0} // Set to 0 as space is handled by inner div
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        speed={1200}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        className="custom-swiper shadow-2xl" // Added shadow-2xl here
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 0,
          },
          768: {
            slidesPerView: 1,
            spaceBetween: 0,
          },
          1024: {
            slidesPerView: 1,
            spaceBetween: 0,
          },
          1280: {
            slidesPerView: 1,
            spaceBetween: 0,
          },
        }}
      >
        <SwiperSlide>
          <div
            ref={parallaxRefs.current[0]}
            className="relative h-[400px] md:h-[700px] flex items-center justify-center overflow-hidden"
          >
            <video
              className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-100 ease-out"
              style={{ filter: "grayscale(0.6) sepia(0.4) contrast(1.2) brightness(0.9)" }}
              src="https://videos.pexels.com/video-files/3588881/3588881-hd_1920_1080_18fps.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/70 z-10"></div>
            <h1 className="relative z-20 text-center px-4">
              <span
                className="block text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 drop-shadow-lg"
                style={{ WebkitTextStroke: "1px #fff" }}
              >
                RetroFlix
              </span>
              <span className="block mt-2 text-xl md:text-3xl font-light text-gray-100 drop-shadow">
                — Классика кино
              </span>
            </h1>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            ref={parallaxRefs.current[1]}
            className="relative h-[400px] md:h-[700px] flex items-center justify-center overflow-hidden"
          >
            <video
              className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-100 ease-out"
              style={{ filter: "grayscale(0.6) sepia(0.4) contrast(1.2) brightness(0.9)" }}
              src="https://videos.pexels.com/video-files/2034302/2034302-uhd_2560_1440_24fps.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/70 z-10"></div>
            <h1 className="relative z-20 text-center px-4">
              <span
                className="block text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 drop-shadow-lg"
                style={{ WebkitTextStroke: "1px #fff" }}
              >
                RetroFlix
              </span>
              <span className="block mt-2 text-xl md:text-3xl font-light text-gray-100 drop-shadow">
                — Классика кино
              </span>
            </h1>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            ref={parallaxRefs.current[2]}
            className="relative h-[400px] md:h-[700px] flex items-center justify-center overflow-hidden"
          >
            <video
              className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-100 ease-out"
              style={{ filter: "grayscale(0.6) sepia(0.4) contrast(1.2) brightness(0.9)" }}
              src="https://videos.pexels.com/video-files/3324257/3324257-hd_1920_1080_18fps.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/70 z-10"></div>
            <h1 className="relative z-20 text-center px-4">
              <span
                className="block text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-lime-500 to-yellow-400 drop-shadow-lg"
                style={{ WebkitTextStroke: "1px #fff" }}
              >
                RetroFlix
              </span>
              <span className="block mt-2 text-xl md:text-3xl font-light text-gray-100 drop-shadow">
                — Классика кино
              </span>
            </h1>
          </div>
        </SwiperSlide>
      </Swiper>

      <div
        className={`text-center py-3 sm:py-4 text-sm sm:text-base lg:text-lg tracking-wide border-b-2 transition-colors duration-300 flex items-center justify-center gap-2 px-4 ${
          isRainbow
            ? "bg-gradient-to-r from-red-500 via-yellow-500 to-purple-500 border-white text-white"
            : isDarkTheme
              ? "bg-gray-800 text-gray-100 border-red-600"
              : "bg-gray-100 text-gray-900 border-red-500"
        }`}
      >
        <span className="text-lg sm:text-xl lg:text-2xl" aria-hidden="true">
          ✨
        </span>
        <span className="font-medium">Добро пожаловать в мир классики!</span>
        <span className="text-lg sm:text-xl lg:text-2xl" aria-hidden="true">
          📺
        </span>
      </div>

      <Navigation isDarkTheme={isDarkTheme} selectedGenre={selectedGenre} onGenreSelect={handleGenreChange} />

      <SearchFilter
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedGenre={selectedGenre}
        onGenreChange={handleGenreChange}
        isDarkTheme={isDarkTheme}
      />

      <main className="px-3 sm:px-4 lg:px-5">
        {hasResults ? (
          Object.entries(filteredData).map(([genre, items]) => (
            <MovieSection
              key={genre}
              genre={genre}
              items={items}
              isDarkTheme={isDarkTheme}
              onTrailerClick={openTrailer}
            />
          ))
        ) : (
          <div className="text-center py-12 sm:py-16 lg:py-20 px-4">
            <div className="text-6xl sm:text-7xl lg:text-8xl mb-4 sm:mb-6" aria-hidden="true">
              🔍
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">Ничего не найдено</h2>
            <p
              className={`text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 ${
                isDarkTheme && !isRainbow ? "text-gray-400" : isRainbow ? "text-white" : "text-gray-600"
              }`}
            >
              Попробуйте изменить поисковый запрос или выбрать другой жанр
            </p>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-red-600 hover:bg-red-500 text-white rounded-lg sm:rounded-xl transition-colors duration-300 text-sm sm:text-base font-medium shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              type="button"
            >
              <span className="text-lg" aria-hidden="true">
                🔄
              </span>
              <span>Сбросить фильтры</span>
            </button>
          </div>
        )}
      </main>

      <button
        onClick={toggleTheme}
        className={`fixed top-4 right-4 sm:top-6 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-lg z-20 transition-all duration-300 transform hover:scale-110 flex items-center justify-center group focus:outline-none focus:ring-2 focus:ring-offset-2 ${
          isDarkTheme
            ? "bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 hover:from-slate-600 hover:via-slate-700 hover:to-slate-800 shadow-slate-800/50 focus:ring-slate-500"
            : "bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500 hover:from-amber-300 hover:via-yellow-400 hover:to-orange-400 shadow-amber-500/50 focus:ring-amber-500"
        }`}
        aria-label={isDarkTheme ? "Переключить на светлую тему" : "Переключить на тёмную тему"}
        type="button"
      >
        <div
          className={`absolute inset-1 rounded-full ${
            isDarkTheme
              ? "bg-gradient-to-br from-slate-600 to-slate-800"
              : "bg-gradient-to-br from-amber-300 to-orange-400"
          }`}
        ></div>

        <div className="relative z-10 transition-transform duration-300 group-hover:rotate-12">
          {isDarkTheme ? (
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 text-slate-200"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2v2m0 16v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M2 12h2m16 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
            </svg>
          )}
        </div>

        <div
          className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${
            isDarkTheme ? "bg-white" : "bg-yellow-200"
          }`}
        ></div>
      </button>

      <ScrollToTop />

      {showTrailer && <TrailerModal isOpen={showTrailer} trailerUrl={trailerUrl} onClose={closeTrailer} />}

      <Footer isDarkTheme={isDarkTheme} />
    </div>
  )
}
