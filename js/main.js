// ========== GIỎ HÀNG ==========
// Cập nhật số lượng hiển thị trên icon giỏ hàng
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.innerText = totalCount;
    });
}

// Định dạng tiền tệ VNĐ
function formatVND(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

// Lấy tất cả sản phẩm (từ JSON + localStorage)
function getAllProducts(callback) {
    fetch('data/products.json')
        .then(response => response.json())
        .then(data => {
            let products = data.products || [];
            const customProducts = JSON.parse(localStorage.getItem('custom_products')) || [];
            products = products.concat(customProducts);
            callback(products);
        })
        .catch(err => {
            console.error('Lỗi load sản phẩm:', err);
            callback([]);
        });
}

// Load sản phẩm nổi bật trên trang chủ
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;

    getAllProducts(function(products) {
        if (!products || products.length === 0) {
            featuredContainer.innerHTML = '<p>Không có sản phẩm để hiển thị</p>';
            return;
        }
        // Chỉ hiển thị 3 sản phẩm cụ thể: id 1, 2, 4
        const featuredIds = [1, 2, 4];
        const featured = products.filter(item => featuredIds.includes(item.id))
            .sort((a, b) => featuredIds.indexOf(a.id) - featuredIds.indexOf(b.id));
        
        featuredContainer.innerHTML = featured.map(item => `
            <div class="sanpham">
                ${item.name.includes('Acc Clone') ? '<span class="badge-bestseller">BEST SELLER</span>' : ''}
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/400x300/1a2332/00d4ff?text=No+Image'">
                <h3>${item.name}</h3>
                <p class="price">${formatVND(item.price)}</p>
                <div class="actions">
                    <a href="detail.html?id=${item.id}" class="btn-detail">Chi tiết</a>
                    <button onclick="addToCart(${item.id})" class="mua">Thêm vào giỏ</button>
                </div>
            </div>
        `).join('');
    });
}

// Thêm sản phẩm vào giỏ hàng (hỗ trợ quantity)
function addToCart(productId, quantity) {
    quantity = parseInt(quantity) || 1;
    if (quantity < 1) quantity = 1;

    getAllProducts(function(products) {
        const product = products.find(p => p.id == productId);
        if (!product) {
            alert('Sản phẩm không tồn tại!');
            return;
        }

        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert(`Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);
    });
}

// ========== SIDEBAR & HAMBURGER LOGIC ==========
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
    const productsToggle = document.getElementById('productsToggle');
    const productsSubmenu = document.getElementById('productsSubmenu');

    // Mở sidebar khi click hamburger
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', () => {
            sidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
            hamburgerBtn.setAttribute('aria-expanded', 'true');
        });
    }

    // Đóng sidebar khi click close button
    if (sidebarCloseBtn) {
        sidebarCloseBtn.addEventListener('click', () => {
            closeSidebar();
        });
    }

    // Đóng sidebar khi click overlay
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', () => {
            closeSidebar();
        });
    }

    // Hàm đóng sidebar
    function closeSidebar() {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', 'false');
        // Đóng submenu
        if (productsSubmenu) productsSubmenu.classList.remove('open');
        if (productsToggle) productsToggle.querySelector('.submenu-toggle').classList.remove('open');
    }

    // Toggle dropdown submenu Sản Phẩm
    if (productsToggle) {
        productsToggle.addEventListener('click', (e) => {
            e.preventDefault();
            productsSubmenu.classList.toggle('open');
            productsToggle.querySelector('.submenu-toggle').classList.toggle('open');
        });
    }

    // Đóng sidebar khi click bất kỳ menu item nào
    document.querySelectorAll('.sidebar-menu-link, .submenu-item').forEach(item => {
        item.addEventListener('click', (e) => {
            // Nếu là dropdown toggle, không đóng
            if (item.id === 'productsToggle') return;
            closeSidebar();
        });
    });

    updateCartCount();

    // Cập nhật thông tin người dùng trên nav
    function updateNavUserInfo() {
        try {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const navUsername = document.getElementById('nav-username');
            const navLogoutBtn = document.getElementById('nav-logout-btn');

            if (navUsername && navLogoutBtn) {
                if (currentUser) {
                    navUsername.textContent = `👤 ${currentUser.username}`;
                    navUsername.classList.add('visible');
                    navLogoutBtn.classList.remove('hidden');
                    
                    // Setup logout handler
                    navLogoutBtn.onclick = function () {
                        localStorage.removeItem('currentUser');
                        navUsername.textContent = '';
                        navUsername.classList.remove('visible');
                        navLogoutBtn.classList.add('hidden');
                        alert('Đăng xuất thành công.');
                    };
                } else {
                    navUsername.textContent = '';
                    navUsername.classList.remove('visible');
                    navLogoutBtn.classList.add('hidden');
                }
            }
        } catch (err) {
            console.error('Lỗi cập nhật thông tin nav:', err);
        }
    }

    updateNavUserInfo();
});
