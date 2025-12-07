// حماية الصفحة
if(!localStorage.getItem('isLoggedIn')) {
    window.location.href = '1_login.html';
}

// تحميل اللغة المحفوظة
let currentLang = localStorage.getItem('language') || 'ar';

// تحميل الإعدادات المحفوظة
function loadSettings() {
    const soundToggle = document.getElementById('soundToggle');
    const autoRefreshToggle = document.getElementById('autoRefreshToggle');
    const refreshInterval = document.getElementById('refreshInterval');
    
    if (soundToggle) {
        soundToggle.checked = localStorage.getItem('soundEnabled') !== 'false';
    }
    if (autoRefreshToggle) {
        autoRefreshToggle.checked = localStorage.getItem('autoRefresh') !== 'false';
    }
    if (refreshInterval) {
        refreshInterval.value = localStorage.getItem('refreshInterval') || '5';
    }
}

// حفظ الإعدادات
function saveSettings() {
    const soundToggle = document.getElementById('soundToggle');
    const autoRefreshToggle = document.getElementById('autoRefreshToggle');
    const refreshInterval = document.getElementById('refreshInterval');
    
    if (soundToggle) {
        localStorage.setItem('soundEnabled', soundToggle.checked);
    }
    if (autoRefreshToggle) {
        localStorage.setItem('autoRefresh', autoRefreshToggle.checked);
    }
    if (refreshInterval) {
        localStorage.setItem('refreshInterval', refreshInterval.value);
    }
}

// تحميل اللغة عند بدء الصفحة
if (document.getElementById('langSelect')) {
    document.getElementById('langSelect').value = currentLang;
}

// تحميل الإعدادات عند بدء الصفحة
loadSettings();

// تغيير اللغة
const langSelect = document.getElementById('langSelect');
if (langSelect) {
    langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        localStorage.setItem('language', currentLang);
        // إطلاق حدث تغيير اللغة
        window.dispatchEvent(new Event('languageChanged'));
        // إعادة تحميل الصفحة لتطبيق التغييرات
        setTimeout(() => {
            location.reload();
        }, 100);
    });
}

// حفظ الإعدادات عند النقر على زر الحفظ
document.querySelectorAll('.btn-save').forEach(btn => {
    btn.addEventListener('click', () => {
        saveSettings();
        const originalText = btn.innerText;
        btn.innerText = currentLang === 'ar' ? 'جاري الحفظ...' : 'Saving...';
        btn.style.opacity = '0.7';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerText = currentLang === 'ar' ? 'تم الحفظ بنجاح ✓' : 'Saved Successfully ✓';
            btn.style.background = '#00ff62';
            btn.style.color = '#000';
            btn.style.opacity = '1';
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                btn.style.color = '';
                btn.disabled = false;
            }, 2000);
        }, 1000);
    });
});

// إرسال رسالة الدعم
const supportBtn = document.getElementById('sendSupportBtn');
if (supportBtn) {
    supportBtn.addEventListener('click', () => {
        const messageInput = document.getElementById('supportMessage');
        const message = messageInput ? messageInput.value.trim() : '';
        
        if (message) {
            // محاكاة إرسال الرسالة
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #00ff62;
                color: #000;
                padding: 20px 30px;
                border-radius: 10px;
                z-index: 1000;
                box-shadow: 0 0 20px rgba(0,255,98,0.5);
                animation: slideIn 0.3s ease;
            `;
            notification.textContent = currentLang === 'ar' 
                ? 'تم إرسال رسالتك للدعم الفني. سيتم الرد عليك قريباً.' 
                : 'Your message has been sent to technical support. You will be replied to soon.';
            document.body.appendChild(notification);
            
            if (messageInput) {
                messageInput.value = '';
            }
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        } else {
            alert(currentLang === 'ar' 
                ? 'الرجاء كتابة رسالة أولاً' 
                : 'Please write a message first');
        }
    });
}

// تسجيل الخروج
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        if (confirm(currentLang === 'ar' ? 'هل أنت متأكد من تسجيل الخروج؟' : 'Are you sure you want to logout?')) {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('username');
            window.location.href = '1_login.html';
        }
    });
}

// تشغيل/إطفاء المركز بالكامل
const powerAllOnBtn = document.getElementById('powerAllOnBtn');
const powerAllOffBtn = document.getElementById('powerAllOffBtn');

if (powerAllOnBtn) {
    powerAllOnBtn.addEventListener('click', () => {
        if (confirm(currentLang === 'ar' ? 'هل تريد تشغيل جميع الأجهزة والمناطق في المركز؟' : 'Do you want to turn on all devices and zones in the center?')) {
            // تشغيل جميع الشاشات (جميع الأجهزة من 1 إلى 12)
            for (let i = 1; i <= 12; i++) {
                localStorage.setItem(`screen-${i}`, 'true');
            }
            
            // تشغيل جميع المناطق
            const zoneKeys = ['power-fakherz', 'power-pcs', 'power-consoles', 'power-brialdo', 'power-wc', 'power-restaurant'];
            zoneKeys.forEach(key => {
                localStorage.setItem(key, 'true');
            });
            
            // إطلاق حدث لتحديث الصفحات الأخرى
            window.dispatchEvent(new Event('powerChanged'));
            
            showNotification(currentLang === 'ar' ? 'تم تشغيل المركز بالكامل' : 'All systems turned on', true);
            
            // إعادة تحميل الصفحة بعد ثانية لتطبيق التغييرات
            setTimeout(() => {
                location.reload();
            }, 1500);
        }
    });
}

if (powerAllOffBtn) {
    powerAllOffBtn.addEventListener('click', () => {
        if (confirm(currentLang === 'ar' ? 'هل تريد إطفاء جميع الأجهزة والمناطق في المركز؟' : 'Do you want to turn off all devices and zones in the center?')) {
            // إطفاء جميع الشاشات (جميع الأجهزة من 1 إلى 12)
            for (let i = 1; i <= 12; i++) {
                localStorage.setItem(`screen-${i}`, 'false');
            }
            
            // إطفاء جميع المناطق
            const zoneKeys = ['power-fakherz', 'power-pcs', 'power-consoles', 'power-brialdo', 'power-wc', 'power-restaurant'];
            zoneKeys.forEach(key => {
                localStorage.setItem(key, 'false');
            });
            
            // إطلاق حدث لتحديث الصفحات الأخرى
            window.dispatchEvent(new Event('powerChanged'));
            
            showNotification(currentLang === 'ar' ? 'تم إطفاء المركز بالكامل' : 'All systems turned off', false);
            
            // إعادة تحميل الصفحة بعد ثانية لتطبيق التغييرات
            setTimeout(() => {
                location.reload();
            }, 1500);
        }
    });
}

function showNotification(message, isSuccess) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${isSuccess ? '#00ff62' : '#ff2a2a'};
        color: ${isSuccess ? '#000' : '#fff'};
        padding: 20px 30px;
        border-radius: 10px;
        z-index: 1000;
        box-shadow: 0 0 20px ${isSuccess ? 'rgba(0,255,98,0.5)' : 'rgba(255,42,42,0.5)'};
        animation: slideIn 0.3s ease;
        font-weight: bold;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}