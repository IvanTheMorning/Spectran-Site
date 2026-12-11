# Публикация сайта «Спектран»

Для запуска и редактирования на компьютере используйте [README.md](README.md). Публичная витрина размещается на статическом хостинге. Для записи через опубликованную админку дополнительно нужен доступ к репозиторию и настроенный способ входа.

## Публикация на Netlify

1. Подключите к Netlify репозиторий `Spectran-Site` и выберите ветку публикации. В `netlify.toml` указаны Node.js 22, папка `spectran-site`, сборка `npm run build` и результат в `dist`.
2. Откройте главную, `/catalog`, действующую прямую ссылку на товар и `/admin/`. Корневое правило в `netlify.toml` обслуживает клиентские маршруты через `index.html`. Существующие статические файлы и отдельная страница админки обслуживаются хостингом. На другом статическом хостинге настройте такое же поведение. [Настройка маршрутов Netlify](https://docs.netlify.com/manage/routing/redirects/rewrites-proxies/#history-pushstate-and-single-page-apps)
3. Перед публикацией подтвердите ассортимент, изображения, тексты о компании и реквизиты. Ссылки на внешние изображения и карта после её включения зависят от доступности сторонних сервисов.

## Удалённая админка

В `spectran-site/public/admin/config.yml` оставлена текущая совместимая конфигурация `git-gateway` для ветки `main`. Если на действующем сайте подключены Netlify Identity и Git Gateway, вход выполняется на `/admin/` под приглашённой учётной записью. После сохранения Decap создаёт коммит с JSON и изображениями, а Netlify собирает новую версию. Для проверки посмотрите коммит на GitHub, результат сборки в Netlify и запись на витрине. [Документация Netlify Git Gateway](https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/)

Для нового сайта Netlify рекомендует уйти от устаревшего Git Gateway. Поддерживаемый Decap вариант для GitHub — OAuth. Он требует учётной записи GitHub и права записи в репозиторий у каждого редактора. [Decap и GitHub](https://decapcms.org/docs/github-backend/)

1. В GitHub создайте OAuth App с адресом возврата `https://api.netlify.com/auth/done`. В Netlify откройте **Project configuration → Security → OAuth**, установите провайдера GitHub и добавьте Client ID и Client Secret. Храните секрет в настройках хостинга. [Настройка GitHub OAuth в Netlify](https://docs.netlify.com/manage/security/secure-access-to-sites/oauth-provider-tokens/)
2. Замените секцию `backend` в конфигурации Decap. Если проект перенесён, укажите фактические имя владельца, репозиторий и ветку.

   ```yaml
   backend:
     name: github
     repo: IvanTheMorning/Spectran-Site
     branch: main
   ```

3. При полном переходе на GitHub OAuth удалите загрузку виджета Netlify Identity из `src/admin.ts`, обработку ссылок приглашения из `src/main.tsx` и зависимость `netlify-identity-widget`. Проверьте вход разрешённым аккаунтом, добавление товара и пересборку.
4. Если прямые коммиты в ветку запрещены, согласуйте с владельцем репозитория порядок публикации. Для такого случая у Decap есть режим редакционного процесса через pull requests. [Редакционный процесс Decap](https://decapcms.org/docs/editorial-workflows/)

На новом компьютере для разработки достаточно локального режима редактора. Перенос настроек удалённой админки нужен при смене хостинга или репозитория.
