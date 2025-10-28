#!/bin/bash

echo "🎬 Установка RetroFlix..."

# Проверка Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен. Установите Node.js 18+ с https://nodejs.org/"
    exit 1
fi

# Проверка версии Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2)
REQUIRED_VERSION="18.17.0"

if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" != "$REQUIRED_VERSION" ]; then
    echo "❌ Требуется Node.js $REQUIRED_VERSION или выше. Текущая версия: $NODE_VERSION"
    exit 1
fi

echo "✅ Node.js версия: $NODE_VERSION"

# Очистка кэша
echo "🧹 Очистка кэша npm..."
npm cache clean --force

# Удаление старых файлов
if [ -d "node_modules" ]; then
    echo "🗑️ Удаление старых node_modules..."
    rm -rf node_modules
fi

if [ -f "package-lock.json" ]; then
    echo "🗑️ Удаление старого package-lock.json..."
    rm package-lock.json
fi

# Установка зависимостей
echo "📦 Установка зависимостей..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Установка завершена успешно!"
    echo "🚀 Запустите проект командой: npm run dev"
else
    echo "❌ Ошибка при установке. Попробуйте: npm install --legacy-peer-deps"
    exit 1
fi
