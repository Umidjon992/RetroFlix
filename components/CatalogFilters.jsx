"use client"

import { LayoutGrid, Search, X } from "lucide-react"
import { GENRES } from "@/lib/genres"

// Поиск по названию и переключатель разделов каталога
export default function CatalogFilters({ searchQuery, onSearchChange, selectedGenre, onGenreChange, resultCount }) {
  const options = [{ key: "all", label: "Все", icon: LayoutGrid }, ...GENRES]

  return (
    <div className="mx-auto flex max-w-[1800px] flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
      <div role="group" aria-label="Раздел каталога" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {options.map(({ key, label, icon: Icon }) => {
          const active = selectedGenre === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => onGenreChange(key)}
              aria-pressed={active}
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-200 ${
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25"
                  : "border-border bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden shrink-0 text-sm text-muted-foreground sm:inline" aria-live="polite">
          Найдено: {resultCount}
        </span>
        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="text"
            inputMode="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по названию"
            aria-label="Поиск по названию"
            className="h-11 w-full rounded-full border border-border bg-card pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Очистить поиск"
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
