document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const authTabs = document.querySelectorAll('.auth-tab');
    const userStatus = document.getElementById('user-status');
    const adminPanel = document.getElementById('admin-panel');
    const addProductForm = document.getElementById('add-product-form');
    const authPanels = document.querySelectorAll('.auth-panel');

    const ADMIN_CREDENTIALS = {
        username: 'admin',
        password: 'admin123',
        role: 'admin'
    };

    const DEFAULT_USER_ROLE = 'user';

    const DEFAULT_ACCOUNTS = [
        { username: ADMIN_CREDENTIALS.username, password: ADMIN_CREDENTIALS.password, role: 'admin' }
    ];

    function getSavedUser() {
        try {
            return JSON.parse(localStorage.getItem('currentUser'));
        } catch (err) {
            return null;
        }
    }

    function saveUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    function getStoredAccounts() {
        try {
            return JSON.parse(localStorage.getItem('accounts')) || [];
        } catch (err) {
            return [];
        }
    }

    function setStoredAccounts(accounts) {
        localStorage.setItem('accounts', JSON.stringify(accounts));
    }

    function seedDefaultAccounts() {
        const accounts = getStoredAccounts();
        if (!accounts.some(acc => acc.username === ADMIN_CREDENTIALS.username)) {
            setStoredAccounts(DEFAULT_ACCOUNTS.concat(accounts));
        }
    }

    function findAccount(username, password) {
        const accounts = getStoredAccounts();
        return accounts.find(acc => acc.username === username && acc.password === password) || null;
    }

    function accountExists(username) {
        const accounts = getStoredAccounts();
        return accounts.some(acc => acc.username === username);
    }

    function clearUser() {
        localStorage.removeItem('currentUser');
    }

    function renderUserStatus(user) {
        if (!user) {
            userStatus.textContent = 'Bạn chưa đăng nhập. Vui lòng đăng nhập bằng tài khoản admin để thêm tài khoản mới.';
            userStatus.style.background = 'rgba(255, 255, 255, 0.04)';
            adminPanel.classList.add('hidden');
            return;
        }

        if (user.role === 'admin') {
            userStatus.textContent = `Xin chào ${user.username}. Bạn đang ở chế độ quản trị viên.`;
            userStatus.style.background = 'rgba(46, 213, 115, 0.12)';
            adminPanel.classList.remove('hidden');
        } else {
            userStatus.textContent = `Xin chào ${user.username}. Bạn không có quyền admin để thêm tài khoản.`;
            userStatus.style.background = 'rgba(255, 149, 0, 0.12)';
            adminPanel.classList.add('hidden');
        }
    }

    function switchAuthPanel(targetId) {
        authTabs.forEach(tab => tab.classList.toggle('active', tab.dataset.target === targetId));
        authPanels.forEach(panel => panel.classList.toggle('hidden', panel.id !== targetId));
    }

    function initLoginForm() {
        if (!loginForm) return;

        loginForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();

            if (!username || !password) {
                alert('Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu');
                return;
            }

            const account = findAccount(username, password);
            if (!account) {
                alert('Tên đăng nhập hoặc mật khẩu không chính xác.');
                return;
            }

            saveUser({ username: account.username, role: account.role });
            renderUserStatus(account);
            updateNavUserInfo();

            if (account.role === 'admin') {
                alert('Đăng nhập admin thành công. Bạn có thể thêm tài khoản mới.');
            } else {
                alert('Đăng nhập thành công.');
            }
        });
    }

    function initRegisterForm() {
        if (!registerForm) return;

        registerForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const username = document.getElementById('register-username').value.trim();
            const password = document.getElementById('register-password').value.trim();
            const confirmPassword = document.getElementById('register-password-confirm').value.trim();

            if (!username || !password || !confirmPassword) {
                alert('Vui lòng nhập đầy đủ thông tin đăng ký.');
                return;
            }

            if (password !== confirmPassword) {
                alert('Mật khẩu xác nhận không khớp.');
                return;
            }

            if (accountExists(username)) {
                alert('Tài khoản này đã tồn tại. Vui lòng chọn tên khác.');
                return;
            }

            const accounts = getStoredAccounts();
            accounts.push({ username, password, role: DEFAULT_USER_ROLE });
            setStoredAccounts(accounts);
            registerForm.reset();
            alert('Đăng ký thành công. Vui lòng đăng nhập.');
            switchAuthPanel('login-panel');
        });
    }

    function getStoredProducts() {
        try {
            return JSON.parse(localStorage.getItem('custom_products')) || [];
        } catch (err) {
            return [];
        }
    }

    function setStoredProducts(products) {
        localStorage.setItem('custom_products', JSON.stringify(products));
    }

    function initAddProductForm() {
        const addProductForm = document.getElementById('add-product-form');
        if (!addProductForm) return;

        addProductForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const currentUser = getSavedUser();
            if (!currentUser || currentUser.role !== 'admin') {
                alert('Bạn không có quyền thực hiện thao tác này.');
                return;
            }

            const name = document.getElementById('new-product-name').value.trim();
            const price = parseInt(document.getElementById('new-product-price').value);
            const category = document.getElementById('new-product-category').value.trim();
            const image = document.getElementById('new-product-image').value.trim();
            const description = document.getElementById('new-product-desc').value.trim();

            if (!name || !price || !category || !image || !description) {
                alert('Vui lòng nhập đầy đủ thông tin sản phẩm.');
                return;
            }

            if (price < 1) {
                alert('Giá sản phẩm phải lớn hơn 0.');
                return;
            }

            const customProducts = getStoredProducts();
            const maxId = customProducts.length > 0 ? Math.max(...customProducts.map(p => p.id)) : 0;
            
            const newProduct = {
                id: Math.max(maxId + 1, 100),
                name,
                price,
                category,
                image,
                description
            };

            customProducts.push(newProduct);
            setStoredProducts(customProducts);
            addProductForm.reset();
            alert(`Đã thêm sản phẩm "${name}" thành công!`);
        });
    }

    seedDefaultAccounts();

    const existingUser = getSavedUser();
    renderUserStatus(existingUser);

    authTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            switchAuthPanel(this.dataset.target);
        });
    });

    document.querySelectorAll('.switch-auth').forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            switchAuthPanel(this.dataset.target);
        });
    });

    function updateNavUserInfo() {
        const currentUser = getSavedUser();
        const navUsername = document.getElementById('nav-username');
        const navLogoutBtn = document.getElementById('nav-logout-btn');

        if (navUsername && navLogoutBtn) {
            if (currentUser) {
                navUsername.textContent = `👤 ${currentUser.username}`;
                navUsername.classList.add('visible');
                navLogoutBtn.classList.remove('hidden');
            } else {
                navUsername.textContent = '';
                navUsername.classList.remove('visible');
                navLogoutBtn.classList.add('hidden');
            }
        }
    }

    function handleNavLogout() {
        const navLogoutBtn = document.getElementById('nav-logout-btn');
        if (navLogoutBtn) {
            navLogoutBtn.addEventListener('click', function () {
                clearUser();
                renderUserStatus(null);
                updateNavUserInfo();
                alert('Đăng xuất thành công.');
                if (loginForm) {
                    loginForm.reset();
                    switchAuthPanel('login-panel');
                }
            });
        }
    }

    initLoginForm();
    initRegisterForm();
    initAddProductForm();
    updateNavUserInfo();
    handleNavLogout();
});
