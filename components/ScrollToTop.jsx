"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUp } from "lucide-react"

const RADIUS = 22
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// Кнопка «наверх» с кольцом, показывающим, сколько страницы прокручено
export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const frameRef = useRef(null)

  useEffect(() => {
    const update = () => {
      frameRef.current = null
      const scrolled = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(Math.max(scrolled / max, 0), 1) : 0)
      setIsVisible(scrolled > 400)
    }

    const handleScroll = () => {
      if (frameRef.current === null) frameRef.current = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    }
  }, [])

  if (!isVisible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Вернуться наверх"
      title="Наверх"
      className="animate-fade-in fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30 transition-transform duration-200 hover:scale-110 active:scale-95"
    >
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r={RADIUS} stroke="rgba(255,255,255,0.25)" strokeWidth="2" fill="none" />
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          stroke="white"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      <ArrowUp className="relative h-5 w-5" aria-hidden="true" />
    </button>
  )
}
