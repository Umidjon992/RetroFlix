"use client"

import { useCallback, useMemo, useState } from "react"
import Link from "next/link"
import { Film, Heart, HeartCrack, Star } from "lucide-react"
import Footer from "@/components/Footer"
import MovieCard from "@/components/MovieCard"
import ScrollToTop from "@/components/ScrollToTop"
import SiteHeader from "@/components/SiteHeader"
import TrailerModal from "@/components/TrailerModal"
import { getAllMovies } from "@/lib/movie"
import { useFavorites, useHydrated } from "@/lib/store"

const GRID = "grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"

export default function FavoritesPage() {
  const hydrated = useHydrated()
  const { favorites } = useFavorites()
  const [trailerMovie, setTrailerMovie] = useState(null)
  const closeTrailer = useCallback(() => setTrailerMovie(null), [])

  // Показываем в том порядке, в котором фильмы добавляли в избранное
  const movies = useMemo(() => {
    const byTitle = new Map(getAllMovies().map((movie) => [movie.title, movie]))
    return favorites.map((title) => byTitle.get(title)).filter(Boolean)
  }, [favorites])

  const averageRating = useMemo(() => {
    const rated = movies.filter((movie) => typeof movie.rating === "number")
    if (rated.length === 0) return null
    return (rated.reduce((sum, movie) => sum + movie.rating, 0) / rated.length).toFixed(1)
  }, [movies])

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1800px] flex-1 px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-3 text-3xl sm:text-4xl">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Heart className="h-6 w-6" fill="currentColor" aria-hidden="true" />
              </span>
              Избранное
            </h1>
            <p className="mt-2 text-muted-foreground">Ваши любимые фильмы и сериалы</p>
          </div>

          {hydrated && movies.length > 0 && (
            <dl className="flex gap-3 text-sm">
              <div className="rounded-xl border border-border bg-card px-4 py-2.5">
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Всего</dt>
                <dd className="text-lg font-bold">{movies.length}</dd>
              </div>
              {averageRating && (
                <div className="rounded-xl border border-border bg-card px-4 py-2.5">
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">Средний рейтинг</dt>
                  <dd className="flex items-center gap-1 text-lg font-bold">
                    <Star className="h-4 w-4 text-accent" fill="currentColor" aria-hidden="true" />
                    {averageRating}
                  </dd>
                </div>
              )}
            </dl>
          )}
        </div>

        {!hydrated ? (
          // Избранное хранится в браузере, поэтому до его чтения показываем «скелет»
          <div className={GRID} role="status" aria-label="Загрузка избранного">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="aspect-[2/3] animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : movies.length === 0 ? (
          <div className="py-16 text-center">
            <HeartCrack className="mx-auto mb-5 h-16 w-16 text-muted-foreground" aria-hidden="true" />
            <h2 className="mb-3 text-3xl">Пока нет избранных фильмов</h2>
            <p className="mx-auto mb-8 max-w-md text-muted-foreground">
              Нажмите на сердечко на карточке фильма — и он появится здесь.
            </p>
            <Link
              href="/catalog"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-200 hover:scale-105"
            >
              <Film className="h-4 w-4" aria-hidden="true" />
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <ul className={GRID} aria-label="Список избранных фильмов">
            {movies.map((movie) => (
              <li key={movie.title}>
                <MovieCard movie={movie} onTrailerClick={setTrailerMovie} />
              </li>
            ))}
          </ul>
        )}
      </main>

      <Footer />
      <ScrollToTop />
      <TrailerModal movie={trailerMovie} onClose={closeTrailer} />
    </div>
  )
}
