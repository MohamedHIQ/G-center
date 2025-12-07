// التحقق من تسجيل الدخول المسبق
if(localStorage.getItem('isLoggedIn') === 'true') {
    window.location.href = '2_main.html';
}

// انتظار تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMsg = document.getElementById('errorMsg');
    const loginBtn = document.querySelector('.btn-login');
    
    if (!loginForm || !usernameInput || !passwordInput || !errorMsg || !loginBtn) {
        console.error('عناصر تسجيل الدخول غير موجودة');
        return;
    }
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = usernameInput.value.trim();
        const pass = passwordInput.value;
        
        // إخفاء رسالة الخطأ السابقة
        errorMsg.style.display = 'none';
        
        // التحقق من الحقول الفارغة
        if(!user || !pass) {
            errorMsg.textContent = typeof t === 'function' ? t('loginError') : 'الرجاء إدخال اسم المستخدم وكلمة المرور';
            errorMsg.style.display = 'block';
            return;
        }
        
        // محاكاة عملية تسجيل الدخول
        loginBtn.textContent = 'جاري التحقق...';
        loginBtn.style.opacity = '0.7';
        loginBtn.disabled = true;
        
        setTimeout(() => {
            // بيانات الدخول الافتراضية: admin / admin
            if(user === 'admin' && pass === 'admin') {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', user);
                
                // تأثير نجاح تسجيل الدخول
                loginBtn.textContent = 'تم ✓';
                loginBtn.style.background = '#00ff62';
                
                setTimeout(() => {
                    window.location.href = '2_main.html';
                }, 500);
            } else {
                errorMsg.textContent = typeof t === 'function' ? t('loginError') : 'بيانات الدخول غير صحيحة';
                errorMsg.style.display = 'block';
                loginBtn.textContent = 'دخول النظام';
                loginBtn.style.opacity = '1';
                loginBtn.disabled = false;
                
                // تأثير اهتزاز عند الخطأ
                const loginBox = document.querySelector('.login-box');
                if (loginBox) {
                    loginBox.style.animation = 'shake 0.5s';
                    setTimeout(() => {
                        loginBox.style.animation = '';
                    }, 500);
                }
                
                // مسح حقول الإدخال
                passwordInput.value = '';
            }
        }, 800);
    });

    // إضافة تأثير عند الضغط على Enter
    passwordInput.addEventListener('keypress', function(e) {
        if(e.key === 'Enter') {
            loginForm.dispatchEvent(new Event('submit'));
        }
    });
});