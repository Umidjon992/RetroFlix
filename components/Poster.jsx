"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Clapperboard } from "lucide-react"
import { getPosterSources } from "@/lib/movie"

// Постер фильма. Если основная картинка недоступна, пробует кадр из трейлера,
// а если и он не загрузился — рисует аккуратную заглушку с названием.
export default function Poster({ movie, className = "", eager = false, sizes }) {
  const sources = useMemo(() => getPosterSources(movie), [movie])
  const [index, setIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    setIndex(0)
    setLoaded(false)
  }, [sources])

  // Картинка могла загрузиться (или сломаться) ещё до гидратации — тогда события уже не придут
  useEffect(() => {
    const img = imgRef.current
    if (!img || !img.complete) return
    if (img.naturalWidth > 0) setLoaded(true)
    else setIndex((current) => current + 1)
  }, [index, sources])

  const src = sources[index]

  if (!src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-muted to-card p-4 text-center ${className}`}
        role="img"
        aria-label={`Постер недоступен: ${movie?.title || ""}`}
      >
        <Clapperboard className="h-10 w-10 text-primary/70" aria-hidden="true" />
        <span className="font-display text-sm leading-tight text-muted-foreground line-clamp-3">{movie?.title}</span>
      </div>
    )
  }

  return (
    <>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-muted" aria-hidden="true" />}
      {/* key заставляет браузер заново создать <img> при смене источника */}
      <img
        key={src}
        ref={imgRef}
        src={src}
        alt={`Постер: ${movie.title}`}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setLoaded(false)
          setIndex((current) => current + 1)
        }}
        className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
      />
    </>
  )
}
