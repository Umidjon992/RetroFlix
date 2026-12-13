"use client"

import Link from "next/link"
import { Crown, Heart, Lock, Play, Star } from "lucide-react"
import Poster from "@/components/Poster"
import { canWatchMovie, getMoviePath, getYears } from "@/lib/movie"
import { useFavorites, usePlan } from "@/lib/store"

export default function MovieCard({ movie, onTrailerClick }) {
  const { favorites, toggleFavorite } = useFavorites()
  const { plan } = usePlan()

  if (!movie || typeof movie !== "object" || typeof movie.title !== "string") return null

  const { title, description = "", rating, trailer, isPro = false } = movie
  const href = getMoviePath(title)
  const isFavorited = favorites.includes(title)
  const canWatch = canWatchMovie(movie, plan)
  const years = getYears(movie)

  return (
    <article className="group relative">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-muted shadow-lg shadow-black/20 ring-1 ring-border transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-primary/20 group-hover:ring-primary/60 group-focus-within:ring-primary/60">
        <Poster
          movie={movie}
          className="transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1280px) 15vw, (min-width: 768px) 22vw, 42vw"
        />

        {/* Затемнение и описание при наведении */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <p className="pr-11 text-xs leading-snug text-white/90 line-clamp-4">{description}</p>
        </div>

        {/* Вся карточка — ссылка на страницу фильма */}
        <Link href={href} className="absolute inset-0 z-10" tabIndex={-1} aria-hidden="true" />

        {isPro && (
          <span
            className={`pointer-events-none absolute left-2 top-2 z-20 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold uppercase tracking-wide shadow-md ${
              canWatch ? "bg-accent text-accent-foreground" : "bg-black/75 text-amber-300 backdrop-blur-sm"
            }`}
          >
            {canWatch ? (
              <Crown className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Lock className="h-3 w-3" aria-hidden="true" />
            )}
            Pro
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(title)}
          aria-pressed={isFavorited}
          aria-label={isFavorited ? `Убрать «${title}» из избранного` : `Добавить «${title}» в избранное`}
          title={isFavorited ? "Убрать из избранного" : "Добавить в избранное"}
          className={`absolute right-2 top-2 z-20 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95 ${
            isFavorited ? "bg-primary text-primary-foreground shadow-md" : "bg-black/55 text-white hover:bg-primary"
          }`}
        >
          <Heart className="h-4 w-4" fill={isFavorited ? "currentColor" : "none"} aria-hidden="true" />
        </button>

        {trailer &&
          (canWatch ? (
            <button
              type="button"
              onClick={() => onTrailerClick?.(movie)}
              aria-label={`Смотреть трейлер: ${title}`}
              title="Смотреть трейлер"
              className="absolute bottom-2 right-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-200 hover:scale-110 active:scale-95 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100"
            >
              <Play className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden="true" />
            </button>
          ) : (
            <Link
              href="/subscription"
              aria-label={`Нужна подписка, чтобы смотреть «${title}»`}
              title="Нужна подписка Medium, Pro или Ultra"
              className="absolute bottom-2 right-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-amber-300 shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
            </Link>
          ))}
      </div>

      <div className="mt-2.5 px-0.5">
        <h3 className="font-sans text-sm font-semibold leading-snug line-clamp-1">
          <Link href={href} className="rounded-sm transition-colors hover:text-primary">
            {title}
          </Link>
        </h3>
        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
          {typeof rating === "number" && (
            <span className="inline-flex items-center gap-1 font-semibold text-foreground">
              <Star className="h-3.5 w-3.5 text-accent" fill="currentColor" aria-hidden="true" />
              <span aria-label={`Рейтинг ${rating.toFixed(1)} из 5`}>{rating.toFixed(1)}</span>
            </span>
          )}
          {years && <span>{years}</span>}
        </div>
      </div>
    </article>
  )
}
