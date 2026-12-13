"use client"

import { useEffect } from "react"
import { ThemeProvider } from "next-themes"
import { KEYS, useFlag } from "@/lib/store"

function RainbowMode() {
  const isRainbow = useFlag(KEYS.rainbow)

  useEffect(() => {
    document.documentElement.classList.toggle("rainbow", isRainbow)
  }, [isRainbow])

  return null
}

export default function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="retroflixTheme"
      disableTransitionOnChange
    >
      <RainbowMode />
      {children}
    </ThemeProvider>
  )
}
