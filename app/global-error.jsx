"use client"

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-gray-100">
          <div className="text-center">
            <div className="text-8xl mb-6">💥</div>
            <h1 className="text-4xl font-bold mb-4">Критическая ошибка</h1>
            <p className="text-lg mb-8 text-gray-400">Произошла критическая ошибка приложения</p>
            <button
              onClick={reset}
              className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors duration-300 shadow-lg"
            >
              🔄 Перезагрузить приложение
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
