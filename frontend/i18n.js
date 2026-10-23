// ==========================================
// ── ENERGOMONITOR I18N (INTERNATIONALIZATION) ──
// [EN] Multilingual support: English (default), Ukrainian, Russian
// [UK] Багатомовна підтримка: Англійська (за замовчуванням), Українська, Російська
// [RU] Многоязычная поддержка: Английский (по умолчанию), Украинский, Русский
// ==========================================

(function(window) {
    'use strict';

    const STORAGE_KEY = 'esvitlo_lang';
    const SUPPORTED_LANGS = ['en', 'uk', 'ru'];
    const DEFAULT_LANG = 'en';

    const DICTIONARY = {
        en: {
            // Meta & General
            page_title: "EnergoMonitor | Real-Time Power Outage Schedules",
            page_desc: "Real-time power outage schedules and emergency alerts for Ukraine",
            app_name: "EnergoMonitor",
            app_title: "EnergoMonitor",

            // Offline & Network
            offline_mode: "Offline mode",
            cache_age_none: "no cache",
            cache_just_now: "just updated",
            cache_mins_ago: "updated {m} min ago",
            cache_hours_ago: "updated {h}h ago",
            cache_over_day_ago: "updated >24h ago",
            conn_restored: "Connection restored",
            conn_lost: "No internet connection",
            offline_cache: "Offline — cache",
            cache_shown_error: "Error — showing cache",
            too_many_requests: "Too many requests. Please wait {sec}s.",

            // Header
            status_waiting: "Waiting",
            status_online: "Online",
            status_updating: "Updating",
            status_cache: "Cache",
            status_error: "Error",
            default_address: "Address",
            manage_addresses: "Manage addresses",
            refresh: "Refresh",
            theme_toggle: "Toggle theme",
            lang_switch: "Change language",
            logout: "Logout",

            // Accounts Modal
            my_addresses: "My Addresses",
            manage_addresses_desc: "Manage saved addresses and accounts",
            add_address: "Add address",
            new_address_title: "New Address",
            address_name_label: "Address Name",
            address_name_ph: "Home, Parents, Office...",
            login_label: "Login",
            login_ph: "Email or phone",
            password_label: "Password",
            region_label: "Region",
            select_region: "Select region...",
            loading_regions: "Loading list...",
            cancel: "Cancel",
            add: "Add",
            close: "Close",
            active: "Active",
            switch: "Switch",
            delete: "Delete",
            no_saved_addresses: "No saved addresses",
            confirm_delete_address: "Delete address \"{label}\"?\n\nThis action cannot be undone.",
            address_added: "\"{label}\" added",
            address_switched: "Switched to: {label}",
            address_deleted: "\"{label}\" deleted",

            // Settings Modal
            settings: "Settings",
            settings_desc: "Customize to your needs",
            tab_general: "General",
            tab_api: "API",
            language: "Interface Language",
            lang_auto: "Auto-detect",
            lang_en: "English",
            lang_uk: "Українська",
            lang_ru: "Русский",
            refresh_interval: "Refresh Interval",
            interval_manual: "🖐️ Manual only",
            interval_1min: "⚡ Every minute",
            interval_5min: "✅ Every 5 minutes",
            interval_15min: "🕐 Every 15 minutes",
            interval_30min: "🕑 Every 30 minutes",
            interval_1hour: "🕐 Every hour",
            request_usage: "Request Usage",
            daily_limit: "limit: 100,000/day",
            reqs_per_day: "~{n} reqs/day",
            zero_reqs: "0 reqs/day",
            api_desc: "Use your own Cloudflare Worker for privacy and reliability.",
            api_official: "Official Server (Default)",
            api_official_desc: "Shared server with limits",
            api_custom: "Custom Cloudflare Worker",
            api_custom_desc: "Your personal private backend",
            worker_url_label: "Your Worker URL",
            test_connection: "Test Connection",
            testing: "Testing...",
            enter_url: "Enter URL",
            invalid_url: "Invalid URL format",
            timeout: "Timeout",
            no_conn: "No connection",
            configured: "Configured",
            setup_required: "Setup required",
            save: "Save",
            saved: "Saved",

            // Main / Login
            loading: "Loading",
            checking_auth: "Checking authorization...",
            cabinet_login: "Cabinet Sign In",
            login_subtitle: "Use credentials from your power provider",
            default_label_home: "Home",
            remember_address: "Remember address",
            sign_in: "Sign In",
            signing_in: "Signing in...",
            login_success: "Sign in successful!",
            select_region_error: "Please select a region",
            conn_error_title: "Connection Error",
            try_again: "Try again",
            relogin_notice: "Authorization error. Please sign in again.",
            logged_out: "Signed out",

            // Hero & Timer
            queue_badge: "Queue {q}",
            power_on: "POWER ON",
            power_off: "POWER OFF",
            power_loading: "LOADING",
            days: "days",
            hours: "hrs",
            minutes: "min",
            seconds: "sec",
            until_off: "until scheduled outage",
            until_on: "until power restoration",
            no_outages: "no outages scheduled",
            timer_now: "Now!",
            fetching: "fetching data...",
            official_message: "Power Company",
            official_notice: "Official notice",
            last_update: "Updated: {time}",

            // Schedule
            today: "Today",
            tomorrow: "Tomorrow",
            schedule_clear: "Schedule is clear",
            no_outages_planned: "No outages scheduled",
            no_outages_free: "No outages scheduled 🎉",
            gpv_reason: "Stabilization Outage (GPV)",
            emergency_reason: "Emergency Outage",
            maintenance_reason: "Maintenance / Repair",
            scheduled_outage: "Scheduled Outage",
            now_badge: "● NOW",

            // PWA Install
            install_app_title: "Install App",
            install_app_badge: "Install App",
            install_app_sub: "Quick access to schedules",
            install_app_desc: "Open instantly from your home screen",
            install_btn: "Install",
            skip_btn: "Skip",
            pwa_updated: "App updated! Reload the page.",
            pwa_installed: "App installed! 🎉",
            pwa_browser_prompt: "Use browser menu → 'Add to Home Screen'",
            pwa_installing: "Installing...",

            // Demo Mode
            demo_badge: "DEMO MODE",
            demo_title: "EnergoMonitor | DEMO MODE",
            demo_desc: "Demonstration stand for EnergoMonitor",
            demo_region: "✨ Demo Region",
            login_demo_btn: "Enter Demo Stand",
            demo_login_title: "Demonstration",
            demo_login_subtitle: "Click \"Enter Demo\" to explore the interface",
            demo_info_box: "This is a demo mode. Real connection to power companies is not active. All data is simulated to showcase the application features.",
            demo_warning: "⚠️ DEMO MODE. Data is simulated for UI demonstration. No connection to power grid servers.",
            demo_scenario: "Simulation Scenario:",
            demo_auto_btn: "Auto",
            demo_on_btn: "Power ON",
            demo_off_btn: "Power OFF",
            demo_none_btn: "No Outages",
            demo_auto: "Automatic (depends on time)",
            demo_on: "Power is ON (upcoming outages)",
            demo_off: "Power is OFF (outage right now)",
            demo_none: "No Outages (completely clear)"
        },

        uk: {
            // Meta & General
            page_title: "EnergoMonitor | Моніторинг відключень світла",
            page_desc: "Моніторинг відключень електроенергії в реальному часі для України",
            app_name: "ЕнергоМонітор",
            app_title: "ЕнергоМонітор",

            // Offline & Network
            offline_mode: "Офлайн режим",
            cache_age_none: "немає кешу",
            cache_just_now: "щойно оновлено",
            cache_mins_ago: "оновлено {m} хв тому",
            cache_hours_ago: "оновлено {h}г тому",
            cache_over_day_ago: "оновлено >24г тому",
            conn_restored: "З'єднання відновлено",
            conn_lost: "Відсутнє інтернет-з'єднання",
            offline_cache: "Офлайн — кеш",
            cache_shown_error: "Помилка — показано кеш",
            too_many_requests: "Забагато запитів. Зачекайте {sec} сек.",

            // Header
            status_waiting: "Очікування",
            status_online: "Онлайн",
            status_updating: "Оновлення",
            status_cache: "Кеш",
            status_error: "Збій",
            default_address: "Адреса",
            manage_addresses: "Керувати адресами",
            refresh: "Оновити",
            theme_toggle: "Змінити тему",
            lang_switch: "Змінити мову",
            logout: "Вийти",

            // Accounts Modal
            my_addresses: "Мої адреси",
            manage_addresses_desc: "Керуйте збереженими адресами",
            add_address: "Додати адресу",
            new_address_title: "Нова адреса",
            address_name_label: "Назва адреси",
            address_name_ph: "Дім, Батьки, Офіс...",
            login_label: "Логін",
            login_ph: "Email або телефон",
            password_label: "Пароль",
            region_label: "Область",
            select_region: "Оберіть область...",
            loading_regions: "Завантаження...",
            cancel: "Скасувати",
            add: "Додати",
            close: "Закрити",
            active: "Активна",
            switch: "Перемкнути",
            delete: "Видалити",
            no_saved_addresses: "Немає збережених адрес",
            confirm_delete_address: "Видалити адресу \"{label}\"?\n\nЦю дію неможливо скасувати.",
            address_added: "\"{label}\" додано",
            address_switched: "Перемкнуто: {label}",
            address_deleted: "\"{label}\" видалено",

            // Settings Modal
            settings: "Налаштування",
            settings_desc: "Налаштуйте під себе",
            tab_general: "Загальне",
            tab_api: "API",
            language: "Мова інтерфейсу",
            lang_auto: "Автовизначення",
            lang_en: "English",
            lang_uk: "Українська",
            lang_ru: "Русский",
            refresh_interval: "Інтервал оновлення",
            interval_manual: "🖐️ Тільки вручну",
            interval_1min: "⚡ Кожну хвилину",
            interval_5min: "✅ Кожні 5 хвилин",
            interval_15min: "🕐 Кожні 15 хвилин",
            interval_30min: "🕑 Кожні 30 хвилин",
            interval_1hour: "🕐 Кожну годину",
            request_usage: "Витрата запитів",
            daily_limit: "ліміт: 100,000/день",
            reqs_per_day: "~{n} запитів/день",
            zero_reqs: "0 запитів/день",
            api_desc: "Використовуйте власний Cloudflare Worker для безпеки та стабільності.",
            api_official: "Офіційний сервер (За замовчуванням)",
            api_official_desc: "Спільний сервер з обмеженнями",
            api_custom: "Власний Cloudflare Worker",
            api_custom_desc: "Ваш особистий приватний бекенд",
            worker_url_label: "URL вашого воркера",
            test_connection: "Перевірити з'єднання",
            testing: "Перевірка...",
            enter_url: "Введіть URL",
            invalid_url: "Невірний формат URL",
            timeout: "Таймаут",
            no_conn: "Немає з'єднання",
            configured: "Налаштовано",
            setup_required: "Потрібна конфігурація",
            save: "Зберегти",
            saved: "Збережено",

            // Main / Login
            loading: "Завантаження",
            checking_auth: "Перевірка авторизації...",
            cabinet_login: "Вхід в кабінет",
            login_subtitle: "Використовуйте дані від постачальника",
            default_label_home: "Дім",
            remember_address: "Запам'ятати адресу",
            sign_in: "Увійти",
            signing_in: "Вхід...",
            login_success: "Вхід успішний!",
            select_region_error: "Оберіть область",
            conn_error_title: "Помилка з'єднання",
            try_again: "Спробувати ще раз",
            relogin_notice: "Помилка авторизації. Увійдіть знову.",
            logged_out: "Вихід виконано",

            // Hero & Timer
            queue_badge: "Черга {q}",
            power_on: "СВІТЛО Є",
            power_off: "СВІТЛА НЕМАЄ",
            power_loading: "ЗАВАНТАЖЕННЯ",
            days: "днів",
            hours: "год",
            minutes: "хв",
            seconds: "сек",
            until_off: "до відключення",
            until_on: "до включення",
            no_outages: "відключень не заплановано",
            timer_now: "Зараз!",
            fetching: "отримання даних...",
            official_message: "Обленерго",
            official_notice: "Офіційне повідомлення",
            last_update: "Оновлено: {time}",

            // Schedule
            today: "Сьогодні",
            tomorrow: "Завтра",
            schedule_clear: "Графік чистий",
            no_outages_planned: "Відключень не заплановано",
            no_outages_free: "Відключень не заплановано 🎉",
            gpv_reason: "Стабілізаційні відключення (ГПВ)",
            emergency_reason: "Аварійне відключення",
            maintenance_reason: "Обмеження / Ремонт",
            scheduled_outage: "Заплановане відключення",
            now_badge: "● Зараз",

            // PWA Install
            install_app_title: "Встановити додаток",
            install_app_badge: "Встановити додаток",
            install_app_sub: "Швидкий доступ до графіків",
            install_app_desc: "Прямо з головного екрана смартфона",
            install_btn: "Установка",
            skip_btn: "Пізніше",
            pwa_updated: "Додаток оновлено! Перезавантажте сторінку.",
            pwa_installed: "Додаток встановлено! 🎉",
            pwa_browser_prompt: "Використайте меню браузера → 'Додати на головний екран'",
            pwa_installing: "Встановлення...",

            // Demo Mode
            demo_badge: "ДЕМО РЕЖИМ",
            demo_title: "EnergoMonitor | ДЕМО РЕЖИМ",
            demo_desc: "Демонстраційна версія додатку ЕнергоМонітор",
            demo_region: "✨ Демонстраційна область",
            login_demo_btn: "Увійти в Демо",
            demo_login_title: "Демонстрація",
            demo_login_subtitle: "Натисніть «Увійти» щоб побачити інтерфейс",
            demo_info_box: "Це демо-версія. Реального підключення до обленерго немає. Всі дані згенеровані для показу можливостей додатку.",
            demo_warning: "⚠️ Це ДЕМО-РЕЖИМ. Дані згенеровано для демонстрації інтерфейсу. Підключення до серверів обленерго відсутнє.",
            demo_scenario: "Сценарій симуляції:",
            demo_auto_btn: "Авто",
            demo_on_btn: "Світло є",
            demo_off_btn: "Немає світла",
            demo_none_btn: "Без відключень",
            demo_auto: "Автоматичний (за часом)",
            demo_on: "Світло Є (є заплановані відключення)",
            demo_off: "Світла НЕМАЄ (аварія прямо зараз)",
            demo_none: "Без відключень (графік чистий)"
        },

        ru: {
            // Meta & General
            page_title: "EnergoMonitor | Мониторинг отключений света",
            page_desc: "Мониторинг отключений электроэнергии в реальном времени для Украины",
            app_name: "ЭнергоМонитор",
            app_title: "ЭнергоМонитор",

            // Offline & Network
            offline_mode: "Офлайн режим",
            cache_age_none: "нет кэша",
            cache_just_now: "только что обновлено",
            cache_mins_ago: "обновлено {m} мин назад",
            cache_hours_ago: "обновлено {h}ч назад",
            cache_over_day_ago: "обновлено >24ч назад",
            conn_restored: "Соединение восстановлено",
            conn_lost: "Отсутствует интернет-соединение",
            offline_cache: "Офлайн — кэш",
            cache_shown_error: "Ошибка — показан кэш",
            too_many_requests: "Слишком много запросов. Подождите {sec} сек.",

            // Header
            status_waiting: "Ожидание",
            status_online: "Онлайн",
            status_updating: "Обновление",
            status_cache: "Кэш",
            status_error: "Сбой",
            default_address: "Адрес",
            manage_addresses: "Управлять адресами",
            refresh: "Обновить",
            theme_toggle: "Сменить тему",
            lang_switch: "Сменить язык",
            logout: "Выйти",

            // Accounts Modal
            my_addresses: "Мои адреса",
            manage_addresses_desc: "Управление сохраненными адресами",
            add_address: "Добавить адрес",
            new_address_title: "Новый адрес",
            address_name_label: "Название адреса",
            address_name_ph: "Дом, Родители, Офис...",
            login_label: "Логин",
            login_ph: "Email или телефон",
            password_label: "Пароль",
            region_label: "Область",
            select_region: "Выберите область...",
            loading_regions: "Загрузка...",
            cancel: "Отмена",
            add: "Добавить",
            close: "Закрыть",
            active: "Активна",
            switch: "Переключить",
            delete: "Удалить",
            no_saved_addresses: "Нет сохраненных адресов",
            confirm_delete_address: "Удалить адрес \"{label}\"?\n\nЭто действие нельзя отменить.",
            address_added: "\"{label}\" добавлен",
            address_switched: "Переключено: {label}",
            address_deleted: "\"{label}\" удален",

            // Settings Modal
            settings: "Настройки",
            settings_desc: "Настройте под себя",
            tab_general: "Общее",
            tab_api: "API",
            language: "Язык интерфейса",
            lang_auto: "Автоопределение",
            lang_en: "English",
            lang_uk: "Українська",
            lang_ru: "Русский",
            refresh_interval: "Интервал обновления",
            interval_manual: "🖐️ Только вручную",
            interval_1min: "⚡ Каждую минуту",
            interval_5min: "✅ Каждые 5 минут",
            interval_15min: "🕐 Каждые 15 минут",
            interval_30min: "🕑 Каждые 30 минут",
            interval_1hour: "🕐 Каждый час",
            request_usage: "Расход запросов",
            daily_limit: "лимит: 100,000/день",
            reqs_per_day: "~{n} запросов/день",
            zero_reqs: "0 запросов/день",
            api_desc: "Используйте собственный Cloudflare Worker для безопасности и стабильности.",
            api_official: "Официальный сервер (По умолчанию)",
            api_official_desc: "Общий сервер с ограничениями",
            api_custom: "Собственный Cloudflare Worker",
            api_custom_desc: "Ваш личный приватный бэкенд",
            worker_url_label: "URL вашего воркера",
            test_connection: "Проверить соединение",
            testing: "Проверка...",
            enter_url: "Введите URL",
            invalid_url: "Неверный формат URL",
            timeout: "Таймаут",
            no_conn: "Нет соединения",
            configured: "Настроено",
            setup_required: "Требуется настройка",
            save: "Сохранить",
            saved: "Сохранено",

            // Main / Login
            loading: "Загрузка",
            checking_auth: "Проверка авторизации...",
            cabinet_login: "Вход в кабинет",
            login_subtitle: "Используйте данные поставщика электроэнергии",
            default_label_home: "Дом",
            remember_address: "Запомнить адрес",
            sign_in: "Войти",
            signing_in: "Вход...",
            login_success: "Вход выполнен успешно!",
            select_region_error: "Выберите область",
            conn_error_title: "Ошибка соединения",
            try_again: "Попробовать снова",
            relogin_notice: "Ошибка авторизации. Войдите снова.",
            logged_out: "Выход выполнен",

            // Hero & Timer
            queue_badge: "Очередь {q}",
            power_on: "СВЕТ ЕСТЬ",
            power_off: "СВЕТА НЕТ",
            power_loading: "ЗАГРУЗКА",
            days: "дней",
            hours: "ч",
            minutes: "мин",
            seconds: "сек",
            until_off: "до отключения",
            until_on: "до включения",
            no_outages: "отключений не запланировано",
            timer_now: "Сейчас!",
            fetching: "получение данных...",
            official_message: "Облэнерго",
            official_notice: "Официальное сообщение",
            last_update: "Обновлено: {time}",

            // Schedule
            today: "Сегодня",
            tomorrow: "Завтра",
            schedule_clear: "График чист",
            no_outages_planned: "Отключений не запланировано",
            no_outages_free: "Отключений не запланировано 🎉",
            gpv_reason: "Стабилизационные отключения (ГПО)",
            emergency_reason: "Аварийное отключение",
            maintenance_reason: "Ограничение / Ремонт",
            scheduled_outage: "Запланированное отключение",
            now_badge: "● Сейчас",

            // PWA Install
            install_app_title: "Установить приложение",
            install_app_badge: "Установить приложение",
            install_app_sub: "Быстрый доступ к графикам",
            install_app_desc: "Прямо с главного экрана смартфона",
            install_btn: "Установка",
            skip_btn: "Позже",
            pwa_updated: "Приложение обновлено! Перезагрузите страницу.",
            pwa_installed: "Приложение установлено! 🎉",
            pwa_browser_prompt: "Используйте меню браузера → 'Добавить на главный экран'",
            pwa_installing: "Установка...",

            // Demo Mode
            demo_badge: "ДЕМО РЕЖИМ",
            demo_title: "EnergoMonitor | ДЕМО РЕЖИМ",
            demo_desc: "Демонстрационная версия приложения ЭнергоМонитор",
            demo_region: "✨ Демонстрационная область",
            login_demo_btn: "Войти в Демо",
            demo_login_title: "Демонстрация",
            demo_login_subtitle: "Нажмите «Войти» чтобы увидеть интерфейс",
            demo_info_box: "Это демо-версия. Реального подключения к облэнерго нет. Все данные смоделированы для показа возможностей приложения.",
            demo_warning: "⚠️ Это ДЕМО-РЕЖИМ. Данные смоделированы для демонстрации интерфейса. Подключение к серверам облэнерго отсутствует.",
            demo_scenario: "Сценарий симуляции:",
            demo_auto_btn: "Авто",
            demo_on_btn: "Свет есть",
            demo_off_btn: "Нет света",
            demo_none_btn: "Без отключений",
            demo_auto: "Автоматический (по времени)",
            demo_on: "Свет ЕСТЬ (есть запланированные отключения)",
            demo_off: "Света НЕТ (авария прямо сейчас)",
            demo_none: "Без отключений (график чист)"
        }
    };

    /**
     * Auto-detect language based on browser and user preference.
     * Rule:
     * - If explicit preference saved in localStorage, use it.
     * - Else inspect browser languages:
     *   - If Ukrainian -> 'uk'
     *   - If Russian   -> 'ru'
     *   - Otherwise    -> 'en' (default fallback)
     */
    function detectLanguage() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && SUPPORTED_LANGS.includes(saved)) {
            return saved;
        }

        const browserLangs = (navigator.languages && navigator.languages.length)
            ? navigator.languages
            : [navigator.language || navigator.userLanguage || ''];

        for (const lang of browserLangs) {
            if (!lang) continue;
            const code = lang.toLowerCase();
            if (code.startsWith('uk')) return 'uk';
            if (code.startsWith('ru')) return 'ru';
            if (code.startsWith('en')) return 'en';
        }

        return DEFAULT_LANG;
    }

    let currentLang = detectLanguage();

    function getLang() {
        return currentLang;
    }

    function getRawSetting() {
        return localStorage.getItem(STORAGE_KEY) || 'auto';
    }

    function setLang(lang) {
        if (lang === 'auto') {
            localStorage.removeItem(STORAGE_KEY);
            currentLang = detectLanguage();
        } else if (SUPPORTED_LANGS.includes(lang)) {
            localStorage.setItem(STORAGE_KEY, lang);
            currentLang = lang;
        } else {
            return;
        }

        document.documentElement.lang = currentLang;
        applyTranslations();

        // Dispatch custom event for dynamic components to update
        window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: currentLang } }));
    }

    function t(key, params = {}) {
        const langDict = DICTIONARY[currentLang] || DICTIONARY[DEFAULT_LANG];
        let text = langDict[key] || DICTIONARY[DEFAULT_LANG][key] || key;

        for (const [k, v] of Object.entries(params)) {
            text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
        }
        return text;
    }

    function getLocale() {
        if (currentLang === 'uk') return 'uk-UA';
        if (currentLang === 'ru') return 'ru-RU';
        return 'en-US';
    }

    function formatDateHeader(dateStr) {
        const parts = dateStr.split(/[-.]/).map(Number);
        if (parts.length < 3) return dateStr;
        const [day, month, year] = parts;
        const date = new Date(year, month - 1, day);
        if (isNaN(date.getTime())) return dateStr;

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const check = new Date(date);
        check.setHours(0, 0, 0, 0);

        if (check.getTime() === today.getTime()) return t('today');
        if (check.getTime() === tomorrow.getTime()) return t('tomorrow');

        return date.toLocaleDateString(getLocale(), { day: 'numeric', month: 'long', weekday: 'long' });
    }

    function formatDuration(diffStr) {
        if (!diffStr) return null;
        const hoursMatch = diffStr.match(/(\d+)\s*(?:год|h|ч)/i);
        const minsMatch = diffStr.match(/(\d+)\s*(?:хв|m|мин)/i);
        const h = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
        const m = minsMatch ? parseInt(minsMatch[1], 10) : 0;

        if (h === 0 && m === 0) {
            return diffStr.replace(' 00 хв.', '').trim();
        }

        const parts = [];
        if (h > 0) {
            if (currentLang === 'en') parts.push(`${h} h`);
            else if (currentLang === 'ru') parts.push(`${h} ч`);
            else parts.push(`${h} год`);
        }
        if (m > 0) {
            if (currentLang === 'en') parts.push(`${m} m`);
            else if (currentLang === 'ru') parts.push(`${m} мин`);
            else parts.push(`${m} хв`);
        }
        return parts.join(' ');
    }

    function formatCacheAge(minutes) {
        if (minutes === null) return '';
        if (minutes < 1) return t('cache_just_now');
        if (minutes < 60) return t('cache_mins_ago', { m: minutes });
        const hours = Math.floor(minutes / 60);
        return hours < 24 ? t('cache_hours_ago', { h: hours }) : t('cache_over_day_ago');
    }

    function applyTranslations() {
        document.documentElement.lang = currentLang;

        // Static Text
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = t(key);
            if (translation && translation !== key) {
                el.textContent = translation;
            }
        });

        // Placeholders
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const key = el.getAttribute('data-i18n-ph');
            const translation = t(key);
            if (translation && translation !== key) {
                el.placeholder = translation;
            }
        });

        // Aria Labels
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const key = el.getAttribute('data-i18n-aria');
            const translation = t(key);
            if (translation && translation !== key) {
                el.setAttribute('aria-label', translation);
            }
        });

        // Titles
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            const translation = t(key);
            if (translation && translation !== key) {
                el.title = translation;
            }
        });

        // Document Title
        const pageTitleKey = document.querySelector('body')?.getAttribute('data-page-title-key') || 'page_title';
        document.title = t(pageTitleKey);

        // Header Language Code
        const headerCode = document.getElementById('header-lang-code');
        if (headerCode) {
            headerCode.textContent = currentLang.toUpperCase();
        }

        // Active checkmarks in dropdown
        const rawSetting = getRawSetting();
        ['en', 'uk', 'ru', 'auto'].forEach(l => {
            document.querySelectorAll(`.lang-check-${l}`).forEach(icon => {
                if (l === rawSetting) icon.classList.remove('hidden');
                else icon.classList.add('hidden');
            });
        });

        // Sync settings select if present
        const settingsSelect = document.getElementById('language-select');
        if (settingsSelect) {
            settingsSelect.value = rawSetting;
        }
    }

    // Initialize document language as early as possible
    document.documentElement.lang = currentLang;

    window.EnergoI18n = {
        SUPPORTED_LANGS,
        DEFAULT_LANG,
        detectLanguage,
        getLang,
        getRawSetting,
        setLang,
        t,
        getLocale,
        formatDateHeader,
        formatDuration,
        formatCacheAge,
        applyTranslations,
        DICTIONARY
    };

    // Auto-apply on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyTranslations);
    } else {
        applyTranslations();
    }

})(typeof window !== 'undefined' ? window : this);
