import Link from "next/link"
import { Film } from "lucide-react"
import { LogoMark } from "@/components/Logo"

export const metadata = {
  title: "Страница не найдена",
}

export default function NotFound() {
  return (
    <main className="film-grain flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <LogoMark className="mb-6 h-20 w-20" />
      <p className="font-display text-7xl text-primary sm:text-8xl">404</p>
      <h1 className="mt-2 text-3xl sm:text-4xl">Страница не найдена</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        Кажется, эта страница ушла в архив вместе с классическими фильмами.
      </p>
      <Link
        href="/catalog"
        className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-200 hover:scale-105"
      >
        <Film className="h-4 w-4" aria-hidden="true" />
        Вернуться в каталог
      </Link>
    </main>
  )
}
