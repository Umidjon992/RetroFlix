@echo off
echo 🎬 Установка RetroFlix...

:: Проверка Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js не установлен. Установите Node.js 18+ с https://nodejs.org/
    pause
    exit /b 1
)

:: Показать версию Node.js
echo ✅ Node.js установлен:
node --version

:: Очистка кэша
echo 🧹 Очистка кэша npm...
npm cache clean --force

:: Удаление старых файлов
if exist "node_modules" (
    echo 🗑️ Удаление старых node_modules...
    rmdir /s /q node_modules
)

if exist "package-lock.json" (
    echo 🗑️ Удаление старого package-lock.json...
    del package-lock.json
)

:: Установка зависимостей
echo 📦 Установка зависимостей...
npm install

if %errorlevel% equ 0 (
    echo ✅ Установка завершена успешно!
    echo 🚀 Запустите проект командой: npm run dev
) else (
    echo ❌ Ошибка при установке. Попробуйте: npm install --legacy-peer-deps
)

pause
