let allProducts = [];

async function loadProducts() {
    try {
        // Lấy sản phẩm từ JSON
        const response = await fetch('data/products.json');
        const data = await response.json();
        let products = data.products || [];
        
        // Merge với sản phẩm tùy chỉnh từ localStorage
        const customProducts = JSON.parse(localStorage.getItem('custom_products')) || [];
        allProducts = products.concat(customProducts);
        
        displayProducts(allProducts);
    } catch (err) {
        console.error('Lỗi load sản phẩm:', err);
        document.querySelector('.product-grid').innerHTML =
            '<p style="color:var(--text-muted); text-align:center; padding:2rem;">Không thể tải sản phẩm. Vui lòng thử lại sau.</p>';
        return;
    }

    // Tìm kiếm thời gian thực
    const searchInput = document.querySelector('#search-input');
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }

    // Lọc theo danh mục
    const categoryFilter = document.querySelector('#category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }

    // Lọc theo giá
    const priceFilter = document.querySelector('#price-filter');
    if (priceFilter) {
        priceFilter.addEventListener('change', applyFilters);
    }

    // Chế độ xem lưới/danh sách
    const btnGrid = document.querySelector('#btn-grid');
    const btnList = document.querySelector('#btn-list');
    const productGrid = document.querySelector('.product-grid');

    if (btnGrid) {
        btnGrid.addEventListener('click', () => {
            productGrid.classList.remove('list-view');
            productGrid.classList.add('grid-view');
            btnGrid.style.borderColor = 'var(--ocean-primary)';
            btnGrid.style.color = 'var(--ocean-primary)';
            if (btnList) {
                btnList.style.borderColor = '';
                btnList.style.color = '';
            }
        });
    }

    if (btnList) {
        btnList.addEventListener('click', () => {
            productGrid.classList.remove('grid-view');
            productGrid.classList.add('list-view');
            btnList.style.borderColor = 'var(--ocean-primary)';
            btnList.style.color = 'var(--ocean-primary)';
            if (btnGrid) {
                btnGrid.style.borderColor = '';
                btnGrid.style.color = '';
            }
        });
    }
}

function applyFilters() {
    const searchValue = (document.querySelector('#search-input')?.value || '').toLowerCase().trim();
    const categoryValue = document.querySelector('#category-filter')?.value || 'all';
    const priceValue = document.querySelector('#price-filter')?.value || 'all';

    let filtered = allProducts.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(searchValue);
        const matchCategory = categoryValue === 'all' || p.category === categoryValue;
        const matchPrice =
            priceValue === 'all' ||
            (priceValue === 'low' && p.price < 100000) ||
            (priceValue === 'high' && p.price >= 100000);

        return matchSearch && matchCategory && matchPrice;
    });

    displayProducts(filtered);
}

function displayProducts(data) {
    const container = document.querySelector('.product-grid');
    if (!container) return;

    if (data.length === 0) {
        container.innerHTML = `
            <div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:1rem;">🔍</div>
                Không tìm thấy sản phẩm phù hợp.
            </div>`;
        return;
    }

    container.innerHTML = data.map(item => `
        <div class="sanpham">
            <img src="${item.image}" alt="${item.name}"
                 onerror="this.src='https://placehold.co/400x300/1a2332/00d4ff?text=No+Image'">
            <h3>${item.name}</h3>
            <p class="price">${formatVND(item.price)}</p>
            <p style="font-size:0.85rem; color:var(--text-muted);">
                Loại: <span style="color:var(--ocean-primary)">${item.category === 'vip' ? 'Acc VIP' : 'Acc Reroll'}</span>
            </p>
            <div class="actions">
                <a href="detail.html?id=${item.id}" class="btn-detail">Chi tiết</a>
                <button onclick="addToCart(${item.id})" class="mua">Thêm vào giỏ</button>
            </div>
        </div>
    `).join('');
}
