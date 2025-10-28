import "./globals.css"

export const metadata = {
  title: "RetroFlix - Классика кино",
  description: "Платформа для просмотра классических фильмов, сериалов и мультфильмов",
  keywords: "классика, кино, фильмы, сериалы, мультфильмы, ретро",
  authors: [{ name: "RetroFlix Team" }],
  creator: "RetroFlix",
  publisher: "RetroFlix",
  robots: "index, follow",
  openGraph: {
    title: "RetroFlix - Классика кино",
    description: "Платформа для просмотра классических фильмов, сериалов и мультфильмов",
    type: "website",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title: "RetroFlix - Классика кино",
    description: "Платформа для просмотра классических фильмов, сериалов и мультфильмов",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className="antialiased">{children}</body>
    </html>
  )
}
