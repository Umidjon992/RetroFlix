"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { RotateCcw, SearchX } from "lucide-react"
import CatalogFilters from "@/components/CatalogFilters"
import Footer from "@/components/Footer"
import HeroSlider from "@/components/HeroSlider"
import LoadingScreen from "@/components/LoadingScreen"
import MovieSection from "@/components/MovieSection"
import ScrollToTop from "@/components/ScrollToTop"
import SiteHeader from "@/components/SiteHeader"
import TrailerModal from "@/components/TrailerModal"
import { filmsData } from "@/data/filmsData"
import { GENRES } from "@/lib/genres"
import { getPosterSources } from "@/lib/movie"
import { usePreload } from "@/lib/usePreload"

// Сколько первых постеров каждого раздела ждём перед показом каталога
const PRELOAD_PER_SECTION = 6

// Разделы каталога в нужном порядке, только с корректными записями
const SECTIONS = GENRES.map(({ key }) => ({
  key,
  items: (Array.isArray(filmsData[key]) ? filmsData[key] : []).filter(
    (item) => item && typeof item === "object" && typeof item.title === "string",
  ),
})).filter((section) => section.items.length > 0)

// В слайдер идут лучшие по рейтингу: два фильма и по одному из остальных разделов
const FEATURED = SECTIONS.flatMap(({ key, items }) =>
  [...items]
    .filter((item) => item.img)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, key === "movies" ? 2 : 1),
)

// Картинки, без которых первый экран выглядел бы пустым
const PRELOAD_URLS = [
  ...new Set(
    [...FEATURED, ...SECTIONS.flatMap(({ items }) => items.slice(0, PRELOAD_PER_SECTION))]
      .map((movie) => getPosterSources(movie)[0])
      .filter(Boolean),
  ),
]

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("all")
  const [trailerMovie, setTrailerMovie] = useState(null)
  const { done, progress, loaded, total } = usePreload(PRELOAD_URLS)

  // Переход по ссылке вида /catalog#series из футера
  useEffect(() => {
    if (!done) return
    const hash = window.location.hash.slice(1)
    if (hash && GENRES.some((genre) => genre.key === hash)) {
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView())
    }
  }, [done])

  const handleGenreChange = useCallback((genre) => {
    setSelectedGenre(genre === "all" || GENRES.some((item) => item.key === genre) ? genre : "all")
  }, [])

  const resetFilters = useCallback(() => {
    setSearchQuery("")
    setSelectedGenre("all")
  }, [])

  const closeTrailer = useCallback(() => setTrailerMovie(null), [])

  const filteredSections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return SECTIONS.filter(({ key }) => selectedGenre === "all" || key === selectedGenre)
      .map(({ key, items }) => ({
        key,
        items: query ? items.filter((item) => item.title.toLowerCase().includes(query)) : items,
      }))
      .filter(({ items }) => items.length > 0)
  }, [searchQuery, selectedGenre])

  const resultCount = filteredSections.reduce((sum, section) => sum + section.items.length, 0)

  if (!done) {
    return (
      <LoadingScreen
        message="Загружаем каталог"
        progress={progress}
        detail={`Загружено ${Math.min(loaded, total)} из ${total}`}
      />
    )
  }

  return (
    <div className="animate-fade-in">
      <SiteHeader />
      <HeroSlider movies={FEATURED} onTrailerClick={setTrailerMovie} />

      <main>
        <CatalogFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedGenre={selectedGenre}
          onGenreChange={handleGenreChange}
          resultCount={resultCount}
        />

        <div className="mx-auto max-w-[1800px]">
          {filteredSections.length > 0 ? (
            filteredSections.map(({ key, items }) => (
              <MovieSection key={key} genre={key} items={items} onTrailerClick={setTrailerMovie} />
            ))
          ) : (
            <div className="px-4 py-20 text-center">
              <SearchX className="mx-auto mb-5 h-16 w-16 text-muted-foreground" aria-hidden="true" />
              <h2 className="mb-3 text-3xl">Ничего не найдено</h2>
              <p className="mx-auto mb-8 max-w-md text-muted-foreground">
                Попробуйте изменить поисковый запрос или выбрать другой раздел.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-200 hover:scale-105 active:scale-95"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <ScrollToTop />
      <TrailerModal movie={trailerMovie} onClose={closeTrailer} />
    </div>
  )
}
