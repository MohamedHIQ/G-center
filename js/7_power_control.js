// حماية الصفحة
if(!localStorage.getItem('isLoggedIn')) {
    window.location.href = '1_login.html';
}

// بيانات المناطق
function getZoneName(key) {
    const lang = localStorage.getItem('language') || 'ar';
    const names = {
        fakherz: lang === 'ar' ? 'متجر فكرز' : 'Fakherz Store',
        pcs: 'PCs',
        consoles: 'Consoles',
        brialdo: lang === 'ar' ? 'بريالدو' : 'Brialdo',
        wc: 'WC',
        restaurant: lang === 'ar' ? 'المطعم' : 'Restaurant'
    };
    return names[key] || key;
}

const zones = {
    fakherz: {
        name: getZoneName('fakherz'),
        powerOn: true,
        element: null,
        checkbox: null,
        statusIndicator: null,
        statusText: null
    },
    pcs: {
        name: 'PCs',
        powerOn: true,
        element: null,
        checkbox: null,
        statusIndicator: null,
        statusText: null
    },
    consoles: {
        name: 'Consoles',
        powerOn: true,
        element: null,
        checkbox: null,
        statusIndicator: null,
        statusText: null
    },
    brialdo: {
        name: getZoneName('brialdo'),
        powerOn: true,
        element: null,
        checkbox: null,
        statusIndicator: null,
        statusText: null
    },
    wc: {
        name: getZoneName('wc'),
        powerOn: true,
        element: null,
        checkbox: null,
        statusIndicator: null,
        statusText: null
    },
    restaurant: {
        name: getZoneName('restaurant'),
        powerOn: true,
        element: null,
        checkbox: null,
        statusIndicator: null,
        statusText: null
    }
};

// تحديث أسماء المناطق عند تغيير اللغة
function updateZoneNames() {
    Object.keys(zones).forEach(zoneKey => {
        const zone = zones[zoneKey];
        zone.name = getZoneName(zoneKey);
        // تحديث اسم المنطقة في الواجهة
        if (zone.element) {
            const nameElement = zone.element.querySelector('.zone-name');
            if (nameElement) {
                nameElement.textContent = zone.name;
            }
        }
    });
}

// تهيئة الصفحة
function init() {
    if (!zones || typeof zones !== 'object') return;
    
    // تحديث أسماء المناطق أولاً
    updateZoneNames();
    
    // ربط العناصر بكل منطقة
    Object.keys(zones).forEach(zoneKey => {
        const zone = zones[zoneKey];
        zone.element = document.querySelector(`.zone-${zoneKey}`);
        zone.checkbox = document.getElementById(`${zoneKey}-power`);
        zone.statusIndicator = document.getElementById(`${zoneKey}-status`);
        zone.statusText = document.getElementById(`${zoneKey}-text`);
        
        // تحديث اسم المنطقة في الواجهة
        if (zone.element) {
            const nameElement = zone.element.querySelector('.zone-name');
            if (nameElement) {
                nameElement.textContent = zone.name;
            }
        }
        
        // تحميل الحالة المحفوظة
        const savedState = localStorage.getItem(`power-${zoneKey}`);
        if (savedState !== null) {
            zone.powerOn = savedState === 'true';
        }
        
        // إضافة مستمع الحدث للـ checkbox
        if (zone.checkbox) {
            zone.checkbox.addEventListener('change', function(e) {
                e.stopPropagation(); // منع انتشار الحدث
                const currentZoneKey = this.id.replace('-power', '');
                toggleZonePower(currentZoneKey);
            });
        }
        
        // إضافة مستمع للنقر على المنطقة (لكن ليس على الـ label أو checkbox)
        if (zone.element) {
            zone.element.addEventListener('click', function(e) {
                // إذا تم النقر على checkbox أو label أو power-switch، تجاهل
                const target = e.target;
                if (target.type === 'checkbox' || 
                    target.tagName === 'LABEL' || 
                    target.tagName === 'SPAN' && target.classList.contains('slider-large') ||
                    (target.parentElement && target.parentElement.classList.contains('power-switch'))) {
                    return;
                }
                // تبديل الحالة
                if (zone.checkbox) {
                    zone.checkbox.checked = !zone.checkbox.checked;
                    // إطلاق حدث change يدوياً
                    const event = new Event('change', { bubbles: true });
                    zone.checkbox.dispatchEvent(event);
                }
            });
        }
        
        // تعيين الحالة الأولية بعد إضافة المستمعات
        updateZoneStatus(zoneKey);
    });
    
    updateInfoPanel();
}

// مستمع لتغيير اللغة
window.addEventListener('languageChanged', function() {
    updateZoneNames();
    // إعادة تحديث جميع الحالات
    Object.keys(zones).forEach(zoneKey => {
        updateZoneStatus(zoneKey);
    });
    updateInfoPanel();
});

// مستمع لتغيير الطاقة من الإعدادات
window.addEventListener('powerChanged', function() {
    // إعادة تحميل الحالات من localStorage
    Object.keys(zones).forEach(zoneKey => {
        const savedState = localStorage.getItem(`power-${zoneKey}`);
        if (savedState !== null) {
            zones[zoneKey].powerOn = savedState === 'true';
            updateZoneStatus(zoneKey);
        }
    });
    updateInfoPanel();
});

// مستمع لتغيير localStorage
window.addEventListener('storage', function(e) {
    if (e.key && e.key.startsWith('power-')) {
        const zoneKey = e.key.replace('power-', '');
        if (zones[zoneKey]) {
            zones[zoneKey].powerOn = e.newValue === 'true';
            updateZoneStatus(zoneKey);
            updateInfoPanel();
        }
    }
});

// تبديل حالة الطاقة لمنطقة معينة
function toggleZonePower(zoneKey) {
    const zone = zones[zoneKey];
    if (!zone || !zone.checkbox) {
        console.error('Zone not found:', zoneKey);
        return;
    }
    
    // تحديث الحالة من قيمة الـ checkbox
    zone.powerOn = zone.checkbox.checked;
    
    // حفظ الحالة
    localStorage.setItem(`power-${zoneKey}`, zone.powerOn.toString());
    
    // تحديث الواجهة
    updateZoneStatus(zoneKey);
    updateInfoPanel();
    
    // إظهار إشعار
    showNotification(zone.name, zone.powerOn);
}

// تحديث حالة المنطقة
function updateZoneStatus(zoneKey) {
    const zone = zones[zoneKey];
    
    if (!zone || !zone.element || !zone.checkbox || !zone.statusIndicator || !zone.statusText) {
        return;
    }
    
    // تحديث حالة المفتاح (بدون إطلاق حدث change)
    zone.checkbox.checked = zone.powerOn;
    
    // تحديث فئة المنطقة
    if (zone.powerOn) {
        zone.element.classList.remove('power-off');
        zone.element.classList.add('power-on');
        if (zone.statusIndicator) {
            zone.statusIndicator.classList.remove('off');
        }
        if (zone.statusText) {
            const lang = localStorage.getItem('language') || 'ar';
        zone.statusText.textContent = lang === 'ar' ? 'مفتوح' : 'Open';
            zone.statusText.style.color = 'var(--success)';
        }
    } else {
        zone.element.classList.remove('power-on');
        zone.element.classList.add('power-off');
        if (zone.statusIndicator) {
            zone.statusIndicator.classList.add('off');
        }
        if (zone.statusText) {
            const lang = localStorage.getItem('language') || 'ar';
        zone.statusText.textContent = lang === 'ar' ? 'مغلق' : 'Closed';
            zone.statusText.style.color = 'var(--danger)';
        }
    }
}

// تحديث لوحة المعلومات
function updateInfoPanel() {
    const zonesOn = Object.values(zones).filter(z => z.powerOn).length;
    const zonesOff = Object.values(zones).filter(z => !z.powerOn).length;
    const totalPower = Math.round((zonesOn / Object.keys(zones).length) * 100);
    
    const zonesOnElement = document.getElementById('zones-on');
    const zonesOffElement = document.getElementById('zones-off');
    const totalPowerElement = document.getElementById('total-power');
    
    if (zonesOnElement) zonesOnElement.textContent = zonesOn;
    if (zonesOffElement) zonesOffElement.textContent = zonesOff;
    if (totalPowerElement) {
        totalPowerElement.textContent = `${totalPower}%`;
        // تغيير اللون حسب النسبة
        if (totalPower >= 80) {
            totalPowerElement.style.color = 'var(--success)';
        } else if (totalPower >= 50) {
            totalPowerElement.style.color = '#ffcc00';
        } else {
            totalPowerElement.style.color = 'var(--danger)';
        }
    }
}

// إظهار إشعار
function showNotification(zoneName, isOn) {
    // إزالة الإشعار السابق إن وجد
    const existingNotification = document.querySelector('.power-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'power-notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${isOn ? 'var(--success)' : 'var(--danger)'};
        color: ${isOn ? '#000' : '#fff'};
        padding: 20px 30px;
        border-radius: 10px;
        z-index: 1000;
        box-shadow: 0 0 30px ${isOn ? 'rgba(0,255,98,0.5)' : 'rgba(255,42,42,0.5)'};
        animation: slideIn 0.3s ease;
        font-weight: bold;
        font-size: 1.1rem;
    `;
    notification.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:1.5rem;">${isOn ? '⚡' : '🔌'}</span>
            <span>${(function() {
                const lang = localStorage.getItem('language') || 'ar';
                const action = isOn ? 
                    (lang === 'ar' ? 'تم تشغيل' : 'Turned on') : 
                    (lang === 'ar' ? 'تم إطفاء' : 'Turned off');
                return action + ' ' + zoneName;
            })()}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// تهيئة الصفحة عند التحميل
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// تحديث تلقائي كل 30 ثانية (اختياري)
setInterval(() => {
    // يمكن إضافة منطق للتحقق من الحالة الفعلية هنا
    updateInfoPanel();
}, 30000);

