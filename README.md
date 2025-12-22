# Relvise (Laravel)

Маркетинговий сайт **Relvise**, перенесений зі статичних HTML-сторінок на **Laravel**.

## Сторінки

- `/` — Головна
- `/product` — Продукти
- `/pricing` — Тарифи
- `/contact` — Контакти

Маршрути описані в `routes/web.php`.

## Структура шаблонів (Blade)

- `resources/views/layouts/app.blade.php` — базовий layout (підключення CSS/JS, `@yield('content')`)
- `resources/views/partials/header.blade.php` — хедер (меню)
- `resources/views/partials/footer.blade.php` — футер
- `resources/views/pages/*.blade.php` — контент сторінок:
  - `pages/home.blade.php`
  - `pages/product.blade.php`
  - `pages/pricing.blade.php`
  - `pages/contact.blade.php`

## Ассети (CSS/JS/IMG)

Готові статичні файли лежать у `public/assets/` і підключаються у шаблонах через `{{ asset(...) }}`:

- `public/assets/css/` — стилі
- `public/assets/js/` — скрипти
- `public/assets/img/` — зображення/іконки

## Як запустити локально

> Потрібні встановлені **PHP**, **Composer** та (за потреби) **Node.js**.

1) Встановити PHP-залежності:

```bash
cd Relvise
composer install
```

2) Створити `.env`:

```bash
cp .env.example .env
```

3) Згенерувати ключ:

```bash
php artisan key:generate
```

4) Запустити dev-сервер:

```bash
php artisan serve
```

Після цього сайт буде доступний за адресою, яку виведе команда (зазвичай `http://127.0.0.1:8000`).

## Примітки

- Проєкт наразі підключає готові CSS/JS напряму з `public/assets` (без збірки через Vite).
- На головній сторінці використовуються `popup.js` та `animation.js` (лежать у `public/assets/js`).
- Якщо плануєш робити обробку форм (contact/popup) на бекенді — логічний наступний крок: додати `POST` маршрути, валідацію, flash-повідомлення.

## Ліцензія

Навчальний/демо-проєкт. Використовуй як завгодно.
