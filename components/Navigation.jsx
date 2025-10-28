"use client"

import { useState } from "react"

export default function Navigation({ isDarkTheme, selectedGenre, onGenreSelect }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const genres = [
    { key: "movies", label: "Фильмы", icon: "🎬" },
    { key: "series", label: "Сериалы", icon: "📺" },
    { key: "cartoons", label: "Мультики", icon: "🎨" },
    { key: "docs", label: "Доки", icon: "📚" },
  ]

  const handleGenreClick = (genreKey) => {
    onGenreSelect(genreKey)
    setIsMenuOpen(false)

    const section = document.getElementById(genreKey)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  }

  const navigateTo = (path) => {
    window.location.href = path
  }

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        className={`hidden lg:flex justify-center items-center gap-3 py-3 px-4 transition-all duration-300 ${
          isDarkTheme ? "bg-black/90 backdrop-blur-sm" : "bg-white/90 backdrop-blur-sm"
        } shadow-lg`}
      >
        {genres.map((genre) => (
          <button
            key={genre.key}
            onClick={() => handleGenreClick(genre.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
              selectedGenre === genre.key
                ? "bg-red-600 text-white shadow-md"
                : isDarkTheme
                  ? "text-gray-300 hover:text-white hover:bg-gray-800"
                  : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            <span className="text-base">{genre.icon}</span>
            <span>{genre.label}</span>
          </button>
        ))}

        <div className="w-px h-6 bg-gray-400 mx-1"></div>

        <button
          onClick={() => navigateTo("/favorites")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
            isDarkTheme
              ? "text-gray-300 hover:text-white hover:bg-gray-800"
              : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
          }`}
        >
          <span className="text-base">❤️</span>
          <span>Избранное</span>
        </button>

        <button
          onClick={() => navigateTo("/subscription")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
            isDarkTheme
              ? "text-gray-300 hover:text-white hover:bg-gray-800"
              : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
          }`}
        >
          <span className="text-base">💎</span>
          <span>Подписка</span>
        </button>
      </nav>

      {/* Tablet Navigation */}
      <nav
        className={`hidden md:flex lg:hidden justify-center items-center gap-2 py-2 px-3 transition-all duration-300 ${
          isDarkTheme ? "bg-black/90 backdrop-blur-sm" : "bg-white/90 backdrop-blur-sm"
        } shadow-lg overflow-x-auto`}
      >
        {genres.map((genre) => (
          <button
            key={genre.key}
            onClick={() => handleGenreClick(genre.key)}
            className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg text-xs font-medium transition-all duration-300 min-w-[60px] ${
              selectedGenre === genre.key
                ? "bg-red-600 text-white shadow-md"
                : isDarkTheme
                  ? "text-gray-300 hover:text-white hover:bg-gray-800"
                  : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            <span className="text-lg">{genre.icon}</span>
            <span className="leading-tight">{genre.label}</span>
          </button>
        ))}

        <div className="w-px h-12 bg-gray-400 mx-1"></div>

        <button
          onClick={() => navigateTo("/favorites")}
          className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg text-xs font-medium transition-all duration-300 min-w-[60px] ${
            isDarkTheme
              ? "text-gray-300 hover:text-white hover:bg-gray-800"
              : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
          }`}
        >
          <span className="text-lg">❤️</span>
          <span className="leading-tight">Избранное</span>
        </button>

        <button
          onClick={() => navigateTo("/subscription")}
          className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg text-xs font-medium transition-all duration-300 min-w-[60px] ${
            isDarkTheme
              ? "text-gray-300 hover:text-white hover:bg-gray-800"
              : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
          }`}
        >
          <span className="text-lg">💎</span>
          <span className="leading-tight">Подписка</span>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div
          className={`flex justify-between items-center px-4 py-3 transition-colors duration-300 ${
            isDarkTheme ? "bg-black" : "bg-white"
          } shadow-lg`}
        >
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              isDarkTheme
                ? "text-gray-300 hover:text-white hover:bg-gray-800"
                : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            <span className="text-lg">☰</span>
            <span>Меню</span>
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => navigateTo("/favorites")}
              className={`p-2 rounded-lg transition-all duration-300 ${
                isDarkTheme ? "hover:bg-gray-800" : "hover:bg-gray-100"
              }`}
            >
              <span className="text-lg">❤️</span>
            </button>
            <button
              onClick={() => navigateTo("/subscription")}
              className={`p-2 rounded-lg transition-all duration-300 ${
                isDarkTheme ? "hover:bg-gray-800" : "hover:bg-gray-100"
              }`}
            >
              <span className="text-lg">💎</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div
            className={`${isDarkTheme ? "bg-gray-900/95" : "bg-gray-50/95"} backdrop-blur-sm border-t ${
              isDarkTheme ? "border-gray-700" : "border-gray-200"
            } shadow-lg`}
          >
            <div className="grid grid-cols-2 gap-2 p-3">
              {genres.map((genre) => (
                <button
                  key={genre.key}
                  onClick={() => handleGenreClick(genre.key)}
                  className={`flex items-center gap-2 px-3 py-3 text-left text-sm font-medium rounded-lg transition-all duration-300 ${
                    selectedGenre === genre.key
                      ? "bg-red-600 text-white shadow-md"
                      : isDarkTheme
                        ? "text-gray-300 hover:text-white hover:bg-gray-800/50"
                        : "text-gray-700 hover:text-gray-900 hover:bg-white/50"
                  }`}
                >
                  <span className="text-xl">{genre.icon}</span>
                  <span>{genre.label}</span>
                  {selectedGenre === genre.key && <span className="ml-auto text-white">✓</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && <div className="fixed inset-0 bg-black/20 z-10 md:hidden" onClick={() => setIsMenuOpen(false)} />}
    </>
  )
}
