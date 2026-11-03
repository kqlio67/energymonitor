// ==========================================
// ── ENERGOMONITOR I18N (INTERNATIONALIZATION) ──
// [EN] Multilingual support: English (default), Ukrainian, Russian
// [UK] Багатомовна підтримка: Англійська (за замовчуванням), Українська, Російська
// [RU] Многоязычная поддержка: Английский (по умолчанию), Украинский, Русский
// Localizations source files: frontend/locales/{en,uk,ru}.json
// ==========================================

(function(window) {
    'use strict';

    const STORAGE_KEY = 'esvitlo_lang';
    const SUPPORTED_LANGS = ['en', 'uk', 'ru'];
    const DEFAULT_LANG = 'en';

    const DICTIONARY = {
        en: {
        "page_title": "EnergoMonitor",
        "regions.vn": "Vinnytsia Oblast",
        "vn": "Vinnytsia Oblast",
        "regions.kv": "Kyiv Oblast",
        "kv": "Kyiv Oblast",
        "regions.sm": "Sumy Oblast",
        "sm": "Sumy Oblast",
        "regions.cn": "Chernihiv Oblast",
        "cn": "Chernihiv Oblast",
        "regions.dp": "Dnipropetrovsk Oblast",
        "dp": "Dnipropetrovsk Oblast",
        "regions.lg": "Luhansk Oblast",
        "lg": "Luhansk Oblast",
        "regions.ek": "General (EK)",
        "ek": "General (EK)",
        "meta.title": "EnergoMonitor | Real-Time Power Outage Schedules",
        "title": "EnergoMonitor | DEMO MODE",
        "meta.description": "Real-time power outage schedules and emergency alerts for Ukraine",
        "description": "Real-time power outage schedules and emergency alerts for Ukraine",
        "header.app_title": "EnergoMonitor",
        "app_title": "EnergoMonitor",
        "header.status_waiting": "Waiting",
        "status_waiting": "Waiting",
        "header.status_online": "Online",
        "status_online": "Online",
        "header.status_updating": "Updating",
        "status_updating": "Updating",
        "header.status_cache": "Cache",
        "status_cache": "Cache",
        "header.status_error": "Error",
        "status_error": "Error",
        "header.default_address": "Address",
        "default_address": "Address",
        "header.manage_addresses": "Manage addresses",
        "manage_addresses": "Manage addresses",
        "header.refresh": "Refresh",
        "refresh": "Refresh",
        "header.settings": "Settings",
        "settings": "Settings",
        "header.theme_toggle": "Toggle theme",
        "theme_toggle": "Toggle theme",
        "header.lang_switch": "Change language",
        "lang_switch": "Change language",
        "header.notifications": "Notifications",
        "notifications": "Notifications",
        "header.menu": "Menu",
        "menu": "Menu",
        "header.logout": "Logout",
        "logout": "Logout",
        "offline.banner": "Offline mode",
        "banner": "Offline mode",
        "offline.no_cache": "no cache",
        "no_cache": "no cache",
        "offline.just_now": "just updated",
        "just_now": "just updated",
        "offline.mins_ago": "updated {m} min ago",
        "mins_ago": "updated {m} min ago",
        "offline.hours_ago": "updated {h}h ago",
        "hours_ago": "updated {h}h ago",
        "offline.over_day_ago": "updated >24h ago",
        "over_day_ago": "updated >24h ago",
        "login.title": "Cabinet Sign In",
        "login.default_label_home": "Home",
        "default_label_home": "Home",
        "login.subtitle": "Use credentials from your power provider",
        "subtitle": "Use credentials from your power provider",
        "login.loading": "Loading",
        "loading": "Loading",
        "login.checking_auth": "Checking authorization...",
        "checking_auth": "Checking authorization...",
        "login.address_label": "Address Name",
        "address_label": "Address Name",
        "login.address_ph": "Home, Parents, Office...",
        "address_ph": "Home, Parents, Office...",
        "login.login_label": "Login",
        "login_label": "Login",
        "login.login_ph": "Email or phone number",
        "login_ph": "Email or phone",
        "login.password_label": "Password",
        "password_label": "Password",
        "login.password_ph": "••••••••",
        "password_ph": "••••••••",
        "login.region_label": "Region",
        "region_label": "Region",
        "login.select_region_ph": "Select region...",
        "select_region_ph": "Select region...",
        "login.loading_regions": "Loading list...",
        "loading_regions": "Loading list...",
        "login.remember_me": "Remember address",
        "remember_me": "Remember address",
        "login.sign_in": "Sign In",
        "sign_in": "Sign In",
        "login.signing_in": "Signing in...",
        "signing_in": "Signing in...",
        "login.error_select_region": "Please select a region",
        "error_select_region": "Please select a region",
        "login.conn_error_title": "Connection Error",
        "conn_error_title": "Connection Error",
        "login.try_again": "Try again",
        "try_again": "Try again",
        "login.api_error": "API Error",
        "api_error": "API Error",
        "dashboard.queue": "Queue {q}",
        "queue": "Queue {q}",
        "dashboard.queue_word": "Queue",
        "queue_word": "Queue",
        "dashboard.power_on": "POWER ON",
        "power_on": "POWER ON",
        "dashboard.power_off": "POWER OFF",
        "power_off": "POWER OFF",
        "dashboard.power_loading": "LOADING",
        "power_loading": "LOADING",
        "dashboard.until_off": "until scheduled outage",
        "until_off": "until scheduled outage",
        "dashboard.until_on": "until power restoration",
        "until_on": "until power restoration",
        "dashboard.no_outages": "no outages scheduled",
        "no_outages": "no outages scheduled",
        "dashboard.timer_now": "Now!",
        "timer_now": "Now!",
        "dashboard.fetching": "fetching data...",
        "fetching": "fetching data...",
        "dashboard.days": "days",
        "days": "days",
        "dashboard.hours": "hrs",
        "hours": "hrs",
        "dashboard.minutes": "min",
        "minutes": "min",
        "dashboard.seconds": "sec",
        "seconds": "sec",
        "dashboard.official_provider": "Power Company",
        "official_provider": "Power Company",
        "dashboard.official_notice": "Official notice",
        "official_notice": "Official notice",
        "dashboard.official_schedule_applied": "According to your address, Group {q} of the Hourly Outage Schedule is applied!",
        "official_schedule_applied": "According to your address, Group {q} of the Hourly Outage Schedule is applied!",
        "reasons.measures_limitation": "Restriction Measures",
        "reasons.planned": "Planned Maintenance",
        "reasons.emergency": "Emergency Outage",
        "reasons.repairs": "Repair & Maintenance",
        "reasons.routine_repair": "Routine Maintenance",
        "reasons.capital_repair": "Capital Overhaul",
        "reasons.tech_maintenance": "Technical Maintenance",
        "reasons.grid_works": "Grid Works",
        "reasons.damage_elimination": "Damage Rectification",
        "reasons.accident_liquidation": "Emergency Repairs",
        "reasons.urgent_recovery": "Urgent Emergency Restoration",
        "reasons.gav": "Emergency Outage Schedule (GAW)",
        "reasons.sgav": "Special Emergency Schedule (SGAW)",
        "reasons.gop": "Capacity Limitation Schedule (GOP)",
        "reasons.goe": "Power Limitation Schedule (GOE)",
        "reasons.gpv": "Stabilization Outage (GPV)",
        "dashboard.last_updated": "Updated:",
        "last_updated": "Updated:",
        "dashboard.disconnection_warning_title": "Provider Warning",
        "disconnection_warning_title": "Provider Warning",
        "dashboard.account_number_badge": "Account № {num}",
        "account_number_badge": "Account № {num}",
        "dashboard.queue_select_title": "Select Queue",
        "queue_select_title": "Select Queue",
        "dashboard.custom_badge": "Custom",
        "custom_badge": "Custom",
        "dashboard.my_queue_default": "My Queue",
        "my_queue_default": "My Queue",
        "dashboard.viewing_custom_queue": "Viewing Queue {q}",
        "viewing_custom_queue": "Viewing Queue {q}",
        "dashboard.no_outages_for_queue": "No outages scheduled for Queue {q} 🎉",
        "no_outages_for_queue": "No outages scheduled for Queue {q} 🎉",
        "dashboard.reset_to_my_queue": "Reset to my queue",
        "reset_to_my_queue": "Reset to my queue",
        "schedule.today": "Today",
        "today": "Today",
        "schedule.tomorrow": "Tomorrow",
        "tomorrow": "Tomorrow",
        "schedule.clear_title": "Schedule is clear",
        "clear_title": "Schedule is clear",
        "schedule.clear_desc": "No outages scheduled",
        "clear_desc": "No outages scheduled",
        "schedule.no_outages_free": "No outages scheduled 🎉",
        "no_outages_free": "No outages scheduled 🎉",
        "schedule.gpv_reason": "Stabilization Outage (GPV)",
        "gpv_reason": "Stabilization Outage (GPV)",
        "schedule.emergency_reason": "Emergency Outage",
        "emergency_reason": "Emergency Outage",
        "schedule.until_restoration": "until restored",
        "until_restoration": "until restored",
        "schedule.maintenance_reason": "Maintenance / Repair",
        "maintenance_reason": "Maintenance / Repair",
        "schedule.scheduled_outage": "Scheduled Outage",
        "scheduled_outage": "Scheduled Outage",
        "schedule.now_badge": "● NOW",
        "now_badge": "● NOW",
        "accounts.title": "My Addresses",
        "accounts.desc": "Manage saved addresses and accounts",
        "desc": "Demonstration stand for EnergoMonitor",
        "accounts.add_btn": "Add address",
        "add_btn": "Add address",
        "accounts.new_title": "New Address",
        "new_title": "New Address",
        "accounts.address_name": "Address Name",
        "address_name": "Address Name",
        "accounts.address_ph": "Home, Parents, Office...",
        "accounts.login_label": "Login",
        "accounts.login_ph": "Email or phone",
        "accounts.password_label": "Password",
        "accounts.region_label": "Region",
        "accounts.cancel": "Cancel",
        "cancel": "Cancel",
        "accounts.add": "Add",
        "add": "Add",
        "accounts.close": "Close",
        "close": "Close",
        "accounts.active": "Active",
        "active": "Active",
        "accounts.switch": "Switch",
        "switch": "Switch",
        "accounts.delete": "Delete",
        "delete": "Delete",
        "accounts.empty": "No saved addresses",
        "empty": "No saved addresses",
        "accounts.confirm_delete": "Delete address \"{label}\"?\n\nThis action cannot be undone.",
        "confirm_delete": "Delete address \"{label}\"?\n\nThis action cannot be undone.",
        "settings.title": "Settings",
        "settings.desc": "Customize to your needs",
        "settings.tab_general": "General",
        "tab_general": "General",
        "settings.tab_api": "API",
        "tab_api": "API",
        "settings.language": "Interface Language",
        "language": "Interface Language",
        "settings.lang_auto": "Auto-detect",
        "lang_auto": "Auto-detect",
        "settings.refresh_interval": "Refresh Interval",
        "refresh_interval": "Refresh Interval",
        "settings.interval_manual": "🖐️ Manual only",
        "interval_manual": "🖐️ Manual only",
        "settings.interval_1min": "⚡ Every minute",
        "interval_1min": "⚡ Every minute",
        "settings.interval_5min": "✅ Every 5 minutes",
        "interval_5min": "✅ Every 5 minutes",
        "settings.interval_15min": "🕐 Every 15 minutes",
        "interval_15min": "🕐 Every 15 minutes",
        "settings.interval_30min": "🕑 Every 30 minutes",
        "interval_30min": "🕑 Every 30 minutes",
        "settings.interval_1hour": "🕐 Every hour",
        "interval_1hour": "🕐 Every hour",
        "settings.request_usage": "Request Usage",
        "request_usage": "Request Usage",
        "settings.daily_limit": "limit: 100,000/day",
        "daily_limit": "limit: 100,000/day",
        "settings.reqs_per_day": "~{n} reqs/day",
        "reqs_per_day": "~{n} reqs/day",
        "settings.zero_reqs": "0 reqs/day",
        "zero_reqs": "0 reqs/day",
        "settings.api_desc": "Use your own Cloudflare Worker for privacy and reliability.",
        "api_desc": "Use your own Cloudflare Worker for privacy and reliability.",
        "settings.api_official": "Official Server (Default)",
        "api_official": "Official Server (Default)",
        "settings.api_official_desc": "Shared server with limits",
        "api_official_desc": "Shared server with limits",
        "settings.api_online_badge": "Online",
        "api_online_badge": "Online",
        "settings.api_custom": "Custom Cloudflare Worker",
        "api_custom": "Custom Cloudflare Worker",
        "settings.api_custom_desc": "Your personal private backend",
        "api_custom_desc": "Your personal private backend",
        "settings.api_guide_title": "How to create your Worker?",
        "api_guide_title": "How to create your Worker?",
        "settings.api_guide_step1": "Sign in to <a href=\"https://dash.cloudflare.com\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">Cloudflare</a>.",
        "api_guide_step1": "Sign in to <a href=\"https://dash.cloudflare.com\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">Cloudflare</a>.",
        "settings.api_guide_step2": "Create a Worker in the <b>Workers & Pages</b> section.",
        "api_guide_step2": "Create a Worker in the <b>Workers & Pages</b> section.",
        "settings.api_guide_step3": "Copy the <a href=\"https://github.com/kqlio67/energymonitor\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">code from GitHub</a> and paste it there.",
        "api_guide_step3": "Copy the <a href=\"https://github.com/kqlio67/energymonitor\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">code from GitHub</a> and paste it there.",
        "settings.api_guide_step4": "Paste your Worker URL below:",
        "api_guide_step4": "Paste your Worker URL below:",
        "settings.worker_url_label": "Your Worker URL",
        "worker_url_label": "Your Worker URL",
        "settings.test_connection": "Test Connection",
        "test_connection": "Test Connection",
        "settings.testing": "Testing...",
        "testing": "Testing...",
        "settings.configured": "Configured",
        "configured": "Configured",
        "settings.setup_required": "Setup required",
        "setup_required": "Setup required",
        "settings.timeout": "Timeout",
        "timeout": "Timeout",
        "settings.no_conn": "No connection",
        "no_conn": "No connection",
        "settings.enter_url": "Enter URL",
        "enter_url": "Enter URL",
        "settings.invalid_url": "Invalid URL format",
        "invalid_url": "Invalid URL format",
        "settings.cancel": "Cancel",
        "settings.save": "Save",
        "save": "Save",
        "settings.saved": "Saved",
        "saved": "Saved",
        "pwa.install_title": "Install App",
        "install_title": "Install App",
        "pwa.install_badge": "Install App",
        "install_badge": "Install App",
        "pwa.install_sub": "Quick access to schedules",
        "install_sub": "Quick access to schedules",
        "pwa.install_desc": "Open instantly from your home screen",
        "install_desc": "Open instantly from your home screen",
        "pwa.install_btn": "Install",
        "install_btn": "Install",
        "pwa.skip_btn": "Skip",
        "skip_btn": "Skip",
        "pwa.app_updated": "App updated! Reload the page.",
        "app_updated": "App updated! Reload the page.",
        "pwa.app_installed": "App installed! 🎉",
        "app_installed": "App installed! 🎉",
        "pwa.browser_prompt": "Use browser menu → 'Add to Home Screen'",
        "browser_prompt": "Use browser menu → 'Add to Home Screen'",
        "pwa.installing": "Installing...",
        "installing": "Installing...",
        "pwa.ios_share_step": "Tap \"Share\" → \"Add to Home Screen\"",
        "ios_share_step": "Tap \"Share\" → \"Add to Home Screen\"",
        "pwa.ios_got_it": "Got it",
        "ios_got_it": "Got it",
        "notifications.conn_restored": "Connection restored",
        "conn_restored": "Connection restored",
        "notifications.conn_lost": "No internet connection",
        "conn_lost": "No internet connection",
        "notifications.offline_cache": "Offline — cache",
        "offline_cache": "Offline — cache",
        "notifications.cache_shown_error": "Error — showing cache",
        "cache_shown_error": "Error — showing cache",
        "notifications.relogin_notice": "Authorization error. Please sign in again.",
        "relogin_notice": "Authorization error. Please sign in again.",
        "notifications.login_success": "Sign in successful!",
        "login_success": "Sign in successful!",
        "notifications.logged_out": "Signed out",
        "logged_out": "Signed out",
        "notifications.address_added": "\"{label}\" added",
        "address_added": "\"{label}\" added",
        "notifications.address_switched": "Switched to: {label}",
        "address_switched": "Switched to: {label}",
        "notifications.address_deleted": "\"{label}\" deleted",
        "address_deleted": "\"{label}\" deleted",
        "notifications.too_many_requests": "Too many requests. Please wait {sec}s.",
        "too_many_requests": "Too many requests. Please wait {sec}s.",
        "demo.badge": "DEMO MODE",
        "badge": "DEMO MODE",
        "demo.title": "EnergoMonitor | DEMO MODE",
        "demo.desc": "Demonstration stand for EnergoMonitor",
        "demo.warning": "⚠️ DEMO MODE. Data is simulated for UI demonstration. No connection to power grid servers.",
        "warning": "⚠️ DEMO MODE. Data is simulated for UI demonstration. No connection to power grid servers.",
        "demo.region": "✨ Demo Region",
        "region": "✨ Demo Region",
        "demo.login_btn": "Enter Demo Stand",
        "login_btn": "Enter Demo Stand",
        "demo.login_title": "Demonstration",
        "login_title": "Cabinet Sign In",
        "demo.login_subtitle": "Click \"Enter Demo Stand\" to explore the interface",
        "login_subtitle": "Click \"Enter Demo Stand\" to explore the interface",
        "demo.info_box": "This is a demo mode. Real connection to power companies is not active. All data is simulated to showcase application features.",
        "info_box": "This is a demo mode. Real connection to power companies is not active. All data is simulated to showcase application features.",
        "demo.auto_btn": "Auto",
        "auto_btn": "Auto",
        "demo.on_btn": "Power ON",
        "on_btn": "Power ON",
        "demo.off_btn": "Power OFF",
        "off_btn": "Power OFF",
        "demo.none_btn": "No Outages",
        "none_btn": "No Outages",
        "common.fill_all_fields": "Please fill in all fields",
        "fill_all_fields": "Please fill in all fields",
        "common.no_connection": "Failed to connect",
        "no_connection": "Failed to connect",
        "common.api_error": "API Error",
        "common.server_no_token": "Server did not return a token",
        "server_no_token": "Server did not return a token",
        "demo_title": "EnergoMonitor | DEMO MODE",
        "demo_badge": "DEMO MODE",
        "demo_auto_btn": "Auto",
        "demo_on_btn": "Power ON",
        "demo_off_btn": "Power OFF",
        "demo_none_btn": "No Outages",
        "demo_login_title": "Demonstration",
        "demo_login_subtitle": "Click \"Enter Demo Stand\" to explore the interface",
        "demo_region": "✨ Demo Region",
        "login_demo_btn": "Enter Demo Stand",
        "demo_warning": "⚠️ DEMO MODE. Data is simulated for UI demonstration. No connection to power grid servers.",
        "cabinet_login": "Cabinet Sign In",
        "remember_address": "Remember address",
        "address_name_label": "Address Name",
        "my_addresses": "My Addresses",
        "add_address": "Add address",
        "manage_addresses_desc": "Manage saved addresses and accounts",
        "settings_desc": "Customize to your needs",
        "offline_mode": "Offline mode",
        "no_saved_addresses": "No saved addresses",
        "select_region_error": "Please select a region",
        "schedule_clear": "Schedule is clear",
        "no_outages_planned": "No outages scheduled",
        "pwa_updated": "App updated! Reload the page.",
        "pwa_installed": "App installed! 🎉",
        "pwa_browser_prompt": "Use browser menu → 'Add to Home Screen'",
        "pwa_installing": "Installing..."
},
        uk: {
        "page_title": "EnergoMonitor",
        "regions.vn": "Вінницька область",
        "vn": "Вінницька область",
        "regions.kv": "Київська область",
        "kv": "Київська область",
        "regions.sm": "Сумська область",
        "sm": "Сумська область",
        "regions.cn": "Чернігівська область",
        "cn": "Чернігівська область",
        "regions.dp": "Дніпропетровська область",
        "dp": "Дніпропетровська область",
        "regions.lg": "Луганська область",
        "lg": "Луганська область",
        "regions.ek": "Загальний (EK)",
        "ek": "Загальний (EK)",
        "meta.title": "EnergoMonitor | Моніторинг відключень світла",
        "title": "EnergoMonitor | ДЕМО РЕЖИМ",
        "meta.description": "Моніторинг відключень електроенергії в реальному часі для України",
        "description": "Моніторинг відключень електроенергії в реальному часі для України",
        "header.app_title": "ЕнергоМонітор",
        "app_title": "ЕнергоМонітор",
        "header.status_waiting": "Очікування",
        "status_waiting": "Очікування",
        "header.status_online": "Онлайн",
        "status_online": "Онлайн",
        "header.status_updating": "Оновлення",
        "status_updating": "Оновлення",
        "header.status_cache": "Кеш",
        "status_cache": "Кеш",
        "header.status_error": "Збій",
        "status_error": "Збій",
        "header.default_address": "Адреса",
        "default_address": "Адреса",
        "header.manage_addresses": "Керувати адресами",
        "manage_addresses": "Керувати адресами",
        "header.refresh": "Оновити",
        "refresh": "Оновити",
        "header.settings": "Налаштування",
        "settings": "Налаштування",
        "header.theme_toggle": "Змінити тему",
        "theme_toggle": "Змінити тему",
        "header.lang_switch": "Змінити мову",
        "lang_switch": "Змінити мову",
        "header.notifications": "Сповіщення",
        "notifications": "Сповіщення",
        "header.menu": "Меню",
        "menu": "Меню",
        "header.logout": "Вийти",
        "logout": "Вийти",
        "offline.banner": "Офлайн режим",
        "banner": "Офлайн режим",
        "offline.no_cache": "немає кешу",
        "no_cache": "немає кешу",
        "offline.just_now": "щойно оновлено",
        "just_now": "щойно оновлено",
        "offline.mins_ago": "оновлено {m} хв тому",
        "mins_ago": "оновлено {m} хв тому",
        "offline.hours_ago": "оновлено {h}г тому",
        "hours_ago": "оновлено {h}г тому",
        "offline.over_day_ago": "оновлено >24г тому",
        "over_day_ago": "оновлено >24г тому",
        "login.title": "Вхід в кабінет",
        "login.default_label_home": "Дім",
        "default_label_home": "Дім",
        "login.subtitle": "Використовуйте дані від постачальника",
        "subtitle": "Використовуйте дані від постачальника",
        "login.loading": "Завантаження",
        "loading": "Завантаження",
        "login.checking_auth": "Перевірка авторизації...",
        "checking_auth": "Перевірка авторизації...",
        "login.address_label": "Назва адреси",
        "address_label": "Назва адреси",
        "login.address_ph": "Дім, Батьки, Офіс...",
        "address_ph": "Дім, Батьки, Офіс...",
        "login.login_label": "Логін",
        "login_label": "Логін",
        "login.login_ph": "Email або номер телефону",
        "login_ph": "Email або телефон",
        "login.password_label": "Пароль",
        "password_label": "Пароль",
        "login.password_ph": "••••••••",
        "password_ph": "••••••••",
        "login.region_label": "Область",
        "region_label": "Область",
        "login.select_region_ph": "Оберіть область...",
        "select_region_ph": "Оберіть область...",
        "login.loading_regions": "Завантаження списку...",
        "loading_regions": "Завантаження списку...",
        "login.remember_me": "Запам'ятати адресу",
        "remember_me": "Запам'ятати адресу",
        "login.sign_in": "Увійти",
        "sign_in": "Увійти",
        "login.signing_in": "Вхід...",
        "signing_in": "Вхід...",
        "login.error_select_region": "Оберіть область",
        "error_select_region": "Оберіть область",
        "login.conn_error_title": "Помилка з'єднання",
        "conn_error_title": "Помилка з'єднання",
        "login.try_again": "Спробувати ще раз",
        "try_again": "Спробувати ще раз",
        "login.api_error": "Помилка API",
        "api_error": "Помилка API",
        "dashboard.queue": "Черга {q}",
        "queue": "Черга {q}",
        "dashboard.queue_word": "Черга",
        "queue_word": "Черга",
        "dashboard.power_on": "СВІТЛО Є",
        "power_on": "СВІТЛО Є",
        "dashboard.power_off": "СВІТЛА НЕМАЄ",
        "power_off": "СВІТЛА НЕМАЄ",
        "dashboard.power_loading": "ЗАВАНТАЖЕННЯ",
        "power_loading": "ЗАВАНТАЖЕННЯ",
        "dashboard.until_off": "до відключення",
        "until_off": "до відключення",
        "dashboard.until_on": "до включення",
        "until_on": "до включення",
        "dashboard.no_outages": "відключень не заплановано",
        "no_outages": "відключень не заплановано",
        "dashboard.timer_now": "Зараз!",
        "timer_now": "Зараз!",
        "dashboard.fetching": "отримання даних...",
        "fetching": "отримання даних...",
        "dashboard.days": "днів",
        "days": "днів",
        "dashboard.hours": "год",
        "hours": "год",
        "dashboard.minutes": "хв",
        "minutes": "хв",
        "dashboard.seconds": "сек",
        "seconds": "сек",
        "dashboard.official_provider": "Обленерго",
        "official_provider": "Обленерго",
        "dashboard.official_notice": "Офіційне повідомлення",
        "official_notice": "Офіційне повідомлення",
        "dashboard.official_schedule_applied": "За Вашою адресою застосовується {q} Графіку погодинних відключень!",
        "official_schedule_applied": "За Вашою адресою застосовується {q} Графіку погодинних відключень!",
        "reasons.measures_limitation": "Заходи обмеження",
        "reasons.planned": "Планові відключення",
        "reasons.emergency": "Аварійне відключення",
        "reasons.repairs": "Виконання ремонтних робіт",
        "reasons.routine_repair": "Поточний ремонт",
        "reasons.capital_repair": "Капітальний ремонт",
        "reasons.tech_maintenance": "Технічне обслуговування",
        "reasons.grid_works": "Роботи в мережах",
        "reasons.damage_elimination": "Усунення пошкоджень",
        "reasons.accident_liquidation": "Ліквідація аварії",
        "reasons.urgent_recovery": "Невідкладні аварійно-відновлювальні роботи",
        "reasons.gav": "Графік аварійних відключень (ГАВ)",
        "reasons.sgav": "Спеціальний графік аварійних відключень (СГАВ)",
        "reasons.gop": "Графік обмеження потужності (ГОП)",
        "reasons.goe": "Графік обмеження споживання електричної енергії (ГОЕ)",
        "reasons.gpv": "Стабілізаційні відключення (ГПВ)",
        "dashboard.last_updated": "Оновлено:",
        "last_updated": "Оновлено:",
        "dashboard.disconnection_warning_title": "Попередження обленерго",
        "disconnection_warning_title": "Попередження обленерго",
        "dashboard.account_number_badge": "О/р № {num}",
        "account_number_badge": "О/р № {num}",
        "dashboard.queue_select_title": "Вибір черги",
        "queue_select_title": "Вибір черги",
        "dashboard.custom_badge": "Інша черга",
        "custom_badge": "Інша черга",
        "dashboard.my_queue_default": "Моя черга",
        "my_queue_default": "Моя черга",
        "dashboard.viewing_custom_queue": "Перегляд черги {q}",
        "viewing_custom_queue": "Перегляд черги {q}",
        "dashboard.no_outages_for_queue": "Для черги {q} відключень не заплановано 🎉",
        "no_outages_for_queue": "Для черги {q} відключень не заплановано 🎉",
        "dashboard.reset_to_my_queue": "Скинути до моєї черги",
        "reset_to_my_queue": "Скинути до моєї черги",
        "schedule.today": "Сьогодні",
        "today": "Сьогодні",
        "schedule.tomorrow": "Завтра",
        "tomorrow": "Завтра",
        "schedule.clear_title": "Графік чистий",
        "clear_title": "Графік чистий",
        "schedule.clear_desc": "Відключень не заплановано",
        "clear_desc": "Відключень не заплановано",
        "schedule.no_outages_free": "Відключень не заплановано 🎉",
        "no_outages_free": "Відключень не заплановано 🎉",
        "schedule.gpv_reason": "Стабілізаційні відключення (ГПВ)",
        "gpv_reason": "Стабілізаційні відключення (ГПВ)",
        "schedule.emergency_reason": "Аварійне відключення",
        "emergency_reason": "Аварійне відключення",
        "schedule.until_restoration": "до відновлення",
        "until_restoration": "до відновлення",
        "schedule.maintenance_reason": "Обмеження / Ремонт",
        "maintenance_reason": "Обмеження / Ремонт",
        "schedule.scheduled_outage": "Заплановане відключення",
        "scheduled_outage": "Заплановане відключення",
        "schedule.now_badge": "● Зараз",
        "now_badge": "● Зараз",
        "accounts.title": "Мої адреси",
        "accounts.desc": "Керуйте збереженими адресами",
        "desc": "Демонстраційна версія додатку ЕнергоМонітор",
        "accounts.add_btn": "Додати адресу",
        "add_btn": "Додати адресу",
        "accounts.new_title": "Нова адреса",
        "new_title": "Нова адреса",
        "accounts.address_name": "Назва адреси",
        "address_name": "Назва адреси",
        "accounts.address_ph": "Дім, Батьки, Офіс...",
        "accounts.login_label": "Логін",
        "accounts.login_ph": "Email або телефон",
        "accounts.password_label": "Пароль",
        "accounts.region_label": "Область",
        "accounts.cancel": "Скасувати",
        "cancel": "Скасувати",
        "accounts.add": "Додати",
        "add": "Додати",
        "accounts.close": "Закрити",
        "close": "Закрити",
        "accounts.active": "Активна",
        "active": "Активна",
        "accounts.switch": "Перемкнути",
        "switch": "Перемкнути",
        "accounts.delete": "Видалити",
        "delete": "Видалити",
        "accounts.empty": "Немає збережених адрес",
        "empty": "Немає збережених адрес",
        "accounts.confirm_delete": "Видалити адресу \"{label}\"?\n\nЦю дію неможливо скасувати.",
        "confirm_delete": "Видалити адресу \"{label}\"?\n\nЦю дію неможливо скасувати.",
        "settings.title": "Налаштування",
        "settings.desc": "Налаштуйте під себе",
        "settings.tab_general": "Загальне",
        "tab_general": "Загальне",
        "settings.tab_api": "API",
        "tab_api": "API",
        "settings.language": "Мова інтерфейсу",
        "language": "Мова інтерфейсу",
        "settings.lang_auto": "Автовизначення",
        "lang_auto": "Автовизначення",
        "settings.refresh_interval": "Інтервал оновлення",
        "refresh_interval": "Інтервал оновлення",
        "settings.interval_manual": "🖐️ Тільки вручну",
        "interval_manual": "🖐️ Тільки вручну",
        "settings.interval_1min": "⚡ Кожну хвилину",
        "interval_1min": "⚡ Кожну хвилину",
        "settings.interval_5min": "✅ Кожні 5 хвилин",
        "interval_5min": "✅ Кожні 5 хвилин",
        "settings.interval_15min": "🕐 Кожні 15 хвилин",
        "interval_15min": "🕐 Кожні 15 хвилин",
        "settings.interval_30min": "🕑 Кожні 30 хвилин",
        "interval_30min": "🕑 Кожні 30 хвилин",
        "settings.interval_1hour": "🕐 Кожну годину",
        "interval_1hour": "🕐 Кожну годину",
        "settings.request_usage": "Витрата запитів",
        "request_usage": "Витрата запитів",
        "settings.daily_limit": "ліміт: 100,000/день",
        "daily_limit": "ліміт: 100,000/день",
        "settings.reqs_per_day": "~{n} запитів/день",
        "reqs_per_day": "~{n} запитів/день",
        "settings.zero_reqs": "0 запитів/день",
        "zero_reqs": "0 запитів/день",
        "settings.api_desc": "Використовуйте власний Cloudflare Worker для безпеки та стабільності.",
        "api_desc": "Використовуйте власний Cloudflare Worker для безпеки та стабільності.",
        "settings.api_official": "Офіційний сервер (За замовчуванням)",
        "api_official": "Офіційний сервер (За замовчуванням)",
        "settings.api_official_desc": "Спільний сервер з обмеженнями",
        "api_official_desc": "Спільний сервер з обмеженнями",
        "settings.api_online_badge": "Онлайн",
        "api_online_badge": "Онлайн",
        "settings.api_custom": "Власний Cloudflare Worker",
        "api_custom": "Власний Cloudflare Worker",
        "settings.api_custom_desc": "Ваш особистий приватний бекенд",
        "api_custom_desc": "Ваш особистий приватний бекенд",
        "settings.api_guide_title": "Як створити свій Worker?",
        "api_guide_title": "Як створити свій Worker?",
        "settings.api_guide_step1": "Увійдіть на <a href=\"https://dash.cloudflare.com\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">Cloudflare</a>.",
        "api_guide_step1": "Увійдіть на <a href=\"https://dash.cloudflare.com\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">Cloudflare</a>.",
        "settings.api_guide_step2": "Створіть Worker у розділі <b>Workers & Pages</b>.",
        "api_guide_step2": "Створіть Worker у розділі <b>Workers & Pages</b>.",
        "settings.api_guide_step3": "Скопіюйте <a href=\"https://github.com/kqlio67/energymonitor\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">код з GitHub</a> та вставте його туди.",
        "api_guide_step3": "Скопіюйте <a href=\"https://github.com/kqlio67/energymonitor\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">код з GitHub</a> та вставте його туди.",
        "settings.api_guide_step4": "Вставте посилання на ваш Worker нижче:",
        "api_guide_step4": "Вставте посилання на ваш Worker нижче:",
        "settings.worker_url_label": "URL вашого воркера",
        "worker_url_label": "URL вашого воркера",
        "settings.test_connection": "Перевірити з'єднання",
        "test_connection": "Перевірити з'єднання",
        "settings.testing": "Перевірка...",
        "testing": "Перевірка...",
        "settings.configured": "Налаштовано",
        "configured": "Налаштовано",
        "settings.setup_required": "Потрібна конфігурація",
        "setup_required": "Потрібна конфігурація",
        "settings.timeout": "Таймаут",
        "timeout": "Таймаут",
        "settings.no_conn": "Немає з'єднання",
        "no_conn": "Немає з'єднання",
        "settings.enter_url": "Введіть URL",
        "enter_url": "Введіть URL",
        "settings.invalid_url": "Невірний формат URL",
        "invalid_url": "Невірний формат URL",
        "settings.cancel": "Скасувати",
        "settings.save": "Зберегти",
        "save": "Зберегти",
        "settings.saved": "Збережено",
        "saved": "Збережено",
        "pwa.install_title": "Встановити додаток",
        "install_title": "Встановити додаток",
        "pwa.install_badge": "Встановити додаток",
        "install_badge": "Встановити додаток",
        "pwa.install_sub": "Швидкий доступ до графіків",
        "install_sub": "Швидкий доступ до графіків",
        "pwa.install_desc": "Прямо з головного екрана смартфона",
        "install_desc": "Прямо з головного екрана смартфона",
        "pwa.install_btn": "Установка",
        "install_btn": "Установка",
        "pwa.skip_btn": "Пізніше",
        "skip_btn": "Пізніше",
        "pwa.app_updated": "Додаток оновлено! Перезавантажте сторінку.",
        "app_updated": "Додаток оновлено! Перезавантажте сторінку.",
        "pwa.app_installed": "Додаток встановлено! 🎉",
        "app_installed": "Додаток встановлено! 🎉",
        "pwa.browser_prompt": "Використайте меню браузера → 'Додати на головний екран'",
        "browser_prompt": "Використайте меню браузера → 'Додати на головний екран'",
        "pwa.installing": "Встановлення...",
        "installing": "Встановлення...",
        "pwa.ios_share_step": "Натисніть \"Поділитись\" → \"На Початковий екран\"",
        "ios_share_step": "Натисніть \"Поділитись\" → \"На Початковий екран\"",
        "pwa.ios_got_it": "Зрозуміло",
        "ios_got_it": "Зрозуміло",
        "notifications.conn_restored": "З'єднання відновлено",
        "conn_restored": "З'єднання відновлено",
        "notifications.conn_lost": "Відсутнє інтернет-з'єднання",
        "conn_lost": "Відсутнє інтернет-з'єднання",
        "notifications.offline_cache": "Офлайн — кеш",
        "offline_cache": "Офлайн — кеш",
        "notifications.cache_shown_error": "Помилка — показано кеш",
        "cache_shown_error": "Помилка — показано кеш",
        "notifications.relogin_notice": "Помилка авторизації. Увійдіть знову.",
        "relogin_notice": "Помилка авторизації. Увійдіть знову.",
        "notifications.login_success": "Вхід успішний!",
        "login_success": "Вхід успішний!",
        "notifications.logged_out": "Вихід виконано",
        "logged_out": "Вихід виконано",
        "notifications.address_added": "\"{label}\" додано",
        "address_added": "\"{label}\" додано",
        "notifications.address_switched": "Перемкнуто: {label}",
        "address_switched": "Перемкнуто: {label}",
        "notifications.address_deleted": "\"{label}\" видалено",
        "address_deleted": "\"{label}\" видалено",
        "notifications.too_many_requests": "Забагато запитів. Зачекайте {sec} сек.",
        "too_many_requests": "Забагато запитів. Зачекайте {sec} сек.",
        "demo.badge": "ДЕМО РЕЖИМ",
        "badge": "ДЕМО РЕЖИМ",
        "demo.title": "EnergoMonitor | ДЕМО РЕЖИМ",
        "demo.desc": "Демонстраційна версія додатку ЕнергоМонітор",
        "demo.warning": "⚠️ Це ДЕМО-РЕЖИМ. Дані згенеровано для демонстрації інтерфейсу. Підключення до серверів обленерго відсутнє.",
        "warning": "⚠️ Це ДЕМО-РЕЖИМ. Дані згенеровано для демонстрації інтерфейсу. Підключення до серверів обленерго відсутнє.",
        "demo.region": "✨ Демонстраційна область",
        "region": "✨ Демонстраційна область",
        "demo.login_btn": "Увійти в Демо",
        "login_btn": "Увійти в Демо",
        "demo.login_title": "Демонстрація",
        "login_title": "Вхід в кабінет",
        "demo.login_subtitle": "Натисніть «Увійти» щоб побачити інтерфейс",
        "login_subtitle": "Натисніть «Увійти» щоб побачити інтерфейс",
        "demo.info_box": "Це демо-версія. Реального підключення до обленерго немає. Всі дані згенеровані для показу можливостей додатку.",
        "info_box": "Це демо-версія. Реального підключення до обленерго немає. Всі дані згенеровані для показу можливостей додатку.",
        "demo.auto_btn": "Авто",
        "auto_btn": "Авто",
        "demo.on_btn": "Світло є",
        "on_btn": "Світло є",
        "demo.off_btn": "Немає світла",
        "off_btn": "Немає світла",
        "demo.none_btn": "Без відключень",
        "none_btn": "Без відключень",
        "common.fill_all_fields": "Заповніть усі поля",
        "fill_all_fields": "Заповніть усі поля",
        "common.no_connection": "Не вдалось з'єднатись",
        "no_connection": "Не вдалось з'єднатись",
        "common.api_error": "Помилка API",
        "common.server_no_token": "Сервер не повернув токен",
        "server_no_token": "Сервер не повернув токен",
        "demo_title": "EnergoMonitor | ДЕМО РЕЖИМ",
        "demo_badge": "ДЕМО РЕЖИМ",
        "demo_auto_btn": "Авто",
        "demo_on_btn": "Світло є",
        "demo_off_btn": "Немає світла",
        "demo_none_btn": "Без відключень",
        "demo_login_title": "Демонстрація",
        "demo_login_subtitle": "Натисніть «Увійти» щоб побачити інтерфейс",
        "demo_region": "✨ Демонстраційна область",
        "login_demo_btn": "Увійти в Демо",
        "demo_warning": "⚠️ Це ДЕМО-РЕЖИМ. Дані згенеровано для демонстрації інтерфейсу. Підключення до серверів обленерго відсутнє.",
        "cabinet_login": "Вхід в кабінет",
        "remember_address": "Запам'ятати адресу",
        "address_name_label": "Назва адреси",
        "my_addresses": "Мої адреси",
        "add_address": "Додати адресу",
        "manage_addresses_desc": "Керуйте збереженими адресами",
        "settings_desc": "Налаштуйте під себе",
        "offline_mode": "Офлайн режим",
        "no_saved_addresses": "Немає збережених адрес",
        "select_region_error": "Оберіть область",
        "schedule_clear": "Графік чистий",
        "no_outages_planned": "Відключень не заплановано",
        "pwa_updated": "Додаток оновлено! Перезавантажте сторінку.",
        "pwa_installed": "Додаток встановлено! 🎉",
        "pwa_browser_prompt": "Використайте меню браузера → 'Додати на головний екран'",
        "pwa_installing": "Встановлення..."
},
        ru: {
        "page_title": "EnergoMonitor",
        "regions.vn": "Винницкая область",
        "vn": "Винницкая область",
        "regions.kv": "Киевская область",
        "kv": "Киевская область",
        "regions.sm": "Сумская область",
        "sm": "Сумская область",
        "regions.cn": "Черниговская область",
        "cn": "Черниговская область",
        "regions.dp": "Днепропетровская область",
        "dp": "Днепропетровская область",
        "regions.lg": "Луганская область",
        "lg": "Луганская область",
        "regions.ek": "Общий (EK)",
        "ek": "Общий (EK)",
        "meta.title": "EnergoMonitor | Мониторинг отключений света",
        "title": "EnergoMonitor | ДЕМО РЕЖИМ",
        "meta.description": "Мониторинг отключений электроэнергии в реальном времени для Украины",
        "description": "Мониторинг отключений электроэнергии в реальном времени для Украины",
        "header.app_title": "ЭнергоМонитор",
        "app_title": "ЭнергоМонитор",
        "header.status_waiting": "Ожидание",
        "status_waiting": "Ожидание",
        "header.status_online": "Онлайн",
        "status_online": "Онлайн",
        "header.status_updating": "Обновление",
        "status_updating": "Обновление",
        "header.status_cache": "Кэш",
        "status_cache": "Кэш",
        "header.status_error": "Сбой",
        "status_error": "Сбой",
        "header.default_address": "Адрес",
        "default_address": "Адрес",
        "header.manage_addresses": "Управлять адресами",
        "manage_addresses": "Управлять адресами",
        "header.refresh": "Обновить",
        "refresh": "Обновить",
        "header.settings": "Настройки",
        "settings": "Настройки",
        "header.theme_toggle": "Сменить тему",
        "theme_toggle": "Сменить тему",
        "header.lang_switch": "Сменить язык",
        "lang_switch": "Сменить язык",
        "header.notifications": "Уведомления",
        "notifications": "Уведомления",
        "header.menu": "Меню",
        "menu": "Меню",
        "header.logout": "Выйти",
        "logout": "Выйти",
        "offline.banner": "Офлайн режим",
        "banner": "Офлайн режим",
        "offline.no_cache": "нет кэша",
        "no_cache": "нет кэша",
        "offline.just_now": "только что обновлено",
        "just_now": "только что обновлено",
        "offline.mins_ago": "обновлено {m} мин назад",
        "mins_ago": "обновлено {m} мин назад",
        "offline.hours_ago": "обновлено {h}ч назад",
        "hours_ago": "обновлено {h}ч назад",
        "offline.over_day_ago": "обновлено >24ч назад",
        "over_day_ago": "обновлено >24ч назад",
        "login.title": "Вход в кабинет",
        "login.default_label_home": "Дом",
        "default_label_home": "Дом",
        "login.subtitle": "Используйте данные поставщика электроэнергии",
        "subtitle": "Используйте данные поставщика электроэнергии",
        "login.loading": "Загрузка",
        "loading": "Загрузка",
        "login.checking_auth": "Проверка авторизации...",
        "checking_auth": "Проверка авторизации...",
        "login.address_label": "Название адреса",
        "address_label": "Название адреса",
        "login.address_ph": "Дом, Родители, Офис...",
        "address_ph": "Дом, Родители, Офис...",
        "login.login_label": "Логин",
        "login_label": "Логин",
        "login.login_ph": "Email или номер телефона",
        "login_ph": "Email или телефон",
        "login.password_label": "Пароль",
        "password_label": "Пароль",
        "login.password_ph": "••••••••",
        "password_ph": "••••••••",
        "login.region_label": "Область",
        "region_label": "Область",
        "login.select_region_ph": "Выберите область...",
        "select_region_ph": "Выберите область...",
        "login.loading_regions": "Загрузка списка...",
        "loading_regions": "Загрузка списка...",
        "login.remember_me": "Запомнить адрес",
        "remember_me": "Запомнить адрес",
        "login.sign_in": "Войти",
        "sign_in": "Войти",
        "login.signing_in": "Вход...",
        "signing_in": "Вход...",
        "login.error_select_region": "Выберите область",
        "error_select_region": "Выберите область",
        "login.conn_error_title": "Ошибка соединения",
        "conn_error_title": "Ошибка соединения",
        "login.try_again": "Попробовать снова",
        "try_again": "Попробовать снова",
        "login.api_error": "Ошибка API",
        "api_error": "Ошибка API",
        "dashboard.queue": "Очередь {q}",
        "queue": "Очередь {q}",
        "dashboard.queue_word": "Очередь",
        "queue_word": "Очередь",
        "dashboard.power_on": "СВЕТ ЕСТЬ",
        "power_on": "СВЕТ ЕСТЬ",
        "dashboard.power_off": "СВЕТА НЕТ",
        "power_off": "СВЕТА НЕТ",
        "dashboard.power_loading": "ЗАГРУЗКА",
        "power_loading": "ЗАГРУЗКА",
        "dashboard.until_off": "до отключения",
        "until_off": "до отключения",
        "dashboard.until_on": "до включения",
        "until_on": "до включения",
        "dashboard.no_outages": "отключений не запланировано",
        "no_outages": "отключений не запланировано",
        "dashboard.timer_now": "Сейчас!",
        "timer_now": "Сейчас!",
        "dashboard.fetching": "получение данных...",
        "fetching": "получение данных...",
        "dashboard.days": "дней",
        "days": "дней",
        "dashboard.hours": "ч",
        "hours": "ч",
        "dashboard.minutes": "мин",
        "minutes": "мин",
        "dashboard.seconds": "сек",
        "seconds": "сек",
        "dashboard.official_provider": "Облэнерго",
        "official_provider": "Облэнерго",
        "dashboard.official_notice": "Официальное сообщение",
        "official_notice": "Официальное сообщение",
        "dashboard.official_schedule_applied": "По Вашему адресу применяется {q} Графика почасовых отключений!",
        "official_schedule_applied": "По Вашему адресу применяется {q} Графика почасовых отключений!",
        "reasons.measures_limitation": "Меры ограничения",
        "reasons.planned": "Плановые отключения",
        "reasons.emergency": "Аварийное отключение",
        "reasons.repairs": "Выполнение ремонтных работ",
        "reasons.routine_repair": "Текущий ремонт",
        "reasons.capital_repair": "Капитальный ремонт",
        "reasons.tech_maintenance": "Техническое обслуживание",
        "reasons.grid_works": "Работы в сетях",
        "reasons.damage_elimination": "Устранение повреждений",
        "reasons.accident_liquidation": "Ликвидация аварии",
        "reasons.urgent_recovery": "Неотложные восстановительные работы",
        "reasons.gav": "График аварийных отключений (ГАВ)",
        "reasons.sgav": "Специальный график аварийных отключений (СГАВ)",
        "reasons.gop": "График ограничения мощности (ГОП)",
        "reasons.goe": "График ограничения потребления электрической энергии (ГОЭ)",
        "reasons.gpv": "Стабилизационные отключения (ГПО)",
        "dashboard.last_updated": "Обновлено:",
        "last_updated": "Обновлено:",
        "dashboard.disconnection_warning_title": "Предупреждение облэнерго",
        "disconnection_warning_title": "Предупреждение облэнерго",
        "dashboard.account_number_badge": "Л/с № {num}",
        "account_number_badge": "Л/с № {num}",
        "dashboard.queue_select_title": "Выбор очереди",
        "queue_select_title": "Выбор очереди",
        "dashboard.custom_badge": "Другая очередь",
        "custom_badge": "Другая очередь",
        "dashboard.my_queue_default": "Моя очередь",
        "my_queue_default": "Моя очередь",
        "dashboard.viewing_custom_queue": "Просмотр очереди {q}",
        "viewing_custom_queue": "Просмотр очереди {q}",
        "dashboard.no_outages_for_queue": "Для очереди {q} отключений не запланировано 🎉",
        "no_outages_for_queue": "Для очереди {q} отключений не запланировано 🎉",
        "dashboard.reset_to_my_queue": "Сбросить на мою очередь",
        "reset_to_my_queue": "Сбросить на мою очередь",
        "schedule.today": "Сегодня",
        "today": "Сегодня",
        "schedule.tomorrow": "Завтра",
        "tomorrow": "Завтра",
        "schedule.clear_title": "График чист",
        "clear_title": "График чист",
        "schedule.clear_desc": "Отключений не запланировано",
        "clear_desc": "Отключений не запланировано",
        "schedule.no_outages_free": "Отключений не запланировано 🎉",
        "no_outages_free": "Отключений не запланировано 🎉",
        "schedule.gpv_reason": "Стабилизационные отключения (ГПО)",
        "gpv_reason": "Стабилизационные отключения (ГПО)",
        "schedule.emergency_reason": "Аварийное отключение",
        "emergency_reason": "Аварийное отключение",
        "schedule.until_restoration": "до восстановления",
        "until_restoration": "до восстановления",
        "schedule.maintenance_reason": "Ограничение / Ремонт",
        "maintenance_reason": "Ограничение / Ремонт",
        "schedule.scheduled_outage": "Запланированное отключение",
        "scheduled_outage": "Запланированное отключение",
        "schedule.now_badge": "● Сейчас",
        "now_badge": "● Сейчас",
        "accounts.title": "Мои адреса",
        "accounts.desc": "Управление сохраненными адресами",
        "desc": "Демонстрационная версия приложения ЭнергоМонитор",
        "accounts.add_btn": "Добавить адрес",
        "add_btn": "Добавить адрес",
        "accounts.new_title": "Новый адрес",
        "new_title": "Новый адрес",
        "accounts.address_name": "Название адреса",
        "address_name": "Название адреса",
        "accounts.address_ph": "Дом, Родители, Офис...",
        "accounts.login_label": "Логин",
        "accounts.login_ph": "Email или телефон",
        "accounts.password_label": "Пароль",
        "accounts.region_label": "Область",
        "accounts.cancel": "Отмена",
        "cancel": "Отмена",
        "accounts.add": "Добавить",
        "add": "Добавить",
        "accounts.close": "Закрыть",
        "close": "Закрыть",
        "accounts.active": "Активна",
        "active": "Активна",
        "accounts.switch": "Переключить",
        "switch": "Переключить",
        "accounts.delete": "Удалить",
        "delete": "Удалить",
        "accounts.empty": "Нет сохраненных адресов",
        "empty": "Нет сохраненных адресов",
        "accounts.confirm_delete": "Удалить адрес \"{label}\"?\n\nЭто действие нельзя отменить.",
        "confirm_delete": "Удалить адрес \"{label}\"?\n\nЭто действие нельзя отменить.",
        "settings.title": "Настройки",
        "settings.desc": "Настройте под себя",
        "settings.tab_general": "Общее",
        "tab_general": "Общее",
        "settings.tab_api": "API",
        "tab_api": "API",
        "settings.language": "Язык интерфейса",
        "language": "Язык интерфейса",
        "settings.lang_auto": "Автоопределение",
        "lang_auto": "Автоопределение",
        "settings.refresh_interval": "Интервал обновления",
        "refresh_interval": "Интервал обновления",
        "settings.interval_manual": "🖐️ Только вручную",
        "interval_manual": "🖐️ Только вручную",
        "settings.interval_1min": "⚡ Каждую минуту",
        "interval_1min": "⚡ Каждую минуту",
        "settings.interval_5min": "✅ Каждые 5 минут",
        "interval_5min": "✅ Каждые 5 минут",
        "settings.interval_15min": "🕐 Каждые 15 минут",
        "interval_15min": "🕐 Каждые 15 минут",
        "settings.interval_30min": "🕑 Каждые 30 минут",
        "interval_30min": "🕑 Каждые 30 минут",
        "settings.interval_1hour": "🕐 Каждый час",
        "interval_1hour": "🕐 Каждый час",
        "settings.request_usage": "Расход запросов",
        "request_usage": "Расход запросов",
        "settings.daily_limit": "лимит: 100,000/день",
        "daily_limit": "лимит: 100,000/день",
        "settings.reqs_per_day": "~{n} запросов/день",
        "reqs_per_day": "~{n} запросов/день",
        "settings.zero_reqs": "0 запросов/день",
        "zero_reqs": "0 запросов/день",
        "settings.api_desc": "Используйте собственный Cloudflare Worker для безопасности и стабильности.",
        "api_desc": "Используйте собственный Cloudflare Worker для безопасности и стабильности.",
        "settings.api_official": "Официальный сервер (По умолчанию)",
        "api_official": "Официальный сервер (По умолчанию)",
        "settings.api_official_desc": "Общий сервер с ограничениями",
        "api_official_desc": "Общий сервер с ограничениями",
        "settings.api_online_badge": "Онлайн",
        "api_online_badge": "Онлайн",
        "settings.api_custom": "Собственный Cloudflare Worker",
        "api_custom": "Собственный Cloudflare Worker",
        "settings.api_custom_desc": "Ваш личный приватный бэкенд",
        "api_custom_desc": "Ваш личный приватный бэкенд",
        "settings.api_guide_title": "Как создать свой Worker?",
        "api_guide_title": "Как создать свой Worker?",
        "settings.api_guide_step1": "Войдите в <a href=\"https://dash.cloudflare.com\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">Cloudflare</a>.",
        "api_guide_step1": "Войдите в <a href=\"https://dash.cloudflare.com\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">Cloudflare</a>.",
        "settings.api_guide_step2": "Создайте Worker в разделе <b>Workers & Pages</b>.",
        "api_guide_step2": "Создайте Worker в разделе <b>Workers & Pages</b>.",
        "settings.api_guide_step3": "Скопируйте <a href=\"https://github.com/kqlio67/energymonitor\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">код с GitHub</a> и вставьте его туда.",
        "api_guide_step3": "Скопируйте <a href=\"https://github.com/kqlio67/energymonitor\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline decoration-blue-400/50 hover:text-blue-600 dark:hover:text-blue-300 font-medium\">код с GitHub</a> и вставьте его туда.",
        "settings.api_guide_step4": "Вставьте ссылку на ваш Worker ниже:",
        "api_guide_step4": "Вставьте ссылку на ваш Worker ниже:",
        "settings.worker_url_label": "URL вашего воркера",
        "worker_url_label": "URL вашего воркера",
        "settings.test_connection": "Проверить соединение",
        "test_connection": "Проверить соединение",
        "settings.testing": "Проверка...",
        "testing": "Проверка...",
        "settings.configured": "Настроено",
        "configured": "Настроено",
        "settings.setup_required": "Требуется настройка",
        "setup_required": "Требуется настройка",
        "settings.timeout": "Таймаут",
        "timeout": "Таймаут",
        "settings.no_conn": "Нет соединения",
        "no_conn": "Нет соединения",
        "settings.enter_url": "Введите URL",
        "enter_url": "Введите URL",
        "settings.invalid_url": "Неверный формат URL",
        "invalid_url": "Неверный формат URL",
        "settings.cancel": "Отмена",
        "settings.save": "Сохранить",
        "save": "Сохранить",
        "settings.saved": "Сохранено",
        "saved": "Сохранено",
        "pwa.install_title": "Установить приложение",
        "install_title": "Установить приложение",
        "pwa.install_badge": "Установить приложение",
        "install_badge": "Установить приложение",
        "pwa.install_sub": "Быстрый доступ к графикам",
        "install_sub": "Быстрый доступ к графикам",
        "pwa.install_desc": "Прямо с главного экрана смартфона",
        "install_desc": "Прямо с главного экрана смартфона",
        "pwa.install_btn": "Установка",
        "install_btn": "Установка",
        "pwa.skip_btn": "Позже",
        "skip_btn": "Позже",
        "pwa.app_updated": "Приложение обновлено! Перезагрузите страницу.",
        "app_updated": "Приложение обновлено! Перезагрузите страницу.",
        "pwa.app_installed": "Приложение установлено! 🎉",
        "app_installed": "Приложение установлено! 🎉",
        "pwa.browser_prompt": "Используйте меню браузера → 'Добавить на главный экран'",
        "browser_prompt": "Используйте меню браузера → 'Добавить на главный экран'",
        "pwa.installing": "Установка...",
        "installing": "Установка...",
        "pwa.ios_share_step": "Нажмите \"Поделиться\" → \"На экран Домой\"",
        "ios_share_step": "Нажмите \"Поделиться\" → \"На экран Домой\"",
        "pwa.ios_got_it": "Понятно",
        "ios_got_it": "Понятно",
        "notifications.conn_restored": "Соединение восстановлено",
        "conn_restored": "Соединение восстановлено",
        "notifications.conn_lost": "Отсутствует интернет-соединение",
        "conn_lost": "Отсутствует интернет-соединение",
        "notifications.offline_cache": "Офлайн — кэш",
        "offline_cache": "Офлайн — кэш",
        "notifications.cache_shown_error": "Ошибка — показан кэш",
        "cache_shown_error": "Ошибка — показан кэш",
        "notifications.relogin_notice": "Ошибка авторизации. Войдите снова.",
        "relogin_notice": "Ошибка авторизации. Войдите снова.",
        "notifications.login_success": "Вход выполнен успешно!",
        "login_success": "Вход выполнен успешно!",
        "notifications.logged_out": "Выход выполнен",
        "logged_out": "Выход выполнен",
        "notifications.address_added": "\"{label}\" добавлен",
        "address_added": "\"{label}\" добавлен",
        "notifications.address_switched": "Переключено: {label}",
        "address_switched": "Переключено: {label}",
        "notifications.address_deleted": "\"{label}\" удален",
        "address_deleted": "\"{label}\" удален",
        "notifications.too_many_requests": "Слишком много запросов. Подождите {sec} сек.",
        "too_many_requests": "Слишком много запросов. Подождите {sec} сек.",
        "demo.badge": "ДЕМО РЕЖИМ",
        "badge": "ДЕМО РЕЖИМ",
        "demo.title": "EnergoMonitor | ДЕМО РЕЖИМ",
        "demo.desc": "Демонстрационная версия приложения ЭнергоМонитор",
        "demo.warning": "⚠️ Это ДЕМО-РЕЖИМ. Данные смоделированы для демонстрации интерфейса. Подключение к серверам облэнерго отсутствует.",
        "warning": "⚠️ Это ДЕМО-РЕЖИМ. Данные смоделированы для демонстрации интерфейса. Подключение к серверам облэнерго отсутствует.",
        "demo.region": "✨ Демонстрационная область",
        "region": "✨ Демонстрационная область",
        "demo.login_btn": "Войти в Демо",
        "login_btn": "Войти в Демо",
        "demo.login_title": "Демонстрация",
        "login_title": "Вход в кабинет",
        "demo.login_subtitle": "Нажмите «Войти» чтобы увидеть интерфейс",
        "login_subtitle": "Нажмите «Войти» чтобы увидеть интерфейс",
        "demo.info_box": "Это демо-версия. Реального подключения к облэнерго нет. Все данные смоделированы для показа возможностей приложения.",
        "info_box": "Это демо-версия. Реального подключения к облэнерго нет. Все данные смоделированы для показа возможностей приложения.",
        "demo.auto_btn": "Авто",
        "auto_btn": "Авто",
        "demo.on_btn": "Свет есть",
        "on_btn": "Свет есть",
        "demo.off_btn": "Нет света",
        "off_btn": "Нет света",
        "demo.none_btn": "Без отключений",
        "none_btn": "Без отключений",
        "common.fill_all_fields": "Заполните все поля",
        "fill_all_fields": "Заполните все поля",
        "common.no_connection": "Не удалось подключиться",
        "no_connection": "Не удалось подключиться",
        "common.api_error": "Ошибка API",
        "common.server_no_token": "Сервер не вернул токен",
        "server_no_token": "Сервер не вернул токен",
        "demo_title": "EnergoMonitor | ДЕМО РЕЖИМ",
        "demo_badge": "ДЕМО РЕЖИМ",
        "demo_auto_btn": "Авто",
        "demo_on_btn": "Свет есть",
        "demo_off_btn": "Нет света",
        "demo_none_btn": "Без отключений",
        "demo_login_title": "Демонстрация",
        "demo_login_subtitle": "Нажмите «Войти» чтобы увидеть интерфейс",
        "demo_region": "✨ Демонстрационная область",
        "login_demo_btn": "Войти в Демо",
        "demo_warning": "⚠️ Это ДЕМО-РЕЖИМ. Данные смоделированы для демонстрации интерфейса. Подключение к серверам облэнерго отсутствует.",
        "cabinet_login": "Вход в кабинет",
        "remember_address": "Запомнить адрес",
        "address_name_label": "Название адреса",
        "my_addresses": "Мои адреса",
        "add_address": "Добавить адрес",
        "manage_addresses_desc": "Управление сохраненными адресами",
        "settings_desc": "Настройте под себя",
        "offline_mode": "Офлайн режим",
        "no_saved_addresses": "Нет сохраненных адресов",
        "select_region_error": "Выберите область",
        "schedule_clear": "График чист",
        "no_outages_planned": "Отключений не запланировано",
        "pwa_updated": "Приложение обновлено! Перезагрузите страницу.",
        "pwa_installed": "Приложение установлено! 🎉",
        "pwa_browser_prompt": "Используйте меню браузера → 'Добавить на главный экран'",
        "pwa_installing": "Установка..."
}
    };

    function detectLanguage() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved && SUPPORTED_LANGS.includes(saved)) {
                return saved;
            }
        } catch {}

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
        try {
            return localStorage.getItem(STORAGE_KEY) || 'auto';
        } catch {
            return 'auto';
        }
    }

    function setLang(lang) {
        if (lang === 'auto') {
            try { localStorage.removeItem(STORAGE_KEY); } catch {}
            currentLang = detectLanguage();
        } else if (SUPPORTED_LANGS.includes(lang)) {
            try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
            currentLang = lang;
        } else {
            return;
        }

        document.documentElement.lang = currentLang;
        applyTranslations();

        window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: currentLang } }));
    }

    function t(key, params = {}) {
        if (!key) return '';
        const langDict = DICTIONARY[currentLang] || DICTIONARY[DEFAULT_LANG];
        let text = langDict[key];

        // Fallback to English dictionary if key is missing in active language
        if (text === undefined) {
            text = DICTIONARY[DEFAULT_LANG][key];
        }

        // If still undefined and contains dots, attempt sub-key lookup
        if (text === undefined && key.includes('.')) {
            const lastPart = key.split('.').pop();
            text = langDict[lastPart] || DICTIONARY[DEFAULT_LANG][lastPart];
        }

        if (text === undefined) {
            text = key;
        }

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

        if (check.getTime() === today.getTime()) return t('schedule.today');
        if (check.getTime() === tomorrow.getTime()) return t('schedule.tomorrow');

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

    function calculateDuration(startStr, endStr) {
        if (!startStr || !endStr) return null;
        const sm = startStr.match(/(\d{1,2}):(\d{2})/);
        const em = endStr.match(/(\d{1,2}):(\d{2})/);
        if (!sm || !em) return null;
        let sMin = parseInt(sm[1], 10) * 60 + parseInt(sm[2], 10);
        let eMin = parseInt(em[1], 10) * 60 + parseInt(em[2], 10);
        if (eMin <= sMin) eMin += 24 * 60;
        const diff = eMin - sMin;
        if (diff <= 0) return null;
        const h = Math.floor(diff / 60);
        const m = diff % 60;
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

    const MONTH_NAMES_MAP = {
        'січня': '01', 'січень': '01', 'лютого': '02', 'лютий': '02',
        'березня': '03', 'березень': '03', 'квітня': '04', 'квітень': '04',
        'травня': '05', 'травень': '05', 'червня': '06', 'червень': '06',
        'липня': '07', 'липень': '07', 'серпня': '08', 'серпень': '08',
        'вересня': '09', 'вересень': '09', 'жовтня': '10', 'жовтень': '10',
        'листопада': '11', 'листопад': '11', 'грудня': '12', 'грудень': '12',
        'января': '01', 'январь': '01', 'февраля': '02', 'февраль': '02',
        'марта': '03', 'март': '03', 'апреля': '04', 'апрель': '04',
        'мая': '05', 'май': '05', 'июня': '06', 'июнь': '06',
        'июля': '07', 'июль': '07', 'августа': '08', 'август': '08',
        'сентября': '09', 'сентябрь': '09', 'октября': '10', 'октябрь': '10',
        'ноября': '11', 'ноябрь': '11', 'декабря': '12', 'декабрь': '12',
        'january': '01', 'jan': '01', 'february': '02', 'feb': '02',
        'march': '03', 'mar': '03', 'april': '04', 'apr': '04',
        'may': '05', 'june': '06', 'jun': '06', 'july': '07', 'jul': '07',
        'august': '08', 'aug': '08', 'september': '09', 'sep': '09',
        'october': '10', 'oct': '10', 'november': '11', 'nov': '11', 'december': '12', 'dec': '12'
    };

    function parseDisconnectionDate(dateStr, fallbackStr) {
        if (!dateStr || typeof dateStr !== 'string') return fallbackStr || null;
        const trimmed = dateStr.trim();
        const wordMatch = trimmed.match(/(\d{1,2})\s+([а-яa-zіїєґ]+)\s+(\d{4})/i);
        if (wordMatch) {
            const day = wordMatch[1].padStart(2, '0');
            const monthWord = wordMatch[2].toLowerCase();
            const year = wordMatch[3];
            const monthNum = MONTH_NAMES_MAP[monthWord];
            if (monthNum) return `${day}-${monthNum}-${year}`;
        }
        const dmyMatch = trimmed.match(/(\d{1,2})[-./](\d{1,2})[-./](\d{4})/);
        if (dmyMatch) return `${dmyMatch[1].padStart(2, '0')}-${dmyMatch[2].padStart(2, '0')}-${dmyMatch[3]}`;
        const ymdMatch = trimmed.match(/(\d{4})[-./](\d{1,2})[-./](\d{1,2})/);
        if (ymdMatch) return `${ymdMatch[3].padStart(2, '0')}-${ymdMatch[2].padStart(2, '0')}-${ymdMatch[1]}`;
        return fallbackStr || null;
    }

    const REASON_MAPPINGS = [
        { pattern: /заход[иа-я]*\s+обмежен/i, key: 'reasons.measures_limitation' },
        { pattern: /планов[іиа-я]*\s+відключен/i, key: 'reasons.planned' },
        { pattern: /планов[ыоа-я]*\s+отключен/i, key: 'reasons.planned' },
        { pattern: /аварійн[іиа-я]*\s+відключен/i, key: 'reasons.emergency' },
        { pattern: /аварийн[ыоа-я]*\s+отключен/i, key: 'reasons.emergency' },
        { pattern: /виконанн[яі]\s+ремонт/i, key: 'reasons.repairs' },
        { pattern: /выполнен[ие]*\s+ремонт/i, key: 'reasons.repairs' },
        { pattern: /поточн[ийі]*\s+ремонт/i, key: 'reasons.routine_repair' },
        { pattern: /текущ[ий]*\s+ремонт/i, key: 'reasons.routine_repair' },
        { pattern: /капітальн[ийі]*\s+ремонт/i, key: 'reasons.capital_repair' },
        { pattern: /капитальн[ый]*\s+ремонт/i, key: 'reasons.capital_repair' },
        { pattern: /технічн[ео]*\s+обслуговуван/i, key: 'reasons.tech_maintenance' },
        { pattern: /техническ[ое]*\s+обслуживан/i, key: 'reasons.tech_maintenance' },
        { pattern: /робот[иа-я]*\s+в\s+мереж/i, key: 'reasons.grid_works' },
        { pattern: /работ[ыа-я]*\s+в\s+сет/i, key: 'reasons.grid_works' },
        { pattern: /усуненн[яі]\s+пошкоджен/i, key: 'reasons.damage_elimination' },
        { pattern: /устранени[ея]\s+поврежден/i, key: 'reasons.damage_elimination' },
        { pattern: /ліквідаці[яі]\s+аварі/i, key: 'reasons.accident_liquidation' },
        { pattern: /ликвидаци[яи]\s+авари/i, key: 'reasons.accident_liquidation' },
        { pattern: /невідкладн[іиа-я]*\s+аварійно/i, key: 'reasons.urgent_recovery' },
        { pattern: /неотложн[ыоа-я]*\s+восстановительн/i, key: 'reasons.urgent_recovery' },
        { pattern: /\b(СГАВ|SGAW)\b|спеціальн[ийі]*\s+графік\s+аварійн/i, key: 'reasons.sgav' },
        { pattern: /\b(ГАВ|GAW)\b|графік\s+аварійн/i, key: 'reasons.gav' },
        { pattern: /\b(ГОП|GOP)\b|обмеженн[яі]\s+потужност/i, key: 'reasons.gop' },
        { pattern: /\b(ГОЕ|GOE)\b|обмеженн[яі]\s+споживан/i, key: 'reasons.goe' },
        { pattern: /\b(ГПВ|GPV)\b|погодинн[ихое]*\s+відключен|стабілізаційн/i, key: 'reasons.gpv' }
    ];

    function translateReason(rawReason) {
        if (!rawReason || typeof rawReason !== 'string') return '';
        const trimmed = rawReason.trim();
        const emojiMatch = trimmed.match(/^([\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF]|\uFE0F|\u200D|\s*🚨|\s*⚠️|\s*🔧)+\s*/);
        const prefix = emojiMatch ? emojiMatch[0] : '';
        const cleanText = emojiMatch ? trimmed.slice(emojiMatch[0].length) : trimmed;

        for (const item of REASON_MAPPINGS) {
            if (item.pattern.test(cleanText)) {
                const translated = t(item.key);
                if (translated && translated !== item.key) {
                    return prefix + translated;
                }
            }
        }
        return trimmed;
    }

    function translateOfficialMessage(msg, fallbackQueue) {
        if (!msg || typeof msg !== 'string') return '';
        const match = msg.match(/застосовується\s+(?:черга\s+)?([0-9.]+|[A-Z0-9]+)\s+(?:черга\s+)?Графік/i) ||
                      msg.match(/([0-9.]+)\s+Графіку\s+погодинних/i);
        if (match) {
            const q = match[1] || fallbackQueue || '';
            const translated = t('dashboard.official_schedule_applied', { q });
            if (translated && translated !== 'dashboard.official_schedule_applied') return translated;
        }
        return msg;
    }

    const FILIA_MAP = {
        'ВІННИЦЯОБЛЕНЕРГО': { en: 'VINNYTSIAOBLENERGO', ru: 'ВИННИЦАОБЛЭНЕРГО', uk: 'ВІННИЦЯОБЛЕНЕРГО' },
        'КИЇВОБЛЕНЕРГО': { en: 'KYIVOBLENERGO', ru: 'КИЕВОБЛЭНЕРГО', uk: 'КИЇВОБЛЕНЕРГО' },
        'КИЇВСЬКІ РЕГІОНАЛЬНІ ЕЛЕКТРОМЕРЕЖІ': { en: 'KYIV REGIONAL ELECTRIC NETWORKS', ru: 'КИЕВСКИЕ РЕГИОНАЛЬНЫЕ ЭЛЕКТРОСЕТИ', uk: 'КИЇВСЬКІ РЕГІОНАЛЬНІ ЕЛЕКТРОМЕРЕЖІ' },
        'ДТЕК КИЇВСЬКІ РЕГІОНАЛЬНІ ЕЛЕКТРОМЕРЕЖІ': { en: 'DTEK KYIV REGIONAL ELECTRIC NETWORKS', ru: 'ДТЭК КИЕВСКИЕ РЕГИОНАЛЬНЫЕ ЭЛЕКТРОСЕТИ', uk: 'ДТЕК КИЇВСЬКІ РЕГІОНАЛЬНІ ЕЛЕКТРОМЕРЕЖІ' },
        'ДТЕК КИЇВСЬКІ ЕЛЕКТРОМЕРЕЖІ': { en: 'DTEK KYIV ELECTRIC NETWORKS', ru: 'ДТЭК КИЕВСКИЕ ЭЛЕКТРОСЕТИ', uk: 'ДТЕК КИЇВСЬКІ ЕЛЕКТРОМЕРЕЖІ' },
        'ДТЕК ДНІПРОВСЬКІ ЕЛЕКТРОМЕРЕЖІ': { en: 'DTEK DNIPRO ELECTRIC NETWORKS', ru: 'ДТЭК ДНЕПРОВСКИЕ ЭЛЕКТРОСЕТИ', uk: 'ДТЕК ДНІПРОВСЬКІ ЕЛЕКТРОМЕРЕЖІ' },
        'ДТЕК ОДЕСЬКІ ЕЛЕКТРОМЕРЕЖІ': { en: 'DTEK ODESA ELECTRIC NETWORKS', ru: 'ДТЭК ОДЕССКИЕ ЭЛЕКТРОСЕТИ', uk: 'ДТЕК ОДЕСЬКІ ЕЛЕКТРОМЕРЕЖІ' },
        'СУМИОБЛЕНЕРГО': { en: 'SUMYOBLENERGO', ru: 'СУМЫОБЛЭНЕРГО', uk: 'СУМИОБЛЕНЕРГО' },
        'ЧЕРНІГІВОБЛЕНЕРГО': { en: 'CHERNIHIVBLENERGO', ru: 'ЧЕРНИГОВОБЛЭНЕРГО', uk: 'ЧЕРНІГІВОБЛЕНЕРГО' },
        'ПРИКАРПАТТЯОБЛЕНЕРГО': { en: 'PRYKARPATTYAOBLENERGO', ru: 'ПРИКАРПАТЬЕОБЛЭНЕРГО', uk: 'ПРИКАРПАТТЯОБЛЕНЕРГО' },
        'ЛЬВІВОБЛЕНЕРГО': { en: 'LVIVOBLENERGO', ru: 'ЛЬВОВОБЛЭНЕРГО', uk: 'ЛЬВІВОБЛЕНЕРГО' },
        'ПОЛТАВАОБЛЕНЕРГО': { en: 'POLTAVAOBLENERGO', ru: 'ПОЛТАВАОБЛЭНЕРГО', uk: 'ПОЛТАВАОБЛЕНЕРГО' },
        'ХАРКІВОБЛЕНЕРГО': { en: 'KHARKIVOBLENERGO', ru: 'ХАРЬКОВОБЛЭНЕРГО', uk: 'ХАРКІВОБЛЕНЕРГО' },
        'ЗАПОРІЖЖЯОБЛЕНЕРГО': { en: 'ZAPORIZHZHYAOBLENERGO', ru: 'ЗАПОРОЖЬЕОБЛЭНЕРГО', uk: 'ЗАПОРІЖЖЯОБЛЕНЕРГО' },
        'ЦЕК': { en: 'CEK', ru: 'ЦЭК', uk: 'ЦЕК' },
        'ЕНЕРА ВІННИЦЯ': { en: 'ENERA VINNYTSIA', ru: 'ЭНЕРА ВИННИЦА', uk: 'ЕНЕРА ВІННИЦЯ' },
        'ЕНЕРА СХІД': { en: 'ENERA SKHID', ru: 'ЭНЕРА ВОСТОК', uk: 'ЕНЕРА СХІД' },
        'ЕНЕРА ЧЕРНІГІВ': { en: 'ENERA CHERNIHIV', ru: 'ЭНЕРА ЧЕРНИГОВ', uk: 'ЕНЕРА ЧЕРНІГІВ' },
        'ЕНЕРА СУМИ': { en: 'ENERA SUMY', ru: 'ЭНЕРА СУМЫ', uk: 'ЕНЕРА СУМИ' }
    };

    const PREFIX_MAP = {
        'АТ': { en: 'JSC', ru: 'АО', uk: 'АТ' },
        'ПРАТ': { en: 'PJSC', ru: 'ЧАО', uk: 'ПрАТ' },
        'ТОВ': { en: 'LLC', ru: 'ООО', uk: 'ТОВ' },
        'ДП': { en: 'SE', ru: 'ГП', uk: 'ДП' }
    };

    function translateFiliaName(filia) {
        if (!filia || typeof filia !== 'string') return t('dashboard.official_provider');
        const trimmed = filia.trim();
        const prefixMatch = trimmed.match(/^(АТ|ПрАТ|ТОВ|ДП)\s*[«"“](.+)[»"”]$/i);
        if (prefixMatch) {
            const rawPrefix = prefixMatch[1].toUpperCase();
            const rawName = prefixMatch[2].trim().toUpperCase();
            const pObj = PREFIX_MAP[rawPrefix];
            const prefix = pObj ? (pObj[currentLang] || pObj.en) : rawPrefix;
            const nObj = FILIA_MAP[rawName];
            const name = nObj ? (nObj[currentLang] || nObj.en) : prefixMatch[2].trim();
            if (currentLang === 'en') return `${prefix} "${name}"`;
            return `${prefix} «${name}»`;
        }
        const upper = trimmed.toUpperCase();
        if (FILIA_MAP[upper]) {
            return FILIA_MAP[upper][currentLang] || FILIA_MAP[upper].en;
        }
        return trimmed;
    }

    function formatCacheAge(minutes) {
        if (minutes === null) return '';
        if (minutes < 1) return t('offline.just_now');
        if (minutes < 60) return t('offline.mins_ago', { m: minutes });
        const hours = Math.floor(minutes / 60);
        return hours < 24 ? t('offline.hours_ago', { h: hours }) : t('offline.over_day_ago');
    }

    function applyTranslations() {
        document.documentElement.lang = currentLang;

        // Static Text
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = t(key);
            if (translation !== undefined && translation !== null) {
                el.textContent = translation;
            }
        });

        // HTML Content (links, formatting)
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            const translation = t(key);
            if (translation !== undefined && translation !== null) {
                el.innerHTML = translation;
            }
        });

        // Placeholders
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const key = el.getAttribute('data-i18n-ph');
            const translation = t(key);
            if (translation !== undefined && translation !== null) {
                el.placeholder = translation;
            }
        });

        // Aria Labels
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const key = el.getAttribute('data-i18n-aria');
            const translation = t(key);
            if (translation !== undefined && translation !== null) {
                el.setAttribute('aria-label', translation);
            }
        });

        // Titles
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            const translation = t(key);
            if (translation !== undefined && translation !== null) {
                el.title = translation;
            }
        });

        // Document Title
        const pageTitleKey = document.querySelector('body')?.getAttribute('data-page-title-key') || 'page_title';
        const docTitle = t(pageTitleKey);
        document.title = (docTitle && docTitle !== pageTitleKey) ? docTitle : "EnergoMonitor";

        // Document Meta Description
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', t('meta.description'));
        }

        // Header Language Code Pill
        const headerCode = document.getElementById('header-lang-code');
        if (headerCode) {
            headerCode.textContent = currentLang.toUpperCase();
        }

        // Checkmarks in Header Dropdown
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
        calculateDuration,
        parseDisconnectionDate,
        translateReason,
        translateOfficialMessage,
        translateFiliaName,
        formatCacheAge,
        applyTranslations,
        DICTIONARY
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyTranslations);
    } else {
        applyTranslations();
    }

})(typeof window !== 'undefined' ? window : this);
