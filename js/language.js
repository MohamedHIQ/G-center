// نظام تغيير اللغة
const translations = {
    ar: {
        // تسجيل الدخول
        loginTitle: 'تسجيل الدخول - Game Center',
        username: 'اسم المستخدم',
        password: 'كلمة المرور',
        loginBtn: 'دخول النظام',
        loginError: 'بيانات الدخول غير صحيحة',
        
        // الرئيسية
        mainTitle: 'GAME CENTER',
        mainSubtitle: 'نظام إدارة مركز الألعاب',
        dashboard: 'لوحة التحكم (Dashboard)',
        dashboardDesc: 'خريطة الأجهزة الحية',
        screens: 'إدارة الشاشات',
        screensDesc: 'التحكم في طاقة الشاشات',
        assign: 'توزيع الحسابات',
        assignDesc: 'تخصيص الألعاب والحسابات',
        powerControl: 'التحكم بالكهرباء',
        powerControlDesc: 'خريطة المركز والتحكم بالمناطق',
        settings: 'الإعدادات',
        settingsDesc: 'إعدادات النظام والدعم',
        powerAllControl: 'تشغيل/إطفاء المركز بالكامل',
        arabic: 'العربية',
        english: 'English',
        
        // القوائم الجانبية
        mapCenter: 'خريطة المركز',
        manageScreens: 'إدارة الشاشات',
        assignAccounts: 'توزيع الحسابات',
        powerControlMenu: 'التحكم بالكهرباء',
        settingsMenu: 'الإعدادات',
        backToMain: 'خروج للرئيسية',
        
        // إدارة الشاشات
        screensTitle: 'التحكم في طاقة الشاشات',
        totalDevices: 'إجمالي الأجهزة',
        screensOn: 'الشاشات المفتوحة',
        screensOff: 'الشاشات المطفأة',
        screenOn: 'مفتوح',
        screenOff: 'مغلق',
        screenTurnedOn: 'تم تشغيل شاشة',
        screenTurnedOff: 'تم إطفاء شاشة',
        
        // توزيع الحسابات
        assignTitle: 'توزيع الألعاب والحسابات',
        selectPC: 'اختر الحاسبة',
        selectGame: 'اختر اللعبة/الحساب',
        assignBtn: '>>> تخصيص >>>',
        assignSuccess: 'تم التخصيص بنجاح!',
        selectBoth: 'الرجاء اختيار حاسبة ولعبة أولاً',
        
        // الإعدادات
        settingsTitle: 'إعدادات النظام',
        generalPrefs: 'التفضيلات العامة',
        language: 'اللغة',
        nightMode: 'الوضع الليلي (افتراضي)',
        alwaysOn: 'مفعل دائماً',
        notifications: 'صوت الإشعارات',
        autoRefresh: 'التحديث التلقائي',
        refreshInterval: 'فترة التحديث (ثانية)',
        support: 'الدعم الفني',
        supportPlaceholder: 'اكتب رسالتك للدعم الفني هنا...',
        sendSupport: 'إرسال للدعم',
        about: 'حول النظام',
        version: 'الإصدار',
        systemName: 'اسم النظام',
        powerAllOn: 'تشغيل الكل',
        powerAllOff: 'إطفاء الكل',
        powerAllOnConfirm: 'هل تريد تشغيل جميع الأجهزة والمناطق في المركز؟',
        powerAllOffConfirm: 'هل تريد إطفاء جميع الأجهزة والمناطق في المركز؟',
        allOn: 'تم تشغيل المركز بالكامل',
        allOff: 'تم إطفاء المركز بالكامل',
        saveAll: 'حفظ كافة الإعدادات',
        saving: 'جاري الحفظ...',
        saved: 'تم الحفظ بنجاح ✓',
        logout: 'تسجيل الخروج',
        logoutConfirm: 'هل أنت متأكد من تسجيل الخروج؟',
        supportSent: 'تم إرسال رسالتك للدعم الفني. سيتم الرد عليك قريباً.',
        writeMessage: 'الرجاء كتابة رسالة أولاً',
        
        // خريطة المركز
        mapTitle: 'خريطة الأجهزة الحية',
        available: 'متاح',
        busy: 'مشغول',
        maintenance: 'صيانة',
        user: 'المستخدم',
        time: 'الوقت',
        
        // التحكم بالكهرباء
        powerTitle: 'خريطة المركز - التحكم بالكهرباء',
        zonesOn: 'المناطق المفتوحة',
        zonesOff: 'المناطق المغلقة',
        totalPower: 'استهلاك الطاقة الإجمالي',
        opened: 'مفتوح',
        closed: 'مغلق',
        turnedOn: 'تم تشغيل',
        turnedOff: 'تم إطفاء',
        fakherz: 'متجر فكرز',
        brialdo: 'بريالدو',
        restaurant: 'المطعم'
    },
    en: {
        // Login
        loginTitle: 'Login - Game Center',
        username: 'Username',
        password: 'Password',
        loginBtn: 'Login',
        loginError: 'Invalid login credentials',
        
        // Main
        mainTitle: 'GAME CENTER',
        mainSubtitle: 'Game Center Management System',
        dashboard: 'Dashboard',
        dashboardDesc: 'Live Devices Map',
        screens: 'Screen Management',
        screensDesc: 'Control Screen Power',
        assign: 'Account Assignment',
        assignDesc: 'Assign Games and Accounts',
        powerControl: 'Power Control',
        powerControlDesc: 'Center Map and Zone Control',
        settings: 'Settings',
        settingsDesc: 'System Settings and Support',
        powerAllControl: 'Turn All Center On/Off',
        arabic: 'Arabic',
        english: 'English',
        
        // Sidebar
        mapCenter: 'Center Map',
        manageScreens: 'Manage Screens',
        assignAccounts: 'Assign Accounts',
        powerControlMenu: 'Power Control',
        settingsMenu: 'Settings',
        backToMain: 'Back to Main',
        
        // Screen Management
        screensTitle: 'Screen Power Control',
        totalDevices: 'Total Devices',
        screensOn: 'Screens On',
        screensOff: 'Screens Off',
        screenOn: 'On',
        screenOff: 'Off',
        screenTurnedOn: 'Screen turned on',
        screenTurnedOff: 'Screen turned off',
        
        // Account Assignment
        assignTitle: 'Games and Accounts Assignment',
        selectPC: 'Select PC',
        selectGame: 'Select Game/Account',
        assignBtn: '>>> Assign >>>',
        assignSuccess: 'Assignment Successful!',
        selectBoth: 'Please select both PC and game first',
        
        // Settings
        settingsTitle: 'System Settings',
        generalPrefs: 'General Preferences',
        language: 'Language',
        nightMode: 'Night Mode (Default)',
        alwaysOn: 'Always Enabled',
        notifications: 'Notification Sound',
        autoRefresh: 'Auto Refresh',
        refreshInterval: 'Refresh Interval (seconds)',
        support: 'Technical Support',
        supportPlaceholder: 'Write your message to technical support here...',
        sendSupport: 'Send Support',
        about: 'About System',
        version: 'Version',
        systemName: 'System Name',
        powerAllOn: 'Turn All On',
        powerAllOff: 'Turn All Off',
        powerAllOnConfirm: 'Do you want to turn on all devices and zones in the center?',
        powerAllOffConfirm: 'Do you want to turn off all devices and zones in the center?',
        allOn: 'All systems turned on',
        allOff: 'All systems turned off',
        saveAll: 'Save All Settings',
        saving: 'Saving...',
        saved: 'Saved Successfully ✓',
        logout: 'Logout',
        logoutConfirm: 'Are you sure you want to logout?',
        supportSent: 'Your message has been sent to technical support. You will be replied to soon.',
        writeMessage: 'Please write a message first',
        
        // Center Map
        mapTitle: 'Live Devices Map',
        available: 'Available',
        busy: 'Busy',
        maintenance: 'Maintenance',
        user: 'User',
        time: 'Time',
        
        // Power Control
        powerTitle: 'Center Map - Power Control',
        zonesOn: 'Zones On',
        zonesOff: 'Zones Off',
        totalPower: 'Total Power Consumption',
        opened: 'Open',
        closed: 'Closed',
        turnedOn: 'Turned on',
        turnedOff: 'Turned off',
        fakherz: 'Fakherz Store',
        brialdo: 'Brialdo',
        restaurant: 'Restaurant'
    }
};

// تحميل اللغة الحالية
function getCurrentLanguage() {
    return localStorage.getItem('language') || 'ar';
}

// تطبيق الترجمة على عنصر
function translateElement(element, key) {
    const lang = getCurrentLanguage();
    const text = translations[lang] && translations[lang][key];
    if (text && element) {
        if (element.tagName === 'INPUT' && element.type === 'text' || element.type === 'password') {
            element.placeholder = text;
        } else if (element.tagName === 'TEXTAREA') {
            element.placeholder = text;
        } else {
            element.textContent = text;
        }
    }
}

// تطبيق الترجمة على جميع العناصر التي تحتوي على data-translate
function applyTranslations() {
    const lang = getCurrentLanguage();
    
    // تحديث اتجاه الصفحة أولاً
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // تطبيق الترجمات على جميع العناصر
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        const text = translations[lang] && translations[lang][key];
        if (text) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = text;
            } else if (element.tagName === 'TITLE') {
                element.textContent = text;
            } else if (element.tagName === 'LABEL') {
                element.textContent = text;
            } else if (element.tagName === 'BUTTON') {
                element.textContent = text;
            } else if (element.tagName === 'OPTION') {
                element.textContent = text;
            } else {
                element.textContent = text;
            }
        }
    });
    
    // تحديث النصوص الديناميكية في JavaScript
    if (typeof updateDynamicTexts === 'function') {
        updateDynamicTexts();
    }
}

// دالة للحصول على نص مترجم
function t(key) {
    const lang = getCurrentLanguage();
    return translations[lang] && translations[lang][key] ? translations[lang][key] : key;
}

// تهيئة اللغة عند تحميل الصفحة
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTranslations);
} else {
    applyTranslations();
}

// إضافة مستمع لتغيير اللغة
window.addEventListener('languageChanged', function() {
    applyTranslations();
});

