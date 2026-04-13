document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const fullname = document.getElementById('fullname').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!fullname || fullname.length < 3) return alert('Họ và tên phải có ít nhất 3 ký tự!');
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert('Email không hợp lệ!');
        if (!phone || !/^0[0-9]{9,10}$/.test(phone)) return alert('Số điện thoại không hợp lệ (bắt đầu bằng 0, 10-11 số)!');
        if (!message || message.length < 10) return alert('Nội dung phải có ít nhất 10 ký tự!');

        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Đang gửi...';
        btn.disabled = true;

        setTimeout(() => {
            alert('✅ Gửi liên hệ thành công! Chúng tôi sẽ phản hồi sớm nhất.');
            form.reset();
            btn.textContent = originalText;
            btn.disabled = false;
        }, 800);
    });
});