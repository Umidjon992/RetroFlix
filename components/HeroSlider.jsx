"use client"

import Link from "next/link"
import { A11y, Autoplay, EffectFade, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { Info, Lock, Play, Star } from "lucide-react"
import Poster from "@/components/Poster"
import { getGenre } from "@/lib/genres"
import { canWatchMovie, getGenreKey, getMoviePath, getPosterSources, getYears } from "@/lib/movie"
import { usePlan } from "@/lib/store"

import "swiper/css"
import "swiper/css/effect-fade"
import "swiper/css/pagination"

// Большой слайдер «Сегодня в эфире» с лучшими фильмами каталога
export default function HeroSlider({ movies = [], onTrailerClick }) {
  const { plan } = usePlan()

  if (movies.length === 0) return null

  return (
    <section aria-label="Сегодня в эфире" className="relative bg-[#0f0c0a] text-[#f3ead9]">
      <Swiper
        modules={[A11y, Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={movies.length > 1}
        speed={700}
        autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        a11y={{ prevSlideMessage: "Предыдущий фильм", nextSlideMessage: "Следующий фильм" }}
        className="hero-swiper"
      >
        {movies.map((movie, index) => {
          const genre = getGenre(getGenreKey(movie))
          const years = getYears(movie)
          const canWatch = canWatchMovie(movie, plan)
          const backdrop = getPosterSources(movie)[0]

          return (
            <SwiperSlide key={movie.title}>
              <div className="film-grain relative overflow-hidden">
                {/* Размытый постер как фон слайда */}
                {backdrop && (
                  <img
                    src={backdrop}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full scale-125 object-cover opacity-45 blur-2xl"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f0c0a] via-[#0f0c0a]/80 to-[#0f0c0a]/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c0a] via-transparent to-transparent" />

                <div className="relative mx-auto flex min-h-[440px] max-w-[1800px] items-center gap-10 px-4 pb-16 pt-10 sm:min-h-[500px] sm:px-6 lg:min-h-[560px] lg:px-10">
                  <div className="max-w-2xl flex-1">
                    <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.2em] text-[#f4b942] sm:text-sm">
                      <span>Сегодня в эфире</span>
                      {genre && <span className="text-white/60">· {genre.single}</span>}
                      {years && <span className="text-white/60">· {years}</span>}
                    </p>

                    {/* Заголовок страницы один — на первом слайде, остальные слайды идут как h2 */}
                    {index === 0 ? (
                      <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">{movie.title}</h1>
                    ) : (
                      <h2 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">{movie.title}</h2>
                    )}

                    <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{movie.description}</p>

                    {typeof movie.rating === "number" && (
                      <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                        <Star className="h-5 w-5 text-[#f4b942]" fill="currentColor" aria-hidden="true" />
                        <span className="text-lg">{movie.rating.toFixed(1)}</span>
                        <span className="font-normal text-white/60">из 5</span>
                      </p>
                    )}

                    <div className="mt-7 flex flex-wrap gap-3">
                      {canWatch ? (
                        <button
                          type="button"
                          onClick={() => onTrailerClick?.(movie)}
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
                          <Lock className="h-4 w-4" aria-hidden="true" />
                          Нужна подписка
                        </Link>
                      )}
                      <Link
                        href={getMoviePath(movie.title)}
                        className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-bold backdrop-blur transition-colors duration-200 hover:bg-white/20"
                      >
                        <Info className="h-4 w-4" aria-hidden="true" />
                        Подробнее
                      </Link>
                    </div>
                  </div>

                  <div className="relative hidden aspect-[2/3] w-56 shrink-0 rotate-2 overflow-hidden rounded-2xl shadow-2xl shadow-black/60 ring-1 ring-white/15 md:block lg:w-64 xl:w-72">
                    <Poster movie={movie} eager={index === 0} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          )
        })}
      </Swiper>
      <div className="film-strip opacity-60" aria-hidden="true" />
    </section>
  )
}
