"use client"

export default function SearchFilter({ searchQuery, onSearchChange, selectedGenre, onGenreChange, isDarkTheme }) {
  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 p-4 sm:p-5">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Поиск по названию..."
        className={`w-full sm:w-64 px-4 py-3 sm:py-2 text-sm sm:text-base rounded-lg border-none shadow-lg transition-shadow duration-300 focus:shadow-red-500/50 focus:outline-none ${
          isDarkTheme ? "bg-gray-800 text-white shadow-black/50" : "bg-white text-gray-900 shadow-gray-300"
        }`}
      />
      <select
        value={selectedGenre}
        onChange={(e) => onGenreChange(e.target.value)}
        className={`w-full sm:w-auto px-4 py-3 sm:py-2 text-sm sm:text-base rounded-lg border-none cursor-pointer shadow-lg transition-shadow duration-300 hover:shadow-red-500/30 ${
          isDarkTheme ? "bg-gray-800 text-white shadow-black/50" : "bg-white text-gray-900 shadow-gray-300"
        }`}
      >
        <option value="all">Все жанры</option>
        <option value="movies">Фильмы</option>
        <option value="series">Сериалы</option>
        <option value="cartoons">Мультфильмы</option>
        <option value="docs">Документальное</option>
      </select>
    </div>
  )
}
