import MovieRow from "@/components/MovieRow"
import { getGenre } from "@/lib/genres"

export default function MovieSection({ genre, items, onTrailerClick }) {
  const info = getGenre(genre)
  const Icon = info?.icon
  const title = info?.title || genre

  return (
    <section id={genre} aria-labelledby={`section-${genre}`} className="scroll-mt-24 py-5 sm:py-7">
      <div className="mb-2 flex items-end justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <h2 id={`section-${genre}`} className="flex items-center gap-3 text-2xl sm:text-3xl">
          {Icon && (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
          )}
          {title}
        </h2>
        <span className="shrink-0 pb-1 text-sm text-muted-foreground">{items.length} в подборке</span>
      </div>
      <MovieRow items={items} onTrailerClick={onTrailerClick} label={title} />
    </section>
  )
}
