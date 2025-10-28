"use client"

import { useState, useEffect, useCallback, useMemo, useRef } from "react"
import MovieCard from "./MovieCard"

export default function MovieSlider({ items = [], isDarkTheme, onTrailerClick }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerPage, setItemsPerPage] = useState(5)
  const resizeTimeoutRef = useRef(null)

  const getItemsPerPage = useCallback(() => {
    if (typeof window === "undefined") return 5

    const width = window.innerWidth
    if (width < 640) return 2
    if (width < 768) return 3
    if (width < 1024) return 4
    if (width < 1280) return 5
    if (width < 1536) return 6
    return 7
  }, [])

  const validateItems = useCallback((items) => {
    if (!Array.isArray(items)) {
      console.warn("MovieSlider: items is not an array:", items)
      return []
    }
    return items.filter((item) => {
      if (!item || typeof item !== "object" || typeof item.title !== "string") {
        console.warn("MovieSlider: invalid item:", item)
        return false
      }
      return true
    })
  }, [])

  const validItems = useMemo(() => validateItems(items), [items, validateItems])

  useEffect(() => {
    const updateItemsPerPage = () => {
      const newItemsPerPage = getItemsPerPage()
      setItemsPerPage(newItemsPerPage)

      // Корректируем индекс если он выходит за границы
      if (validItems.length > 0) {
        setCurrentIndex((prevIndex) => {
          const maxIndex = Math.max(0, validItems.length - newItemsPerPage)
          return Math.min(prevIndex, maxIndex)
        })
      } else {
        setCurrentIndex(0)
      }
    }

    updateItemsPerPage()

    if (typeof window !== "undefined") {
      const debouncedResize = () => {
        if (resizeTimeoutRef.current) {
          clearTimeout(resizeTimeoutRef.current)
        }
        resizeTimeoutRef.current = setTimeout(updateItemsPerPage, 150)
      }

      window.addEventListener("resize", debouncedResize, { passive: true })

      return () => {
        window.removeEventListener("resize", debouncedResize)
        if (resizeTimeoutRef.current) {
          clearTimeout(resizeTimeoutRef.current)
        }
      }
    }
  }, [getItemsPerPage, validItems.length])

  const nextSlide = useCallback(() => {
    if (validItems.length <= itemsPerPage) return

    setCurrentIndex((prev) => {
      const maxIndex = validItems.length - itemsPerPage
      return prev >= maxIndex ? 0 : Math.min(prev + itemsPerPage, maxIndex)
    })
  }, [itemsPerPage, validItems.length])

  const prevSlide = useCallback(() => {
    if (validItems.length <= itemsPerPage) return

    setCurrentIndex((prev) => {
      if (prev <= 0) {
        return Math.max(0, validItems.length - itemsPerPage)
      }
      return Math.max(0, prev - itemsPerPage)
    })
  }, [itemsPerPage, validItems.length])

  const goToSlide = useCallback(
    (slideIndex) => {
      if (validItems.length === 0 || slideIndex < 0) return

      const newIndex = slideIndex * itemsPerPage
      const maxIndex = Math.max(0, validItems.length - itemsPerPage)

      if (newIndex <= maxIndex) {
        setCurrentIndex(newIndex)
      }
    },
    [itemsPerPage, validItems.length],
  )

  const sliderData = useMemo(() => {
    if (validItems.length === 0) return null

    const safeCurrentIndex = Math.max(0, Math.min(currentIndex, validItems.length - 1))
    const endIndex = Math.min(safeCurrentIndex + itemsPerPage, validItems.length)
    const visibleItems = validItems.slice(safeCurrentIndex, endIndex)

    const totalSlides = Math.ceil(validItems.length / itemsPerPage)
    const currentSlide = Math.floor(safeCurrentIndex / itemsPerPage)
    const canGoPrev = safeCurrentIndex > 0
    const canGoNext = safeCurrentIndex + itemsPerPage < validItems.length

    return {
      visibleItems,
      totalSlides,
      currentSlide,
      canGoPrev,
      canGoNext,
    }
  }, [validItems, currentIndex, itemsPerPage])

  if (!sliderData || sliderData.visibleItems.length === 0) {
    return (
      <div className="px-8 sm:px-12 py-4 text-center text-gray-500">
        <p>Нет доступных элементов для отображения</p>
      </div>
    )
  }

  const { visibleItems, totalSlides, currentSlide, canGoPrev, canGoNext } = sliderData

  return (
    <div className="relative" role="region" aria-label="Слайдер фильмов">
      {validItems.length > itemsPerPage && (
        <>
          <button
            onClick={prevSlide}
            disabled={!canGoPrev}
            className={`absolute left-0 sm:left-2 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full text-lg sm:text-2xl font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 ${
              !canGoPrev
                ? "opacity-30 cursor-not-allowed"
                : isDarkTheme
                  ? "bg-gray-800/90 hover:bg-gray-700 text-white hover:scale-110"
                  : "bg-white/90 hover:bg-gray-100 text-gray-900 shadow-lg hover:scale-110"
            }`}
            aria-label="Предыдущий слайд"
            type="button"
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            disabled={!canGoNext}
            className={`absolute right-0 sm:right-2 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full text-lg sm:text-2xl font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 ${
              !canGoNext
                ? "opacity-30 cursor-not-allowed"
                : isDarkTheme
                  ? "bg-gray-800/90 hover:bg-gray-700 text-white hover:scale-110"
                  : "bg-white/90 hover:bg-gray-100 text-gray-900 shadow-lg hover:scale-110"
            }`}
            aria-label="Следующий слайд"
            type="button"
          >
            ›
          </button>
        </>
      )}

      <div className="px-8 sm:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-2 sm:gap-3 lg:gap-4">
          {visibleItems.map((item, index) => (
            <MovieCard
              key={`${item.title}-${currentIndex + index}`}
              movie={item}
              isDarkTheme={isDarkTheme}
              onTrailerClick={onTrailerClick}
            />
          ))}
        </div>
      </div>

      {totalSlides > 1 && (
        <div
          className="flex justify-center mt-3 sm:mt-4 space-x-1 sm:space-x-2"
          role="tablist"
          aria-label="Навигация по слайдам"
        >
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 hover:scale-125 focus:outline-none focus:ring-1 focus:ring-red-500 ${
                currentSlide === index ? "bg-red-500 scale-125" : "bg-gray-400 hover:bg-gray-300"
              }`}
              aria-label={`Перейти к слайду ${index + 1}`}
              aria-selected={currentSlide === index}
              role="tab"
              type="button"
            />
          ))}
        </div>
      )}
    </div>
  )
}
