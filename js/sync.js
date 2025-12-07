// نظام المزامنة بين الصفحات
// هذا الملف يضمن أن جميع الصفحات متزامنة مع بعضها البعض

// قاعدة المزامنة الأساسية:
// 1. إذا كانت الشاشة مطفأة → الجهاز متاح دائماً
// 2. إذا كان الجهاز مشغولاً → الشاشة يجب أن تكون مفتوحة
// 3. إذا كانت الشاشة مفتوحة → الجهاز يمكن أن يكون مشغولاً أو متاحاً

// دالة لتحديث حالة الجهاز بناءً على حالة الشاشة
function syncDeviceStatusFromScreen(deviceId, currentStatus) {
    const screenState = localStorage.getItem(`screen-${deviceId}`);
    
    // إذا كانت الشاشة مطفأة، الجهاز يجب أن يكون متاحاً
    if (screenState === 'false') {
        return 'free';
    }
    
    // إذا كانت الشاشة مفتوحة، نحافظ على الحالة الحالية
    // لكن إذا كان الجهاز مشغولاً، يجب أن تكون الشاشة مفتوحة
    if (currentStatus === 'busy' && screenState !== 'true') {
        localStorage.setItem(`screen-${deviceId}`, 'true');
    }
    
    return currentStatus;
}

// دالة لتحديث حالة الشاشة بناءً على حالة الجهاز
function syncScreenFromDeviceStatus(deviceId, deviceStatus) {
    // إذا كان الجهاز مشغولاً، يجب أن تكون الشاشة مفتوحة
    if (deviceStatus === 'busy') {
        localStorage.setItem(`screen-${deviceId}`, 'true');
    }
    // إذا كان الجهاز متاحاً، يمكن أن تكون الشاشة مفتوحة أو مطفأة
    // (لا نغير حالة الشاشة تلقائياً)
}

// إطلاق حدث المزامنة
function triggerSync() {
    window.dispatchEvent(new CustomEvent('deviceSync', { 
        detail: { timestamp: Date.now() } 
    }));
}

// مستمع عام للمزامنة
window.addEventListener('deviceSync', function() {
    // يمكن إضافة منطق إضافي هنا
});

