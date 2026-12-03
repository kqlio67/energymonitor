// ==========================================
// ⚡ EnergoMonitor API v1.5.1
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

const VERSION = '1.5.1';

const CACHE_TTL = { 
  SESSION: 1800,   // [EN] 30 mins: Local e-svitlo session cache / [UK] 30 хвилин: локальний кеш сесії
  DATA: 30         // [EN] 30 secs: Schedule cache (Anti-DDoS) / [UK] 30 секунд: кеш розкладу (захист від DDoS)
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
// ── BRAND ASSETS (FAVICON) ──
// ==========================================
const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none"><rect width="512" height="512" rx="120" fill="url(#p)"/><path d="M365.7 197.6C361.3 189.9 353.1 185.1 344.2 185.1H280.5L307.9 66.3001C310.4 55.4001 305.6 44.3001 295.9 38.9001C286.2 33.5001 274.3 35.3001 266.6 43.3001L146.6 168.3C140.2 175 137.9 184.5 140.7 193.3C143.5 202.1 151.1 208.5 160.2 209.6L227.4 217.7L201.2 368.1C199.3 379 204.6 389.9 214.4 395.2C224.2 400.5 236.2 398.9 243.8 391L363.8 219.1C369.3 211.3 370.1 205.3 365.7 197.6Z" fill="#ffffff"/><defs><linearGradient id="p" x1="0" y1="512" x2="512" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#F97316"/><stop offset="1" stop-color="#FACC15"/></linearGradient></defs></svg>`;
const FAVICON_DATA_URI = `data:image/svg+xml,${encodeURIComponent(FAVICON_SVG)}`;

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

function normalizeTime(str) {
  if (!str || typeof str !== 'string') return null;
  const m = str.trim().match(/(\d{1,2}):(\d{2})/);
  if (!m) return null;
  return `${m[1].padStart(2, '0')}:${m[2]}`;
}

async function safeParseJson(res) {
  if (!res) return null;
  try {
    return await res.json();
  } catch {
    return null;
  }
}

function calculateDiffTime(startStr, endStr) {
  if (!startStr || !endStr) return null;
  const sm = String(startStr).match(/^(\d{1,2}):(\d{2})$/);
  const em = String(endStr).match(/^(\d{1,2}):(\d{2})$/);
  if (!sm || !em) return null;
  const sMin = parseInt(sm[1], 10) * 60 + parseInt(sm[2], 10);
  let eMin = parseInt(em[1], 10) * 60 + parseInt(em[2], 10);
  if (em[1] === '24' && em[2] === '00') eMin = 24 * 60;
  else if (eMin <= sMin) eMin += 24 * 60;
  const diff = eMin - sMin;
  if (diff <= 0) return null;
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  return `${h} год. ${String(m).padStart(2, '0')} хв.`;
}

function processGpvSchedule(slots, fallbackList, customColor) {
  // [EN] Merge contiguous 30-min slots of the same status into intervals while preserving gradation:
  //      status 1: definite outage, status 2: possible outage (gray zone). Status 3 (power on) is excluded from outage intervals.
  // [UK] Об'єднуємо суміжні 30-хв слоти з однаковим статусом в інтервали, зберігаючи точну градацію:
  //      статус 1: точне відключення, статус 2: можливе відключення (сіра зона). Статус 3 (світло є) не є відключенням.
  let merged = [];
  if (Array.isArray(slots) && slots.length > 0) {
    const normalized = slots
      .map(slot => {
        const start_time = normalizeTime(slot?.start_time);
        const end_time = normalizeTime(slot?.end_time);
        if (!start_time || !end_time) return null;
        return { ...slot, start_time, end_time };
      })
      .filter(Boolean)
      .sort((a, b) => a.start_time.localeCompare(b.start_time));

    let current = null;

    for (const slot of normalized) {
      const st = parseInt(slot.status, 10);
      if (st !== 1 && st !== 2) {
        if (current) {
          current.diff_time = calculateDiffTime(current.start_time, current.end_time);
          merged.push(current);
          current = null;
        }
        continue;
      }

      if (!current) {
        current = {
          start_time: slot.start_time,
          end_time: slot.end_time,
          status: st,
          cherga: slot.cherga || undefined,
          color: (st === 2 && customColor) ? customColor : undefined
        };
      } else if (current.end_time === slot.start_time && current.status === st) {
        current.end_time = slot.end_time;
      } else {
        current.diff_time = calculateDiffTime(current.start_time, current.end_time);
        merged.push(current);
        current = {
          start_time: slot.start_time,
          end_time: slot.end_time,
          status: st,
          cherga: slot.cherga || undefined,
          color: (st === 2 && customColor) ? customColor : undefined
        };
      }
    }

    if (current) {
      current.diff_time = calculateDiffTime(current.start_time, current.end_time);
      merged.push(current);
    }
  }

  // [EN] If gpv_schedule contains active outages (status 1 or 2), use it
  // [UK] Якщо матриця містить відключення (статус 1 або 2), використовуємо її
  if (merged.length > 0) {
    return merged;
  }

  // [EN] Fallback to legacy lst_time_disc if matrix was empty or had no outages (e.g. all slots status 3 while oblenergo published outages in lst_time_disc)
  // [UK] Резервний варіант: якщо матриця порожня або всі слоти мають статус 3 (але обленерго оприлюднило відключення в lst_time_disc)
  if (Array.isArray(fallbackList) && fallbackList.length > 0) {
    return fallbackList
      .map(item => {
        const start_time = normalizeTime(item?.start_time);
        const end_time = normalizeTime(item?.end_time);
        if (!start_time || !end_time) return null;
        return {
          ...item,
          start_time,
          end_time,
          diff_time: item.diff_time || calculateDiffTime(start_time, end_time),
          status: item.status !== undefined ? (parseInt(item.status, 10) || 1) : 1
        };
      })
      .filter(Boolean);
  }

  return [];
}

function sanitizeGpvSchedule(list) {
  if (!Array.isArray(list)) return [];
  const allowed = ['start_time', 'end_time', 'diff_time', 'status', 'cherga', 'color'];
  return list.map(item => {
    if (!item || typeof item !== 'object') return null;
    const clean = {};
    for (const key of allowed) {
      if (item[key] !== undefined && item[key] !== null) {
        if (key === 'status') {
          clean[key] = parseInt(item[key], 10) || 1;
        } else {
          clean[key] = item[key];
        }
      }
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
    const loginData = await safeParseJson(res);
    if (loginData?.error?.err) {
      throw new Error(loginData.error.err);
    }
    if (loginData && loginData?.data?.login !== true && loginData?.data?.res !== true) {
      throw new Error(loginData?.data?.message || 'Невірний логін або пароль');
    }
    const sc = typeof res.headers.getSetCookie === 'function'
      ? res.headers.getSetCookie().join('; ')
      : res.headers.get('set-cookie');
    if (!sc) throw new Error('Невірний логін або пароль');
    
    const session = this._validateSessionFormat(sc);
    if (!session) throw new Error('Отримано невірний формат сесії від сервера');
    return session.cookie;
  }

  async fetchDashboardData(cookie, targetAccountId = null, targetQueue = null) {
    // 1. Fetch Accounts
    const accountsRes = await fetchWithTimeout(
      `${this.baseUrl}/ip_cabinet/restfull_api/improvise/api_main_reg/short_list_ls_api.json`,
      { method: 'POST', headers: { 'Cookie': cookie, 'Content-Length': '0' } }
    );
    if (!accountsRes.ok) throw new Error('Помилка завантаження списку адрес');
    const accountsData = await safeParseJson(accountsRes);
    if (!accountsData) throw new Error('Сервер повернув некоректну відповідь зі списком адрес');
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
      ).catch(() => null),
      fetchWithTimeout(
        `${this.baseUrl}/ip_cabinet/restfull_api/improvise/api_main_reg/get_disconnections_warnperson_borg_api.json`,
        { method: 'POST', body: warnBody.toString(), headers: { 'Cookie': cookie, 'Content-Type': 'application/x-www-form-urlencoded' } },
        3000
      ).catch(() => null)
    ]);

    if (!detRes.ok) throw new Error('Помилка завантаження деталей адреси');
    const detData = await safeParseJson(detRes);
    if (!detData) throw new Error('Сервер повернув некоректну відповідь із деталями адреси');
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

    const discData = (discRes && discRes.ok) ? await safeParseJson(discRes) : null;
    if (discData?.error?.err && String(discData.error.err).includes('не увійшли')) {
      throw new Error(`Помилка авторизації: ${discData.error.err}`);
    }

    // [EN] Fallback to discon_plan / discon_avar from all_details_ls_api if show_disconnections_all_api failed or returned empty
    // [UK] Резервний фолбек на discon_plan / discon_avar з all_details_ls_api
    const plannedRaw = (Array.isArray(discData?.data?.planned_list_cab) && discData.data.planned_list_cab.length > 0)
      ? discData.data.planned_list_cab
      : (Array.isArray(detData?.data?.discon_plan) ? detData.data.discon_plan : []);
    const currentRaw = (Array.isArray(discData?.data?.current_list_cab) && discData.data.current_list_cab.length > 0)
      ? discData.data.current_list_cab
      : (Array.isArray(detData?.data?.discon_avar) ? detData.data.discon_avar : []);

    // [EN] Check individual disconnection warning from provider
    // [UK] Перевірка індивідуального попередження про відключення
    let warningNotice = null;
    if (warnRes && warnRes.ok) {
      const warnData = await safeParseJson(warnRes);
      if (warnData?.data && !warnData?.error) {
        warningNotice = typeof warnData.data === 'string' ? warnData.data : (warnData.data.message || warnData.data.text || null);
      } else if (warnData?.warning) {
        warningNotice = String(warnData.warning);
      }
    }

    // 3. Fetch GPV (потребує queueInt)
    let gpvSchedule = [], gpvTomorrow = [], dateTomorrow = null, dateToday = detData?.data?.date_now || null, gpvNoData = false, textShow = '', filiaName = '', gpvData = null;
    if (queueInt) {
      const gpvBody = new URLSearchParams({ a: accountId, cherga: queueInt, mobile_v: 'true' });
      const gpvRes = await fetchWithTimeout(
        `${this.baseUrl}/ip_cabinet/restfull_api/improvise/api_main/get_user_disconnections_image_api.json`,
        { method: 'POST', body: gpvBody.toString(), headers: { 'Cookie': cookie, 'Content-Type': 'application/x-www-form-urlencoded' } }
      ).catch(() => null);
      gpvData = (gpvRes && gpvRes.ok) ? await safeParseJson(gpvRes) : null;
      if (gpvData?.error?.err && String(gpvData.error.err).includes('не увійшли')) {
        throw new Error(`Помилка авторизації: ${gpvData.error.err}`);
      }

      if (gpvData?.data) {
        // [EN] Process GPV with exact 3-tier status gradation (1: off, 2: possible, 3: on)
        // [UK] Обробка ГПВ із точною градацією статусів (1: вимкнено, 2: можливе, 3: заживлено)
        const colorToday = gpvData.data.color || null;
        const colorTom   = gpvData.data.dict_tom?.color || colorToday;

        if (gpvData.data.date_today) dateToday = gpvData.data.date_today;

        gpvSchedule = processGpvSchedule(gpvData.data.gpv_schedule, gpvData.data.lst_time_disc, colorToday);
        gpvNoData = gpvData.data.no_data === true && gpvSchedule.length === 0;

        const msgs = [gpvData.data.text_show, gpvData.data.text_dod].filter(m => m && typeof m === 'string' && m.trim());
        textShow    = msgs.join('\n\n').trim();
        filiaName   = gpvData.data.filia_name || '';

        const tom = gpvData.data.dict_tom;
        const tomHasOutages = tom && (
          tom.no_data === false ||
          (tom.no_data !== true && (
            (Array.isArray(tom.lst_time_disc) && tom.lst_time_disc.length > 0) ||
            (Array.isArray(tom.gpv_schedule) && tom.gpv_schedule.some(s => parseInt(s?.status, 10) === 1 || parseInt(s?.status, 10) === 2))
          ))
        );
        if (tomHasOutages) {
          gpvTomorrow  = processGpvSchedule(tom.gpv_schedule, tom.lst_time_disc, colorTom);
          dateTomorrow = tom.date_today || null;
        }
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
        planned:       sanitizeDisconnectionList(plannedRaw),
        current:       sanitizeDisconnectionList(currentRaw),
        gpv_schedule:  sanitizeGpvSchedule(gpvSchedule),
        gpv_tomorrow:  sanitizeGpvSchedule(gpvTomorrow),
        date_today:    dateToday,
        date_tomorrow: dateTomorrow,
        gpv_no_data:   gpvNoData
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
<title>⚡ EnergoMonitor API — Налаштування ключа</title>
<link rel="icon" type="image/svg+xml" href="${FAVICON_DATA_URI}">
<style>
  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
  body{font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#070a18;color:#e2e8f0;display:flex;justify-content:center;align-items:center;min-height:100vh;padding:1.5rem;line-height:1.6}
  .card{background:#0e142c;border:1px solid #1e2954;border-radius:20px;padding:2.2rem;max-width:620px;width:100%;box-shadow:0 12px 40px rgba(0,0,0,.6)}
  h1{font-size:1.6rem;font-weight:800;margin-bottom:.4rem;text-align:center;background:linear-gradient(135deg,#f97316,#fb923c);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .subtitle{color:#8595bf;text-align:center;margin-bottom:1.8rem;font-size:.92rem}
  .step{background:#151c3d;border:1px solid #1e2954;border-radius:14px;padding:1.2rem;margin-bottom:1rem}
  .step-head{display:flex;align-items:center;gap:.6rem;margin-bottom:.5rem}
  .step-num{display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#f97316,#fb923c);color:#000;width:26px;height:26px;border-radius:50%;font-weight:800;font-size:.85rem}
  .step p{color:#9fb0d9;font-size:.88rem;margin-top:.4rem}
  code{background:#080d21;color:#38bdf8;padding:.2rem .5rem;border-radius:6px;font-size:.84rem;font-family:monospace}
  .gen-box{margin-top:.75rem;display:flex;gap:.5rem;flex-wrap:wrap}
  .gen-btn{background:#f97316;color:#fff;border:none;border-radius:10px;padding:.65rem 1.2rem;font-size:.85rem;font-weight:700;cursor:pointer;transition:all .2s;display:inline-flex;align-items:center;gap:.5rem}
  .gen-btn:hover{filter:brightness(1.1);transform:translateY(-1px)}
  .key-display{width:100%;background:#080d21;border:1px solid #1e2954;border-radius:10px;padding:.75rem 1rem;font-family:monospace;font-size:.82rem;color:#10b981;word-break:break-all;user-select:all;display:none}
  .warn{background:rgba(249,115,22,.08);border:1px solid rgba(249,115,22,.25);border-radius:12px;padding:1rem;margin-top:1.2rem;color:#fbbf24;font-size:.84rem;display:flex;gap:.6rem;align-items:flex-start}
</style>
</head>
<body>
<div class="card">
  <h1>⚡ EnergoMonitor API</h1>
  <p class="subtitle">Потрібно встановити секретний ключ шифрування (одноразово)</p>
  
  <div class="step">
    <div class="step-head">
      <span class="step-num">1</span><strong>Згенеруйте секретний ключ</strong>
    </div>
    <p>Натисніть кнопку нижче, щоб автоматично згенерувати надійний 256-бітний ключ:</p>
    <div class="gen-box">
      <button class="gen-btn" onclick="generateKey(this)">🎲 Згенерувати та скопіювати ключ</button>
      <div id="key-display" class="key-display"></div>
    </div>
  </div>

  <div class="step">
    <div class="step-head">
      <span class="step-num">2</span><strong>Вставте у налаштування воркера</strong>
    </div>
    <p>Перейдіть у Cloudflare Dashboard → <code>Workers & Pages</code> → ваш воркер → вкладка <code>Settings</code> → <code>Variables and Secrets</code></p>
    <p style="margin-top:.5rem">Натисніть <code>+ Add</code> і створіть змінну:</p>
    <p>• Назва: <code>WORKER_SECRET</code></p>
    <p>• Тип: <code>Secret</code> (зашифрований)</p>
    <p>• Значення: вставте скопійований ключ</p>
  </div>

  <div class="step">
    <div class="step-head">
      <span class="step-num">3</span><strong>Збережіть та оновіть сторінку</strong>
    </div>
    <p>Натисніть <code>Save and deploy</code> і оновіть цю сторінку в браузері — сервер одразу стане активним! ✅</p>
  </div>

  <div class="warn">
    <span>🔒</span>
    <div>Ключ використовується виключно для AES-GCM шифрування токенів безпосередньо у вашому особистому воркері. Без нього сервер безпечно блокує запити.</div>
  </div>
</div>

<script>
  function generateKey(btn) {
    const key = crypto.getRandomValues(new Uint8Array(32)).reduce((s,b)=>s+b.toString(16).padStart(2,'0'),'');
    const disp = document.getElementById('key-display');
    disp.style.display = 'block';
    disp.textContent = key;
    navigator.clipboard.writeText(key).then(() => {
      btn.textContent = 'Скопійовано в буфер! ✓';
      btn.style.background = '#10b981';
      setTimeout(() => {
        btn.textContent = '🎲 Згенерувати інший ключ';
        btn.style.background = '';
      }, 2500);
    });
  }
</script>
</body>
</html>`;
}

function buildDocsHTML() {
  const escapeHtml = (str) => str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c]));
  const regionRows = Object.entries(REGIONS).map(([id, d]) =>
    `<tr><td><span class="region-code">${escapeHtml(id)}</span></td><td><span class="region-emoji">${escapeHtml(d.emoji)}</span> ${escapeHtml(d.name)}</td><td><span class="provider-badge">${escapeHtml(d.provider)}</span></td></tr>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>⚡ EnergoMonitor API v${VERSION}</title>
<link rel="icon" type="image/svg+xml" href="${FAVICON_DATA_URI}">
<style>
  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
  :root{
    --bg:#070a18;--surface:#0e142c;--surface2:#151c3d;--border:#1e2954;
    --text:#e2e8f0;--muted:#8595bf;--accent:#f97316;--accent2:#3b82f6;
    --green:#10b981;--red:#ef4444;--radius:16px;--shadow:0 8px 32px rgba(0,0,0,.45)
  }
  body{font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:var(--bg);color:var(--text);line-height:1.6;min-height:100vh}
  .container{max-width:860px;margin:0 auto;padding:2.5rem 1.25rem 4rem}
  .hero{text-align:center;margin-bottom:2.5rem}
  .hero-icon{font-size:3.5rem;display:inline-block;margin-bottom:.5rem;filter:drop-shadow(0 0 24px rgba(249,115,22,.4))}
  .hero h1{font-size:2.3rem;font-weight:800;background:linear-gradient(135deg,var(--accent),#fb923c,#60a5fa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:-.02em}
  .hero p{color:var(--muted);font-size:1.05rem;margin-top:.4rem}
  .version-badge{display:inline-block;background:rgba(249,115,22,.15);border:1px solid rgba(249,115,22,.35);color:var(--accent);font-size:.75rem;font-weight:700;padding:.25rem .75rem;border-radius:999px;margin-top:.6rem}
  
  .status-bar{display:flex;justify-content:center;gap:.75rem;flex-wrap:wrap;margin-bottom:2rem}
  .badge{display:inline-flex;align-items:center;gap:.5rem;padding:.4rem .9rem;border-radius:999px;font-size:.8rem;font-weight:600;border:1px solid;backdrop-filter:blur(8px)}
  .badge--online{background:rgba(16,185,129,.1);border-color:rgba(16,185,129,.3);color:var(--green)}
  .badge--secure{background:rgba(59,130,246,.1);border-color:rgba(59,130,246,.3);color:var(--accent2)}
  .badge--limits{background:rgba(249,115,22,.1);border-color:rgba(249,115,22,.3);color:var(--accent)}
  .dot{width:8px;height:8px;background:var(--green);border-radius:50%;box-shadow:0 0 8px var(--green)}
  
  .quick-bar{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.25rem;margin-bottom:1.5rem;display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;box-shadow:var(--shadow)}
  .url-box{display:flex;align-items:center;gap:.5rem;background:#080d21;border:1px solid var(--border);border-radius:10px;padding:.5rem .75rem;flex:1;min-width:240px}
  .url-text{font-family:monospace;font-size:.85rem;color:#38bdf8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .btn{background:var(--accent);color:#fff;border:none;border-radius:10px;padding:.6rem 1.1rem;font-size:.85rem;font-weight:600;cursor:pointer;transition:all .2s;text-decoration:none;display:inline-flex;align-items:center;gap:.4rem}
  .btn:hover{filter:brightness(1.1);transform:translateY(-1px)}
  .btn--secondary{background:var(--surface2);border:1px solid var(--border);color:var(--text)}
  .btn--secondary:hover{border-color:var(--accent);color:var(--accent)}

  .card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.5rem 1.75rem;margin-bottom:1.25rem;box-shadow:var(--shadow)}
  .ep-header{display:flex;align-items:center;justify-content:space-between;gap:.75rem;margin-bottom:.75rem;flex-wrap:wrap}
  .ep-left{display:flex;align-items:center;gap:.75rem}
  .method-tag{font-size:.7rem;font-weight:800;text-transform:uppercase;padding:.25rem .6rem;border-radius:6px;letter-spacing:.05em}
  .method-tag.get{background:linear-gradient(135deg,#3b82f6,#2563eb);color:#fff}
  .method-tag.post{background:linear-gradient(135deg,#10b981,#059669);color:#fff}
  .ep-path{font-family:monospace;font-size:1.05rem;color:#38bdf8;font-weight:700}
  .ep-desc{color:var(--muted);font-size:.9rem;margin-bottom:1rem;line-height:1.5}
  
  .pre-wrapper{position:relative}
  pre{background:#080d21;border:1px solid var(--border);border-radius:12px;padding:1.2rem;overflow-x:auto;font-family:monospace;font-size:.82rem;color:#cbd5e1;line-height:1.5}
  .copy-btn{position:absolute;top:.6rem;right:.6rem;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);border-radius:6px;color:#94a3b8;font-size:.7rem;padding:.3rem .6rem;cursor:pointer;transition:all .2s}
  .copy-btn:hover{background:var(--accent);color:#fff;border-color:var(--accent)}
  .comment{color:#64748b}

  .interactive-box{background:#080d21;border:1px solid var(--border);border-radius:12px;padding:1rem;margin-top:1rem}
  #test-output{font-family:monospace;font-size:.8rem;color:#a5f3fc;max-height:220px;overflow-y:auto;white-space:pre-wrap;margin-top:.75rem;display:none}

  table{width:100%;border-collapse:collapse;font-size:.88rem}
  th{text-align:left;color:var(--muted);padding:.6rem .8rem;border-bottom:1px solid var(--border);font-size:.8rem;text-transform:uppercase;letter-spacing:.05em}
  td{padding:.75rem .8rem;border-bottom:1px solid rgba(30,41,84,.5)}
  .region-code{background:rgba(6,182,212,.12);color:#38bdf8;padding:.2rem .5rem;border-radius:6px;font-family:monospace;font-weight:600}
  .provider-badge{background:rgba(249,115,22,.12);color:var(--accent);padding:.2rem .6rem;border-radius:6px;font-weight:600}

  .footer{text-align:center;color:var(--muted);font-size:.85rem;margin-top:2.5rem}
  .footer a{color:var(--accent);text-decoration:none}
  .footer a:hover{text-decoration:underline}
</style>
</head>
<body>
<div class="container">
  <div class="hero">
    <span class="hero-icon">⚡</span>
    <h1>EnergoMonitor API</h1>
    <p>Особистий захищений REST API для моніторингу графіків відключень світла</p>
    <span class="version-badge">v${VERSION} • Stateless Encrypted</span>
  </div>

  <div class="status-bar">
    <span class="badge badge--online"><span class="dot"></span> Сервер працює</span>
    <span class="badge badge--secure">🔐 Stateless Token (AES-256-GCM)</span>
    <span class="badge badge--limits">⏱️ До 60 запитів/хв</span>
  </div>

  <div class="quick-bar">
    <div style="flex:1;min-width:260px">
      <div style="font-size:.75rem;color:var(--muted);margin-bottom:.3rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em">Адреса вашого сервера API:</div>
      <div class="url-box">
        <span class="url-text" id="api-url">...</span>
      </div>
    </div>
    <div style="display:flex;gap:.5rem;flex-wrap:wrap">
      <button class="btn" onclick="copyApiUrl()">📋 Скопіювати URL</button>
      <a href="https://app.energymonitor.workers.dev" target="_blank" class="btn btn--secondary">🚀 Відкрити додаток</a>
      <a href="https://github.com/kqlio67/energymonitor" target="_blank" class="btn btn--secondary">🐙 GitHub</a>
    </div>
  </div>

  <div class="card">
    <div class="ep-header">
      <div class="ep-left">
        <span class="method-tag post">POST</span>
        <span class="ep-path">/api/v1/login</span>
      </div>
    </div>
    <p class="ep-desc">Авторизація в кабінеті обленерго та створення зашифрованого Stateless-токена. Паролі ніколи не зберігаються в базах даних.</p>
    <div class="pre-wrapper">
      <button class="copy-btn" onclick="copyCode(this)">Копіювати</button>
      <pre><span class="comment">// Тіло запиту (Request Body)</span>
{
  "email": "user@example.com",
  "password": "your_password",
  "region": "vn" <span class="comment">// Код області (vn, kv, sm, cn, dp, lg, ek)</span>
}

<span class="comment">// Успішна відповідь (200 OK)</span>
{
  "token": "U2FsdGVkX19...",
  "region": "vn",
  "message": "Авторизація успішна"
}</pre>
    </div>
  </div>

  <div class="card">
    <div class="ep-header">
      <div class="ep-left">
        <span class="method-tag post">POST</span>
        <span class="ep-path">/api/v1/schedule</span>
      </div>
    </div>
    <p class="ep-desc">Отримання розкладу відключень. Підтримує вибір адреси (<code>accountId</code>) та перегляд будь-якої черги (<code>cherga</code>). Сесія автоматично відновлюється при збоях.</p>
    <div class="pre-wrapper">
      <button class="copy-btn" onclick="copyCode(this)">Копіювати</button>
      <pre><span class="comment">// Тіло запиту (Request Body)</span>
{
  "token": "U2FsdGVkX19...",
  "cherga": "4.2", <span class="comment">// Опціонально: перегляд конкретної черги (1.1 - 6.2)</span>
  "force": true    <span class="comment">// Опціонально: примусове оновлення в обхід 30-сек кешу</span>
}

<span class="comment">// Успішна відповідь (200 OK)</span>
{
  "provider": "esvitlo",
  "queue": "4.2",
  "message": "Графік погодинних відключень...",
  "disconnections": {
    "planned": [...],
    "current": [...],
    "gpv_schedule": [...],
    "gpv_tomorrow": [...]
  }
}</pre>
    </div>
  </div>

  <div class="card">
    <div class="ep-header">
      <div class="ep-left">
        <span class="method-tag get">GET</span>
        <span class="ep-path">/health</span>
      </div>
    </div>
    <p class="ep-desc">Діагностика стану сервера, статусу шифрування та списку активних провайдерів.</p>
    <div class="interactive-box">
      <button class="btn btn--secondary" onclick="runHealthCheck(this)">⚡ Перевірити /health наживо</button>
      <div id="test-output"></div>
    </div>
  </div>

  <div class="card">
    <div class="ep-header">
      <div class="ep-left">
        <span class="method-tag post">POST</span>
        <span class="ep-path">/api/v1/logout</span>
      </div>
    </div>
    <p class="ep-desc">Вихід з акаунта та негайне очищення кешованої сесії на серверах постачальника.</p>
    <div class="pre-wrapper">
      <button class="copy-btn" onclick="copyCode(this)">Копіювати</button>
      <pre>{"token": "U2FsdGVkX19..."}</pre>
    </div>
  </div>

  <div class="card">
    <h3 style="font-size:1.05rem;font-weight:700;margin-bottom:1rem">Підтримувані області та провайдери</h3>
    <table>
      <thead>
        <tr><th>Код</th><th>Область</th><th>Провайдер</th></tr>
      </thead>
      <tbody>${regionRows}</tbody>
    </table>
  </div>

  <div class="footer">
    EnergoMonitor • Regional Utility Monitoring Architecture (Client Case Study) • <a href="https://github.com/kqlio67/energymonitor" target="_blank">GitHub</a> • MIT License
  </div>
</div>

<script>
  document.getElementById('api-url').textContent = window.location.origin + '/';

  function copyApiUrl() {
    const url = window.location.origin + '/';
    navigator.clipboard.writeText(url).then(() => {
      alert('Адресу API скопійовано: ' + url);
    });
  }

  function copyCode(btn) {
    const pre = btn.nextElementSibling;
    navigator.clipboard.writeText(pre.textContent).then(() => {
      const orig = btn.textContent;
      btn.textContent = 'Скопійовано! ✓';
      btn.style.background = '#10b981';
      btn.style.color = '#fff';
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.background = '';
        btn.style.color = '';
      }, 1500);
    });
  }

  async function runHealthCheck(btn) {
    const out = document.getElementById('test-output');
    out.style.display = 'block';
    out.textContent = 'Виконується запит до /health...';
    const t0 = performance.now();
    try {
      const res = await fetch('/health');
      const timeMs = Math.round(performance.now() - t0);
      const data = await res.json();
      out.textContent = 'Статус HTTP: ' + res.status + ' OK (' + timeMs + ' мс)\\n\\n' + JSON.stringify(data, null, 2);
    } catch(err) {
      out.textContent = 'Помилка: ' + err.message;
    }
  }
</script>
</body>
</html>`;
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

    // ── Favicon Handler ──
    if (pathname === '/favicon.ico' || pathname === '/favicon.svg') {
      return new Response(FAVICON_SVG, {
        status: 200,
        headers: {
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'public, max-age=604800, immutable',
          ...getCorsHeaders(request)
        }
      });
    }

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

        // [EN] Auto-heal session logic: use cached cookie directly, re-login only if missing or rejected
        // [UK] Логіка відновлення сесії: використовуємо кешовану куку напряму, перелогінюємось лише за потреби
        let sessionCookie = await cache.match(new Request(`https://session.local/${encodeURIComponent(sessionHash)}`)).then(r => r ? r.text() : null);
        if (!sessionCookie || !provider._validateSessionFormat(sessionCookie)) {
          log('No cached session, authenticating for', email);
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
        if (err.message.includes('Невірний логін') || err.message.includes('пароль') || err.message.includes('Адресу не знайдено') || err.message.includes('не увійшли')) {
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
