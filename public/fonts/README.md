# Шрифты проекта

## TT Travels Next Trial

Этот проект использует коммерческий шрифт **TT Travels Next Trial** для элемента location.

### Как подключить шрифт:

1. **Получите файлы шрифта**
   - Скачайте файлы шрифта TT Travels Next Trial (лицензия требуется)
   - Нужные начертания: Regular (400), Medium (500), Bold (700)

2. **Разместите файлы в этой папке**
   ```
   /public/fonts/
   ├── TTTravelsNextTrial-Regular.woff2
   ├── TTTravelsNextTrial-Regular.woff
   ├── TTTravelsNextTrial-Medium.woff2
   ├── TTTravelsNextTrial-Medium.woff
   ├── TTTravelsNextTrial-Bold.woff2
   └── TTTravelsNextTrial-Bold.woff
   ```

3. **Раскомментируйте @font-face в файле стилей**
   - Откройте `/assets/styles/_fonts.scss`
   - Раскомментируйте блоки `@font-face` для TT Travels Next Trial

4. **Готово!**
   - Шрифт будет применён к элементу `.product-card-right__location`

## Альтернатива

Если у вас нет доступа к шрифту TT Travels Next Trial, проект будет использовать fallback шрифт **Inter**, который уже подключён через Google Fonts.

## Формат файлов

Рекомендуется использовать `.woff2` для лучшей производительности. Формат `.woff` — запасной вариант для старых браузеров.

## Лицензия

⚠️ **Важно**: TT Travels Next Trial — коммерческий шрифт. Убедитесь, что у вас есть соответствующая лицензия перед использованием в коммерческих проектах.

Шрифт можно приобрести на официальном сайте TypeType: https://typetype.org/
