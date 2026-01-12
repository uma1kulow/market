// Catalog page functionality with full filtering and sorting

// Extended product database for catalog
const catalogProducts = [
    { id: 1, name: 'Oversized Hoodie', price: 8990, image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'hoodies', badge: 'new' },
    { id: 2, name: 'Cargo Pants', price: 12490, image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'pants', badge: '' },
    { id: 3, name: 'Bomber Jacket', price: 15990, image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'jackets', badge: '' },
    { id: 4, name: 'Streetwear T-Shirt', price: 4990, image: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'tshirts', badge: 'sale' },
    { id: 5, name: 'Denim Jacket', price: 11990, image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'jackets', badge: '' },
    { id: 6, name: 'Track Pants', price: 7990, image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'pants', badge: 'new' },
    { id: 7, name: 'Vintage Sweater', price: 9990, image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'hoodies', badge: '' },
    { id: 8, name: 'Urban Shorts', price: 5990, image: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'pants', badge: 'sale' },
    { id: 9, name: 'Leather Jacket', price: 18990, image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'jackets', badge: '' },
    { id: 10, name: 'Graphic Tee', price: 3990, image: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'tshirts', badge: 'new' },
    { id: 11, name: 'Zip Hoodie', price: 10990, image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'hoodies', badge: '' },
    { id: 12, name: 'Jogger Pants', price: 6990, image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'pants', badge: 'sale' },
    { id: 13, name: 'Windbreaker', price: 13990, image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'jackets', badge: 'new' },
    { id: 14, name: 'Long Sleeve Tee', price: 4490, image: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'tshirts', badge: '' },
    { id: 15, name: 'Puffer Jacket', price: 16990, image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'jackets', badge: '' },
    { id: 16, name: 'Polo Shirt', price: 5490, image: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'tshirts', badge: 'sale' },
    { id: 17, name: 'Pullover Hoodie', price: 9490, image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'hoodies', badge: 'new' },
    { id: 18, name: 'Chino Pants', price: 8490, image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'pants', badge: '' },
    { id: 19, name: 'Baseball Cap', price: 2990, image: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'accessories', badge: 'new' },
    { id: 20, name: 'Backpack', price: 7490, image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400&h=500', category: 'accessories', badge: '' }
];

// Filter and display state
let currentProducts = [...catalogProducts];
let displayedProducts = [];
let currentPage = 1;
const productsPerPage = 8;
let currentView = 'grid';

// Filter state
let activeFilters = {
    categories: ['all'],
    priceMin: 0,
    priceMax: 20000,
    sizes: [],
    sort: 'default'
};

// Initialize catalog page
document.addEventListener('DOMContentLoaded', function() {
    initializeCatalog();
    setupCatalogEventListeners();
    updateCounters();
    renderProducts();
});

function initializeCatalog() {
    // Initialize price range sliders
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    const minPriceSpan = document.getElementById('minPrice');
    const maxPriceSpan = document.getElementById('maxPrice');
    
    priceMin.addEventListener('input', function() {
        activeFilters.priceMin = parseInt(this.value);
        minPriceSpan.textContent = `${parseInt(this.value).toLocaleString()} сом`;
        applyFilters();
    });
    
    priceMax.addEventListener('input', function() {
        activeFilters.priceMax = parseInt(this.value);
        maxPriceSpan.textContent = `${parseInt(this.value).toLocaleString()} сом`;
        applyFilters();
    });
    
    // Initialize category filters
    const categoryCheckboxes = document.querySelectorAll('.filter-options input[type="checkbox"]');
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.value === 'all') {
                if (this.checked) {
                    activeFilters.categories = ['all'];
                    categoryCheckboxes.forEach(cb => {
                        if (cb.value !== 'all') cb.checked = false;
                    });
                }
            } else {
                if (this.checked) {
                    // Remove 'all' if specific category is selected
                    const allCheckbox = document.querySelector('input[value="all"]');
                    allCheckbox.checked = false;
                    
                    if (!activeFilters.categories.includes(this.value)) {
                        activeFilters.categories = activeFilters.categories.filter(cat => cat !== 'all');
                        activeFilters.categories.push(this.value);
                    }
                } else {
                    activeFilters.categories = activeFilters.categories.filter(cat => cat !== this.value);
                    if (activeFilters.categories.length === 0) {
                        activeFilters.categories = ['all'];
                        document.querySelector('input[value="all"]').checked = true;
                    }
                }
            }
            applyFilters();
        });
    });
    
    // Initialize size filters
    const sizeFilters = document.querySelectorAll('.size-filter');
    sizeFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            this.classList.toggle('active');
            const size = this.dataset.size;
            
            if (this.classList.contains('active')) {
                if (!activeFilters.sizes.includes(size)) {
                    activeFilters.sizes.push(size);
                }
            } else {
                activeFilters.sizes = activeFilters.sizes.filter(s => s !== size);
            }
            applyFilters();
        });
    });
    
    // Initialize sort
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', function() {
        activeFilters.sort = this.value;
        applyFilters();
    });
    
    // View toggle
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentView = this.dataset.view;
            toggleView();
        });
    });
    
    // Clear filters
    document.querySelector('.clear-filters').addEventListener('click', clearAllFilters);
    
    // Load more
    document.getElementById('loadMoreBtn').addEventListener('click', loadMoreProducts);
}

function setupCatalogEventListeners() {
    // Use the same event listeners from main script
    // Navigation icons
    document.getElementById('cartBtn').addEventListener('click', openCartModal);
    document.getElementById('wishlistBtn').addEventListener('click', openWishlistModal);
    document.getElementById('searchBtn').addEventListener('click', openSearchModal);
    
    // Mobile menu
    document.getElementById('mobileMenuToggle').addEventListener('click', openMobileMenu);
    document.getElementById('mobileMenuClose').addEventListener('click', closeMobileMenu);
    
    // Close mobile menu on background click
    document.getElementById('mobileMenu').addEventListener('click', function(e) {
        if (e.target === this) {
            closeMobileMenu();
        }
    });
    
    // Modal close buttons
    document.getElementById('closeCart').addEventListener('click', closeCartModal);
    document.getElementById('closeWishlist').addEventListener('click', closeWishlistModal);
    document.getElementById('closeSearch').addEventListener('click', closeSearchModal);
    document.getElementById('closeQuickView').addEventListener('click', closeQuickViewModal);
    
    // Close modals on outside click
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
    
    // ESC key to close modals and mobile menu
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
            closeMobileMenu();
        }
    });
    
    // Search functionality
    document.getElementById('searchButton').addEventListener('click', performSearch);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Cart actions
    document.getElementById('clearCart').addEventListener('click', clearCart);
    document.getElementById('checkout').addEventListener('click', checkout);
    
    // Wishlist actions
    document.getElementById('clearWishlist').addEventListener('click', clearWishlist);
}

function applyFilters() {
    let filtered = [...catalogProducts];
    
    // Category filter
    if (!activeFilters.categories.includes('all')) {
        filtered = filtered.filter(product => 
            activeFilters.categories.includes(product.category)
        );
    }
    
    // Price filter
    filtered = filtered.filter(product => 
        product.price >= activeFilters.priceMin && 
        product.price <= activeFilters.priceMax
    );
    
    // Size filter (for demo, we'll assume all products have all sizes)
    // In real app, products would have size arrays
    
    // Sort
    switch (activeFilters.sort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
        default:
            // Keep original order
            break;
    }
    
    currentProducts = filtered;
    currentPage = 1;
    renderProducts();
    updateResultsCount();
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const startIndex = 0;
    const endIndex = currentPage * productsPerPage;
    displayedProducts = currentProducts.slice(startIndex, endIndex);
    
    if (displayedProducts.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <h3>Товары не найдены</h3>
                <p>Попробуйте изменить параметры фильтрации</p>
                <button onclick="clearAllFilters()">Сбросить фильтры</button>
            </div>
        `;
        document.getElementById('loadMoreBtn').style.display = 'none';
        return;
    }
    
    grid.innerHTML = displayedProducts.map(product => `
        <div class="product-card filter-animation" data-product="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">
            ${product.badge ? `<div class="product-badge ${product.badge}">${getBadgeText(product.badge)}</div>` : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="quick-view" data-product="${product.id}">Быстрый просмотр</button>
                    <button class="add-to-cart" data-product="${product.id}">В корзину</button>
                    <button class="add-to-wishlist" data-product="${product.id}">♡</button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-details">
                    <h3>${product.name}</h3>
                    <p class="product-price">${product.price.toLocaleString()} сом</p>
                </div>
                <div class="product-actions">
                    <div class="product-colors">
                        <span class="color-dot" style="background: #000"></span>
                        <span class="color-dot" style="background: #666"></span>
                        <span class="color-dot" style="background: #fff; border: 1px solid #ddd"></span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Setup product event listeners
    setupProductEventListeners();
    
    // Setup 3D effects
    setupProductCardEffects();
    
    // Update load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (endIndex >= currentProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
    
    // Update wishlist buttons
    updateAllWishlistButtons();
}

function setupProductEventListeners() {
    // Product action buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.product);
            addToCart(productId);
        });
    });
    
    document.querySelectorAll('.add-to-wishlist').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.product);
            toggleWishlist(productId);
        });
    });
    
    document.querySelectorAll('.quick-view').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.product);
            openQuickView(productId);
        });
    });
}

function loadMoreProducts() {
    currentPage++;
    renderProducts();
}

function toggleView() {
    const grid = document.getElementById('productsGrid');
    if (currentView === 'list') {
        grid.classList.add('list-view');
    } else {
        grid.classList.remove('list-view');
    }
}

function clearAllFilters() {
    // Reset all filters
    activeFilters = {
        categories: ['all'],
        priceMin: 0,
        priceMax: 20000,
        sizes: [],
        sort: 'default'
    };
    
    // Reset UI
    document.querySelector('input[value="all"]').checked = true;
    document.querySelectorAll('.filter-options input[type="checkbox"]').forEach(cb => {
        if (cb.value !== 'all') cb.checked = false;
    });
    
    document.getElementById('priceMin').value = 0;
    document.getElementById('priceMax').value = 20000;
    document.getElementById('minPrice').textContent = '0 сом';
    document.getElementById('maxPrice').textContent = '20,000 сом';
    
    document.querySelectorAll('.size-filter').forEach(filter => {
        filter.classList.remove('active');
    });
    
    document.getElementById('sortSelect').value = 'default';
    
    applyFilters();
}

function updateResultsCount() {
    const count = currentProducts.length;
    const showing = Math.min(currentPage * productsPerPage, count);
    document.getElementById('resultsCount').textContent = `Показано: ${showing} из ${count} товаров`;
}

function getBadgeText(badge) {
    switch (badge) {
        case 'new': return 'Новинка';
        case 'sale': return 'Скидка';
        default: return '';
    }
}

// Use the same functions from main script for cart, wishlist, etc.
let cart = JSON.parse(localStorage.getItem('luxeStreetCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('luxeStreetWishlist')) || [];

function addToCart(productId) {
    const product = catalogProducts.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCounters();
    showNotification(`${product.name} добавлен в корзину!`, 'success');
    animateCartIcon();
}

function toggleWishlist(productId) {
    const product = catalogProducts.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showNotification(`${product.name} удален из избранного`, 'info');
        updateWishlistButton(productId, false);
    } else {
        wishlist.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image
        });
        showNotification(`${product.name} добавлен в избранное!`, 'success');
        updateWishlistButton(productId, true);
    }
    
    saveWishlist();
    updateCounters();
    animateWishlistIcon();
}

function openQuickView(productId) {
    const product = catalogProducts.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('quickViewTitle').textContent = 'Быстрый просмотр';
    document.getElementById('quickViewImg').src = product.image;
    document.getElementById('quickViewName').textContent = product.name;
    document.getElementById('quickViewPrice').textContent = `${product.price.toLocaleString()} сом`;
    
    // Setup quick view buttons
    document.getElementById('quickViewAddToCart').onclick = () => {
        addToCart(productId);
        closeQuickViewModal();
    };
    
    document.getElementById('quickViewAddToWishlist').onclick = () => {
        toggleWishlist(productId);
    };
    
    document.getElementById('quickViewModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Include all the helper functions from main script
function updateCounters() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const wishlistCount = wishlist.length;
    
    document.querySelector('.cart-count').textContent = cartCount;
    document.querySelector('.wishlist-count').textContent = wishlistCount;
}

function updateWishlistButton(productId, isInWishlist) {
    const button = document.querySelector(`[data-product="${productId}"].add-to-wishlist`);
    if (button) {
        button.textContent = isInWishlist ? '♥' : '♡';
        button.style.color = isInWishlist ? '#ff0040' : '';
    }
}

function updateAllWishlistButtons() {
    document.querySelectorAll('.add-to-wishlist').forEach(button => {
        const productId = parseInt(button.dataset.product);
        const isInWishlist = wishlist.some(item => item.id === productId);
        updateWishlistButton(productId, isInWishlist);
    });
}

function saveCart() {
    localStorage.setItem('luxeStreetCart', JSON.stringify(cart));
}

function saveWishlist() {
    localStorage.setItem('luxeStreetWishlist', JSON.stringify(wishlist));
}

function animateCartIcon() {
    const cartIcon = document.getElementById('cartBtn');
    cartIcon.style.transform = 'scale(1.3)';
    cartIcon.style.color = '#00aa00';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
        cartIcon.style.color = '';
    }, 300);
}

function animateWishlistIcon() {
    const wishlistIcon = document.getElementById('wishlistBtn');
    wishlistIcon.style.transform = 'scale(1.3)';
    wishlistIcon.style.color = '#ff6b9d';
    setTimeout(() => {
        wishlistIcon.style.transform = 'scale(1)';
        wishlistIcon.style.color = '';
    }, 300);
}

function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const colors = {
        success: '#00aa00',
        error: '#ff0040',
        info: '#333'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        z-index: 10001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 3D Effects for product cards
function setupProductCardEffects() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
        });
    });
}

// Modal functions (simplified for catalog page)
function openCartModal() {
    showNotification('Корзина открыта! Функционал доступен на главной странице.', 'info');
}

function openWishlistModal() {
    showNotification('Избранное открыто! Функционал доступен на главной странице.', 'info');
}

function openSearchModal() {
    showNotification('Поиск открыт! Функционал доступен на главной странице.', 'info');
}

function closeCartModal() {}
function closeWishlistModal() {}
function closeSearchModal() {}
function closeQuickViewModal() {
    document.getElementById('quickViewModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}
function closeAllModals() {
    closeQuickViewModal();
}

// Mobile menu functions
function openMobileMenu() {
    document.getElementById('mobileMenu').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    document.getElementById('mobileMenu').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Global function for mobile menu links
window.closeMobileMenu = closeMobileMenu;

function performSearch() {}
function clearCart() {}
function checkout() {}
function clearWishlist() {}

console.log('🛍️ Catalog page loaded successfully! Full filtering and sorting enabled!');