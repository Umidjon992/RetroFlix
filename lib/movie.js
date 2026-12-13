import { filmsData } from "@/data/filmsData"

// Общие функции для работы с фильмами: слаги, трейлеры, доступ, рейтинг.

export function slugify(title) {
  if (typeof title !== "string") return ""
  return title
    .toLowerCase()
    .replace(/[^a-zа-яё0-9]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
}

export function getMoviePath(title) {
  return `/movie/${encodeURIComponent(slugify(title))}`
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export function findMovieBySlug(rawSlug) {
  if (typeof rawSlug !== "string" || !rawSlug) return null
  // Параметр может прийти как закодированным, так и уже раскодированным
  const slug = safeDecode(rawSlug).toLowerCase()

  for (const items of Object.values(filmsData)) {
    if (!Array.isArray(items)) continue
    const found = items.find((item) => item && slugify(item.title) === slug)
    if (found) return found
  }
  return null
}

export function getYouTubeId(url) {
  if (typeof url !== "string") return null
  const match = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|shorts\/|watch\?(?:.*&)?v=))([\w-]{11})/)
  return match ? match[1] : null
}

// Ссылка, которую можно вставить в iframe (youtu.be и watch?v= в iframe не открываются)
export function toEmbedUrl(url) {
  const id = getYouTubeId(url)
  if (id) return `https://www.youtube.com/embed/${id}`
  return typeof url === "string" ? url.trim() : ""
}

// Ссылка для открытия в новой вкладке
export function toWatchUrl(url) {
  const id = getYouTubeId(url)
  if (id) return `https://www.youtube.com/watch?v=${id}`
  return typeof url === "string" ? url.trim() : ""
}

// PRO-контент доступен только на платных подписках, остальное — всем
export function canWatchMovie(movie, plan) {
  if (!movie) return false
  return !movie.isPro || (typeof plan === "string" && plan !== "basic")
}

export function getAllMovies() {
  return Object.values(filmsData)
    .filter(Array.isArray)
    .flat()
    .filter((item) => item && typeof item.title === "string")
}

// Ключ раздела каталога, в котором лежит фильм: movies / series / cartoons / docs
export function getGenreKey(movie) {
  if (!movie) return null
  for (const [key, items] of Object.entries(filmsData)) {
    if (Array.isArray(items) && items.includes(movie)) return key
  }
  return null
}

// Годы выхода берём из описания: «1942» или «1959–1964»
export function getYears(movie) {
  if (!movie || typeof movie.description !== "string") return null
  const match = movie.description.match(/\b(1[89]\d{2}|20\d{2})(?:\s*[–-]\s*(1[89]\d{2}|20\d{2}))?/)
  if (!match) return null
  return match[2] ? `${match[1]}–${match[2]}` : match[1]
}

// Список картинок постера по убыванию приоритета: сам постер, затем кадр из трейлера
export function getPosterSources(movie) {
  if (!movie) return []
  const sources = []
  if (typeof movie.img === "string" && movie.img.trim()) sources.push(movie.img.trim())
  const id = getYouTubeId(movie.trailer)
  if (id) sources.push(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)
  return sources
}
