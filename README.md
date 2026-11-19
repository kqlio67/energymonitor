# ⚡ EnergoMonitor

Real-time power outage monitoring dashboard and edge computing architecture for regional utility grids.

![Version](https://img.shields.io/badge/version-1.5.0-orange)
![License](https://img.shields.io/badge/license-MIT-blue)
![PWA](https://img.shields.io/badge/PWA-ready-green)
![Security](https://img.shields.io/badge/encryption-AES--256--GCM-green)
![Cloudflare](https://img.shields.io/badge/Cloudflare-Workers-F38020)
![Offline](https://img.shields.io/badge/runtime--CDNs-zero-brightgreen)

---

> [!NOTE]
> **Project Context & Architectural Case Study:**  
> EnergoMonitor was engineered as a contracted client application and portfolio case study demonstrating high-performance Edge Computing (Cloudflare Workers), offline-first Progressive Web App (PWA) architecture, and zero-knowledge stateless token encryption (AES-256-GCM) designed to interface with regional utility grid systems in Eastern Europe. The end-user interface is localized in Ukrainian per target regional specification.

---

### 🚀 [Try the Live Demo](https://app.energymonitor.workers.dev/demo.html)
*(No real credentials required. Features an interactive UI preview with simulated outage states, 3-tier schedule gradation, AMOLED theme, and multi-account management).*

---

> [!IMPORTANT]  
> **For Your Security:** It is highly recommended to deploy your own instance of the Cloudflare Worker! Your login credentials are sent to the API to generate stateless tokens, so you should only trust **your own deployment**, not public instances run by strangers.

> [!WARNING]  
> **Legal Disclaimer:**
> - This is an **unofficial**, **independent** project created for **educational, portfolio, and personal use**.
> - This project is **NOT affiliated with, endorsed by, or connected to** "E-Svitlo", "Enera", or any energy distribution company.
> - The software is provided **"AS IS"**, without warranty of any kind. Use at your own risk. See [LEGAL.md](LEGAL.md) for full details.

---

## 📑 Table of Contents
- [About](#-about)
- [Features](#-features)
- [Supported Regions](#-supported-regions)
- [Quick Start / Deployment](#-quick-start)
- [Project Structure](#-project-structure)
- [Architecture & Security](#-architecture--security)
- [API Reference](#-api-reference)
- [Troubleshooting](#-troubleshooting)
- [Roadmap & Contributing](#-roadmap--contributing)
- [License](#-license)

---

## 💡 About

EnergoMonitor is an offline-capable Progressive Web Application (PWA) paired with a stateless Cloudflare Worker edge proxy, built to monitor regional utility power schedules with zero traditional backend or database overhead. Designed around privacy-preserving edge computing, the application decouples frontend UI presentation from upstream provider authentication—delivering real-time countdown timers, exact 3-tier outage gradation, multi-account management, and transparent session self-healing.

---

## ✨ Features

### Core Functionality
- ⏱️ **Live Countdown Timer** — real-time countdown to the next power state transition (definite outage, possible outage, or restoration).
- 🚦 **3-Tier GPV Status Gradation** — exact differentiation between **Power On** (`status: 3`), **Possible Outage / Gray Zone** (`status: 2`), and **Definite Outage** (`status: 1`), with automatic merging of contiguous 30-minute slots and automatic fallback to `lst_time_disc`.
- 📅 **Multi-Day Schedule Timeline** — structured breakdown for today, tomorrow, and upcoming scheduled maintenance windows.
- 🏠 **Multi-Account & Inline Renaming** — store and switch between multiple locations (e.g., Home, Office, Parents) with instant inline label editing without re-authenticating.
- 🔢 **Authoritative Queue & Account Detection** — displays the resolved disconnection group (`1.1`–`6.2`) and account number, while the REST API also supports querying arbitrary queues (`cherga`).
- 🚨 **Emergency & Maintenance Tracking** — real-time alerts for unplanned breakdowns, planned grid repairs, and official provider notices.
- 🔄 **Self-Healing Session Recovery** — automatically re-authenticates and retries transparently at the edge when upstream provider session cookies expire.
- 📴 **Zero-CDN Offline PWA** — Service Worker (`v1.5.0`) precaches all locally bundled assets (minified Tailwind CSS, local Lucide icons, inline SVGs) and last fetched schedule data for 100% offline access.
- 📱 **Mobile-First UX** — Pull-to-Refresh gesture, **AMOLED True-Black** battery-saving theme (Light / Dark / AMOLED), Haptic Feedback toggle, smart auto-refresh intervals with Cloudflare quota usage estimator, and PWA install prompt.

### Security & Privacy
- 🔒 **Stateless AES-256-GCM Tokens** — credentials are encrypted inside 24-hour authenticated tokens using a SHA-256 derived key from your `WORKER_SECRET`.
- 🛡️ **Zero-Database Architecture** — passwords are never persisted to any database or server disk.
- 🧹 **Strict PII Stripping** — removes sensitive personal information (full names, street addresses, EIC codes) at the edge before returning schedule payloads.
- 🛑 **Local Client Encryption** — saved multi-account entries and tokens in `localStorage` are encrypted locally using the browser Web Crypto API.
- 🚫 **Edge Rate Limiting & Security Headers** — protects against brute force and spam (`5 logins / 5 min`, `60 data reqs / min`, `100 global reqs / min`) alongside hardened headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`).
- ⚙️ **Custom Backend & Built-in Worker Console** — switch to your own private Worker right inside **Settings → API** (with live connection test), plus a built-in Worker web UI featuring a 1-click 256-bit key generator, live `/health` latency tester, and standalone SVG favicon.

---

## 🌍 Supported Regions

This application interfaces with the **E-Svitlo platform** (`*.e-svitlo.com.ua`).

| Region | Code | Operator | Status |
|--------|------|----------|--------|
| 🏙️ Vinnytsia Oblast | `vn` | Enera Vinnytsia | ✅ Supported |
| 🏛️ Kyiv Oblast | `kv` | Local Networks | ✅ Supported |
| 🌻 Sumy Oblast | `sm` | Enera Sumy | ✅ Supported |
| 🏰 Chernihiv Oblast | `cn` | Enera Chernihiv | ✅ Supported |
| ⚙️ Dnipropetrovsk Oblast | `dp` | CEK | ✅ Supported |
| 🌾 Luhansk Oblast | `lg` | Enera Skhid | ✅ Supported |
| 🔌 Generic | `ek` | Universal Entry | ✅ Supported |

*(Note: DTEK/YASNO are not currently supported as they operate on separate portal architectures).*

---

## 🚀 Quick Start

To run your own private instance of EnergoMonitor, deploy the **API Worker** (`worker/index.js`) and host the static **Frontend** (`frontend/`).

For complete step-by-step instructions (including Cloudflare Workers with Static Assets, Cloudflare Pages, GitHub Pages, and Custom Domains), see the **[Deployment Guide](docs/DEPLOYMENT.md)**.

### Brief Overview:
1. **Deploy the API Worker:** Create a Cloudflare Worker (e.g., `api`) and paste `worker/index.js`.
2. **Set `WORKER_SECRET`:** Open your new Worker URL to use the built-in 1-click 256-bit key generator (or generate a strong secret in a password manager like KeePass), then add it under **Settings → Variables and Secrets** as a **Secret** (`Production`).
3. **Verify Live Health:** Reload your Worker URL and click **Test `/health`** to verify latency and encryption readiness.
4. **Deploy the Frontend:** Upload the `frontend/` directory to Cloudflare Workers (Static Assets), Cloudflare Pages, GitHub Pages, or any static host. Update `DEFAULT_API_URL` in `frontend/index.html` (or configure your Worker URL directly in the app under **Settings → API**).

> [!TIP]
> Keep **Protect with Cloudflare Access** disabled on both Workers so browser `fetch()` requests and PWA Service Worker caching work seamlessly.

---

## 📂 Project Structure

```text
energymonitor/
├── worker/
│   └── index.js                 # Stateless Cloudflare Worker REST API, AES-256-GCM auth,
│                                # GPV 3-tier parser, self-healing sessions & built-in Web UI
├── frontend/
│   ├── index.html               # Main PWA application (Zero-CDN, Light/Dark/AMOLED themes)
│   ├── demo.html                # Standalone interactive demo (no backend required)
│   ├── sw.js                    # Service Worker v1.5.0 (offline cache & precaching)
│   ├── favicon.ico              # Legacy browser icon
│   ├── css/
│   │   ├── input.css            # Tailwind CSS source styles
│   │   └── style.min.css        # Pre-compiled minified production CSS
│   ├── js/
│   │   └── lucide.min.js        # Local icon library (zero external CDN requests)
│   └── icons/                   # PWA manifest & adaptive app icons (SVG, PNG)
├── docs/
│   └── DEPLOYMENT.md            # Detailed deployment & configuration guide
├── tailwind.config.js           # Tailwind CSS configuration
├── package.json                 # Project metadata & CSS build script
├── LEGAL.md                     # Full legal notice & disclaimer
└── LICENSE                      # MIT License
```

### Local Development
- **Preview Frontend Locally:** Serve the `frontend/` directory with any static server (required for Service Worker testing):
  ```bash
  python3 -m http.server 8080 --directory frontend
  ```
- **Rebuild CSS (only if modifying Tailwind utility classes):**
  ```bash
  npm run build:css
  ```

---

## 🏗️ Architecture & Security

```text
┌─────────────────────────┐     ┌──────────────────────────┐     ┌───────────────────┐
│     Frontend (PWA)      │────▶│    Cloudflare Worker     │────▶│  e-svitlo.com.ua  │
│  Static HTML/JS (0 CDN) │     │    (Edge API Proxy)      │     │   (Data Source)   │
│                         │     │                          │     │                   │
│ • Web Crypto encryption │     │ • AES-256-GCM Tokens     │     │ • Auth Session    │
│ • Multi-account storage │     │ • Self-healing re-login  │     │ • 48-slot GPV     │
│ • Service Worker v1.5.0 │     │ • 3-Tier GPV parser      │     │ • Planned outages │
│ • Offline cache         │     │ • Rate limiting & PII    │     │ • Queue numbers   │
└─────────────────────────┘     └──────────────────────────┘     └───────────────────┘
            │                                 │
            │                                 ▼
            │                      ┌────────────────────┐
            └─────────────────────▶│  Cloudflare Edge   │
                                   │     Cache API      │
                                   │  • Sessions: 30m   │
                                   │  • Schedules: 30s  │
                                   └────────────────────┘
```

### Data Flow & Privacy

1. The user submits provider credentials in the frontend UI.
2. The UI sends them over TLS 1.3 (`HTTPS`) to `POST /api/v1/login`.
3. The Cloudflare Worker verifies the login against the regional portal, derives a 256-bit AES key via `SHA-256(WORKER_SECRET)`, issues an **AES-256-GCM Stateless Token** (valid for 24 hours), and caches the upstream session cookie in edge memory for 30 minutes.
4. The frontend encrypts the saved account and token locally via the browser Web Crypto API and stores them in `localStorage`.
5. On every refresh, the UI sends only the encrypted **Token** to `POST /api/v1/schedule`. The Worker decrypts it in volatile memory, fetches the latest schedule, **auto-heals the upstream session if expired**, **strips all personal data (PII)**, merges 30-minute GPV slots into clean 3-tier intervals, and returns sanitized JSON.
6. Responses are edge-cached for 30 seconds (keyed per account and optional queue) to prevent upstream load spikes. No credentials are ever written to disk or databases.

---

## 📋 API Reference

Deploying `worker/index.js` exposes a self-documented REST API with an interactive browser console.

### `GET /`
- When `WORKER_SECRET` is **configured**: Serves the interactive API documentation page with a 1-click URL copier and live `/health` tester.
- When `WORKER_SECRET` is **missing**: Returns HTTP `503` with a step-by-step setup wizard and 1-click cryptographic key generator.

### `GET /health`
Health diagnostic endpoint returning API status, version, encryption readiness, and supported providers.

**Response (`200 OK`):**
```json
{
  "status": "ok",
  "version": "1.5.0",
  "auth": "stateless-token",
  "configured": true,
  "providers": [
    { "id": "vn", "name": "Вінницька область", "emoji": "🏙️", "type": "esvitlo" }
  ]
}
```

### `GET /favicon.ico` & `GET /favicon.svg`
Returns the embedded standalone brand vector icon (`image/svg+xml`) with a 7-day immutable cache header.

### `POST /api/v1/login`
Authenticates against the regional provider and issues a 24-hour stateless encrypted token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "your_password",
  "region": "vn"
}
```

**Success Response (`200 OK`):**
```json
{
  "token": "U2FsdGVkX19...",
  "region": "vn",
  "message": "Авторизація успішна"
}
```

### `POST /api/v1/schedule`
Main endpoint for retrieving outage schedules and 3-tier GPV intervals. **Requires Token.**

**Request Body:**
```json
{
  "token": "U2FsdGVkX19...",
  "cherga": "4.2",
  "accountId": "optional_subaccount_id",
  "force": false
}
```
- `cherga` *(optional)*: Query a specific queue (`"1.1"` – `"6.2"`) instead of the default account queue.
- `accountId` *(optional)*: Select a specific sub-account when multiple addresses exist under one portal login.
- `force` *(optional)*: Bypass the 30-second edge cache (`true` / `false`).

**Success Response (`200 OK`):**
```json
{
  "provider": "esvitlo",
  "queue": "4.2",
  "account_number": "12345678",
  "message": "Official regional operator notice",
  "filia": "Regional Grid Distribution Operator",
  "warning": null,
  "disconnections": {
    "planned": [
      {
        "acc_begin": "27-11-2026, 10:00",
        "accend_plan": "27-11-2026, 16:00",
        "typeid": "Scheduled grid maintenance"
      }
    ],
    "current": [],
    "gpv_schedule": [
      {
        "start_time": "08:00",
        "end_time": "10:00",
        "diff_time": "2 год. 00 хв.",
        "status": 1
      },
      {
        "start_time": "10:00",
        "end_time": "12:00",
        "diff_time": "2 год. 00 хв.",
        "status": 2,
        "color": "#f59e0b"
      }
    ],
    "gpv_tomorrow": [],
    "date_tomorrow": "28.11.2026"
  }
}
```
> **GPV `status` legend:** `1` = Definite outage, `2` = Possible outage (gray zone), `3` = Power on (omitted from outage intervals).

### `POST /api/v1/logout`
Terminates the active upstream session on the provider's portal and clears the cached edge session.

**Request Body:**
```json
{
  "token": "U2FsdGVkX19..."
}
```

---

## 🐛 Troubleshooting

* **API Error `503` ("WORKER_SECRET not configured"):** Add a `WORKER_SECRET` environment variable (type: **Secret**, at least 16 characters) in your Cloudflare Worker settings and redeploy.
* **Requests Blocked / `403` Redirect Loop:** Ensure **Protect with Cloudflare Access** is turned **OFF** on both the API and Frontend Workers.
* **CORS Error:** Verify `DEFAULT_API_URL` in `frontend/index.html` (or your custom URL in **Settings → API**) points to your Worker and ends with a trailing slash `/`. If you set `ALLOW_ALL_ORIGINS = false` in `worker/index.js`, add your frontend domain to `ALLOWED_ORIGINS`.
* **Token Invalid (`401`):** Tokens expire after 24 hours or if `WORKER_SECRET` is rotated. Sign in again to generate a fresh token.
* **Upstream Timeout (`504`):** Regional provider portals occasionally experience heavy traffic or downtime; wait a moment and pull to refresh.
* **Rate Limit (`429`):** Built-in edge limits allow `5 logins / 5 min` and `60 schedule fetches / min` per user. Wait for the `Retry-After` interval.
* **Old Version Cached in Browser:** Because the PWA aggressively caches static assets via Service Worker, press `Ctrl + F5` (hard reload) after deploying an update.

---

## 📋 Roadmap & Contributing

### Shipped in v1.5.0
* [x] 🚦 **3-Tier GPV Status Gradation** — definite outage (`1`), possible outage (`2`), and power on (`3`) with smart slot merging and `lst_time_disc` fallback.
* [x] ✏️ **Inline Address Renaming** — edit saved account labels without removing or re-authenticating.
* [x] 🖤 **AMOLED True-Black Mode & Mobile UX** — pull-to-refresh, haptic feedback, and standalone PWA install banner.
* [x] 🔄 **Self-Healing Edge Sessions** — transparent automatic re-login on upstream cookie expiry.
* [x] 📴 **100% Zero-CDN Offline Architecture** — locally compiled Tailwind CSS, local icons, embedded Worker SVG favicon, and interactive API landing console.

### Planned Features
* [ ] 🔔 **Web Push Notifications** — proactive alerts before scheduled outages begin.
* [ ] 🤖 **Telegram Bot Adapter** — optional bot notifications powered by the same stateless Worker API.
* [ ] 🌐 **Optional Multi-Language UI Packs** — extensible localization dictionaries beyond the default Ukrainian regional client interface.

### How to Contribute
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'feat: add amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## 📝 License

This project is licensed under the [MIT License](LICENSE). Please also review the [Legal Notice](LEGAL.md).
