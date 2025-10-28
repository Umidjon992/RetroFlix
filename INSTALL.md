# 🚀 Инструкция по установке RetroFlix

## Требования системы
- **Node.js**: версия 18.17.0 или выше
- **npm**: версия 9.0.0 или выше

## Проверка версий
\`\`\`bash
node --version
npm --version
\`\`\`

## Пошаговая установка

### 1. Очистка кэша npm (если были проблемы)
\`\`\`bash
npm cache clean --force
\`\`\`

### 2. Удаление старых файлов (если есть)
\`\`\`bash
rm -rf node_modules
rm package-lock.json
\`\`\`

### 3. Установка зависимостей
\`\`\`bash
npm install
\`\`\`

### 4. Запуск проекта
\`\`\`bash
npm run dev
\`\`\`

## Альтернативные способы установки

### Использование Yarn
\`\`\`bash
yarn install
yarn dev
\`\`\`

### Использование pnpm
\`\`\`bash
pnpm install
pnpm dev
\`\`\`

## Решение проблем

### Ошибка "ERESOLVE unable to resolve dependency tree"
\`\`\`bash
npm install --legacy-peer-deps
\`\`\`

### Ошибка прав доступа (Linux/Mac)
\`\`\`bash
sudo npm install
\`\`\`

### Проблемы с сетью
\`\`\`bash
npm install --registry https://registry.npmjs.org/
\`\`\`

### Полная переустановка
\`\`\`bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
\`\`\`

## Проверка установки

После успешной установки должны появиться:
- Папка `node_modules/`
- Файл `package-lock.json`

Запуск `npm run dev` должен открыть сайт на http://localhost:3000

## Команды разработки

- `npm run dev` - запуск в режиме разработки
- `npm run build` - сборка для продакшена  
- `npm run start` - запуск продакшен версии
- `npm run lint` - проверка кода

## Поддержка

Если проблемы остались, попробуйте:
1. Обновить Node.js до последней LTS версии
2. Очистить кэш: `npm cache clean --force`
3. Переустановить npm: `npm install -g npm@latest`
