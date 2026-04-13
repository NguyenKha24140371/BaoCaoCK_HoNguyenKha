// Xóa sản phẩm khỏi giỏ hàng
function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

// Cập nhật số lượng sản phẩm trong giỏ
function updateQuantity(productId, quantity) {
    quantity = parseInt(quantity);
    if (isNaN(quantity) || quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(p => p.id === productId);

    if (item) {
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        displayCart();
    }
}

// Hiển thị giỏ hàng
function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartBody = document.querySelector('#cart-items');
    const totalPriceEl = document.querySelector('#cart-total-price');

    if (!cartBody) return;

    if (cart.length === 0) {
        cartBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 3rem; color: var(--text-muted);">
                    <div style="font-size:3rem; margin-bottom:1rem;">🛒</div>
                    Giỏ hàng của bạn đang trống!
                </td>
            </tr>`;
        if (totalPriceEl) totalPriceEl.innerText = '0 ₫';
        return;
    }

    let totalPrice = 0;
    cartBody.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;

        return `
            <tr>
                <td data-label="Sản phẩm">
                    <div style="display:flex; align-items:center; gap:0.8rem;">
                        <img src="${item.image}" alt="${item.name}" 
                             style="width:60px; height:60px; object-fit:cover; border-radius:6px; flex-shrink:0;"
                             onerror="this.src='https://placehold.co/60x60/1a2332/00d4ff?text=IMG'">
                        <strong>${item.name}</strong>
                    </div>
                </td>
                <td data-label="Giá">${formatVND(item.price)}</td>
                <td data-label="Số lượng">
                    <div style="display:flex; align-items:center; gap:0.5rem;">
                        <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" class="btn-qty">−</button>
                        <input type="number" value="${item.quantity}" min="1"
                               onchange="updateQuantity(${item.id}, parseInt(this.value))"
                               style="width:55px; padding:0.3rem; text-align:center; background:var(--dark-bg-2); color:var(--text-light); border:1px solid var(--border-color); border-radius:4px;">
                        <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" class="btn-qty">+</button>
                    </div>
                </td>
                <td data-label="Tổng cộng"><strong style="color:var(--forest-primary)">${formatVND(itemTotal)}</strong></td>
                <td data-label="Thao tác">
                    <button onclick="removeFromCart(${item.id})" class="btn-remove">Xóa</button>
                </td>
            </tr>
        `;
    }).join('');

    if (totalPriceEl) {
        totalPriceEl.innerText = formatVND(totalPrice);
    }
}

// Load giỏ hàng khi trang tải
document.addEventListener('DOMContentLoaded', function () {
    displayCart();
});
