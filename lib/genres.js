import { BookOpen, Film, Sparkles, Tv } from "lucide-react"

// Разделы каталога: порядок, подписи и иконки
export const GENRES = [
  { key: "movies", label: "Фильмы", title: "Классические фильмы", single: "Фильм", icon: Film },
  { key: "series", label: "Сериалы", title: "Сериалы 50–60-х", single: "Сериал", icon: Tv },
  { key: "cartoons", label: "Мультфильмы", title: "Мультфильмы", single: "Мультфильм", icon: Sparkles },
  { key: "docs", label: "Документальные", title: "Документальные фильмы", single: "Документальный", icon: BookOpen },
]

export function getGenre(key) {
  return GENRES.find((genre) => genre.key === key) || null
}
