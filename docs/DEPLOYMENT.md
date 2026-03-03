# 🚀 Deployment Guide / Інструкція з розгортання

🌍 Choose your language / Оберіть мову:
* [🇬🇧 Switch to English Guide](#english-guide)
* [🇺🇦 Перемикнутися на Українську інструкцію](#ukrainian-guide)

---

<a id="english-guide"></a>
## 🇬🇧 English Guide

This guide will help you deploy your own instance of the EnergoMonitor application (both the Frontend UI and the Cloudflare Worker API).

### 1️⃣ Backend (Cloudflare Worker)
You need to deploy the API first so you can get your Worker URL to use in the Frontend.

#### Option A: Via Cloudflare Dashboard (Easiest)
1. Log in to your [Cloudflare Dashboard](https://dash.cloudflare.com).
2. Go to **Workers & Pages** in the left sidebar.
3. Click **Create application** → **Create Worker**.
4. Give it a name (e.g., `energymonitor-api`) and click **Deploy**.
5. Click **Edit code**. Replace all the default code with the content from `worker/index.js` in this repository and click **Deploy**.
6. **CRITICAL STEP (Encryption Key):**
   * Go back to your Worker's page.
   * Navigate to **Settings** → **Variables and Secrets**.
   * Click **Add** under Variables.
   * Set Variable name to: `WORKER_SECRET`
   * Click **Encrypt** (to make it a secret).
   * Set the Value to a random 32-character string (you can generate one in your browser console using: `crypto.getRandomValues(new Uint8Array(32)).reduce((s,b)=>s+b.toString(16).padStart(2,'0'),'')`).
   * Click **Deploy**.
7. Copy your new Worker URL (e.g., `https://energymonitor-api.username.workers.dev`).

### 2️⃣ Update Frontend Configuration
Before deploying the Frontend, you need to connect it to your new API.
1. Open `frontend/index.html`.
2. Find the `DEFAULT_API_URL` constant (around line 600).
3. Replace the URL with your Cloudflare Worker URL:
```javascript
// Make sure to keep the trailing slash (/) at the end!
const DEFAULT_API_URL = "[https://energymonitor-api.username.workers.dev/](https://energymonitor-api.username.workers.dev/)";

```

### 3️⃣ Frontend Deployment Options

The frontend is a pure Vanilla JS/HTML static application. It doesn't require complex build steps, meaning **you can host it anywhere**!

> ⚠️ **IMPORTANT (PWA Support):** To use offline mode and install the app on your phone, the app must be served via **HTTPS** and hosted at the **root of a domain** (e.g., `yourdomain.com/` not `yourdomain.com/folder/`).

#### Option A: Cloudflare Pages (Recommended)

Since your API is on Cloudflare, keeping the frontend there is highly efficient.

1. In Cloudflare Dashboard, go to **Workers & Pages** → **Create application** → **Pages**.
2. Choose **Upload assets** (Direct Upload).
3. Name your project and upload the entire `frontend` folder from this repository.
4. Click **Deploy**.

#### Option B: GitHub Pages (Free & Easy)

1. Fork this repository to your GitHub account and rename it to `your-username.github.io`.
2. Go to your repository **Settings** → **Pages**.
3. Under **Build and deployment**, change the **Source** to `GitHub Actions`.
4. Select the "Static HTML" workflow and click **Configure**.
5. Change `path: '.'` to `path: './frontend'` under the `Upload artifact` step.
6. Commit the changes.

#### Option C: Any Static Host (Vercel, Netlify, FTP)

Simply drag and drop the `frontend` folder into Vercel, Netlify, or upload it via FTP to any standard web host (cPanel, Apache, Nginx). It works out of the box!

#### Option D: Run Locally (PC/Phone)

You can test the app without the internet! Just open the `frontend` folder on your computer or phone and double-click `index.html`. *(Note: PWA installation and Service Workers require a local server like `localhost`, but basic UI will work fine from a `file://` path).*

---

<a id="ukrainian-guide"></a>

## 🇺🇦 Українська інструкція

Цей посібник допоможе вам розгорнути власну версію додатку ЕнергоМонітор (Фронтенд та API на Cloudflare Worker).

### 1️⃣ Бекенд (Cloudflare Worker)

Спочатку потрібно розгорнути API, щоб отримати URL-адресу для підключення фронтенду.

#### Спосіб А: Через панель Cloudflare (Найпростіший)

1. Увійдіть у [Cloudflare Dashboard](https://dash.cloudflare.com).
2. Перейдіть до **Workers & Pages** у лівому меню.
3. Натисніть **Create application** → **Create Worker**.
4. Введіть назву (наприклад, `energymonitor-api`) і натисніть **Deploy**.
5. Натисніть **Edit code**. Замініть весь стандартний код на вміст файлу `worker/index.js` з цього репозиторію та натисніть **Deploy**.
6. **КРИТИЧНИЙ КРОК (Ключ шифрування):**
* Поверніться на сторінку вашого Worker-а.
* Перейдіть у **Settings** → **Variables and Secrets**.
* Натисніть **Add** у розділі Variables.
* Введіть назву: `WORKER_SECRET`
* Натисніть **Encrypt** (зробити таємним).
* У поле значення вставте випадковий рядок (можна згенерувати в консолі браузера командою: `crypto.getRandomValues(new Uint8Array(32)).reduce((s,b)=>s+b.toString(16).padStart(2,'0'),'')`).
* Натисніть **Deploy**.


7. Скопіюйте URL-адресу вашого Worker-а (наприклад, `https://energymonitor-api.username.workers.dev`).

### 2️⃣ Налаштування Фронтенду

Перед розгортанням інтерфейсу підключіть його до вашого нового API.

1. Відкрийте файл `frontend/index.html`.
2. Знайдіть константу `DEFAULT_API_URL` (приблизно 600 рядок).
3. Замініть URL на адресу вашого Cloudflare Worker:

```javascript
// Обов'язково залиште слеш (/) в кінці!
const DEFAULT_API_URL = "[https://energymonitor-api.username.workers.dev/](https://energymonitor-api.username.workers.dev/)";

```

### 3️⃣ Варіанти розгортання Фронтенду

Фронтенд — це чистий HTML/JS додаток. Він не вимагає збірки (Node.js тощо), тому **ви можете розмістити його будь-де!**

> ⚠️ **ВАЖЛИВО (Підтримка PWA):** Щоб додаток працював офлайн і встановлювався на телефон, він повинен працювати через **HTTPS** та знаходитися в **корені домену** (наприклад, `domain.com/`, а не `domain.com/folder/`).

#### Варіант А: Cloudflare Pages (Рекомендовано)

Оскільки ваше API вже на Cloudflare, найпростіше розмістити фронтенд там само.

1. У панелі Cloudflare перейдіть до **Workers & Pages** → **Create application** → **Pages**.
2. Оберіть **Upload assets** (Пряме завантаження).
3. Введіть назву та завантажте всю папку `frontend` з вашого ПК.
4. Натисніть **Deploy**.

#### Варіант Б: GitHub Pages (Безкоштовно)

1. Зробіть Fork цього репозиторію та перейменуйте його на `ваш-юзернейм.github.io`.
2. Перейдіть у **Settings** → **Pages** вашого репозиторію.
3. У розділі **Build and deployment** змініть **Source** на `GitHub Actions`.
4. Оберіть шаблон "Static HTML" і натисніть **Configure**.
5. Змініть параметр `path: '.'` на `path: './frontend'` у кроці `Upload artifact`.
6. Збережіть зміни (Commit).

#### Варіант В: Будь-який інший хостинг (Vercel, Netlify, FTP)

Ви можете просто перетягнути папку `frontend` у Vercel чи Netlify, або завантажити через FTP на звичайний хостинг (cPanel). Все запрацює миттєво!

#### Варіант Г: Локально на ПК чи телефоні

Ви можете відкрити додаток взагалі без хостингу! Просто відкрийте папку `frontend` на вашому пристрої та запустіть файл `index.html`. *(Примітка: для роботи офлайн-кешу та встановлення на екран потрібен HTTPS або локальний сервер типу `localhost`, але базовий інтерфейс працюватиме і так).*

---

### 4️⃣ Власний домен (За бажанням)

#### Для Фронтенду

Залежить від обраного хостингу (у Cloudflare Pages, GitHub Pages або Vercel є відповідний розділ **Custom Domains** у налаштуваннях проєкту).

#### Для API Worker-а

1. Перейдіть до вашого Worker-а в панелі Cloudflare.
2. Перейдіть у **Settings** → **Triggers**.
3. Натисніть **Add Custom Domain**.
4. Введіть ваш домен (наприклад, `api.yourdomain.com`). Cloudflare автоматично налаштує SSL та маршрутизацію.
