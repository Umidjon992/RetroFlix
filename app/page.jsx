"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const [isAnimating, setIsAnimating] = useState(false)
  const router = useRouter()
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const turnOnTV = useCallback(() => {
    if (isAnimating) return

    setIsAnimating(true)

    timeoutRef.current = setTimeout(() => {
      try {
        router.push("/catalog")
      } catch (error) {
        console.error("Navigation error:", error)
        setIsAnimating(false)
      }
    }, 1500)
  }, [isAnimating, router])

  const handleKeyDown = useCallback(
    (e) => {
      if ((e.key === "Enter" || e.key === " ") && !isAnimating) {
        e.preventDefault()
        turnOnTV()
      }
    },
    [turnOnTV, isAnimating],
  )

  return (
    <div className="bg-black flex flex-col justify-center items-center h-screen overflow-hidden font-sans p-4">
      <main className="flex flex-col items-center">
        <div className="transform-gpu">
          <div
            className={`cursor-pointer transition-transform duration-300 hover:scale-105 focus:scale-105 focus:outline-none rounded-2xl ${
              isAnimating ? "animate-pulse" : ""
            }`}
            onClick={turnOnTV}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="button"
            aria-label="Включить RetroFlix - нажмите для перехода к каталогу"
            aria-disabled={isAnimating}
          >
            <div
              className={`
            relative bg-gradient-to-b from-amber-700 via-amber-800 to-amber-900 
            border-8 border-amber-600 rounded-2xl shadow-2xl
            transition-all duration-1000 ease-in-out z-10
            w-[320px] h-[240px] 
            sm:w-[400px] sm:h-[300px] 
            md:w-[500px] md:h-[380px] 
            lg:w-[600px] lg:h-[450px]
            ${isAnimating ? "scale-[3] opacity-0" : ""}
          `}
              style={{
                boxShadow: `
                inset 0 0 30px rgba(0,0,0,0.6),
                0 0 50px rgba(0,0,0,0.8),
                0 20px 40px rgba(0,0,0,0.6)
              `,
              }}
            >
              <div className="absolute w-1 h-16 sm:h-20 lg:h-24 bg-gradient-to-t from-gray-600 to-gray-300 -top-16 sm:-top-20 lg:-top-24 left-[30%] origin-bottom transform -rotate-12 shadow-lg rounded-full">
                <div className="absolute w-2 h-2 bg-gray-200 rounded-full -top-1 -left-0.5 shadow-sm"></div>
              </div>

              <div className="absolute w-1 h-16 sm:h-20 lg:h-24 bg-gradient-to-t from-gray-600 to-gray-300 -top-16 sm:-top-20 lg:-top-24 right-[30%] origin-bottom transform rotate-12 shadow-lg rounded-full">
                <div className="absolute w-2 h-2 bg-gray-200 rounded-full -top-1 -left-0.5 shadow-sm"></div>
              </div>

              <div
                className={`
              w-[70%] h-[60%] bg-black mx-auto mt-8 sm:mt-12 lg:mt-16 mb-4 rounded-xl shadow-inner
              border-4 border-gray-800 relative overflow-hidden
              ${isAnimating ? "bg-white animate-pulse" : ""}
            `}
                style={{
                  boxShadow: `
                  inset 0 0 40px rgba(0,0,0,0.9),
                  0 0 20px rgba(0,0,0,0.6)
                `,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-xl"></div>

                {!isAnimating && (
                  <>
                    <div className="absolute inset-0 opacity-20" aria-hidden="true">
                      <div
                        className="w-full h-full bg-gray-800"
                        style={{
                          backgroundImage: `
                        radial-gradient(circle at 25% 25%, #555 1px, transparent 1px),
                        radial-gradient(circle at 75% 75%, #555 1px, transparent 1px)
                      `,
                          backgroundSize: "4px 4px",
                        }}
                      ></div>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-gray-600 text-xs sm:text-sm font-bold opacity-30">RetroFlix</div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-center items-center gap-3 sm:gap-4 mt-2">
                <div
                  className="w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-b from-gray-300 to-gray-600 rounded-full shadow-inner border border-gray-700 relative"
                  aria-hidden="true"
                >
                  <div className="absolute inset-1 bg-gray-400 rounded-full"></div>
                </div>

                <div
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full shadow-inner border-2 relative transition-all duration-500 ${
                    isAnimating
                      ? "bg-gradient-to-b from-green-400 to-green-600 border-green-700"
                      : "bg-gradient-to-b from-red-400 to-red-600 border-red-700"
                  }`}
                  aria-hidden="true"
                >
                  <div
                    className={`absolute inset-1 rounded-full transition-all duration-500 ${
                      isAnimating ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {isAnimating && (
                      <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-75"></div>
                    )}
                  </div>
                </div>

                <div
                  className="w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-b from-gray-300 to-gray-600 rounded-full shadow-inner border border-gray-700 relative"
                  aria-hidden="true"
                >
                  <div className="absolute inset-1 bg-gray-400 rounded-full"></div>
                </div>
              </div>

              <div
                className="absolute -bottom-4 left-8 w-6 h-6 bg-gradient-to-b from-amber-600 to-amber-800 rounded-b-lg shadow-lg transform rotate-3"
                aria-hidden="true"
              ></div>
              <div
                className="absolute -bottom-4 right-8 w-6 h-6 bg-gradient-to-b from-amber-600 to-amber-800 rounded-b-lg shadow-lg transform -rotate-3"
                aria-hidden="true"
              ></div>
            </div>

            <div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-[80%] h-8 bg-black/40 rounded-full blur-xl"
              aria-hidden="true"
            ></div>
          </div>
        </div>

        <div className="mt-6 text-center text-gray-400" role="complementary">
          <p className="text-sm sm:text-base mb-2">🎬 Нажмите на телевизор чтобы включить RetroFlix</p>
          <div className="flex items-center justify-center gap-2 text-xs opacity-60">
            <span aria-hidden="true">📺</span>
            <span>Классика кино ждёт вас</span>
            <span aria-hidden="true">🍿</span>
          </div>
        </div>
      </main>
    </div>
  )
}
