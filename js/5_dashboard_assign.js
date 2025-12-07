// حماية الصفحة
if(!localStorage.getItem('isLoggedIn')) {
    window.location.href = '1_login.html';
}

// جميع أجهزة PC من المركز مع ربطها بمعرفات الشاشات
const pcs = [
    { name: 'PC-01 (VIP)', status: 'free', screenId: 1 },
    { name: 'PC-02 (VIP)', status: 'busy', screenId: 2 },
    { name: 'PC-03 (Standard)', status: 'free', screenId: 3 },
    { name: 'PC-04 (Standard)', status: 'free', screenId: 4 },
    { name: 'PC-05 (Standard)', status: 'free', screenId: 7 },
    { name: 'PC-06 (Standard)', status: 'free', screenId: 8 },
    { name: 'PC-07 (VIP)', status: 'free', screenId: 9 },
    { name: 'PC-08 (Standard)', status: 'busy', screenId: 10 },
    { name: 'PC-09 (Standard)', status: 'free', screenId: 12 },
];

// تحديث حالة الأجهزة بناءً على حالة الشاشات
function updatePCStatusFromScreens() {
    let changed = false;
    
    pcs.forEach(pc => {
        if (pc.screenId) {
            const screenState = localStorage.getItem(`screen-${pc.screenId}`);
            
            // القاعدة الأساسية: إذا كانت الشاشة مطفأة، يصبح الجهاز متاحاً دائماً
            if (screenState === 'false') {
                // إذا كان الجهاز مشغولاً، نجعلّه متاحاً
                if (pc.status === 'busy') {
                    pc.status = 'free';
                    changed = true;
                }
            }
            // إذا كانت الشاشة مفتوحة (أو لم تكن هناك حالة محفوظة)
            else {
                // إذا كان الجهاز مشغولاً، يجب أن تكون الشاشة مفتوحة
                if (pc.status === 'busy' && screenState !== 'true') {
                    // تأكد من أن الشاشة مفتوحة
                    localStorage.setItem(`screen-${pc.screenId}`, 'true');
                    changed = true;
                }
            }
        }
    });
    
    return changed;
}

const games = [
    { name: 'Steam Account #1', type: 'Steam' },
    { name: 'Steam Account #2', type: 'Steam' },
    { name: 'Fortnite Account', type: 'Epic Games' },
    { name: 'Call of Duty License', type: 'Activision' },
    { name: 'Valorant Riot Acc', type: 'Riot Games' },
    { name: 'PUBG Account', type: 'PUBG Corp' },
    { name: 'Apex Legends', type: 'EA Games' },
];

let selectedPC = null;
let selectedGame = null;

const pcContainer = document.getElementById('pcSelectContainer');
const gameContainer = document.getElementById('gameSelectContainer');

function renderPCs() {
    if (!pcContainer) return;
    // تحديث الحالة من الشاشات أولاً
    const changed = updatePCStatusFromScreens();
    pcContainer.innerHTML = '';
    pcs.forEach(pc => {
        const div = document.createElement('div');
        div.className = `list-item ${pc.status === 'busy' ? 'busy' : ''}`;
        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <span>${pc.name}</span>
                <span style="font-size:0.75rem; color:${pc.status === 'busy' ? '#ff2a2a' : '#00ff62'}">
                    ${(function() {
                        const lang = localStorage.getItem('language') || 'ar';
                        return pc.status === 'busy' ? (lang === 'ar' ? 'مشغول' : 'Busy') : (lang === 'ar' ? 'متاح' : 'Available');
                    })()}
                </span>
            </div>
        `;
        if (pc.status === 'free') {
            div.onclick = () => {
                document.querySelectorAll('#pcSelectContainer .list-item').forEach(d => d.classList.remove('selected'));
                div.classList.add('selected');
                selectedPC = pc.name;
            };
        } else {
            div.style.opacity = '0.5';
            div.style.cursor = 'not-allowed';
        }
        pcContainer.appendChild(div);
    });
}

function renderGames() {
    if (!gameContainer) return;
    gameContainer.innerHTML = '';
    games.forEach(game => {
        const div = document.createElement('div');
        div.className = 'list-item';
        div.innerHTML = `
            <div>
                <div style="font-weight:bold;">${game.name}</div>
                <div style="font-size:0.8rem; color:#888; margin-top:3px;">${game.type}</div>
            </div>
        `;
        div.onclick = () => {
            document.querySelectorAll('#gameSelectContainer .list-item').forEach(d => d.classList.remove('selected'));
            div.classList.add('selected');
            selectedGame = game.name;
        };
        gameContainer.appendChild(div);
    });
}

const assignBtn = document.getElementById('assignBtn');
if (assignBtn) {
    assignBtn.addEventListener('click', () => {
    if(selectedPC && selectedGame) {
        // التحقق من أن الشاشة مفتوحة قبل التخصيص
        const pc = pcs.find(p => p.name === selectedPC);
        if (pc && pc.screenId) {
            const screenState = localStorage.getItem(`screen-${pc.screenId}`);
            if (screenState === 'false') {
                const lang = localStorage.getItem('language') || 'ar';
                alert(lang === 'ar' 
                    ? 'لا يمكن تخصيص لعبة لجهاز شاشته مطفأة. يرجى تشغيل الشاشة أولاً.' 
                    : 'Cannot assign game to a device with screen off. Please turn on the screen first.');
                return;
            }
            
            // تحديث حالة الحاسبة إلى مشغول
            pc.status = 'busy';
            
            // تحديث حالة الجهاز في خريطة الأجهزة أيضاً
            // (يمكن إضافة هذا لاحقاً إذا لزم الأمر)
        }
        
        // إشعار النجاح
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #00ff62;
            color: #000;
            padding: 30px 50px;
            border-radius: 15px;
            z-index: 1000;
            text-align: center;
            box-shadow: 0 0 30px rgba(0,255,98,0.5);
            animation: popIn 0.3s ease;
        `;
        notification.innerHTML = `
            <div style="font-size:3rem; margin-bottom:15px;">✓</div>
            <div style="font-size:1.2rem; font-weight:bold;">${(function() {
                const lang = localStorage.getItem('language') || 'ar';
                return lang === 'ar' ? 'تم التخصيص بنجاح!' : 'Assignment Successful!';
            })()}</div>
            <div style="margin-top:10px; font-size:0.9rem;">
                ${selectedGame}<br>
                → ${selectedPC}
            </div>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'popOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
                renderPCs();
                selectedPC = null;
                selectedGame = null;
                document.querySelectorAll('.list-item').forEach(d => d.classList.remove('selected'));
            }, 300);
        }, 2000);
    } else {
        const lang = localStorage.getItem('language') || 'ar';
        alert(lang === 'ar' ? 'الرجاء اختيار حاسبة ولعبة أولاً' : 'Please select both PC and game first');
    }
    });
}

// مستمع لتغيير الطاقة من الإعدادات أو إدارة الشاشات
window.addEventListener('powerChanged', function() {
    const changed = updatePCStatusFromScreens();
    if (changed) {
        renderPCs();
    }
});

// مستمع لتغيير localStorage
window.addEventListener('storage', function(e) {
    if (e.key && e.key.startsWith('screen-')) {
        const changed = updatePCStatusFromScreens();
        if (changed) {
            renderPCs();
        }
    }
});

// مستمع للمزامنة العامة
window.addEventListener('deviceSync', function() {
    const changed = updatePCStatusFromScreens();
    if (changed) {
        renderPCs();
    }
});

// تهيئة الصفحة
if (pcContainer && gameContainer) {
    updatePCStatusFromScreens();
    renderPCs();
    renderGames();
    
    // التحقق من التغييرات كل ثانية
    setInterval(() => {
        const changed = updatePCStatusFromScreens();
        if (changed) {
            renderPCs();
        }
    }, 1000);
}