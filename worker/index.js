// ==========================================
// ⚡ EnergoMonitor API v1.4.0
// [EN] Cloudflare Worker — REST API (Stateless Encrypted Token Auth)
// [UK] Cloudflare Worker — REST API (Авторизація через зашифровані токени без БД)
// ==========================================

// ==========================================
// ── CONFIGURATION & REGISTRY ──
// [EN] Settings and supported region list
// [UK] Налаштування та список підтримуваних областей
// ==========================================
const REGIONS = {
  'vn': { provider: 'esvitlo', url: 'https://vn.e-svitlo.com.ua', name: 'Вінницька область',         emoji: '🏙️'  },
  'kv': { provider: 'esvitlo', url: 'https://kv.e-svitlo.com.ua', name: 'Київська область',          emoji: '🏛️'  },
  'sm': { provider: 'esvitlo', url: 'https://sm.e-svitlo.com.ua', name: 'Сумська область',           emoji: '🌻'  },
  'cn': { provider: 'esvitlo', url: 'https://cn.e-svitlo.com.ua', name: 'Чернігівська область',      emoji: '🏰'  },
  'dp': { provider: 'esvitlo', url: 'https://dp.e-svitlo.com.ua', name: 'Дніпропетровська область',  emoji: '⚙️'  },
  'lg': { provider: 'esvitlo', url: 'https://lg.e-svitlo.com.ua', name: 'Луганська область',         emoji: '🌾'  },
  'ek': { provider: 'esvitlo', url: 'https://ek.e-svitlo.com.ua', name: 'Загальний (EK)',            emoji: '🔌'  }
};

const VERSION = '1.4.2';

const CACHE_TTL = { 
  SESSION: 1800,   // [EN] 30 mins: Local e-svitlo session cache / [UK] 30 хвилин: локальний кеш сесії
  DATA: 30,        // [EN] 30 secs: Schedule cache (Anti-DDoS) / [UK] 30 секунд: кеш розкладу (захист від DDoS)
  RATE_LIMIT: 60   // [EN] 1 min: Rate limit window / [UK] 1 хвилина: вікно лімітів
};

const TOKEN_MAX_AGE = 24 * 60 * 60 * 1000; // [EN] 24 hours / [UK] 24 години — термін дії токена
const FETCH_TIMEOUT = 10000; // [EN] 10 seconds / [UK] 10 секунд на запит до обленерго
const DEBUG = false;

// [EN] Rate limiting rules / [UK] Правила обмеження кількості запитів
const RATE_LIMITS = {
  'login':  { max: 5,   window: 300 }, // 5 logins per 5 mins / 5 логінів за 5 хвилин
  'data':   { max: 60,  window: 60  }, // 60 data reqs per min / 60 запитів даних за хвилину
  'global': { max: 100, window: 60  }  // 100 global reqs per min / 100 глобальних запитів за хвилину
};

// ==========================================
// ── ALLOWED ORIGINS (CORS) ──
// ==========================================
const ALLOWED_ORIGINS = [
  'https://app.energymonitor.workers.dev',
  'http://localhost:3000',
  'http://localhost:5500',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5500'
];

const ALLOW_ALL_ORIGINS = true; // [EN] Set to false for strict CORS / [UK] false для суворого CORS

// ==========================================
// ── CRYPTO MANAGER (STATELESS TOKENS) ──
// [EN] Encrypts credentials inside the token itself using AES-GCM and WORKER_SECRET
// [UK] Шифрує логін та пароль всередині токена (AES-GCM), використовує WORKER_SECRET
// ==========================================
class CryptoManager {
  static _secret = null;

  static init(env) {
    this._secret = env.WORKER_SECRET || null;
  }

  static isReady() {
    return !!this._secret && this._secret.length >= 16;
  }

  static async getKey() {
    if (!this._secret) throw new Error('WORKER_SECRET not configured');
    const encoder = new TextEncoder();
    const keyData = await crypto.subtle.digest("SHA-256", encoder.encode(this._secret));
    return await crypto.subtle.importKey(
      "raw",
      keyData,
      { name: "AES-GCM" },
      false,
      ["encrypt", "decrypt"]
    );
  }

  static async getLegacyKey() {
    if (!this._secret) throw new Error('WORKER_SECRET not configured');
    const encoder = new TextEncoder();
    const keyString = this._secret.padEnd(32, '0').slice(0, 32);
    return await crypto.subtle.importKey(
      "raw",
      encoder.encode(keyString),
      { name: "AES-GCM" },
      false,
      ["encrypt", "decrypt"]
    );
  }

  static async createToken(email, password, region) {
    const key = await this.getKey();
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoder = new TextEncoder();
    
    const payload = JSON.stringify({ e: email, p: password, r: region, t: Date.now() });
    
    const encrypted = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: iv },
      key,
      encoder.encode(payload)
    );

    const combined = new Uint8Array(12 + encrypted.byteLength);
    combined.set(iv, 0);
    combined.set(new Uint8Array(encrypted), 12);

    let base64 = '';
    for (let i = 0; i < combined.byteLength; i++) {
      base64 += String.fromCharCode(combined[i]);
    }
    return btoa(base64);
  }

  static async decryptToken(tokenBase64) {
    try {
      const binaryStr = atob(tokenBase64);
      const combined = new Uint8Array(binaryStr.length);
      for (let i = 0; i < binaryStr.length; i++) {
        combined[i] = binaryStr.charCodeAt(i);
      }

      const iv = combined.slice(0, 12);
      const data = combined.slice(12);

      let decrypted;
      try {
        const key = await this.getKey();
        decrypted = await crypto.subtle.decrypt(
          { name: "AES-GCM", iv: iv },
          key,
          data
        );
      } catch (err) {
        // [EN] Fallback to legacy key derivation for tokens issued prior to SHA-256 derivation
        // [UK] Фолбек на застарілу деривацію ключа для токенів, створених до впровадження SHA-256
        const legacyKey = await this.getLegacyKey();
        decrypted = await crypto.subtle.decrypt(
          { name: "AES-GCM", iv: iv },
          legacyKey,
          data
        );
      }

      const decoded = new TextDecoder().decode(decrypted);
      const parsed = JSON.parse(decoded);

      // [EN] Check token expiration / [UK] Перевірка терміну дії токена
      if (Date.now() - parsed.t > TOKEN_MAX_AGE) {
        return null;
      }

      return {
        email: parsed.e,
        password: parsed.p,
        region: parsed.r,
        createdAt: parsed.t
      };
    } catch (e) {
      return null;
    }
  }
}

// ==========================================
// ── PII FILTER (SENSITIVE DATA REMOVAL) ──
// [EN] Removes personal identifiable information before sending to the client
// [UK] Видаляє персональні дані (ПІБ, адреси, телефони) перед відправкою клієнту
// ==========================================
const SAFE_DISCONNECTION_FIELDS = [
  'acc_begin', 'accend_plan', 'accend_fact',
  'typeid', 'type_name', 'status', 'cause',
  'start_time', 'end_time', 'diff_time'
];

const BANNED_FIELDS = [
  'account_id', 'internal_queue_code', 'address', 'eic',
  'accidentid', 'accident_id', 'ls', 'account',
  'fider', 'podst', 'filial_code', 'filial', 'res_code', 'tp',
  'phone', 'email', 'name', 'fio', 'passport', 'inn', 'iban',
  'lat', 'lng', 'latitude', 'longitude', 'coordinates', 'geo',
  'borg', 'last_pay', 'date_last_pay', 'lastmeasure', 'lastmeasured',
  'lastmeasureg', 'lastmeasuren', 'lastmeasurep', 'lastmeasures',
  'pok1', 'pok2', 'pok3', 'pokgen', 'potr1', 'potr2', 'potr3',
  'potrgen', 'countersn', 'countertype', 'nom_dog', 'perep'
];

function sanitizeDisconnectionItem(item) {
  if (!item || typeof item !== 'object') return null;
  const clean = {};
  for (const key of SAFE_DISCONNECTION_FIELDS) {
    if (item[key] !== undefined && item[key] !== null) clean[key] = item[key];
  }
  return Object.keys(clean).length > 0 ? clean : null;
}

function sanitizeDisconnectionList(list) {
  if (!Array.isArray(list)) return [];
  return list.map(sanitizeDisconnectionItem).filter(Boolean);
}

function sanitizeGpvSchedule(list) {
  if (!Array.isArray(list)) return [];
  return list.map(item => {
    if (!item || typeof item !== 'object') return null;
    const clean = {};
    const allowed = ['start_time', 'end_time', 'diff_time'];
    for (const key of allowed) {
      if (item[key] !== undefined && item[key] !== null) clean[key] = item[key];
    }
    return Object.keys(clean).length > 0 ? clean : null;
  }).filter(Boolean);
}

function stripBannedFields(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(stripBannedFields);
  const clean = {};
  for (const [key, value] of Object.entries(obj)) {
    if (BANNED_FIELDS.includes(key.toLowerCase())) continue;
    clean[key] = (typeof value === 'object' && value !== null) ? stripBannedFields(value) : value;
  }
  return clean;
}

// ==========================================
// ── LOGGING & UTILS ──
// ==========================================
function log(...a)   { if (DEBUG) console.log('[Worker]', ...a); }
function warn(...a)  { if (DEBUG) console.warn('[Worker]', ...a); }
function error(...a) { console.error('[Worker Error]', ...a); }

async function hashKey(str) {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

const sanitize = (v, max = 100) => typeof v === 'string' ? v.trim().slice(0, max) : '';

function isValidLogin(e) {
  if (!e || typeof e !== 'string') return false;
  const trimmed = e.trim();
  if (trimmed.length < 3 || trimmed.length > 100) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) || /^\+?[\d\s\-()]{10,}$/.test(trimmed.replace(/\s/g, ''));
}

// ==========================================
// ── PROVIDERS (e-svitlo API) ──
// [EN] Classes handling direct communication with regional energy providers
// [UK] Класи для прямого зв'язку з API регіональних обленерго
// ==========================================
function getProvider(regionId) {
  const config = REGIONS[regionId];
  if (!config) throw new Error(`Невідомий регіон: ${regionId}`);
  if (config.provider === 'esvitlo') return new ESvitloProvider(config.url);
  throw new Error(`Непідтримуваний тип провайдера: ${config.provider}`);
}

class ESvitloProvider {
  constructor(baseUrl) { this.baseUrl = baseUrl; }

  // [EN] Extract clean cookie (FIXED: Immune to other cookies like PHPSESSID)
  // [UK] Витягує чисту куку (ВИПРАВЛЕНО: ігнорує сміття від інших кук)
  _validateSessionFormat(cookieHeader) {
    if (!cookieHeader) return null;
    const m = cookieHeader.match(/(session_id_ip_cabinet=(\d+):([a-f0-9-]+))/i);
    if (!m) return null;
    if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(m[3])) return null;
    return { cookie: m[1], userId: m[2], sessionId: m[3] };
  }

  async login(email, password) {
    const body = new URLSearchParams({ login_name: email, pass_name: password });
    const res = await fetchWithTimeout(
      `${this.baseUrl}/ip_cabinet/restfull_api/improvise/api_main/login_api.json`,
      { method: 'POST', body: body.toString(), headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );
    const sc = typeof res.headers.getSetCookie === 'function'
      ? res.headers.getSetCookie().join('; ')
      : res.headers.get('set-cookie');
    if (!sc) throw new Error('Невірний логін або пароль');
    
    const session = this._validateSessionFormat(sc);
    if (!session) throw new Error('Отримано невірний формат сесії від сервера');
    return session.cookie;
  }

  async isSessionValid(cookie) {
    if (!this._validateSessionFormat(cookie)) return false;
    try {
      const res = await fetchWithTimeout(
        `${this.baseUrl}/ip_cabinet/restfull_api/improvise/api_main_reg/short_list_ls_api.json`,
        { method: 'POST', headers: { 'Cookie': cookie, 'Content-Length': '0' } }, 5000
      );
      const data = await res.json();
      return !!data?.data?.lst_ls;
    } catch { return false; }
  }

  async fetchDashboardData(cookie, targetAccountId = null, targetQueue = null) {
    // 1. Fetch Accounts
    const accountsRes = await fetchWithTimeout(
      `${this.baseUrl}/ip_cabinet/restfull_api/improvise/api_main_reg/short_list_ls_api.json`,
      { method: 'POST', headers: { 'Cookie': cookie, 'Content-Length': '0' } }
    );
    if (!accountsRes.ok) throw new Error('Помилка завантаження списку адрес');
    const accountsData = await accountsRes.json();
    if (accountsData?.error?.err) {
      throw new Error(`Помилка авторизації: ${accountsData.error.err}`);
    }
    const lst = accountsData?.data?.lst_ls || [];
    if (!lst.length) throw new Error('Адресу не знайдено в кабінеті');

    let selectedAccount = null;
    if (targetAccountId) {
      selectedAccount = lst.find(acc => String(acc.a) === String(targetAccountId));
    }
    if (!selectedAccount) {
      selectedAccount = lst[0];
    }
    const accountId = selectedAccount?.a;
    if (!accountId) throw new Error('Адресу не знайдено в кабінеті');

    // 2. Fetch Details + Disconnections + Warning Notice
    const detBody = new URLSearchParams({ a: accountId });
    const discBody = new URLSearchParams({ a: accountId, type_user: '1' });
    const warnBody = new URLSearchParams({ a: accountId });

    const [detRes, discRes, warnRes] = await Promise.all([
      fetchWithTimeout(
        `${this.baseUrl}/ip_cabinet/restfull_api/improvise/api_main_reg/all_details_ls_api.json`,
        { method: 'POST', body: detBody.toString(), headers: { 'Cookie': cookie, 'Content-Type': 'application/x-www-form-urlencoded' } }
      ),
      fetchWithTimeout(
        `${this.baseUrl}/ip_cabinet/restfull_api/improvise/api_main_reg/show_disconnections_all_api.json`,
        { method: 'POST', body: discBody.toString(), headers: { 'Cookie': cookie, 'Content-Type': 'application/x-www-form-urlencoded' } }
      ),
      fetchWithTimeout(
        `${this.baseUrl}/ip_cabinet/restfull_api/improvise/api_main_reg/get_disconnections_warnperson_borg_api.json`,
        { method: 'POST', body: warnBody.toString(), headers: { 'Cookie': cookie, 'Content-Type': 'application/x-www-form-urlencoded' } }
      ).catch(() => null)
    ]);

    if (!detRes.ok) throw new Error('Помилка завантаження деталей адреси');
    const detData = await detRes.json();
    if (detData?.error?.err) {
      throw new Error(`Помилка авторизації: ${detData.error.err}`);
    }
    const queue = detData?.data?.cherga || 'Невідомо';
    const accountNumber = detData?.data?.accountNumber || selectedAccount?.ls || null;

    // [EN] Resolve internal queue code (e.g. Q4S2 from lst_cherga[0], or parsed from targetQueue/queue)
    // [UK] Визначаємо внутрішній код черги (наприклад Q4S2 з lst_cherga[0], або з обраної черги targetQueue)
    let queueInt = null;
    let selectedQueueDisplay = targetQueue || queue;

    if (targetQueue) {
      const cleanQ = String(targetQueue).trim();
      const qm = cleanQ.match(/^(?:Q)?(\d+)(?:[.\-_S](\d+))?$/i);
      if (qm) {
        queueInt = qm[2] ? `Q${qm[1]}S${qm[2]}` : `Q${qm[1]}`;
        selectedQueueDisplay = qm[2] ? `${qm[1]}.${qm[2]}` : `${qm[1]}`;
      } else {
        queueInt = cleanQ;
      }
    } else {
      queueInt = detData?.data?.lst_cherga?.[0];
      if (!queueInt && queue && queue !== 'Невідомо') {
        const qm = String(queue).match(/^(\d+)(?:\.(\d+))?$/);
        if (qm) queueInt = qm[2] ? `Q${qm[1]}S${qm[2]}` : `Q${qm[1]}`;
      }
    }

    const discData = await discRes.json();
    if (discData?.error?.err && String(discData.error.err).includes('не увійшли')) {
      throw new Error(`Помилка авторизації: ${discData.error.err}`);
    }

    // [EN] Check individual disconnection warning from provider
    // [UK] Перевірка індивідуального попередження про відключення
    let warningNotice = null;
    if (warnRes && warnRes.ok) {
      try {
        const warnData = await warnRes.json();
        if (warnData?.data && !warnData?.error) {
          warningNotice = typeof warnData.data === 'string' ? warnData.data : (warnData.data.message || warnData.data.text || null);
        } else if (warnData?.warning) {
          warningNotice = String(warnData.warning);
        }
      } catch {}
    }

    // 3. Fetch GPV (потребує queueInt)
    let gpvSchedule = [], gpvTomorrow = [], dateTomorrow = null, textShow = '', filiaName = '', gpvData = null;
    if (queueInt) {
      const gpvBody = new URLSearchParams({ a: accountId, cherga: queueInt, mobile_v: 'true' });
      const gpvRes = await fetchWithTimeout(
        `${this.baseUrl}/ip_cabinet/restfull_api/improvise/api_main/get_user_disconnections_image_api.json`,
        { method: 'POST', body: gpvBody.toString(), headers: { 'Cookie': cookie, 'Content-Type': 'application/x-www-form-urlencoded' } }
      );
      gpvData = await gpvRes.json();
      if (gpvData?.error?.err && String(gpvData.error.err).includes('не увійшли')) {
        throw new Error(`Помилка авторизації: ${gpvData.error.err}`);
      }

      // [EN] Prefer lst_time_disc (exact outage intervals). Fall back to gpv_schedule filtering out normal status (3)
      // [UK] Надаємо перевагу lst_time_disc (список відключень). gpv_schedule є повною матрицею доби (48 слотів)
      if (gpvData?.data?.no_data !== true) {
        if (Array.isArray(gpvData?.data?.lst_time_disc)) {
          gpvSchedule = gpvData.data.lst_time_disc;
        } else if (Array.isArray(gpvData?.data?.gpv_schedule)) {
          gpvSchedule = gpvData.data.gpv_schedule.filter(item => item.status === undefined || item.status !== 3);
        } else {
          gpvSchedule = [];
        }
      }

      const msgs = [gpvData?.data?.text_show, gpvData?.data?.text_dod].filter(m => m && typeof m === 'string' && m.trim());
      textShow    = msgs.join('\n\n').trim();
      filiaName   = gpvData?.data?.filia_name || '';
      
      if (gpvData?.data?.dict_tom?.no_data === false) {
        if (Array.isArray(gpvData?.data?.dict_tom?.lst_time_disc)) {
          gpvTomorrow  = gpvData.data.dict_tom.lst_time_disc;
        } else if (Array.isArray(gpvData?.data?.dict_tom?.gpv_schedule)) {
          gpvTomorrow  = gpvData.data.dict_tom.gpv_schedule.filter(item => item.status === undefined || item.status !== 3);
        } else {
          gpvTomorrow  = [];
        }
        dateTomorrow = gpvData.data.dict_tom.date_today || null;
      }
    }

    const authoritativeQueue = gpvData?.data?.cherga_n || selectedQueueDisplay || queue;

    return {
      provider: 'esvitlo',
      queue: authoritativeQueue,
      account_number: accountNumber ? String(accountNumber).trim() : null,
      message: textShow,
      filia: filiaName,
      warning: warningNotice,
      disconnections: {
        planned:       sanitizeDisconnectionList(discData?.data?.planned_list_cab),
        current:       sanitizeDisconnectionList(discData?.data?.current_list_cab),
        gpv_schedule:  sanitizeGpvSchedule(gpvSchedule),
        gpv_tomorrow:  sanitizeGpvSchedule(gpvTomorrow),
        date_tomorrow: dateTomorrow
      }
    };
  }

  async logout(cookie) {
    try {
      await fetchWithTimeout(`${this.baseUrl}/user/logout?_next=/`, { headers: { 'Cookie': cookie }, redirect: 'manual' }, 5000);
      return { success: true };
    } catch (e) { return { success: false, error: e.message }; }
  }
}

// ==========================================
// ── RATE LIMITER & CACHE HELPERS ──
// [EN] Uses Cloudflare Cache API to enforce limits and save data
// [UK] Використовує Cache API для лімітів та збереження даних
// ==========================================
class RateLimiter {
  constructor(cache) { this.cache = cache; }
  async checkLimit(id, type = 'global') {
    const lim = RATE_LIMITS[type] || RATE_LIMITS.global;
    // [EN] Encode URI component to prevent IPv6 cache key errors (FIXED)
    // [UK] Кодуємо id (IP адресу), щоб уникнути помилок з IPv6 (ВИПРАВЛЕНО)
    const key = new Request(`https://ratelimit.local/${type}/${encodeURIComponent(id)}`);
    const cached = await this.cache.match(key);
    let count = 0, ts = Date.now();

    if (cached) {
      try {
        const d = await cached.json();
        count = d.count || 0;
        ts = d.timestamp || Date.now();
        if (Date.now() - ts > lim.window * 1000) { count = 0; ts = Date.now(); }
      } catch {}
    }

    if (count >= lim.max) {
      return { allowed: false, remainingTime: Math.ceil((lim.window * 1000 - (Date.now() - ts)) / 1000), limit: lim.max, remaining: 0 };
    }

    count++;
    await this.cache.put(key, new Response(
      JSON.stringify({ count, timestamp: count === 1 ? Date.now() : ts }),
      { headers: { 'Content-Type': 'application/json', 'Cache-Control': `max-age=${lim.window}` } }
    ));
    return { allowed: true, limit: lim.max, remaining: lim.max - count };
  }
  async clearLimit(id, type = 'global') {
    await this.cache.delete(new Request(`https://ratelimit.local/${type}/${encodeURIComponent(id)}`));
  }
}

class DataCacheManager {
  constructor(cache) { this.cache = cache; }
  _dataKey(userHash) { return new Request(`https://data.local/v1/${encodeURIComponent(userHash)}`); }
  
  async getData(userHash) {
    const cached = await this.cache.match(this._dataKey(userHash));
    if (!cached) return null;
    try { return (await cached.json()).payload; } catch { return null; }
  }
  
  async setData(userHash, payload, ctx) {
    ctx.waitUntil(this.cache.put(
      this._dataKey(userHash),
      new Response(JSON.stringify({ payload, cached: Date.now() }), {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': `max-age=${CACHE_TTL.DATA}` }
      })
    ));
  }
  
  async invalidate(userHash, ctx) {
    const req = this._dataKey(userHash);
    ctx ? ctx.waitUntil(this.cache.delete(req)) : await this.cache.delete(req);
  }
}

// ==========================================
// ── REQUEST PARSERS & RESPONSES ──
// ==========================================
function getCorsHeaders(request) {
  const origin = request.headers.get('Origin');
  let allowedOrigin = ALLOW_ALL_ORIGINS ? (origin || '*') : (ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]);
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Vary': 'Origin',
    'X-API-Version': VERSION
  };
}

const jsonResponse = (data, status = 200, request, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...getCorsHeaders(request), ...extra }
  });

const errorResponse = (msg, status = 400, request) => 
  jsonResponse({ error: msg, status }, status, request);

// [EN] Mobile client headers matching official Android E-Svitlo client (okhttp/5.1.0)
// [UK] Заголовки мобільного клієнта для повної сумісності з серверами обленерго
const MOBILE_CLIENT_HEADERS = {
  'User-Agent': 'okhttp/5.1.0',
  'Accept': 'application/json, text/plain, */*',
  'Accept-Encoding': 'gzip',
  'Connection': 'Keep-Alive'
};

// [EN] Fetch wrapper with modern AbortSignal (FIXED: Handles body streaming timeouts securely)
// [UK] Обгортка fetch з сучасним AbortSignal (ВИПРАВЛЕНО: надійно обробляє таймаути)
async function fetchWithTimeout(url, opts = {}, timeoutMs = FETCH_TIMEOUT) {
  try {
    const headers = { ...MOBILE_CLIENT_HEADERS, ...(opts.headers || {}) };
    return await fetch(url, { ...opts, headers, signal: AbortSignal.timeout(timeoutMs) });
  } catch (e) {
    throw (e.name === 'TimeoutError' || e.name === 'AbortError') 
      ? new Error('Час очікування відповіді від сервера вичерпано') 
      : e;
  }
}

// [EN] Read JSON safely (FIXED: Replaced slow manual reader with optimized V8 native .json())
// [UK] Безпечне читання JSON (ВИПРАВЛЕНО: замінено повільний парсер на швидкий вбудований .json())
async function parseRequestBody(request) {
  try {
    return await request.json();
  } catch {
    return null; // Return null if invalid JSON / Повертаємо null при помилці
  }
}

// ==========================================
// ── HTML GENERATORS (Docs & Setup) ──
// ==========================================
function buildSetupHTML(request) {
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>⚡ EnergoMonitor — Налаштування</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:system-ui,sans-serif;background:#06081a;color:#e2e8f0;display:flex;justify-content:center;align-items:center;min-height:100vh;padding:1rem}
  .card{background:#0d1228;border:1px solid #1e2650;border-radius:16px;padding:2rem;max-width:600px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,.5)}
  h1{font-size:1.5rem;margin-bottom:.5rem;text-align:center}
  .subtitle{color:#7b8ab8;text-align:center;margin-bottom:1.5rem;font-size:.9rem}
  .step{background:#141a38;border:1px solid #1e2650;border-radius:10px;padding:1rem;margin-bottom:1rem}
  .step-num{display:inline-block;background:linear-gradient(135deg,#f59e0b,#fb923c);color:#000;width:24px;height:24px;border-radius:50%;text-align:center;font-weight:700;font-size:.8rem;line-height:24px;margin-right:.5rem}
  .step p{margin-top:.5rem;color:#93a5cf;font-size:.88rem}
  code{background:#080c1e;color:#06b6d4;padding:.2rem .5rem;border-radius:5px;font-size:.82rem;word-break:break-all}
  .cmd{display:block;background:#080c1e;border:1px solid #1e2650;border-radius:8px;padding:.8rem;margin-top:.5rem;color:#22c55e;font-family:monospace;font-size:.8rem;cursor:pointer;position:relative;word-break:break-all}
  .cmd:hover::after{content:'📋 Натисніть щоб скопіювати';position:absolute;top:-28px;right:0;background:#f59e0b;color:#000;padding:.2rem .5rem;border-radius:5px;font-size:.7rem}
  .warn{background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.25);border-radius:8px;padding:.8rem;margin-top:1rem;color:#fbbf24;font-size:.82rem}
</style>
</head>
<body>
<div class="card">
  <h1>⚡ EnergoMonitor API</h1>
  <p class="subtitle">Потрібно встановити секретний ключ шифрування (одноразово)</p>
  
  <div class="step">
    <span class="step-num">1</span><strong>Згенеруйте ключ</strong>
    <p>Відкрийте консоль браузера <code>F12</code> → <code>Console</code> і вставте:</p>
    <div class="cmd" onclick="navigator.clipboard.writeText(this.textContent.trim())">crypto.getRandomValues(new Uint8Array(32)).reduce((s,b)=>s+b.toString(16).padStart(2,'0'),'')</div>
    <p>Натисніть Enter. Скопіюйте результат.</p>
  </div>

  <div class="step">
    <span class="step-num">2</span><strong>Вставте в налаштування воркера</strong>
    <p>Cloudflare Dashboard → <code>Workers & Pages</code> → ваш воркер → <code>Settings</code> → <code>Variables and Secrets</code></p>
    <p style="margin-top:.5rem">Натисніть <code>+ Add</code>:</p>
    <p>• Ім'я: <code>WORKER_SECRET</code></p>
    <p>• Тип: <code>Secret</code></p>
    <p>• Значення: вставте скопійований ключ</p>
  </div>

  <div class="step">
    <span class="step-num">3</span><strong>Збережіть та оновіть сторінку</strong>
    <p>Натисніть <code>Save and deploy</code> → готово назавжди ✅</p>
  </div>

  <div class="warn">🔒 Ключ шифрує паролі користувачів всередині токенів. Без нього API не запуститься — це захист від забудькуватих.</div>
</div>
</body>
</html>`;
}

function buildDocsHTML() {
  const escapeHtml = (str) => str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c]));
  const regionRows = Object.entries(REGIONS).map(([id, d]) =>
    `<tr><td><span class="region-code">${escapeHtml(id)}</span></td><td><span class="region-emoji">${escapeHtml(d.emoji)}</span> ${escapeHtml(d.name)}</td><td><span class="provider-badge">${escapeHtml(d.provider)}</span></td></tr>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>⚡ EnergoMonitor API v${VERSION}</title>
<style>
  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
  :root{--bg:#06081a;--surface:#0d1228;--surface2:#141a38;--border:#1e2650;--text:#e2e8f0;--muted:#7b8ab8;--accent:#f59e0b;--accent2:#3b82f6;--green:#22c55e;--red:#ef4444;--pink:#ec4899;--cyan:#06b6d4;--radius:14px;--shadow:0 8px 32px rgba(0,0,0,.45)}
  body{font-family:'Inter',system-ui,sans-serif;background:var(--bg);color:var(--text);line-height:1.7;min-height:100vh}
  .container{max-width:820px;margin:0 auto;padding:2.5rem 1.5rem 4rem}
  .hero{text-align:center;margin-bottom:3rem}.hero-icon{font-size:3.5rem;display:block;margin-bottom:.5rem;filter:drop-shadow(0 0 24px rgba(245,158,11,.35))}
  .hero h1{font-size:2.4rem;font-weight:800;background:linear-gradient(135deg,var(--accent),#fb923c,var(--accent2));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .hero p{color:var(--muted);font-size:1.05rem;margin-top:.5rem}.version-badge{display:inline-block;background:linear-gradient(135deg,var(--accent),#fb923c);color:#000;font-size:.7rem;font-weight:700;padding:.25rem .6rem;border-radius:6px;margin-top:.5rem}
  .status-bar{display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;margin-bottom:2.5rem}
  .badge{display:inline-flex;align-items:center;gap:.5rem;padding:.45rem 1rem;border-radius:999px;font-size:.8rem;font-weight:600;border:1px solid;backdrop-filter:blur(8px)}
  .badge--online{background:rgba(34,197,94,.1);border-color:rgba(34,197,94,.3);color:var(--green)}.badge--secure{background:rgba(59,130,246,.1);border-color:rgba(59,130,246,.3);color:var(--accent2)}
  .badge--limits{background:rgba(236,72,153,.1);border-color:rgba(236,72,153,.3);color:var(--pink)}.dot{width:8px;height:8px;background:var(--green);border-radius:50%;box-shadow:0 0 8px var(--green)}
  .card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.6rem 1.8rem;margin-bottom:1.4rem;box-shadow:var(--shadow)}
  .ep-header{display:flex;align-items:center;gap:.75rem;margin-bottom:.75rem}.method-tag{font-size:.7rem;font-weight:700;text-transform:uppercase;padding:.25rem .65rem;border-radius:6px}
  .method-tag.get{background:linear-gradient(135deg,#3b82f6,#6366f1);color:#fff}.method-tag.post{background:linear-gradient(135deg,#10b981,#059669);color:#fff}
  .ep-path{font-family:monospace;font-size:1rem;color:var(--cyan);font-weight:600}.ep-desc{color:var(--muted);font-size:.92rem;margin-bottom:1rem}
  pre{background:#080c1e;border:1px solid var(--border);border-radius:10px;padding:1.2rem;overflow-x:auto;font-family:monospace;font-size:.82rem;color:#cbd5e1;line-height:1.5}
  .comment{color:#64748b}
  .section-title{font-size:1rem;font-weight:700;color:var(--text);margin-bottom:.75rem}
  table{width:100%;border-collapse:collapse;font-size:.88rem}th{text-align:left;color:var(--muted);padding:.6rem;border-bottom:1px solid var(--border)}td{padding:.7rem;border-bottom:1px solid rgba(30,38,80,.5)}
  .region-code{background:rgba(6,182,212,.1);color:var(--cyan);padding:.15rem .5rem;border-radius:5px;font-family:monospace}.provider-badge{background:rgba(245,158,11,.1);color:var(--accent);padding:.2rem .6rem;border-radius:5px}
  .note{background:rgba(59,130,246,.06);border:1px solid rgba(59,130,246,.18);border-radius:10px;padding:1rem;margin-bottom:1.5rem;font-size:.88rem;color:#93c5fd}
</style>
</head>
<body>
<div class="container">
  <div class="hero"><span class="hero-icon">⚡</span><h1>EnergoMonitor API</h1><p>Secure REST API for real-time power outage schedules</p><span class="version-badge">v${VERSION}</span></div>
  <div class="status-bar">
    <span class="badge badge--online"><span class="dot"></span> Online</span>
    <span class="badge badge--secure">🔐 Stateless Token Auth</span>
    <span class="badge badge--limits">⏱️ Max 60 req/min</span>
  </div>
  
  <div class="note">
    <strong>Architecture Note:</strong> API uses AES-GCM encrypted tokens for stateless authentication. Credentials are encrypted inside the token itself.
    <br><br><strong>Rate Limits:</strong> 5 logins / 5 mins per user. 60 data requests / 1 min per user.
  </div>
  
  <div class="card"><div class="ep-header"><span class="method-tag post">POST</span><span class="ep-path">/api/v1/login</span></div>
    <p class="ep-desc">Authenticate and receive an encrypted session token.</p>
    <pre>
<span class="comment">// Request</span>
{
  "email": "user@example.com", 
  "password": "your_password", 
  "region": "vn"
}

<span class="comment">// Response (200 OK)</span>
{
  "token": "U2FsdGVkX19...",
  "region": "vn",
  "message": "Авторизація успішна"
}</pre>
  </div>

  <div class="card"><div class="ep-header"><span class="method-tag post">POST</span><span class="ep-path">/api/v1/schedule</span></div>
    <p class="ep-desc">Retrieve blackout schedules. Auto re-logins if session expires. Data is cached for 30 seconds.</p>
    <pre>
<span class="comment">// Request</span>
{
  "token": "U2FsdGVkX19...",
  "force": true <span class="comment">// Optional: Bypass 30s cache</span>
}

<span class="comment">// Response (200 OK)</span>
{
  "provider": "esvitlo",
  "queue": "4.2",
  "message": "...",
  "disconnections": {
    "planned": [...],
    "current": [...],
    "gpv_schedule": [...]
  }
}</pre>
  </div>

  <div class="card"><div class="ep-header"><span class="method-tag post">POST</span><span class="ep-path">/api/v1/logout</span></div>
    <p class="ep-desc">Logout and clear cached provider sessions.</p>
    <pre>
<span class="comment">// Request</span>
{"token": "U2FsdGVkX19..."}</pre>
  </div>

  <div class="card"><div class="section-title">Supported Regions</div>
    <table><thead><tr><th>Code</th><th>Region</th><th>Provider</th></tr></thead><tbody>${regionRows}</tbody></table>
  </div>
</div>
</body></html>`;
}

// ==========================================
// ── MAIN WORKER FETCH HANDLER ──
// [EN] Cloudflare Worker Entry Point
// [UK] Головна точка входу для Cloudflare Worker
// ==========================================
export default {
  async fetch(request, env, ctx) {
    // [EN] Initialize secret from Environment Variables
    // [UK] Ініціалізація секрету зі змінних середовища Cloudflare
    CryptoManager.init(env);

    const cache = caches.default;
    const rateLimiter = new RateLimiter(cache);
    const dataCache = new DataCacheManager(cache);

    // ── CORS Preflight ──
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: getCorsHeaders(request) });
    }

    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/$/, '') || '/';

    // ── HTML Docs & Setup ──
    if (request.method === 'GET' && pathname === '/') {
      // [EN] Show setup instructions if WORKER_SECRET is missing
      // [UK] Якщо секрет не встановлений — показуємо інструкцію налаштування
      if (!CryptoManager.isReady()) {
        return new Response(buildSetupHTML(request), { 
          status: 503, 
          headers: { 'Content-Type': 'text/html; charset=utf-8', ...getCorsHeaders(request) } 
        });
      }
      return new Response(buildDocsHTML(), { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', ...getCorsHeaders(request) } });
    }
    
    // ── Health Check ──
    if (pathname === '/health') {
      const providers = Object.entries(REGIONS).map(([id, d]) => ({
        id, name: d.name, emoji: d.emoji, type: d.provider
      }));
      return jsonResponse({ 
        status: CryptoManager.isReady() ? 'ok' : 'setup_required',
        version: VERSION, 
        auth: 'stateless-token',
        configured: CryptoManager.isReady(),
        providers
      }, 200, request, { 'Cache-Control': 'public, max-age=3600' });
    }

    // ── Check if Secret is Configured for APIs ──
    if (!CryptoManager.isReady()) {
      return jsonResponse({
        error: 'WORKER_SECRET не налаштований',
        code: 'SETUP_REQUIRED',
        setup: 'Відкрийте головну сторінку воркера для інструкції'
      }, 503, request);
    }

    // ── Global Rate Limit ──
    const clientIP = request.headers.get('CF-Connecting-IP') || 'unknown';
    const globalLimit = await rateLimiter.checkLimit(clientIP, 'global');
    if (!globalLimit.allowed) {
      return jsonResponse({ error: `Забагато запитів. Зачекайте ${globalLimit.remainingTime} сек` }, 429, request, { 'Retry-After': String(globalLimit.remainingTime) });
    }

    // ════════════════════════════════════════
    // ── /api/v1/login — Генерація Stateless Token ──
    // [EN] Auth & Stateless Token Generation
    // ════════════════════════════════════════
    if (pathname === '/api/v1/login') {
      if (request.method !== 'POST') return errorResponse('Method not allowed. Use POST.', 405, request);

      try {
        const body = await parseRequestBody(request);
        if (!body) return errorResponse('Request body required', 400, request);
        
        const email = sanitize(body.email);
        const password = body.password;
        const region = sanitize(body.region, 10) || 'vn';

        if (!email || !password) return errorResponse('Необхідно вказати email та пароль', 400, request);
        if (typeof password !== 'string' || password.length > 200) return errorResponse('Невірний формат пароля', 400, request);
        if (!isValidLogin(email)) return errorResponse('Невірний формат логіну', 400, request);

        const userHash = await hashKey(email + region);
        const loginLimit = await rateLimiter.checkLimit(userHash, 'login');
        if (!loginLimit.allowed) {
          return jsonResponse({ error: `Забагато спроб входу. Зачекайте ${loginLimit.remainingTime} сек` }, 429, request);
        }

        const provider = getProvider(region);
        
        // [EN] Validate credentials with provider / [UK] Перевіряємо логін на провайдері
        const sessionCookie = await provider.login(email, password);
        
        // [EN] Cache fresh session / [UK] Зберігаємо свіжу сесію локально
        ctx.waitUntil(cache.put(new Request(`https://session.local/${encodeURIComponent(userHash)}`), new Response(sessionCookie, { headers: { 'Cache-Control': `max-age=${CACHE_TTL.SESSION}` } })));

        // [EN] Create encrypted token / [UK] Створюємо зашифрований токен
        const token = await CryptoManager.createToken(email, password, region);

        return jsonResponse({ token, region, message: "Авторизація успішна" }, 200, request);

      } catch (err) {
        return errorResponse(err.message || 'Помилка авторизації', 401, request);
      }
    }

    // ════════════════════════════════════════
    // ── /api/v1/schedule — Використання Stateless Token ──
    // [EN] Fetch Schedule using Stateless Token
    // ════════════════════════════════════════
    if (pathname === '/api/v1/schedule') {
      if (request.method !== 'POST') return errorResponse('Method not allowed', 405, request);

      try {
        const body = await parseRequestBody(request);
        if (!body) return errorResponse('Request body required', 400, request);

        const token = body.token;
        const forceRefresh = !!body.force;
        const targetAccountId = body.accountId || body.account_id || null;
        const targetQueue = body.cherga || body.queue || null;

        if (!token) return errorResponse('Необхідно вказати token. Використайте /api/v1/login', 400, request);

        // [EN] Decrypt and validate token / [UK] Розшифровуємо токен
        const authData = await CryptoManager.decryptToken(token);
        if (!authData) return jsonResponse({ error: 'Невалідний або протермінований токен. Увійдіть знову.', code: 'TOKEN_INVALID' }, 401, request);

        const { email, password, region } = authData;
        const sessionHash = await hashKey(email + region);
        const dataHash = await hashKey(email + region + (targetAccountId ? `:${targetAccountId}` : '') + (targetQueue ? `:${targetQueue}` : ''));

        // [EN] Rate Limit for Data Fetching / [UK] Ліміт на отримання даних
        const dataLimit = await rateLimiter.checkLimit(dataHash, 'data');
        if (!dataLimit.allowed) {
          return jsonResponse({ error: `Забагато запитів. Зачекайте ${dataLimit.remainingTime} сек` }, 429, request);
        }

        // [EN] Check Data Cache / [UK] Кеш даних
        if (!forceRefresh) {
          const cached = await dataCache.getData(dataHash);
          if (cached) return jsonResponse(cached, 200, request, { 'X-Cache': 'HIT', 'X-RateLimit-Remaining': String(dataLimit.remaining), 'Cache-Control': 'private, no-transform, max-age=15' });
        }

        const provider = getProvider(region);

        // [EN] Auto-heal session logic / [UK] Логіка автоматичного відновлення сесії
        let sessionCookie = await cache.match(new Request(`https://session.local/${encodeURIComponent(sessionHash)}`)).then(r => r ? r.text() : null);
        
        let isValid = false;
        if (sessionCookie) isValid = await provider.isSessionValid(sessionCookie);

        if (!isValid) {
          log('Auto-healing session for', email);
          sessionCookie = await provider.login(email, password);
          ctx.waitUntil(cache.put(new Request(`https://session.local/${encodeURIComponent(sessionHash)}`), new Response(sessionCookie, { headers: { 'Cache-Control': `max-age=${CACHE_TTL.SESSION}` } })));
        }

        // [EN] Fetch and clean schedule with auto-retry if session unexpectedly expired
        let payload;
        try {
          payload = await provider.fetchDashboardData(sessionCookie, targetAccountId, targetQueue);
        } catch (fetchErr) {
          if (fetchErr.message.includes('не увійшли') || fetchErr.message.includes('сесії') || fetchErr.message.includes('авторизації')) {
            log('Session expired during fetch, re-authenticating...');
            sessionCookie = await provider.login(email, password);
            ctx.waitUntil(cache.put(new Request(`https://session.local/${encodeURIComponent(sessionHash)}`), new Response(sessionCookie, { headers: { 'Cache-Control': `max-age=${CACHE_TTL.SESSION}` } })));
            payload = await provider.fetchDashboardData(sessionCookie, targetAccountId, targetQueue);
          } else {
            throw fetchErr;
          }
        }

        const cleanPayload = stripBannedFields(payload);
        
        // [EN] Save to cache / [UK] Записуємо в кеш
        await dataCache.setData(dataHash, cleanPayload, ctx);

        return jsonResponse(cleanPayload, 200, request, { 'X-Cache': 'MISS', 'X-RateLimit-Remaining': String(dataLimit.remaining), 'Cache-Control': 'private, no-transform, max-age=15' });

      } catch (err) {
        if (err.message.includes('логін') || err.message.includes('пароль') || err.message.includes('Адресу не знайдено')) {
          return jsonResponse({ error: err.message, code: 'AUTH_ERROR' }, 401, request);
        }
        if (err.name === 'TimeoutError' || err.name === 'AbortError' || err.message.includes('Час очікування')) {
          return jsonResponse({ error: 'Сервер Обленерго не відповідає (таймаут). Спробуйте через хвилину.', code: 'GATEWAY_TIMEOUT' }, 504, request);
        }
        return errorResponse(err.message || 'Помилка отримання даних', 500, request);
      }
    }

    // ════════════════════════════════════════
    // ── /api/v1/logout — Вихід та очищення кешу ──
    // [EN] Logout and Cache Invalidation
    // ════════════════════════════════════════
    if (pathname === '/api/v1/logout') {
      if (request.method !== 'POST') return errorResponse('Method not allowed', 405, request);

      try {
        const body = await parseRequestBody(request);
        let userHash = null;
        let regionId = null;

        if (body?.token) {
          const authData = await CryptoManager.decryptToken(body.token);
          if (authData) {
            userHash = await hashKey(authData.email + authData.region);
            regionId = authData.region;
          }
        }

        if (userHash) {
          // [EN] Clear Schedule Cache / [UK] Очищення кешу графіків
          await dataCache.invalidate(userHash, ctx);
          
          // [EN] Clear Session Cache / [UK] Очищення кешу сесії
          const sessionReq = new Request(`https://session.local/${encodeURIComponent(userHash)}`);
          const sessionCookie = await cache.match(sessionReq).then(r => r ? r.text() : null);
          
          if (sessionCookie) {
            ctx.waitUntil(cache.delete(sessionReq));
            const provider = getProvider(regionId || 'vn');
            ctx.waitUntil(provider.logout(sessionCookie));
          }
        }

        return jsonResponse({ status: 'ok', message: 'Logged out successfully' }, 200, request);
      } catch (e) {
        return errorResponse('Invalid format', 400, request);
      }
    }

    // ── 404 Not Found ──
    return errorResponse('Endpoint not found', 404, request);
  }
};
