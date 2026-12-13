"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Power } from "lucide-react"
import Logo from "@/components/Logo"

// Заставка: старый телевизор. По нажатию он «включается» и открывает каталог.
export default function HomePage() {
  const [isOn, setIsOn] = useState(false)
  const router = useRouter()
  const timeoutRef = useRef(null)

  useEffect(() => {
    // Заранее подгружаем код каталога, чтобы переход был мгновенным
    router.prefetch("/catalog")
    return () => clearTimeout(timeoutRef.current)
  }, [router])

  const turnOn = useCallback(() => {
    if (isOn) return
    setIsOn(true)
    timeoutRef.current = setTimeout(() => router.push("/catalog"), 700)
  }, [isOn, router])

  return (
    <main className="film-grain flex min-h-screen flex-col items-center justify-center gap-10 overflow-hidden bg-[#0f0c0a] px-4 py-10 text-[#f3ead9]">
      <Logo markClassName="h-12 w-12" textClassName="text-4xl" />

      <button
        type="button"
        onClick={turnOn}
        disabled={isOn}
        aria-label="Включить телевизор и перейти в каталог"
        className="group relative mt-10 rounded-[2rem] transition-transform duration-300 hover:scale-[1.02] focus-visible:scale-[1.02] disabled:cursor-default"
      >
        {/* Антенны */}
        <span
          className="absolute -top-16 left-[32%] h-20 w-1 origin-bottom -rotate-[22deg] rounded-full bg-gradient-to-t from-[#8a7a66] to-[#f4b942]"
          aria-hidden="true"
        />
        <span
          className="absolute -top-16 right-[32%] h-20 w-1 origin-bottom rotate-[22deg] rounded-full bg-gradient-to-t from-[#8a7a66] to-[#f4b942]"
          aria-hidden="true"
        />

        {/* Корпус */}
        <span
          className={`relative flex h-[230px] w-[310px] items-stretch gap-4 rounded-[2rem] border-4 border-[#5c2e1c] bg-gradient-to-b from-[#b1552f] to-[#7a3519] p-5 shadow-[0_30px_60px_rgba(0,0,0,0.7),inset_0_2px_0_rgba(255,255,255,0.15)] sm:h-[300px] sm:w-[420px] md:h-[370px] md:w-[520px]`}
        >
          {/* Экран */}
          <span
            className={`relative flex flex-1 items-center justify-center overflow-hidden rounded-[1.4rem] border-4 border-[#16110d] shadow-[inset_0_0_40px_rgba(0,0,0,0.9)] transition-all duration-500 ${
              isOn ? "bg-[#fbf3e2] shadow-[inset_0_0_40px_rgba(244,185,66,0.55),0_0_60px_rgba(251,243,226,0.35)]" : "bg-[#16110d]"
            }`}
          >
            <span
              className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span
              className={`font-display tracking-wide transition-all duration-500 ${
                isOn
                  ? "scale-110 text-2xl text-[#16110d] sm:text-4xl"
                  : "text-lg text-white/25 group-hover:text-white/50 sm:text-2xl"
              }`}
            >
              Retro<span className={isOn ? "text-[#e2452f]" : ""}>Flix</span>
            </span>
            {isOn && (
              <span
                className="absolute inset-x-8 bottom-5 h-1 overflow-hidden rounded-full bg-[#16110d]/15"
                aria-hidden="true"
              >
                <span className="block h-full w-1/3 animate-[loading-slide_1.2s_ease-in-out_infinite] rounded-full bg-[#e2452f]" />
              </span>
            )}
          </span>

          {/* Панель управления */}
          <span className="flex w-12 flex-col items-center justify-between py-2 sm:w-14" aria-hidden="true">
            <span className="h-8 w-8 rounded-full border-2 border-[#16110d]/60 bg-gradient-to-b from-[#f4b942] to-[#a8741a] sm:h-10 sm:w-10" />
            <span className="h-8 w-8 rounded-full border-2 border-[#16110d]/60 bg-gradient-to-b from-[#d8c8ae] to-[#8a7a66] sm:h-10 sm:w-10" />
            <span className="flex flex-col gap-1.5">
              <span className="h-1 w-8 rounded-full bg-[#16110d]/50" />
              <span className="h-1 w-8 rounded-full bg-[#16110d]/50" />
              <span className="h-1 w-8 rounded-full bg-[#16110d]/50" />
            </span>
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300 ${
                isOn ? "bg-emerald-400 text-emerald-950 shadow-[0_0_14px_#34d399]" : "bg-[#16110d] text-[#e2452f]"
              }`}
            >
              <Power className="h-4 w-4" />
            </span>
          </span>
        </span>

        {/* Ножки */}
        <span
          className="absolute -bottom-4 left-12 h-5 w-4 rounded-b-md bg-[#5c2e1c]"
          aria-hidden="true"
        />
        <span
          className="absolute -bottom-4 right-12 h-5 w-4 rounded-b-md bg-[#5c2e1c]"
          aria-hidden="true"
        />
      </button>

      <div className="mt-2 text-center" aria-live="polite">
        <p className="text-base sm:text-lg">{isOn ? "Включаем…" : "Нажмите на телевизор, чтобы включить RetroFlix"}</p>
        <p className="mt-1 text-sm text-white/50">Классика кино ждёт вас</p>
      </div>
    </main>
  )
}
