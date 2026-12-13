"use client"

import { useCallback, useMemo, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Calendar, Crown, Film, Gem, Heart, Lock, Play, SearchX, Star } from "lucide-react"
import Footer from "@/components/Footer"
import MovieRow from "@/components/MovieRow"
import Poster from "@/components/Poster"
import SiteHeader from "@/components/SiteHeader"
import TrailerModal from "@/components/TrailerModal"
import { filmsData } from "@/data/filmsData"
import { getGenre } from "@/lib/genres"
import { canWatchMovie, findMovieBySlug, getGenreKey, getPosterSources, getYears } from "@/lib/movie"
import { useFavorites, usePlan } from "@/lib/store"

function Fact({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
        <dd className="mt-0.5 font-semibold">{children}</dd>
      </div>
    </div>
  )
}

export default function MoviePage() {
  const params = useParams()
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug
  const movie = useMemo(() => findMovieBySlug(slug), [slug])

  const { favorites, toggleFavorite } = useFavorites()
  const { plan } = usePlan()
  const [trailerMovie, setTrailerMovie] = useState(null)
  const closeTrailer = useCallback(() => setTrailerMovie(null), [])

  const genreKey = getGenreKey(movie)
  const similar = useMemo(() => {
    if (!movie || !genreKey) return []
    return filmsData[genreKey]
      .filter((item) => item !== movie)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 12)
  }, [movie, genreKey])

  if (!movie) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <SearchX className="mb-5 h-16 w-16 text-muted-foreground" aria-hidden="true" />
          <h1 className="mb-3 text-4xl">Фильм не найден</h1>
          <p className="mb-8 max-w-md text-muted-foreground">Возможно, ссылка устарела или фильм убрали из каталога.</p>
          <Link
            href="/catalog"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-200 hover:scale-105"
          >
            <Film className="h-4 w-4" aria-hidden="true" />
            Вернуться в каталог
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const genre = getGenre(genreKey)
  const years = getYears(movie)
  const canWatch = canWatchMovie(movie, plan)
  const isFavorited = favorites.includes(movie.title)
  const backdrop = getPosterSources(movie)[0]
  const rating = typeof movie.rating === "number" ? movie.rating.toFixed(1) : null

  return (
    <div className="animate-fade-in">
      <SiteHeader />

      <main>
        <div className="film-grain relative overflow-hidden bg-[#0f0c0a] text-[#f3ead9]">
          {backdrop && (
            <img
              src={backdrop}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-2xl"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c0a] via-[#0f0c0a]/70 to-[#0f0c0a]/40" />

          <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
            <Link
              href="/catalog"
              className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition-colors hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Назад в каталог
            </Link>

            <div className="flex flex-col gap-8 md:flex-row md:items-end">
              <div className="relative mx-auto aspect-[2/3] w-56 shrink-0 overflow-hidden rounded-2xl shadow-2xl shadow-black/60 ring-1 ring-white/15 sm:w-64 md:mx-0 lg:w-72">
                <Poster movie={movie} eager />
                {!canWatch && (
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-black/75 py-2.5 text-sm font-bold text-amber-300 backdrop-blur-sm">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    Нужна подписка
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1 text-center md:text-left">
                <p className="mb-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.2em] text-[#f4b942] sm:text-sm md:justify-start">
                  {genre && <span>{genre.single}</span>}
                  {years && <span className="text-white/60">· {years}</span>}
                  {movie.isPro && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f4b942] px-2 py-0.5 text-[11px] tracking-wide text-[#16110d]">
                      <Crown className="h-3 w-3" aria-hidden="true" />
                      Pro
                    </span>
                  )}
                </p>

                <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">{movie.title}</h1>

                {rating && (
                  <p className="mt-4 inline-flex items-center gap-2" aria-label={`Рейтинг ${rating} из 5`}>
                    <Star className="h-6 w-6 text-[#f4b942]" fill="currentColor" aria-hidden="true" />
                    <span className="text-2xl font-bold">{rating}</span>
                    <span className="text-white/60">из 5</span>
                  </p>
                )}

                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:mx-0">
                  {movie.description}
                </p>

                <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
                  {movie.trailer &&
                    (canWatch ? (
                      <button
                        type="button"
                        onClick={() => setTrailerMovie(movie)}
                        className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-transform duration-200 hover:scale-105 active:scale-95"
                      >
                        <Play className="h-4 w-4" fill="currentColor" aria-hidden="true" />
                        Смотреть трейлер
                      </button>
                    ) : (
                      <Link
                        href="/subscription"
                        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#f4b942] px-6 text-sm font-bold text-[#16110d] shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
                      >
                        <Gem className="h-4 w-4" aria-hidden="true" />
                        Оформить подписку
                      </Link>
                    ))}

                  <button
                    type="button"
                    onClick={() => toggleFavorite(movie.title)}
                    aria-pressed={isFavorited}
                    className={`inline-flex h-12 items-center gap-2 rounded-full border px-6 text-sm font-bold backdrop-blur transition-colors duration-200 ${
                      isFavorited
                        ? "border-primary bg-primary/25 text-white"
                        : "border-white/25 bg-white/10 hover:bg-white/20"
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${isFavorited ? "text-primary" : ""}`}
                      fill={isFavorited ? "currentColor" : "none"}
                      aria-hidden="true"
                    />
                    {isFavorited ? "В избранном" : "В избранное"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="film-strip" aria-hidden="true" />

        <section aria-labelledby="facts-title" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <h2 id="facts-title" className="mb-5 text-2xl sm:text-3xl">
            О фильме
          </h2>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Fact icon={genre?.icon || Film} label="Раздел">
              {genre?.title || "Классика"}
            </Fact>
            <Fact icon={Calendar} label="Годы выхода">
              {years || "Не указаны"}
            </Fact>
            <Fact icon={Star} label="Рейтинг">
              {rating ? `${rating} из 5` : "Нет оценки"}
            </Fact>
            <Fact icon={canWatch ? Play : Lock} label="Доступ">
              <span className={canWatch ? "text-emerald-500" : "text-accent"}>
                {canWatch ? "Доступно для просмотра" : "По подписке Medium и выше"}
              </span>
            </Fact>
          </dl>
        </section>

        {similar.length > 0 && (
          <section aria-labelledby="similar-title" className="mx-auto max-w-[1800px] pb-6">
            <h2 id="similar-title" className="mb-2 px-4 text-2xl sm:px-6 sm:text-3xl lg:px-10">
              Похожее
            </h2>
            <MovieRow items={similar} onTrailerClick={setTrailerMovie} label="Похожие фильмы" />
          </section>
        )}
      </main>

      <Footer />
      <TrailerModal movie={trailerMovie} onClose={closeTrailer} />
    </div>
  )
}
