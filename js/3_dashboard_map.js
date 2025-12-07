// حماية الصفحة
if(!localStorage.getItem('isLoggedIn')) {
    window.location.href = '1_login.html';
}

const stations = [
    { id: 1, name: 'PC-01', type: 'VIP', status: 'busy', user: 'Ahmed', time: '02:30' },
    { id: 2, name: 'PC-02', type: 'VIP', status: 'free', user: '--', time: '--' },
    { id: 3, name: 'PC-03', type: 'Standard', status: 'free', user: '--', time: '--' },
    { id: 4, name: 'PC-04', type: 'Standard', status: 'maintenance', user: '--', time: '--' },
    { id: 5, name: 'PS5-01', type: 'Console', status: 'busy', user: 'Ali', time: '01:15' },
    { id: 6, name: 'PS5-02', type: 'Console', status: 'busy', user: 'Samer', time: '00:45' },
    { id: 7, name: 'PC-05', type: 'Standard', status: 'free', user: '--', time: '--' },
    { id: 8, name: 'PC-06', type: 'Standard', status: 'free', user: '--', time: '--' },
    { id: 9, name: 'PC-07', type: 'VIP', status: 'free', user: '--', time: '--' },
    { id: 10, name: 'PC-08', type: 'Standard', status: 'busy', user: 'Mohammed', time: '03:20' },
    { id: 11, name: 'XBOX-01', type: 'Console', status: 'free', user: '--', time: '--' },
    { id: 12, name: 'PC-09', type: 'Standard', status: 'free', user: '--', time: '--' },
];

const container = document.getElementById('mapContainer');

// تحديث حالة الأجهزة بناءً على حالة الشاشات
function updateStationsFromScreens() {
    let changed = false;
    
    stations.forEach(station => {
        // تخطي الأجهزة في الصيانة
        if (station.status === 'maintenance') {
            return;
        }
        
        const screenState = localStorage.getItem(`screen-${station.id}`);
        
        // القاعدة الأساسية: إذا كانت الشاشة مطفأة، يصبح الجهاز متاحاً دائماً
        if (screenState === 'false') {
            // إذا كان الجهاز مشغولاً، نجعلّه متاحاً
            if (station.status === 'busy') {
                station.status = 'free';
                station.user = '--';
                station.time = '--';
                changed = true;
            }
        }
        // إذا كانت الشاشة مفتوحة (أو لم تكن هناك حالة محفوظة)
        else {
            // إذا كان الجهاز مشغولاً، يجب أن تكون الشاشة مفتوحة
            if (station.status === 'busy' && screenState !== 'true') {
                // تأكد من أن الشاشة مفتوحة
                localStorage.setItem(`screen-${station.id}`, 'true');
                changed = true;
            }
        }
    });
    
    return changed;
}

function renderStations() {
    if (!container) return;
    // تحديث الحالة من الشاشات أولاً
    updateStationsFromScreens();
    container.innerHTML = '';
    stations.forEach(pc => {
        const div = document.createElement('div');
        div.className = `station ${pc.status}`;
        const lang = localStorage.getItem('language') || 'ar';
        let statusText = pc.status === 'free' ? (lang === 'ar' ? 'متاح' : 'Available') : 
                        (pc.status === 'busy' ? (lang === 'ar' ? 'مشغول' : 'Busy') : 
                        (lang === 'ar' ? 'صيانة' : 'Maintenance'));
        let colorStyle = pc.status === 'free' ? '#00ff62' : (pc.status === 'busy' ? '#ff2a2a' : '#ffcc00');
        let icon = pc.type === 'Console' ? '🎮' : '💻';
        div.innerHTML = `
            <div style="font-size:2rem; margin-bottom:10px;">${icon}</div>
            <h4 style="color:${colorStyle}">${pc.name}</h4>
            <p style="font-size:0.8rem; color:#aaa; margin:5px 0;">${pc.type}</p>
            <div style="margin-top:10px;">
                <span class="status-badge" style="color:${colorStyle}; border:1px solid ${colorStyle}">${statusText}</span>
            </div>
            <p style="margin-top:8px; font-size:0.75rem; color:#888;">${lang === 'ar' ? 'المستخدم' : 'User'}: ${pc.user}</p>
            <p style="margin-top:3px; font-size:0.75rem; color:#888;">${lang === 'ar' ? 'الوقت' : 'Time'}: ${pc.time}</p>
        `;
        container.appendChild(div);
    });
}

// مستمع لتغيير الطاقة من الإعدادات أو إدارة الشاشات
window.addEventListener('powerChanged', function() {
    const changed = updateStationsFromScreens();
    if (changed) {
        renderStations();
    }
});

// مستمع لتغيير localStorage
window.addEventListener('storage', function(e) {
    if (e.key && e.key.startsWith('screen-')) {
        const changed = updateStationsFromScreens();
        if (changed) {
            renderStations();
        }
    }
});

// مستمع للمزامنة العامة
window.addEventListener('deviceSync', function() {
    const changed = updateStationsFromScreens();
    if (changed) {
        renderStations();
    }
});

// تهيئة الصفحة
if (container) {
    updateStationsFromScreens();
    renderStations();
    
    // تحديث تلقائي كل ثانية للتحقق من حالة الشاشات
    setInterval(() => {
        const changed = updateStationsFromScreens();
        if (changed) {
            renderStations();
        }
    }, 1000);
    
    // تحديث تلقائي كل 5 ثوان (محاكاة تغيير الحالة)
    setInterval(() => {
        // محاكاة تغيير الحالة (فقط للأجهزة التي شاشاتها مفتوحة)
        stations.forEach(station => {
            if (station.status === 'maintenance') return;
            
            const screenState = localStorage.getItem(`screen-${station.id}`);
            // فقط إذا كانت الشاشة مفتوحة، يمكن أن يتغير الحالة
            if (screenState === 'true' && station.status === 'busy' && Math.random() > 0.95) {
                station.status = 'free';
                station.user = '--';
                station.time = '--';
            }
        });
        renderStations();
    }, 5000);
}