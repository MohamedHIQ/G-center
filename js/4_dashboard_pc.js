// حماية الصفحة
if(!localStorage.getItem('isLoggedIn')) {
    window.location.href = '1_login.html';
}

// قائمة بجميع الأجهزة من خريطة الأجهزة الحية
// جميع الأجهزة تحتوي على شاشات (PCs و Consoles)
const pcList = [
    // أجهزة PC
    { id: 1, name: 'PC-01', type: 'VIP', screenOn: true, power: '100%' },
    { id: 2, name: 'PC-02', type: 'VIP', screenOn: true, power: '100%' },
    { id: 3, name: 'PC-03', type: 'Standard', screenOn: true, power: '100%' },
    { id: 4, name: 'PC-04', type: 'Standard', screenOn: false, power: '0%' },
    { id: 7, name: 'PC-05', type: 'Standard', screenOn: true, power: '100%' },
    { id: 8, name: 'PC-06', type: 'Standard', screenOn: true, power: '100%' },
    { id: 9, name: 'PC-07', type: 'VIP', screenOn: true, power: '100%' },
    { id: 10, name: 'PC-08', type: 'Standard', screenOn: true, power: '100%' },
    { id: 12, name: 'PC-09', type: 'Standard', screenOn: true, power: '100%' },
    // أجهزة Console
    { id: 5, name: 'PS5-01', type: 'Console', screenOn: true, power: '100%' },
    { id: 6, name: 'PS5-02', type: 'Console', screenOn: true, power: '100%' },
    { id: 11, name: 'XBOX-01', type: 'Console', screenOn: true, power: '100%' },
];

const listContainer = document.getElementById('pcPowerList');

// تحميل الحالات المحفوظة
function loadSavedStates() {
    if (!pcList || !Array.isArray(pcList)) return;
    pcList.forEach(pc => {
        const savedState = localStorage.getItem(`screen-${pc.id}`);
        if (savedState !== null) {
            pc.screenOn = savedState === 'true';
            pc.power = pc.screenOn ? '100%' : '0%';
        }
    });
}

// حفظ الحالة
function saveState(index) {
    const pc = pcList[index];
    localStorage.setItem(`screen-${pc.id}`, pc.screenOn);
}

function updateStats() {
    const totalDevices = pcList.length;
    const screensOn = pcList.filter(pc => pc.screenOn).length;
    const screensOff = totalDevices - screensOn;
    
    const totalDevicesEl = document.getElementById('total-devices');
    const screensOnEl = document.getElementById('screens-on');
    const screensOffEl = document.getElementById('screens-off');
    
    if (totalDevicesEl) totalDevicesEl.textContent = totalDevices;
    if (screensOnEl) screensOnEl.textContent = screensOn;
    if (screensOffEl) screensOffEl.textContent = screensOff;
}

function renderList() {
    if (!listContainer) return;
    listContainer.innerHTML = '';
    
    // ترتيب الأجهزة: PCs أولاً ثم Consoles
    const sortedList = [...pcList].sort((a, b) => {
        if (a.type === 'Console' && b.type !== 'Console') return 1;
        if (a.type !== 'Console' && b.type === 'Console') return -1;
        return a.id - b.id;
    });
    
    sortedList.forEach((pc, index) => {
        const originalIndex = pcList.findIndex(p => p.id === pc.id);
        const card = document.createElement('div');
        card.className = `pc-card ${pc.screenOn ? 'power-on' : 'power-off'}`;
        
        // تحديد الأيقونة حسب النوع
        const icon = pc.type === 'Console' ? '🎮' : '💻';
        const typeLabel = pc.type === 'VIP' ? 'VIP' : pc.type === 'Console' ? 'Console' : 'Standard';
        
        const lang = localStorage.getItem('language') || 'ar';
        const statusText = pc.screenOn ? (lang === 'ar' ? '⚡ مفتوح' : '⚡ On') : (lang === 'ar' ? '🔌 مغلق' : '🔌 Off');
        card.innerHTML = `
            <div class="pc-icon">${icon}</div>
            <div class="pc-name">${pc.name}</div>
            <div class="pc-type">${typeLabel}</div>
            <div class="pc-status">${statusText}</div>
        `;
        
        card.onclick = () => toggleScreen(originalIndex);
        listContainer.appendChild(card);
    });
    
    // تحديث الإحصائيات
    updateStats();
}

window.toggleScreen = function(index) {
    const pc = pcList[index];
    const oldState = pc.screenOn;
    pc.screenOn = !pc.screenOn;
    pc.power = pc.screenOn ? '100%' : '0%';
    saveState(index);
    
    // إذا تم إطفاء الشاشة، يجب أن يصبح الجهاز متاحاً في خريطة الأجهزة
    if (!pc.screenOn && oldState) {
        // إطلاق حدث المزامنة
        window.dispatchEvent(new CustomEvent('deviceSync'));
    }
    
    // إطلاق حدث لتحديث الصفحات الأخرى
    window.dispatchEvent(new Event('powerChanged'));
    
    renderList();
    
    // إشعار بصري
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${pcList[index].screenOn ? '#00ff62' : '#ff2a2a'};
        color: ${pcList[index].screenOn ? '#000' : '#fff'};
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 0 20px ${pcList[index].screenOn ? 'rgba(0,255,98,0.5)' : 'rgba(255,42,42,0.5)'};
    `;
    notification.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:1.5rem;">${pcList[index].screenOn ? '⚡' : '🔌'}</span>
            <span>${(function() {
                const lang = localStorage.getItem('language') || 'ar';
                const action = pcList[index].screenOn ? 
                    (lang === 'ar' ? 'تم تشغيل شاشة' : 'Screen turned on') : 
                    (lang === 'ar' ? 'تم إطفاء شاشة' : 'Screen turned off');
                return action + ' ' + pcList[index].name;
            })()}</span>
        </div>
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// مستمع لتغيير الطاقة من الإعدادات
window.addEventListener('powerChanged', function() {
    loadSavedStates();
    renderList();
});

// مستمع لتغيير localStorage (للتحديث التلقائي)
window.addEventListener('storage', function(e) {
    if (e.key && e.key.startsWith('screen-')) {
        loadSavedStates();
        renderList();
    }
});

// تهيئة الصفحة
if (listContainer && pcList && Array.isArray(pcList)) {
    loadSavedStates();
    renderList();
    
    // التحقق من التغييرات كل ثانية
    setInterval(() => {
        loadSavedStates();
        renderList();
    }, 1000);
}