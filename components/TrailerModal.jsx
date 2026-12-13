"use client"

import { useEffect, useRef } from "react"
import { ExternalLink, X } from "lucide-react"
import { toEmbedUrl, toWatchUrl } from "@/lib/movie"

// Окно с трейлером. movie = null — окно закрыто.
export default function TrailerModal({ movie, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const isOpen = Boolean(movie)

  useEffect(() => {
    if (!isOpen) return

    const previousFocus = document.activeElement
    const originalOverflow = document.body.style.overflow
    const originalPaddingRight = document.body.style.paddingRight
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth

    // Блокируем прокрутку страницы под окном
    document.body.style.overflow = "hidden"
    if (scrollBarWidth > 0) document.body.style.paddingRight = `${scrollBarWidth}px`

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onCloseRef.current?.()
        return
      }

      // Удерживаем фокус внутри окна
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll("button, [href], iframe")
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPaddingRight
      document.removeEventListener("keydown", handleKeyDown)
      if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus()
    }
  }, [isOpen])

  if (!isOpen) return null

  const embedUrl = toEmbedUrl(movie.trailer)
  const watchUrl = toWatchUrl(movie.trailer)

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="trailer-title"
        className="animate-slide-up w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#16110d] text-[#f3ead9] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
          <h2 id="trailer-title" className="truncate text-lg sm:text-xl">
            {movie.title}
            <span className="ml-2 font-sans text-sm text-white/50">трейлер</span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={() => onClose?.()}
            aria-label="Закрыть трейлер"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          {embedUrl ? (
            <iframe
              src={`${embedUrl}?autoplay=1&rel=0`}
              className="h-full w-full"
              title={`Трейлер: ${movie.title}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center text-white/70" role="alert">
              Для этого фильма трейлер пока не добавлен.
            </div>
          )}
        </div>

        {watchUrl && (
          <p className="px-4 py-3 text-sm text-white/60 sm:px-5">
            Видео не воспроизводится?{" "}
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#f4b942] underline-offset-4 hover:underline"
            >
              Открыть на YouTube
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </p>
        )}
      </div>
    </div>
  )
}
