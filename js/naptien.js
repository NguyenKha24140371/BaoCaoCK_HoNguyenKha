document.addEventListener('DOMContentLoaded', function() {
    // 1. Xử lý chuyển đổi Tab (Thẻ Cào <-> ATM)
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Xóa class active ở tất cả các tab
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Thêm class active cho tab được click
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // 2. Nếu truy cập từ giỏ hàng hoặc URL có chỉ định tab ATM, kích hoạt tab chuyển khoản
    const urlHash = window.location.hash;
    const urlParams = new URLSearchParams(window.location.search);
    const targetTab = urlHash === '#atm' || urlParams.get('tab') === 'atm' ? 'tab-atm' : null;

    if (targetTab) {
        tabBtns.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        const activeBtn = document.querySelector(`.tab-btn[data-tab="${targetTab}"]`);
        const activeContent = document.getElementById(targetTab);

        if (activeBtn) activeBtn.classList.add('active');
        if (activeContent) activeContent.classList.add('active');
    }

    // 3. Xử lý Submit Form Thẻ Cào (Mô phỏng)
    const formTheCao = document.getElementById('form-thecao');
    if (formTheCao) {
        formTheCao.addEventListener('submit', function(e) {
            e.preventDefault();

            const loaithe = document.getElementById('loaithe').value;
            const menhgia = document.getElementById('menhgia').value;
            const mathe = document.getElementById('mathe').value.trim();
            const seri = document.getElementById('seri').value.trim();

            if (!mathe || !seri) {
                alert('Vui lòng nhập đầy đủ Mã thẻ và Số Seri!');
                return;
            }

            const btnSubmit = formTheCao.querySelector('.btn-submit');
            const originalText = btnSubmit.textContent;
            
            // Hiệu ứng loading
            btnSubmit.textContent = 'Đang xử lý thẻ...';
            btnSubmit.disabled = true;

            // Giả lập thời gian gửi API lên server mất 1.5s
            setTimeout(() => {
                alert(`✅ Gửi thẻ thành công!\nLoại thẻ: ${loaithe.toUpperCase()}\nMệnh giá: ${new Intl.NumberFormat('vi-VN').format(menhgia)}đ\n\nHệ thống đang xử lý, tiền sẽ được cộng vào tài khoản nếu thẻ đúng.`);
                
                formTheCao.reset();
                btnSubmit.textContent = originalText;
                btnSubmit.disabled = false;
            }, 1500);
        });
    }

    // 3. Hàm Copy text (Dùng cho phần chuyển khoản)
    window.copyText = function(text) {
        navigator.clipboard.writeText(text).then(() => {
            alert('✅ Đã sao chép: ' + text);
        }).catch(err => {
            console.error('Không thể copy', err);
            alert('Trình duyệt không hỗ trợ copy tự động. Vui lòng copy thủ công!');
        });
    };
});