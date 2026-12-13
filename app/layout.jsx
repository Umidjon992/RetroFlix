import { Manrope, Yeseva_One } from "next/font/google"
import Providers from "@/components/Providers"
import "./globals.css"

const fontSans = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
})

const fontDisplay = Yeseva_One({
  weight: "400",
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
  display: "swap",
})

export const metadata = {
  title: {
    default: "RetroFlix — классика кино",
    template: "%s — RetroFlix",
  },
  description: "Платформа для просмотра классических фильмов, сериалов и мультфильмов",
  keywords: ["классика", "кино", "фильмы", "сериалы", "мультфильмы", "ретро"],
  authors: [{ name: "RetroFlix Team" }],
  creator: "RetroFlix",
  publisher: "RetroFlix",
  robots: "index, follow",
  openGraph: {
    title: "RetroFlix — классика кино",
    description: "Платформа для просмотра классических фильмов, сериалов и мультфильмов",
    type: "website",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title: "RetroFlix — классика кино",
    description: "Платформа для просмотра классических фильмов, сериалов и мультфильмов",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#12100e" },
    { media: "(prefers-color-scheme: light)", color: "#f8f3e8" },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`dark ${fontSans.variable} ${fontDisplay.variable}`} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
