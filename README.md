# ⚡ EnergoMonitor

Real-time power outage monitoring dashboard and edge computing architecture for regional utility grids.

![Version](https://img.shields.io/badge/version-1.4.2-orange)
![License](https://img.shields.io/badge/license-MIT-blue)
![PWA](https://img.shields.io/badge/PWA-ready-green)
![Security](https://img.shields.io/badge/encryption-AES--256--GCM-green)
![Cloudflare](https://img.shields.io/badge/Cloudflare-Workers-F38020)

---

> [!NOTE]
> **Project Context & Architectural Case Study:**  
> EnergoMonitor was engineered as a contracted client application and portfolio case study demonstrating high-performance Edge Computing (Cloudflare Workers), offline-first Progressive Web App (PWA) architecture, and zero-knowledge stateless token encryption (AES-256-GCM) designed to interface with regional utility grid systems in Eastern Europe.

---

### 🚀 [Try the Live Demo](https://app.energymonitor.workers.dev/demo.html) 
*(No real credentials required. Features an interactive UI preview).*

---

> [!IMPORTANT]  
> **For Your Security:** It is highly recommended to deploy your own instance of the Cloudflare Worker! Your login credentials are sent to the API to generate stateless tokens, so you should only trust **your own deployment**, not public instances run by strangers.

> [!WARNING]  
> **Legal Disclaimer:**
> - This is an **unofficial**, **independent** project created for **educational and personal use**.
> - This project is **NOT affiliated with, endorsed by, or connected to** "E-Svitlo", "Enera", or any energy distribution company.
> - The software is provided **"AS IS"**, without warranty of any kind. Use at your own risk.

---

## 📑 Table of Contents
- [About](#-about)
- [Features](#-features)
- [Supported Regions](#-supported-regions)
- [Quick Start / Deployment](#-quick-start)
- [Architecture & Security](#-architecture--security)
- [API Reference](#-api-reference)
- [Troubleshooting](#-troubleshooting)
- [Roadmap & Contributing](#-roadmap--contributing)

---

## 💡 About

EnergoMonitor is an offline-capable Progressive Web Application (PWA) built to monitor regional utility power schedules with zero local server overhead. Designed around privacy-preserving edge proxying, the application decouples frontend UI presentation from backend provider authentication, delivering real-time status timers, outage schedules, and automated session self-healing.

## ✨ Features

### Core Functionality
- ⏱️ **Live Countdown Timer** — see exactly when power will go on/off.
- 📅 **Multi-Day Schedule** — detailed timeline for today and tomorrow.
- 🔢 **Queue & Status Display** — know your disconnection group and current status.
- 🔀 **Interactive Queue Switcher** — view schedules for any group (`1.1` to `6.2`) across your region.
- 🚨 **Emergency Outage & Breakdown Tracking** — real-time alerts for accidents and provider notices.
- 🌐 **Multilingual (i18n)** — Ukrainian, English, and Russian with automatic browser detection.
- 🔄 **Smart Auto-Refresh** — updates automatically with exponential backoff.
- 📴 **Offline Support** — Service Worker caches assets and last fetched data for offline viewing.

### Security & Privacy
- 🔒 **Stateless Token Auth** — API uses server-side AES-256-GCM encryption to generate session tokens.
- 🛡️ **No Database** — your passwords are never stored on any external server or database.
- 🛑 **Local Client Encryption** — saved accounts in your browser are encrypted locally.
- 🚫 **Rate Limiting** — built-in protection against brute force and spam at the edge.
- ⚙️ **Custom API Backend** — deploy your own Cloudflare Worker for maximum privacy.

---

## 🌍 Supported Regions

This app works **only** with the **E-Svitlo platform** (`*.e-svitlo.com.ua`).

| Region | Code | Operator | Status |
|--------|------|----------|--------|
| 🏙️ Vinnytsia Oblast | `vn` | Enera Vinnytsia | ✅ Supported |
| 🏛️ Kyiv Oblast | `kv` | Local Networks | ✅ Supported |
| 🌻 Sumy Oblast | `sm` | Enera Sumy | ✅ Supported |
| 🏰 Chernihiv Oblast | `cn` | Enera Chernihiv | ✅ Supported |
| ⚙️ Dnipropetrovsk Oblast | `dp` | CEK | ✅ Supported |
| 🌾 Luhansk Oblast | `lg` | Enera Skhid | ✅ Supported |
| 🔌 Generic | `ek` | Universal Entry | ✅ Supported |

*(Note: DTEK/YASNO are currently not supported as they use different platforms).*

---

## 🚀 Quick Start

To set up your own instance of EnergoMonitor, you need to deploy the API (Backend) and the UI (Frontend). 

For a complete step-by-step guide, please see the **[Deployment Guide](docs/DEPLOYMENT.md)**.

### Brief Overview:
1. **Deploy the Worker:** Create a Cloudflare Worker using `worker/index.js`.
2. **Set Secret:** Add a `WORKER_SECRET` environment variable in Cloudflare (required for token encryption).
3. **Update Frontend:** In `frontend/index.html`, update the `DEFAULT_API_URL` to your new Worker URL.
4. **Host Frontend:** Use GitHub Pages, Cloudflare Pages, or Vercel to host the `/frontend` directory.

---

## 🏗️ Architecture & Security

```text
┌─────────────────────┐     ┌──────────────────────┐     ┌───────────────────┐
│   Frontend (PWA)    │────▶│ Cloudflare Worker    │────▶│  e-svitlo.com.ua  │
│   Static HTML/JS    │     │   (API Proxy)        │     │  (Data Source)    │
│                     │     │                      │     │                   │
│ • Local encryption  │     │ • Encrypted Tokens   │     │ • Scrape HTML     │
│ • localStorage      │     │ • Session Auto-heal  │     │ • Parse schedule  │
│ • Service Worker    │     │ • Rate limiting      │     │ • Queue numbers   │
│ • Offline cache     │     │ • PII Stripping      │     │                   │
└─────────────────────┘     └──────────────────────┘     └───────────────────┘
         │                             │
         │                             ▼
         │                  ┌──────────────────┐
         └─────────────────▶│  Cloudflare Edge │
                            │  Cache API       │
                            │  • Sessions: 30m │
                            │  • Data: 30s     │
                            └──────────────────┘

```

### Data Flow & Privacy

1. User enters login details in the UI.
2. The UI sends them to `/api/v1/login`.
3. The Cloudflare Worker validates the login, creates a **Stateless Encrypted Token** (using your `WORKER_SECRET`), and sends the token back to the UI.
4. The UI encrypts the Token locally (Web Crypto API) and saves it in `localStorage`.
5. On refresh, the UI sends only the **Token** to `/api/v1/schedule`. The Worker decrypts it in memory, fetches data, **strips out all personal data (PII)** (addresses, EIC codes), and returns clean schedules.
6. The Worker caches the data for 30 seconds to prevent DDoS. No passwords are ever saved to disk.

---

## 📋 API Reference

If you deploy the Worker, you get a fully functional REST API.

### `GET /health`

Health check endpoint. Returns API status, version, and supported regions.

### `POST /api/v1/login`

Authenticates the user with the provider and issues a stateless token.
**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "your_password",
  "region": "vn"
}

```

### `POST /api/v1/schedule`

Main endpoint for fetching outage data. **Requires Token.**
**Request Body:**

```json
{
  "token": "U2FsdGVkX19...",
  "force": false
}

```

**Success Response (200 OK):**

```json
{
  "provider": "esvitlo",
  "queue": "4.2",
  "message": "Офіційне повідомлення від обленерго",
  "filia": "АТ «ВІННИЦЯОБЛЕНЕРГО»",
  "disconnections": {
    "planned": [
      {
        "acc_begin": "27-02-2026, 10:00",
        "accend_plan": "27-02-2026, 16:00",
        "typeid": "Виконання ремонтних робіт"
      }
    ],
    "current": [],
    "gpv_schedule": [
      { "start_time": "08:00", "end_time": "12:00", "diff_time": "4 год. 00 хв." }
    ],
    "gpv_tomorrow": [],
    "date_tomorrow": "22.02.2026"
  }
}

```

### `POST /api/v1/logout`

Destroys the session on the provider's side and clears the edge cache.
**Request Body:**

```json
{"token": "U2FsdGVkX19..."}

```

---

## 🐛 Troubleshooting

* **API Error (503 "WORKER_SECRET not configured"):** You must configure the `WORKER_SECRET` environment variable in your Cloudflare Dashboard. See the Deployment Guide.
* **CORS Error:** Ensure you updated the `DEFAULT_API_URL` in `index.html` to point to your Cloudflare Worker. Make sure the URL ends with a slash `/`.
* **"Invalid token" or Auth Error:** Your session might have expired or the password changed. Try logging in again.
* **Timer Frozen / Not Updating:** Browsers throttle JS in background tabs. Bring the tab to the foreground or rely on the PWA standalone mode.
* **Rate Limit (429):** The API allows 5 logins per 5 minutes and 60 data fetches per minute. Wait a few minutes and try again.

---

## 📋 Roadmap & Contributing

### Planned Features

* [ ] 🔔 **Push Notifications** — alerts before outages start.
* [ ] 🤖 **Telegram Bot** — get updates via Telegram.
* [x] 🌐 **i18n Support** — Multi-language UI support (EN / UK / RU).

### How to Contribute

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## 📝 License

This project is licensed under the [MIT License](LICENSE).
