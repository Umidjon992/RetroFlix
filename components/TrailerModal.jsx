"use client"

import { useEffect, useCallback, useRef } from "react"

export default function TrailerModal({ isOpen, trailerUrl, onClose }) {
  const modalRef = useRef(null)
  const previousFocusRef = useRef(null)

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onClose()
      }

      // Trap focus within modal
      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault()
            lastElement?.focus()
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault()
            firstElement?.focus()
          }
        }
      }
    },
    [onClose],
  )

  const handleBackdropClick = useCallback(
    (e) => {
      if (e.target === e.currentTarget) {
        onClose()
      }
    },
    [onClose],
  )

  useEffect(() => {
    if (isOpen) {
      // Сохраняем текущий фокус
      previousFocusRef.current = document.activeElement

      // Предотвращаем скролл страницы
      const originalStyle = window.getComputedStyle(document.body).overflow
      const originalPaddingRight = document.body.style.paddingRight
      const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth

      document.body.style.overflow = "hidden"
      document.body.style.paddingRight = `${scrollBarWidth}px`

      // Добавляем обработчик клавиатуры
      document.addEventListener("keydown", handleKeyDown)

      // Фокус на модальном окне
      setTimeout(() => {
        if (modalRef.current) {
          const closeButton = modalRef.current.querySelector('button[aria-label="Закрыть трейлер"]')
          closeButton?.focus()
        }
      }, 100)

      return () => {
        document.body.style.overflow = originalStyle
        document.body.style.paddingRight = originalPaddingRight
        document.removeEventListener("keydown", handleKeyDown)

        // Возвращаем фокус
        if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
          previousFocusRef.current.focus()
        }
      }
    }
  }, [isOpen, handleKeyDown])

  if (!isOpen) return null

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 bg-black/85 flex justify-center items-center z-30 p-3 sm:p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="trailer-title"
      aria-describedby="trailer-description"
    >
      <div className="relative w-full max-w-[95vw] sm:max-w-[90vw] max-h-[80vh]">
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 sm:-top-14 sm:-right-4 text-2xl sm:text-3xl lg:text-4xl text-white cursor-pointer select-none font-bold transition-all duration-300 hover:text-red-500 hover:scale-110 z-40 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-black/50 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-black"
          aria-label="Закрыть трейлер"
          type="button"
        >
          ×
        </button>

        {trailerUrl ? (
          <div className="relative">
            <iframe
              src={trailerUrl}
              className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-lg shadow-2xl bg-black"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; encrypted-media"
              title="Трейлер фильма"
              id="trailer-title"
              loading="lazy"
            />
            <div id="trailer-description" className="sr-only">
              Видео трейлер фильма. Используйте Escape для закрытия.
            </div>
          </div>
        ) : (
          <div className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] bg-gray-800 rounded-lg flex items-center justify-center">
            <div className="text-white text-center" role="alert">
              <div className="text-4xl mb-4" aria-hidden="true">
                ⚠️
              </div>
              <h2 id="trailer-title" className="text-xl font-bold mb-2">
                Ошибка загрузки трейлера
              </h2>
              <p id="trailer-description" className="mb-4">
                Не удалось загрузить видео. Проверьте подключение к интернету.
              </p>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                type="button"
              >
                Закрыть
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
