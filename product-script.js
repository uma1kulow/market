// Product page specific functionality with dynamic product loading

// Get product ID from URL parameters
function getProductIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id')) || 1;
}

// Get product data (simplified version for product page)
function getProductById(id) {
    const products = [
        {
            id: 1,
            name: 'Oversized Hoodie Premium',
            price: 8990,
            oldPrice: 12990,
            rating: 4.8,
            reviews: 127,
            badges: ['new', 'bestseller'],
            images: [
                'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
            ],
            variants: [
                { color: 'Черный', colorCode: '#000000', available: true },
                { color: 'Серый', colorCode: '#808080', available: true },
                { color: 'Белый', colorCode: '#FFFFFF', available: true },
                { color: 'Красный', colorCode: '#FF0040', available: false }
            ],
            sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
        },
        {
            id: 2,
            name: 'Cargo Pants Street',
            price: 12490,
            oldPrice: null,
            rating: 4.6,
            reviews: 89,
            badges: ['bestseller'],
            images: [
                'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
            ],
            variants: [
                { color: 'Хаки', colorCode: '#556B2F', available: true },
                { color: 'Черный', colorCode: '#000000', available: true },
                { color: 'Бежевый', colorCode: '#F5F5DC', available: true }
            ],
            sizes: ['S', 'M', 'L', 'XL', 'XXL']
        },
        {
            id: 3,
            name: 'Bomber Jacket Classic',
            price: 15990,
            oldPrice: 19990,
            rating: 4.9,
            reviews: 156,
            badges: ['sale'],
            images: [
                'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
            ],
            variants: [
                { color: 'Черный', colorCode: '#000000', available: true },
                { color: 'Зеленый', colorCode: '#228B22', available: true },
                { color: 'Синий', colorCode: '#000080', available: false }
            ],
            sizes: ['S', 'M', 'L', 'XL']
        }
    ];
    
    return products.find(p => p.id === id) || products[0];
}

let currentProduct = null;
let cart = JSON.parse(localStorage.getItem('luxeStreetCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('luxeStreetWishlist')) || [];

// Initialize product page
document.addEventListener('DOMContentLoaded', function() {
    const productId = getProductIdFromURL();
    currentProduct = getProductById(productId);
    
    updateProductPageContent();
    initializeProductPage();
    setupProductEventListeners();
    updateCounters();
    updateWishlistButton();
});

function updateProductPageContent() {
    if (!currentProduct) return;
    
    document.title = `${currentProduct.name} - LUXE STREET`;
    
    const titleElement = document.querySelector('.product-title');
    if (titleElement) titleElement.textContent = currentProduct.name;
    
    const currentPriceElement = document.querySelector('.current-price');
    if (currentPriceElement) currentPriceElement.textContent = `${currentProduct.price.toLocaleString()} сом`;
    
    const oldPriceElement = document.querySelector('.old-price');
    const discountElement = document.querySelector('.discount');
    
    if (currentProduct.oldPrice) {
        if (oldPriceElement) {
            oldPriceElement.textContent = `${currentProduct.oldPrice.toLocaleString()} сом`;
            oldPriceElement.style.display = 'inline';
        }
        if (discountElement) {
            const discount = Math.round((1 - currentProduct.price / currentProduct.oldPrice) * 100);
            discountElement.textContent = `-${discount}%`;
            discountElement.style.display = 'inline';
        }
    } else {
        if (oldPriceElement) oldPriceElement.style.display = 'none';
        if (discountElement) discountElement.style.display = 'none';
    }
    
    const ratingTextElement = document.querySelector('.rating-text');
    if (ratingTextElement) ratingTextElement.textContent = `(${currentProduct.reviews} отзывов)`;
    
    const badgesContainer = document.querySelector('.product-badges');
    if (badgesContainer && currentProduct.badges) {
        badgesContainer.innerHTML = currentProduct.badges.map(badge => {
            const badgeTexts = {
                new: 'Новинка',
                sale: 'Скидка',
                bestseller: 'Хит продаж',
                limited: 'Лимитед'
            };
            return `<span class="badge ${badge}">${badgeTexts[badge] || badge}</span>`;
        }).join('');
    }
    
    const mainImage = document.getElementById('mainImage');
    if (mainImage && currentProduct.images && currentProduct.images.length > 0) {
        mainImage.src = currentProduct.images[0];
    }
    
    const thumbnailsContainer = document.querySelector('.thumbnail-images');
    if (thumbnailsContainer && currentProduct.images) {
        thumbnailsContainer.innerHTML = currentProduct.images.map((image, index) => `
            <img class="thumbnail ${index === 0 ? 'active' : ''}" 
                 src="${image}" 
                 alt="Product view ${index + 1}" 
                 loading="lazy">
        `).join('');
    }
    
    const colorOptionsContainer = document.querySelector('.color-options');
    if (colorOptionsContainer && currentProduct.variants) {
        colorOptionsContainer.innerHTML = currentProduct.variants.map((variant, index) => `
            <div class="color-option ${index === 0 ? 'active' : ''} ${!variant.available ? 'disabled' : ''}" 
                 data-color="${variant.color}" 
                 style="background: ${variant.colorCode}${variant.colorCode === '#FFFFFF' ? '; border: 2px solid #ddd' : ''}">
            </div>
        `).join('');
    }
    
    const sizeOptionsContainer = document.querySelector('.size-options');
    if (sizeOptionsContainer && currentProduct.sizes) {
        sizeOptionsContainer.innerHTML = currentProduct.sizes.map((size, index) => `
            <div class="size-option ${size === 'M' ? 'active' : ''}" data-size="${size}">${size}</div>
        `).join('');
    }
}

function initializeProductPage() {
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function() {
            thumbnails.forEach(thumb => thumb.classList.remove('active'));
            this.classList.add('active');
            
            if (currentProduct && currentProduct.images) {
                mainImage.src = currentProduct.images[index];
            }
            
            mainImage.style.opacity = '0.5';
            setTimeout(() => {
                mainImage.style.opacity = '1';
            }, 200);
        });
    });
    
    const colorOptions = document.querySelectorAll('.color-option');
    const selectedColorSpan = document.getElementById('selectedColor');
    
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            if (this.classList.contains('disabled')) return;
            
            colorOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            if (selectedColorSpan) {
                selectedColorSpan.textContent = this.dataset.color;
            }
            
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    const sizeOptions = document.querySelectorAll('.size-option');
    const selectedSizeSpan = document.getElementById('selectedSize');
    
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            sizeOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            if (selectedSizeSpan) {
                selectedSizeSpan.textContent = this.dataset.size;
            }
        });
    });
    
    const qtyInput = document.querySelector('.qty-input');
    const minusBtn = document.querySelector('.qty-btn.minus');
    const plusBtn = document.querySelector('.qty-btn.plus');
    
    if (minusBtn) {
        minusBtn.addEventListener('click', function() {
            let currentValue = parseInt(qtyInput.value);
            if (currentValue > 1) {
                qtyInput.value = currentValue - 1;
            }
        });
    }
    
    if (plusBtn) {
        plusBtn.addEventListener('click', function() {
            let currentValue = parseInt(qtyInput.value);
            if (currentValue < 10) {
                qtyInput.value = currentValue + 1;
            }
        });
    }
    
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            this.classList.add('active');
            const targetPanel = document.getElementById(targetTab);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

function setupProductEventListeners() {
    const addToCartBtn = document.getElementById('addToCartBtn');
    
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const selectedColor = document.querySelector('.color-option.active')?.dataset.color || 'Черный';
            const selectedSize = document.querySelector('.size-option.active')?.dataset.size || 'M';
            const quantity = parseInt(document.querySelector('.qty-input')?.value) || 1;
            
            addToCart(currentProduct.id, quantity, selectedColor, selectedSize);
            
            const originalText = this.innerHTML;
            this.innerHTML = '<span class="btn-text">Добавлено!</span><span class="btn-icon">✓</span>';
            this.style.background = '#00aa00';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
            }, 2000);
            
            showNotification(`${currentProduct.name} добавлен в корзину!`, 'success');
        });
    }
    
    // Buy Now functionality
    const buyNowBtn = document.getElementById('buyNowBtn');
    
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            const selectedColor = document.querySelector('.color-option.active')?.dataset.color || 'Черный';
            const selectedSize = document.querySelector('.size-option.active')?.dataset.size || 'M';
            const quantity = parseInt(document.querySelector('.qty-input')?.value) || 1;
            
            // Add to cart first
            addToCart(currentProduct.id, quantity, selectedColor, selectedSize);
            
            // Show purchase modal (we'll use a simple version for product page)
            showProductPurchaseModal(currentProduct, selectedColor, selectedSize, quantity);
        });
    }
    
    const wishlistBtn = document.querySelector('.wishlist-btn');
    
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function() {
            toggleWishlist(currentProduct.id);
        });
    }
    
    const cartBtn = document.getElementById('cartBtn');
    const wishlistNavBtn = document.getElementById('wishlistBtn');
    
    if (cartBtn) cartBtn.addEventListener('click', () => window.location.href = 'index.html');
    if (wishlistNavBtn) wishlistNavBtn.addEventListener('click', () => window.location.href = 'index.html');
    
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            document.getElementById('mobileMenu').classList.add('active');
        });
    }
    
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', () => {
            document.getElementById('mobileMenu').classList.remove('active');
        });
    }
}

function addToCart(productId, quantity = 1, color = 'Черный', size = 'M') {
    const existingItem = cart.find(item => 
        item.id === productId && 
        item.color === color && 
        item.size === size
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: currentProduct.name,
            price: currentProduct.price,
            image: currentProduct.images ? currentProduct.images[0] : '',
            quantity: quantity,
            color: color,
            size: size
        });
    }
    
    localStorage.setItem('luxeStreetCart', JSON.stringify(cart));
    updateCounters();
}

function toggleWishlist(productId) {
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showNotification(`${currentProduct.name} удален из избранного`, 'info');
        updateWishlistButton(false);
    } else {
        wishlist.push({
            id: productId,
            name: currentProduct.name,
            price: currentProduct.price,
            image: currentProduct.images ? currentProduct.images[0] : ''
        });
        showNotification(`${currentProduct.name} добавлен в избранное!`, 'success');
        updateWishlistButton(true);
    }
    
    localStorage.setItem('luxeStreetWishlist', JSON.stringify(wishlist));
    updateCounters();
}

function updateCounters() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const wishlistCount = wishlist.length;
    
    const cartCountElement = document.querySelector('.cart-count');
    const wishlistCountElement = document.querySelector('.wishlist-count');
    
    if (cartCountElement) cartCountElement.textContent = cartCount;
    if (wishlistCountElement) wishlistCountElement.textContent = wishlistCount;
}

function updateWishlistButton(isInWishlist = null) {
    const button = document.querySelector('.wishlist-btn');
    if (!button) return;
    
    const heart = button.querySelector('span');
    
    if (isInWishlist === null) {
        isInWishlist = wishlist.some(item => item.id === currentProduct.id);
    }
    
    if (heart) {
        if (isInWishlist) {
            heart.textContent = '♥';
            button.style.color = '#ff0040';
        } else {
            heart.textContent = '♡';
            button.style.color = '';
        }
    }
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

console.log('🛍️ Product page loaded successfully! Dynamic product loading working!');

function showProductPurchaseModal(product, color, size, quantity) {
    // Create purchase modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'productPurchaseModal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-shopping-bag"></i> Оформление заказа</h2>
                <button class="modal-close" onclick="closeProductPurchaseModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="purchase-product">
                    <img src="${product.images[0]}" alt="${product.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
                    <div class="purchase-info">
                        <h3>${product.name}</h3>
                        <p>Цвет: ${color} • Размер: ${size} • Количество: ${quantity}</p>
                        <p class="purchase-price">${(product.price * quantity).toLocaleString()} сом</p>
                    </div>
                </div>
                
                <div class="purchase-form">
                    <div class="form-group">
                        <label>Имя и фамилия *</label>
                        <input type="text" id="productBuyerName" placeholder="Введите ваше имя" required>
                    </div>
                    <div class="form-group">
                        <label>Номер телефона *</label>
                        <input type="tel" id="productBuyerPhone" placeholder="+996 XXX XXX XXX" required>
                    </div>
                    <div class="form-group">
                        <label>Адрес доставки *</label>
                        <textarea id="productBuyerAddress" placeholder="Введите адрес доставки" required></textarea>
                    </div>
                    <div class="form-group">
                        <label>Способ оплаты</label>
                        <select id="productPaymentMethod">
                            <option value="cash">Наличными при получении</option>
                            <option value="card">Банковской картой</option>
                            <option value="transfer">Банковский перевод</option>
                        </select>
                    </div>
                </div>
                
                <div class="purchase-total">
                    <div class="total-row">
                        <span>Товар (${quantity} шт.):</span>
                        <span>${(product.price * quantity).toLocaleString()} сом</span>
                    </div>
                    <div class="total-row">
                        <span>Доставка:</span>
                        <span>200 сом</span>
                    </div>
                    <div class="total-row total">
                        <span>Итого:</span>
                        <span>${(product.price * quantity + 200).toLocaleString()} сом</span>
                    </div>
                </div>
                
                <div class="purchase-actions">
                    <button class="btn-secondary" onclick="closeProductPurchaseModal()">Отмена</button>
                    <button class="btn-primary" onclick="completeProductPurchase(${product.id}, '${color}', '${size}', ${quantity})">
                        <i class="fas fa-check"></i> Оформить заказ
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeProductPurchaseModal() {
    const modal = document.getElementById('productPurchaseModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.removeChild(modal);
        document.body.style.overflow = 'auto';
    }
}

function completeProductPurchase(productId, color, size, quantity) {
    const product = currentProduct;
    const name = document.getElementById('productBuyerName').value;
    const phone = document.getElementById('productBuyerPhone').value;
    const address = document.getElementById('productBuyerAddress').value;
    const paymentMethod = document.getElementById('productPaymentMethod').value;
    
    // Validate form
    if (!name || !phone || !address) {
        showNotification('Пожалуйста, заполните все обязательные поля', 'error');
        return;
    }
    
    // Simulate order processing
    showNotification(`Спасибо, ${name}! Ваш заказ на ${product.name} (${color}, ${size}) принят. Мы свяжемся с вами в течение часа.`, 'success');
    
    // Close modal
    closeProductPurchaseModal();
    
    // Log order (in real app would send to server)
    console.log('Order placed:', {
        product: product.name,
        color,
        size,
        quantity,
        price: product.price * quantity + 200,
        customer: { name, phone, address },
        paymentMethod,
        timestamp: new Date().toISOString()
    });
}