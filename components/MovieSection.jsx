import MovieSlider from "./MovieSlider"

const genreTitles = {
  movies: "Классические фильмы",
  series: "Сериалы 50–60-х",
  cartoons: "Мультфильмы",
  docs: "Документальные фильмы",
}

export default function MovieSection({ genre, items, isDarkTheme, onTrailerClick }) {
  return (
    <section id={genre} className="mb-8">
      <h2
        className={`text-2xl mb-4 pl-3 border-l-4 select-none transition-colors duration-300 ${
          isDarkTheme ? "border-red-600" : "border-red-500"
        }`}
      >
        {genreTitles[genre]}
      </h2>
      <MovieSlider items={items} isDarkTheme={isDarkTheme} onTrailerClick={onTrailerClick} />
    </section>
  )
}
