// ==========================================
// SERVICE WORKER - EnergoMonitor PWA
// [EN] Handles offline capabilities, asset caching, and background sync
// [UK] Відповідає за офлайн-роботу, кешування файлів та фонові процеси
// ==========================================

const CACHE_VERSION = 'v1.4.1';
const CACHE_NAME = `energomonitor-${CACHE_VERSION}`;

// [EN] Core files required for the app to load offline
// [UK] Основні файли, необхідні для завантаження додатка без інтернету
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/css/style.min.css',
    '/js/lucide.min.js',
    '/icons/favicon.svg',
    '/icons/favicon-96x96.png',
    '/icons/apple-touch-icon.png',
    '/icons/web-app-manifest-192x192.png',
    '/icons/web-app-manifest-512x512.png',
    '/icons/site.webmanifest'
];

// [EN] External CDNs that should be cached using 'Stale While Revalidate'
// [UK] Зовнішні CDN, які слід кешувати за стратегією 'Stale While Revalidate'
const EXTERNAL_ORIGINS = [
    'https://fonts.googleapis.com',
    'https://fonts.gstatic.com',
    'https://cdn.tailwindcss.com',
    'https://unpkg.com'
];

// [EN] Strict NO-CACHE patterns (API calls must always be fresh)
// [UK] Патерни, які суворо ЗАБОРОНЕНО кешувати (API запити завжди мають бути свіжими)
const NO_CACHE_PATTERNS = [
    /\.workers\.dev/, // Custom Cloudflare Workers
    /\/api\//,        // API endpoints
    /\/logout/,       // Logout actions
    /\/health/        // Health checks
];

// ==========================================
// ── 1. INSTALL EVENT ──
// [EN] Fired when the SW is installed. We cache static assets here.
// [UK] Викликається при встановленні SW. Тут ми кешуємо статику.
// ==========================================
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('[SW] Caching static assets');
                // [EN] Use allSettled so if one icon fails, the SW still installs
                // [UK] Використовуємо allSettled, щоб при помилці одного файлу SW все одно встановився
                return Promise.allSettled(
                    STATIC_ASSETS.map(url =>
                        cache.add(url).catch(err => {
                            console.warn('[SW] Failed to cache asset:', url, err.message);
                        })
                    )
                );
            })
            .then(() => self.skipWaiting())
    );
});

// ==========================================
// ── 2. ACTIVATE EVENT ──
// [EN] Fired after installation. Used to clean up old cache versions.
// [UK] Викликається після встановлення. Використовується для видалення старих версій кешу.
// ==========================================
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then(names => Promise.all(
                names
                    .filter(n => n.startsWith('energomonitor-') && n !== CACHE_NAME)
                    .map(n => {
                        console.log('[SW] Deleting old cache:', n);
                        return caches.delete(n);
                    })
            ))
            .then(() => {
                console.log('[SW] Activated:', CACHE_VERSION);
                return self.clients.claim(); // Take control of all open pages immediately
            })
    );
});

// ==========================================
// ── 3. FETCH EVENT (ROUTER) ──
// [EN] Intercepts all network requests and applies caching strategies
// [UK] Перехоплює всі мережеві запити та застосовує стратегії кешування
// ==========================================
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // [EN] Only intercept GET requests / [UK] Кешуємо тільки GET запити
    if (request.method !== 'GET') return;

    // [EN] Bypass SW for API calls / [UK] Пропускаємо SW для запитів до API
	if (NO_CACHE_PATTERNS.some(p => p.test(url.href))) {
		event.respondWith(fetch(request));
		return;
	}

    // [EN] Strategy 1: HTML Navigation -> Fast Navigation (Instant Cache-First on 2G + background update)
    // [UK] Стратегія 1: Навігація по HTML -> Миттєва віддача з кешу (<5мс на 2G) + фонове оновлення
    if (request.mode === 'navigate') {
        event.respondWith(fastNavigation(request));
        return;
    }

    // [EN] Strategy 2: External CDNs (Tailwind, Fonts) -> Stale While Revalidate
    // [UK] Стратегія 2: Зовнішні CDN (Tailwind, Шрифти) -> Кеш, з фоновим оновленням
    if (EXTERNAL_ORIGINS.some(o => url.href.startsWith(o))) {
        event.respondWith(staleWhileRevalidate(request));
        return;
    }

    // [EN] Strategy 3: Local Static Assets (Images, Icons) -> Cache First
    // [UK] Стратегія 3: Локальна статика (Іконки) -> Спочатку кеш
    if (isStaticAsset(url)) {
        event.respondWith(cacheFirst(request));
        return;
    }

    // [EN] Default Fallback / [UK] Фолбек за замовчуванням
    event.respondWith(networkFirst(request));
});

// ==========================================
// ── CACHING STRATEGIES ──
// ==========================================

/**
 * [EN] Cache First: Returns cached data immediately. If missing, fetches from network.
 * [UK] Cache First: Віддає дані з кешу. Якщо їх немає — йде в мережу.
 */
async function cacheFirst(request) {
    const cached = await caches.match(request);
    if (cached) return cached;

    try {
        const response = await fetch(request);
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
        }
        return response;
    } catch {
        // Fallback for navigation requests if offline
        if (request.mode === 'navigate') {
            const fallback = await caches.match('/index.html');
            if (fallback) return fallback;
        }
        return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
    }
}

/**
 * [EN] Fast Navigation: Returns cached HTML immediately (< 5ms) on slow 2G/offline, updates cache in background.
 * [UK] Fast Navigation: Миттєво віддає HTML з кешу на 2G/офлайн, тихо оновлюючи сторінку у фоні.
 */
async function fastNavigation(request) {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match('/index.html') || await cache.match(request);
    
    // Якщо кеш є — миттєво віддаємо його (< 5 мс на 2G)
    if (cached) {
        fetch(request).then(response => {
            if (response && response.ok) {
                cache.put(request, response.clone());
                cache.put('/index.html', response.clone());
            }
        }).catch(() => {});
        return cached;
    }

    // Перший запуск застосунку
    try {
        const response = await fetch(request);
        if (response && response.ok) {
            cache.put(request, response.clone());
            cache.put('/index.html', response.clone());
        }
        return response;
    } catch {
        const fallback = await cache.match('/index.html');
        if (fallback) return fallback;
        return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
    }
}

/**
 * [EN] Network First: Always tries network. Falls back to cache only if offline.
 * [UK] Network First: Завжди йде в мережу. Віддає кеш тільки якщо немає інтернету.
 */
async function networkFirst(request) {
    try {
        const response = await fetch(request);
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
        }
        return response;
    } catch {
        const cached = await caches.match(request);
        if (cached) return cached;

        // Fallback for navigation
        if (request.mode === 'navigate') {
            const fallback = await caches.match('/index.html');
            if (fallback) return fallback;
        }
        return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
    }
}

/**
 * [EN] Stale While Revalidate: Returns cache instantly, but updates cache in background.
 * [UK] Stale While Revalidate: Миттєво віддає кеш, але фоново завантажує свіжу версію.
 */
async function staleWhileRevalidate(request) {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);

    // Завжди робимо мережевий запит у фоні
    const networkFetch = fetch(request).then(response => {
        // Оновлюємо кеш тільки якщо відповідь успішна
        if (response && response.status === 200) {
            cache.put(request, response.clone());
        }
        return response;
    }).catch(() => null);

    // Віддаємо кеш, ЯКЩО він є. Інакше чекаємо на мережу.
    if (cachedResponse) {
        return cachedResponse;
    }
    
    // Якщо кешу нема, чекаємо мережу. Якщо і мережа впала - повертаємо заглушку.
    const networkResponse = await networkFetch;
    if (networkResponse) {
         return networkResponse;
    }
    
    return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
}

// ==========================================
// ── HELPERS & UTILS ──
// ==========================================

function isStaticAsset(url) {
    const exts = ['.html','.css','.js','.svg','.png','.jpg','.jpeg','.gif','.ico','.webp','.woff','.woff2'];
    return exts.some(e => url.pathname.toLowerCase().endsWith(e))
        || url.pathname === '/'
        || url.pathname.startsWith('/icons/');
}

// ==========================================
// ── MESSAGE LISTENER ──
// [EN] Allows the frontend UI to communicate with the Service Worker
// [UK] Дозволяє фронтенду спілкуватися із Service Worker
// ==========================================
self.addEventListener('message', (event) => {
    const { data } = event;
    if (!data) return;

    switch (data.type) {
        case 'SKIP_WAITING':
            self.skipWaiting();
            break;
        case 'GET_VERSION':
            event.ports?.[0]?.postMessage({ version: CACHE_VERSION });
            break;
        case 'CLEAR_CACHE':
            event.waitUntil(
                caches.delete(CACHE_NAME).then(() => console.log('[SW] Cache cleared manually'))
            );
            break;
    }
});

console.log('[SW] Script loaded successfully');
