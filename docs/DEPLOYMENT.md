# 🚀 Deployment Guide (v1.5.0)

This guide walks through deploying your own private instance of **EnergoMonitor v1.5.0** — both the **Cloudflare Worker API** (Backend) and the **Zero-CDN Static PWA** (Frontend).

> [!TIP]
> **Recommended Deployment Order:** Deploy the **API Backend** first, configure `WORKER_SECRET`, verify `/health`, and then deploy the **Frontend**.

---

## 1️⃣ Backend — Cloudflare Worker (`api`)

1. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com).
2. Navigate to **Workers & Pages** in the left sidebar.
3. Click **Create** → **Create Worker** (Hello World template).
4. Give it a clean name (e.g., `api` → `https://api.<your-subdomain>.workers.dev`) and click **Deploy**.
5. Click **Edit code**, replace all default code with the contents of [`worker/index.js`](../worker/index.js), and click **Deploy** (**Save and deploy**).
6. **CRITICAL STEP — Configure `WORKER_SECRET`:**
   * Open your new Worker URL in a browser. Because no secret is configured yet, the built-in **Setup Wizard** appears automatically.
   * Either click **"Generate & copy key"** directly on that page, **OR** generate any strong random string (≥ 16 characters; e.g., 64–256 chars) in your password manager (KeePass, 1Password, Bitwarden). The Worker automatically derives a 256-bit AES-GCM key via `SHA-256(WORKER_SECRET)`.
   * In Cloudflare Dashboard, open your Worker → **Settings** → **Variables and Secrets** → **Add**:
     * **Environment:** `Production` ✅
     * **Key / Variable name:** `WORKER_SECRET`
     * **Type:** `Secret` ✅ *(encrypted)*
     * **Value:** paste your generated secret
   * Click **Deploy** / **Save and deploy**.
7. **IMPORTANT — Cloudflare Access:**
   * Leave **Protect with Cloudflare Access** **DISABLED** ❌. Enabling Zero Trust Access blocks browser `fetch()` requests from the frontend with `403` / login redirects.
8. **Verify Deployment:**
   * Refresh your Worker URL (`https://api.<your-subdomain>.workers.dev/`). You should see the interactive API Docs page, green online badge, and custom lightning favicon.
   * Click **"Test `/health` live"** to confirm HTTP `200 OK`, `"version": "1.5.0"`, and `"configured": true`.

> [!NOTE]
> **Optional Strict CORS Hardening:** By default, `ALLOW_ALL_ORIGINS` is set to `true` in `worker/index.js` for effortless setup. For locked-down private deployments, add your frontend domain to `ALLOWED_ORIGINS` and set `const ALLOW_ALL_ORIGINS = false;`.

---

## 2️⃣ Connect Frontend to Your API

You have two options to point the Frontend to your Worker URL:

* **Option 1 (Hardcoded default — recommended for your own deployment):**
  1. Open [`frontend/index.html`](../frontend/index.html).
  2. Find `DEFAULT_API_URL` (around line 635).
  3. Replace it with your Worker URL (**keep the trailing slash `/`**):
     ```javascript
     const DEFAULT_API_URL = "https://api.your-subdomain.workers.dev/";
     ```
* **Option 2 (No code edits needed):**
  * Open the deployed app → **Settings (⚙️)** → **API** tab → select **Custom Worker**, paste your Worker URL (ending with `/`), click **Test connection**, and save.

---

## 3️⃣ Frontend Deployment Options (`app`)

The frontend is a **100% static Zero-CDN PWA** (pre-compiled CSS and local icons are already included in `frontend/`). No build pipeline is required to deploy!

> [!IMPORTANT]
> **PWA & Offline Requirements:** To install the app on mobile and enable Service Worker offline caching (`sw.js`), host the `frontend/` contents over **HTTPS** at the **root of a domain** (e.g., `https://app.example.com/`, not inside a subfolder).

### Option A: Cloudflare Workers with Static Assets (Recommended)
1. In Cloudflare Dashboard, go to **Workers & Pages** → **Create** → upload static files (**Upload and deploy**).
2. Drag and drop **all contents inside the `frontend/` folder** (`index.html`, `demo.html`, `sw.js`, `favicon.ico`, `css/`, `js/`, `icons/`).
3. Configure deployment settings:
   * **Worker name:** `app` *(e.g., `https://app.<your-subdomain>.workers.dev`)*
   * **Assets directory:** `/`
   * **HTML handling:** `auto-trailing-slash`
   * **Not found handling:** `none`
   * **Protect with Cloudflare Access:** **OFF** ❌
4. Click **Deploy**.

### Option B: Cloudflare Pages
1. Go to **Workers & Pages** → **Create** → **Pages** → **Upload assets** (Direct Upload).
2. Name your project and upload the `frontend` folder.
3. Click **Deploy**.

### Option C: GitHub Pages
1. Fork this repository to your GitHub account.
2. Go to repository **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to `GitHub Actions`.
4. Choose the **Static HTML** workflow, click **Configure**, and change `path: '.'` to `path: './frontend'` in the `Upload artifact` step.
5. Commit the workflow file.

### Option D: Any Static Host (Vercel, Netlify, Nginx, Apache)
Upload or point the root directory to `frontend/`. Everything works immediately out of the box.

### Option E: Local Preview & Rebuilding CSS
To test PWA and Service Worker behavior locally, run any static HTTP server:
```bash
python3 -m http.server 8080 --directory frontend
```
Then open `http://localhost:8080/` (or `http://localhost:8080/demo.html`).

If you customize Tailwind utility classes in `frontend/index.html` or `frontend/demo.html`, recompile `frontend/css/style.min.css`:
```bash
npm run build:css
```

---

## 4️⃣ Custom Domain (Optional)
* **Frontend:** Open your Worker/Pages project → **Settings** → **Domains & Routes** → **Add Custom Domain**.
* **API Worker:** Open your API Worker → **Settings** → **Domains & Routes** → **Add Custom Domain** (e.g., `api.yourdomain.com`). Cloudflare provisions SSL automatically.
