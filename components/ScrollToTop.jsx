"use client"

import { useState, useEffect, useCallback, useRef } from "react"

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const rafRef = useRef(null)
  const isScrollingRef = useRef(false)

  const updateScrollState = useCallback(() => {
    if (typeof window === "undefined") return

    const scrolled = window.pageYOffset || document.documentElement.scrollTop
    const maxHeight =
      Math.max(
        document.body.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.clientHeight,
        document.documentElement.scrollHeight,
        document.documentElement.offsetHeight,
      ) - window.innerHeight

    const progress = maxHeight > 0 ? Math.min(Math.max((scrolled / maxHeight) * 100, 0), 100) : 0

    setScrollProgress(progress)
    setIsVisible(scrolled > 200)
    isScrollingRef.current = false
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return

    updateScrollState()

    const handleScroll = () => {
      if (!isScrollingRef.current) {
        isScrollingRef.current = true
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current)
        }
        rafRef.current = requestAnimationFrame(updateScrollState)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [updateScrollState])

  const scrollToTop = useCallback(() => {
    if (typeof window === "undefined") return

    try {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    } catch (error) {
      window.scrollTo(0, 0)
    }
  }, [])

  if (!isVisible) return null

  const circumference = 2 * Math.PI * 22
  const strokeDashoffset = circumference * (1 - scrollProgress / 100)

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-red-600 via-red-500 to-pink-500 hover:from-red-500 hover:via-red-400 hover:to-pink-400 text-white border-none rounded-full shadow-xl shadow-red-600/30 z-20 transition-all duration-300 transform hover:scale-110 active:scale-95 group flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 backdrop-blur-sm"
      aria-label="Вернуться наверх"
      type="button"
    >
      {/* Анимированный прогресс-ринг */}
      <svg className="absolute inset-0 w-full h-full transform -rotate-90" aria-hidden="true">
        <circle cx="50%" cy="50%" r="22" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none" />
        <circle
          cx="50%"
          cy="50%"
          r="22"
          stroke="white"
          strokeWidth="2"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-300 drop-shadow-sm"
          strokeLinecap="round"
        />
      </svg>

      {/* Стрелка с анимацией */}
      <div className="relative z-10 transition-all duration-300 group-hover:animate-bounce">
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6 drop-shadow-sm"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8z" transform="rotate(-90 12 12)" />
        </svg>
      </div>

      {/* Светящийся эффект при ховере */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      {/* Пульсирующий эффект */}
      <div className="absolute inset-0 rounded-full bg-red-500/30 animate-ping opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
    </button>
  )
}
