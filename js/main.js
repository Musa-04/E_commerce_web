let products = [];

/* ==================== TOAST NOTIFICATION ==================== */
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = type === 'success' ? '✅' : type === 'info' ? 'ℹ️' : '⚠️';
    toast.innerHTML = `<span class="toast-icon">${icon}</span> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

/* ==================== LOADING SKELETONS ==================== */
function showSkeletons(container, count = 8) {
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
        container.innerHTML += `
            <div class="skeleton-card">
                <div class="skeleton-img"></div>
                <div class="skeleton-text"></div>
                <div class="skeleton-text short"></div>
            </div>`;
    }
}

/* ==================== HERO SLIDER ==================== */
let currentSlide = 0;
let slideInterval = null;

const heroSlides = [
    {
        title: "New Arrivals 2026",
        subtitle: "Discover the latest in tech, fashion, and lifestyle.",
        cta: "Shop Now →",
        bg: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 40%, #16213e 100%)",
        accent: "#6c5ce7"
    },
    {
        title: "Premium Audio",
        subtitle: "Immerse yourself in world-class sound. Up to 20% off.",
        cta: "Explore Audio →",
        bg: "linear-gradient(135deg, #0a0a0f 0%, #1e1e30 40%, #2d1b69 100%)",
        accent: "#a855f7"
    },
    {
        title: "Gaming Collection",
        subtitle: "Level up with consoles, accessories & more.",
        cta: "View Gaming →",
        bg: "linear-gradient(135deg, #0a0a0f 0%, #0d1f2d 40%, #1a3a4a 100%)",
        accent: "#00cec9"
    },
    {
        title: "Style Essentials",
        subtitle: "Sneakers, watches, and beauty — curated for you.",
        cta: "Browse Collection →",
        bg: "linear-gradient(135deg, #0a0a0f 0%, #2d1a1a 40%, #3a1616 100%)",
        accent: "#ff6b6b"
    }
];

function initSlider() {
    const slider = document.getElementById('heroSlider');
    if (!slider) return;

    // Build slides
    let slidesHTML = '';
    heroSlides.forEach((slide, i) => {
        slidesHTML += `
            <div class="hero-slide ${i === 0 ? 'active' : ''}" data-index="${i}" style="background: ${slide.bg}">
                <div class="slide-orb slide-orb-1" style="background: radial-gradient(circle, ${slide.accent}22, transparent 70%)"></div>
                <div class="slide-orb slide-orb-2" style="background: radial-gradient(circle, ${slide.accent}15, transparent 70%)"></div>
                <div class="slide-content">
                    <h1>${slide.title}</h1>
                    <p>${slide.subtitle}</p>
                    <button onclick="goToShop()">${slide.cta}</button>
                </div>
            </div>`;
    });

    // Dots
    let dotsHTML = '<div class="slider-dots">';
    heroSlides.forEach((_, i) => {
        dotsHTML += `<button class="slider-dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></button>`;
    });
    dotsHTML += '</div>';

    // Arrows
    const arrowsHTML = `
        <button class="slider-arrow slider-prev" onclick="prevSlide()">‹</button>
        <button class="slider-arrow slider-next" onclick="nextSlide()">›</button>`;

    slider.innerHTML = slidesHTML + dotsHTML + arrowsHTML;

    // Auto-play
    startAutoSlide();
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    if (!slides.length) return;

    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide = index;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');

    // Reset auto-slide
    startAutoSlide();
}

function nextSlide() {
    goToSlide((currentSlide + 1) % heroSlides.length);
}

function prevSlide() {
    goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);
}

function startAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
}

/* ==================== FETCH PRODUCTS ==================== */
async function fetchProducts() {
    const container = document.getElementById('productContainer');
    const featured = document.getElementById('featuredProducts');

    showSkeletons(container);
    showSkeletons(featured, 4);

    // Use custom products + admin added products
    let allProducts = [];
    if (typeof customProducts !== 'undefined') {
        allProducts = [...customProducts];
    }
    
    const adminProducts = JSON.parse(localStorage.getItem('adminProducts')) || [];
    allProducts = [...allProducts, ...adminProducts];

    if (allProducts.length > 0) {
        products = allProducts;
        displayProducts(products);
        displayFeatured(products);
        displayNewArrivals(products);
        return;
    }

    // Fallback to API
    try {
        const res = await fetch('https://dummyjson.com/products?limit=0');
        const data = await res.json();
        products = data.products;
        displayProducts(products);
        displayFeatured(products);
        displayNewArrivals(products);
    } catch (err) {
        if (container) container.innerHTML = '<h2>Failed to load products. Please try again later.</h2>';
        if (featured) featured.innerHTML = '<h2>Failed to load products.</h2>';
    }
}

/* ==================== DISPLAY PRODUCTS ==================== */
function displayProducts(productList) {
    const container = document.getElementById('productContainer');
    if (!container) return;

    container.innerHTML = '';

    const countEl = document.getElementById('productCount');
    if (countEl) {
        countEl.innerHTML = `<span style="color: var(--text-muted); font-size: 13px; padding: 0 40px;">Showing <strong style="color: var(--text-primary);">${productList.length}</strong> products</span>`;
    }

    if (productList.length === 0) {
        container.innerHTML = '<h2>No products found 😢</h2>';
        return;
    }

    productList.forEach((p, index) => {
        const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
        const discount = p.discountPercentage ? `<span class="card-discount">${Math.round(p.discountPercentage)}% OFF</span>` : '';

        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${Math.min(index * 0.04, 1)}s`;
        card.innerHTML = `
            <div class="card-img-wrap">
                <img src="${p.thumbnail}" alt="${p.title}" loading="lazy" />
                ${discount ? `<div class="card-badge-discount">${discount}</div>` : ''}
            </div>
            <div class="card-info">
                <h3 title="${p.title}">${p.title}</h3>
                <p class="card-category">${p.category}</p>
                <p class="card-price">$${p.price.toLocaleString()}</p>
                <p class="card-rating"><span class="stars">${stars}</span> ${p.rating.toFixed(1)}</p>
                <button onclick="addToCart(${p.id})">🛒 Add to Cart</button>
            </div>
        `;
        container.appendChild(card);
    });
}

/* ==================== FEATURED PRODUCTS (HOME) ==================== */
function displayFeatured(productList) {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    container.innerHTML = '';

    const featured = [...productList]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);

    featured.forEach((p, index) => {
        const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="card-img-wrap">
                <img src="${p.thumbnail}" alt="${p.title}" loading="lazy" />
            </div>
            <div class="card-info">
                <h3 title="${p.title}">${p.title}</h3>
                <p class="card-category">${p.category}</p>
                <p class="card-price">$${p.price.toLocaleString()}</p>
                <p class="card-rating"><span class="stars">${stars}</span> ${p.rating.toFixed(1)}</p>
                <button onclick="addToCart(${p.id})">🛒 Add to Cart</button>
            </div>
        `;
        container.appendChild(card);
    });
}

/* ==================== NEW ARRIVALS (HOME) ==================== */
function displayNewArrivals(productList) {
    const container = document.getElementById('newArrivals');
    if (!container) return;

    container.innerHTML = '';

    // Show last 4 products as "new arrivals"
    const arrivals = [...productList].slice(-4);

    arrivals.forEach((p, index) => {
        const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="card-img-wrap">
                <img src="${p.thumbnail}" alt="${p.title}" loading="lazy" />
                <div class="card-badge-discount"><span class="card-new-badge">NEW</span></div>
            </div>
            <div class="card-info">
                <h3 title="${p.title}">${p.title}</h3>
                <p class="card-category">${p.category}</p>
                <p class="card-price">$${p.price.toLocaleString()}</p>
                <p class="card-rating"><span class="stars">${stars}</span> ${p.rating.toFixed(1)}</p>
                <button onclick="addToCart(${p.id})">🛒 Add to Cart</button>
            </div>
        `;
        container.appendChild(card);
    });
}

/* ==================== CATEGORY CAROUSEL (HOME) ==================== */
function initCategoryCarousel() {
    const container = document.getElementById('categoryCarousel');
    if (!container) return;

    const categories = [
        { slug: 'smartphones', name: 'Phones', icon: '📱', color: '#6c5ce7' },
        { slug: 'laptops', name: 'Laptops', icon: '💻', color: '#00cec9' },
        { slug: 'audio', name: 'Audio', icon: '🎧', color: '#a855f7' },
        { slug: 'watches', name: 'Watches', icon: '⌚', color: '#f9ca24' },
        { slug: 'sneakers', name: 'Sneakers', icon: '👟', color: '#ff6b6b' },
        { slug: 'beauty', name: 'Beauty', icon: '💄', color: '#fd79a8' },
        { slug: 'gaming', name: 'Gaming', icon: '🎮', color: '#00b894' },
        { slug: 'home', name: 'Home', icon: '🏠', color: '#74b9ff' },
    ];

    categories.forEach((cat, i) => {
        const el = document.createElement('a');
        el.href = 'pages/shop/shop.html';
        el.className = 'category-card';
        el.style.animationDelay = `${i * 0.08}s`;
        el.innerHTML = `
            <div class="category-icon" style="background: ${cat.color}22; color: ${cat.color}">${cat.icon}</div>
            <span>${cat.name}</span>
        `;
        container.appendChild(el);
    });
}

/* ==================== FILTER ==================== */
function filterProducts(category, btn) {
    if (btn) {
        document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    if (category === 'all') {
        displayProducts(products);
        return;
    }

    const filtered = products.filter(p =>
        p.category.toLowerCase() === category.toLowerCase()
    );

    displayProducts(filtered);
}

/* ==================== SEARCH ==================== */
function searchProducts(q) {
    const filtered = products.filter(p =>
        p.title.toLowerCase().includes(q.toLowerCase()) ||
        p.category.toLowerCase().includes(q.toLowerCase()) ||
        p.description.toLowerCase().includes(q.toLowerCase())
    );
    displayProducts(filtered);
}

/* ==================== CART HELPERS ==================== */
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const badges = document.querySelectorAll('#cartBadge');
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    badges.forEach(badge => {
        if (count > 0) {
            badge.textContent = count;
            badge.style.display = 'inline-flex';
            badge.style.background = 'var(--accent)';
            badge.style.color = 'white';
            badge.style.fontSize = '11px';
            badge.style.fontWeight = '700';
            badge.style.padding = '1px 7px';
            badge.style.borderRadius = '20px';
            badge.style.marginLeft = '4px';
            badge.style.minWidth = '18px';
            badge.style.justifyContent = 'center';
        } else {
            badge.textContent = '';
            badge.style.display = 'none';
        }
    });
}

/* ==================== ADD TO CART ==================== */
function addToCart(id) {
    let cart = getCart();
    let product = products.find(p => p.id === id);
    if (!product) return;

    let existing = cart.find(i => i.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id,
            name: product.title,
            price: product.price,
            image: product.thumbnail,
            quantity: 1
        });
    }

    saveCart(cart);
    showToast(`${product.title} added to cart!`);
}

/* ==================== CART DISPLAY ==================== */
function displayCart() {
    const container = document.getElementById('cartContainer');
    const totalEl = document.getElementById('total');
    const totalSection = document.getElementById('cartTotalSection');
    const subtitleEl = document.getElementById('cartSubtitle');
    if (!container) return;

    let cart = getCart();
    let total = 0;
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 80px 20px;">
                <div style="font-size: 64px; margin-bottom: 20px;">🛒</div>
                <h2 style="color: var(--text-secondary); font-weight: 500; margin-bottom: 10px;">Your cart is empty</h2>
                <p style="color: var(--text-muted); margin-bottom: 30px;">Looks like you haven't added anything yet.</p>
                <a href="../shop/shop.html" style="
                    display: inline-block;
                    padding: 14px 32px;
                    background: var(--gradient-primary);
                    color: white;
                    text-decoration: none;
                    border-radius: var(--radius-xl);
                    font-weight: 600;
                    font-size: 14px;
                ">Start Shopping →</a>
            </div>`;
        if (totalEl) totalEl.innerText = '';
        if (totalSection) totalSection.style.display = 'none';
        if (subtitleEl) subtitleEl.textContent = 'Your cart is currently empty.';
        return;
    }

    if (totalSection) totalSection.style.display = 'block';
    if (subtitleEl) subtitleEl.textContent = `You have ${cart.length} item${cart.length > 1 ? 's' : ''} in your cart.`;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        const el = document.createElement('div');
        el.className = 'cart-item';
        el.style.animationDelay = `${index * 0.08}s`;
        el.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <span class="item-price">$${(item.price * item.quantity).toLocaleString()}</span>
                <div class="qty-controls">
                    <button onclick="decreaseQty(${item.id})">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQty(${item.id})">+</button>
                </div>
                <button onclick="removeItem(${item.id})" class="remove-btn">✕ Remove</button>
            </div>`;
        container.appendChild(el);
    });

    if (totalEl) totalEl.innerText = '$' + total.toLocaleString();
}

/* ==================== CART ACTIONS ==================== */
function increaseQty(id) {
    let cart = getCart();
    let item = cart.find(i => i.id === id);
    if (item) item.quantity++;
    saveCart(cart);
    displayCart();
}

function decreaseQty(id) {
    let cart = getCart();
    let item = cart.find(i => i.id === id);
    if (item) {
        item.quantity--;
        if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
    }
    saveCart(cart);
    displayCart();
}

function removeItem(id) {
    let cart = getCart();
    const item = cart.find(i => i.id === id);
    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    displayCart();
    if (item) showToast(`${item.name} removed from cart`, 'info');
}

/* ==================== AUTHENTICATION ==================== */
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const errorEl = document.getElementById('registerError');

    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (users.find(u => u.email === email)) {
        errorEl.style.display = 'block';
        return;
    }

    const newUser = { id: Date.now(), name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    showToast('Registration successful! Welcome.', 'success');
    
    setTimeout(() => {
        window.location.href = '../../index.html';
    }, 1000);
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorEl = document.getElementById('loginError');

    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        errorEl.style.display = 'block';
        return;
    }

    localStorage.setItem('currentUser', JSON.stringify(user));
    showToast('Login successful!', 'success');
    
    setTimeout(() => {
        window.location.href = '../../index.html';
    }, 1000);
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    showToast('Logged out successfully.', 'info');
    setTimeout(() => {
        window.location.reload();
    }, 500);
}

function checkAuthStatus() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const authLink = document.getElementById('navAuthLink');
    const ordersLink = document.getElementById('navOrdersLink');
    if (!authLink) return;

    if (user) {
        authLink.innerText = `👋 ${user.name.split(' ')[0]} (Logout)`;
        authLink.href = '#';
        authLink.onclick = (e) => {
            e.preventDefault();
            handleLogout();
        };
        if (ordersLink) ordersLink.style.display = 'inline-block';
    } else {
        if (ordersLink) ordersLink.style.display = 'none';
    }
}

function handleCheckout() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        showToast('Please log in to checkout.', 'info');
        setTimeout(() => {
            window.location.href = '../auth/login.html';
        }, 1500);
        return;
    }
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutForm = document.getElementById('checkoutForm');
    
    if (checkoutBtn && checkoutForm) {
        checkoutBtn.style.display = 'none';
        checkoutForm.style.display = 'block';
        
        const nameInput = document.getElementById('checkoutName');
        if (nameInput) nameInput.value = user.name;
    } else {
        showToast('🚀 Checkout successful! Proceeding to payment...', 'success');
    }
}

function placeOrder(e) {
    e.preventDefault();
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (!user || cart.length === 0) return;
    
    const newOrder = {
        id: 'ORD-' + Math.floor(Math.random() * 1000000),
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'Processing'
    };
    
    let userOrders = JSON.parse(localStorage.getItem(`orders_${user.email}`)) || [];
    userOrders.push(newOrder);
    localStorage.setItem(`orders_${user.email}`, JSON.stringify(userOrders));
    
    showToast('🎉 Order placed successfully!', 'success');
    
    localStorage.removeItem('cart');
    
    setTimeout(() => {
        window.location.href = '../orders/orders.html';
    }, 2000);
}

/* ==================== ORDERS PAGE DISPLAY ==================== */
function displayOrders() {
    const container = document.getElementById('ordersContainer');
    if (!container) return;
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <h2 style="color: var(--text-secondary);">Please log in to view your orders.</h2>
            </div>
        `;
        return;
    }
    
    const userOrders = JSON.parse(localStorage.getItem(`orders_${user.email}`)) || [];
    container.innerHTML = '';
    
    if (userOrders.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <div style="font-size: 48px; margin-bottom: 20px;">📦</div>
                <h2 style="color: var(--text-primary); margin-bottom: 15px;">No orders yet</h2>
                <p style="color: var(--text-muted); margin-bottom: 30px;">You haven't placed any orders yet.</p>
                <a href="../shop/shop.html" style="
                    display: inline-block;
                    padding: 14px 32px;
                    background: var(--gradient-primary);
                    color: white;
                    text-decoration: none;
                    border-radius: var(--radius-xl);
                    font-weight: 600;
                    font-size: 14px;
                ">Start Shopping →</a>
            </div>
        `;
        return;
    }
    
    const orderList = [...userOrders].reverse();
    
    orderList.forEach((order, index) => {
        let itemsHtml = '';
        order.items.forEach(item => {
            itemsHtml += `
                <div class="order-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="order-item-info">
                        <div class="order-item-title">${item.name}</div>
                        <div class="order-item-qty">Qty: ${item.quantity}  ×  $${item.price.toLocaleString()}</div>
                    </div>
                    <div class="order-item-price">$${(item.price * item.quantity).toLocaleString()}</div>
                </div>
            `;
        });
        
        const card = document.createElement('div');
        card.className = 'order-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="order-header">
                <div>
                    <div class="order-id">${order.id}</div>
                    <div class="order-date">Placed on ${order.date}</div>
                </div>
                <div class="order-status">${order.status}</div>
            </div>
            <div class="order-items">
                ${itemsHtml}
            </div>
            <div class="order-footer">
                <div class="order-total">Order Total: $${order.total.toLocaleString()}</div>
            </div>
        `;
        container.appendChild(card);
    });
}

/* ==================== NAVIGATION ==================== */
function goToShop() {
    window.location.href = 'pages/shop/shop.html';
}

/* ==================== INIT ==================== */
fetchProducts();
displayCart();
updateCartBadge();
initSlider();
initCategoryCarousel();
checkAuthStatus();