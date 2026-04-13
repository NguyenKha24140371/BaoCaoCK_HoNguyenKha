const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

async function getProductDetail() {
    if (!productId) {
        document.querySelector('.product-detail-container').innerHTML =
            '<p style="color:var(--text-muted); text-align:center; padding:3rem;">Không tìm thấy sản phẩm. <a href="products.html" style="color:var(--ocean-primary)">Quay lại danh sách</a></p>';
        return;
    }

    try {
        const response = await fetch('data/products.json');
        const data = await response.json();
        let products = data.products || [];
        
        // Merge với sản phẩm tùy chỉnh từ localStorage
        const customProducts = JSON.parse(localStorage.getItem('custom_products')) || [];
        products = products.concat(customProducts);
        
        const product = products.find(p => p.id == productId);

        if (!product) {
            document.querySelector('.product-detail-container').innerHTML =
                '<p style="color:var(--text-muted); text-align:center; padding:3rem;">Sản phẩm không tồn tại. <a href="products.html" style="color:var(--ocean-primary)">Quay lại danh sách</a></p>';
            return;
        }

        document.getElementById('product-name').innerText = product.name;
        document.getElementById('product-img').src = product.image;
        document.getElementById('product-img').onerror = function () {
            this.src = 'https://placehold.co/500x400/1a2332/00d4ff?text=No+Image';
        };
        document.getElementById('product-price').innerText = formatVND(product.price);
        document.getElementById('product-description').innerText = product.description;
        document.getElementById('product-category').innerText =
            product.category === 'vip' ? 'Acc VIP' : 'Acc Reroll';

        document.title = `${product.name} - ShopAcc`;

        const addBtn = document.querySelector('.btn-add-to-cart');
        if (addBtn) {
            addBtn.onclick = () => {
                const qty = parseInt(document.getElementById('quantity').value) || 1;
                addToCart(product.id, qty);
            };
        }
    } catch (err) {
        console.error('Lỗi load chi tiết sản phẩm:', err);
    }
}

document.addEventListener('DOMContentLoaded', getProductDetail);
