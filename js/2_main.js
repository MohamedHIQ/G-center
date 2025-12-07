// حماية الصفحة - التحقق من تسجيل الدخول
if(!localStorage.getItem('isLoggedIn')) {
    window.location.href = '1_login.html';
}