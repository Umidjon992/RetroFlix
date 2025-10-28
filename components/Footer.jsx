export default function Footer({ isDarkTheme }) {
  return (
    <footer
      className={`mt-12 transition-colors duration-300 ${
        isDarkTheme ? "bg-black text-gray-300" : "bg-gray-100 text-gray-700"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* О проекте */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-red-500 flex items-center gap-2">
              <span className="text-xl">🎭</span>
              RetroFlix
            </h3>
            <p className={`text-sm leading-relaxed ${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
              Платформа для просмотра классических фильмов, сериалов и мультфильмов. Окунитесь в мир золотого века
              кинематографа.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-red-500 transition-colors duration-300"
                aria-label="Twitter"
              >
                🐦
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-red-500 transition-colors duration-300"
                aria-label="Facebook"
              >
                📘
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-red-500 transition-colors duration-300"
                aria-label="Instagram"
              >
                📸
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl hover:text-red-500 transition-colors duration-300"
                aria-label="YouTube"
              >
                📺
              </a>
            </div>
          </div>

          {/* Навигация */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold">Навигация</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/catalog"
                  className={`text-sm hover:text-red-500 transition-colors duration-300 ${
                    isDarkTheme ? "text-gray-400 hover:text-red-400" : "text-gray-600 hover:text-red-600"
                  }`}
                >
                  Каталог фильмов
                </a>
              </li>
              <li>
                <a
                  href="/favorites"
                  className={`text-sm hover:text-red-500 transition-colors duration-300 ${
                    isDarkTheme ? "text-gray-400 hover:text-red-400" : "text-gray-600 hover:text-red-600"
                  }`}
                >
                  Избранное
                </a>
              </li>
              <li>
                <a
                  href="/subscription"
                  className={`text-sm hover:text-red-500 transition-colors duration-300 ${
                    isDarkTheme ? "text-gray-400 hover:text-red-400" : "text-gray-600 hover:text-red-600"
                  }`}
                >
                  Подписки
                </a>
              </li>
            </ul>
          </div>

          {/* Жанры */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold">Жанры</h4>
            <ul className="space-y-2">
              <li>
                <span className={`text-sm ${isDarkTheme ? "text-gray-400" : "text-gray-600"} flex items-center gap-2`}>
                  <span>🎬</span>
                  Классические фильмы
                </span>
              </li>
              <li>
                <span className={`text-sm ${isDarkTheme ? "text-gray-400" : "text-gray-600"} flex items-center gap-2`}>
                  <span>📺</span>
                  Сериалы 50-60х
                </span>
              </li>
              <li>
                <span className={`text-sm ${isDarkTheme ? "text-gray-400" : "text-gray-600"} flex items-center gap-2`}>
                  <span>🎨</span>
                  Мультфильмы
                </span>
              </li>
              <li>
                <span className={`text-sm ${isDarkTheme ? "text-gray-400" : "text-gray-600"} flex items-center gap-2`}>
                  <span>📚</span>
                  Документальные
                </span>
              </li>
            </ul>
          </div>

          {/* Поддержка */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold">Поддержка</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:support@retroflix.com"
                  className={`text-sm hover:text-red-500 transition-colors duration-300 ${
                    isDarkTheme ? "text-gray-400 hover:text-red-400" : "text-gray-600 hover:text-red-600"
                  }`}
                >
                  📧 Техподдержка
                </a>
              </li>
              <li>
                <a
                  href="/help"
                  className={`text-sm hover:text-red-500 transition-colors duration-300 ${
                    isDarkTheme ? "text-gray-400 hover:text-red-400" : "text-gray-600 hover:text-red-600"
                  }`}
                >
                  ❓ Помощь
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className={`text-sm hover:text-red-500 transition-colors duration-300 ${
                    isDarkTheme ? "text-gray-400 hover:text-red-400" : "text-gray-600 hover:text-red-600"
                  }`}
                >
                  🔒 Конфиденциальность
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className={`text-sm hover:text-red-500 transition-colors duration-300 ${
                    isDarkTheme ? "text-gray-400 hover:text-red-400" : "text-gray-600 hover:text-red-600"
                  }`}
                >
                  📋 Условия использования
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Разделитель */}
        <div className={`mt-8 pt-6 border-t ${isDarkTheme ? "border-gray-700" : "border-gray-300"}`}>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
              <p className={`text-sm ${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
                © 2025 RetroFlix. Все права защищены.
              </p>
              <p className={`text-xs mt-1 ${isDarkTheme ? "text-gray-500" : "text-gray-500"}`}>
                Сделано с ❤️ для любителей классического кино
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className={`${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>Версия 2.0</span>
              <div className="flex items-center gap-1">
                <span className="text-green-500">●</span>
                <span className={`text-xs ${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>Онлайн</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
