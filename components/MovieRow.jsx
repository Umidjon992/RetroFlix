"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import MovieCard from "@/components/MovieCard"

// Горизонтальная лента карточек: листается свайпом, колесом/тачпадом и стрелками.
export default function MovieRow({ items = [], onTrailerClick, label = "Лента фильмов" }) {
  const trackRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const updateArrows = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    setCanPrev(track.scrollLeft > 4)
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    updateArrows()
    track.addEventListener("scroll", updateArrows, { passive: true })
    const observer = new ResizeObserver(updateArrows)
    observer.observe(track)

    return () => {
      track.removeEventListener("scroll", updateArrows)
      observer.disconnect()
    }
  }, [updateArrows, items.length])

  // При смене набора фильмов (поиск, фильтр) возвращаемся в начало ленты
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 })
  }, [items])

  const scrollByPage = (direction) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth * 0.85, behavior: "smooth" })
  }

  if (!Array.isArray(items) || items.length === 0) return null

  const arrowClass =
    "absolute top-[38%] z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/95 text-foreground shadow-xl backdrop-blur transition-all duration-200 hover:scale-110 hover:border-primary hover:text-primary md:flex"

  return (
    <div className="relative">
      {canPrev && (
        <button type="button" onClick={() => scrollByPage(-1)} aria-label="Назад" className={`${arrowClass} left-1 lg:left-3`}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
      {canNext && (
        <button type="button" onClick={() => scrollByPage(1)} aria-label="Вперёд" className={`${arrowClass} right-1 lg:right-3`}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      <ul
        ref={trackRef}
        aria-label={label}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-3 pt-2 sm:gap-4 sm:scroll-px-6 sm:px-6 lg:scroll-px-10 lg:px-10"
      >
        {items.map((item) => (
          <li
            key={item.title}
            className="w-[42%] shrink-0 snap-start sm:w-[29%] md:w-[22%] lg:w-[17.5%] xl:w-[14.6%] 2xl:w-[12.5%]"
          >
            <MovieCard movie={item} onTrailerClick={onTrailerClick} />
          </li>
        ))}
      </ul>
    </div>
  )
}
