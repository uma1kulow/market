// LUXE STREET - Professional E-commerce Platform
// Advanced functionality with Wildberries-style features

console.log('📜 Script.js loading...');

// Global state management
class Store {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('luxeStreetCart')) || [];
        this.wishlist = JSON.parse(localStorage.getItem('luxeStreetWishlist')) || [];
        this.products = this.initializeProducts();
        this.currentUser = null;
    }

    initializeProducts() {
        return [
            {
                id: 1,
                name: 'Oversized Hoodie Premium',
                price: 8990,
                oldPrice: 12990,
                category: 'hoodies',
                brand: 'LUXE STREET',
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
                sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
                description: 'Премиальное худи в стиле oversized из высококачественного хлопка.',
                features: ['100% хлопок', 'Oversized крой', 'Мягкая внутренняя поверхность', 'Усиленные швы']
            },
            {
                id: 2,
                name: 'Cargo Pants Street',
                price: 12490,
                oldPrice: null,
                category: 'pants',
                brand: 'LUXE STREET',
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
                category: 'jackets',
                brand: 'LUXE STREET',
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
            },
            {
                id: 4,
                name: 'Streetwear T-Shirt',
                price: 4990,
                oldPrice: 6990,
                category: 'tshirts',
                brand: 'LUXE STREET',
                rating: 4.5,
                reviews: 203,
                badges: ['sale', 'bestseller'],
                images: [
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Белый', colorCode: '#FFFFFF', available: true },
                    { color: 'Красный', colorCode: '#FF0040', available: true },
                    { color: 'Серый', colorCode: '#808080', available: true }
                ],
                sizes: ['XS', 'S', 'M', 'L', 'XL']
            },
            {
                id: 5,
                name: 'Denim Jacket Vintage',
                price: 11990,
                oldPrice: null,
                category: 'jackets',
                brand: 'LUXE STREET',
                rating: 4.7,
                reviews: 78,
                badges: ['new'],
                images: [
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Синий', colorCode: '#4169E1', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Светло-синий', colorCode: '#87CEEB', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 6,
                name: 'Track Pants Sport',
                price: 7990,
                oldPrice: 9990,
                category: 'pants',
                brand: 'LUXE STREET',
                rating: 4.4,
                reviews: 92,
                badges: ['sale'],
                images: [
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Серый', colorCode: '#808080', available: true },
                    { color: 'Красный', colorCode: '#FF0040', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL', 'XXL']
            },
            {
                id: 7,
                name: 'Vintage Sweater',
                price: 9990,
                oldPrice: null,
                category: 'hoodies',
                brand: 'LUXE STREET',
                rating: 4.6,
                reviews: 64,
                badges: ['new'],
                images: [
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Коричневый', colorCode: '#8B4513', available: true },
                    { color: 'Зеленый', colorCode: '#556B2F', available: true },
                    { color: 'Бежевый', colorCode: '#F5F5DC', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 8,
                name: 'Urban Shorts',
                price: 5990,
                oldPrice: 7990,
                category: 'pants',
                brand: 'LUXE STREET',
                rating: 4.3,
                reviews: 45,
                badges: ['sale'],
                images: [
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Серый', colorCode: '#696969', available: true },
                    { color: 'Коричневый', colorCode: '#8B4513', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            // NEW PRODUCTS - EXPANDING DATABASE
            {
                id: 9,
                name: 'Tech Fleece Hoodie',
                price: 13990,
                oldPrice: 16990,
                category: 'hoodies',
                brand: 'LUXE STREET',
                rating: 4.9,
                reviews: 234,
                badges: ['new', 'bestseller'],
                images: [
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Темно-серый', colorCode: '#2F2F2F', available: true },
                    { color: 'Синий', colorCode: '#1E3A8A', available: true },
                    { color: 'Зеленый', colorCode: '#065F46', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL', 'XXL']
            },
            {
                id: 10,
                name: 'Leather Jacket Biker',
                price: 24990,
                oldPrice: null,
                category: 'jackets',
                brand: 'LUXE STREET',
                rating: 4.8,
                reviews: 67,
                badges: ['new'],
                images: [
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Коричневый', colorCode: '#8B4513', available: true },
                    { color: 'Темно-коричневый', colorCode: '#654321', available: false }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 11,
                name: 'Graphic Tee Vintage',
                price: 3990,
                oldPrice: 5990,
                category: 'tshirts',
                brand: 'LUXE STREET',
                rating: 4.4,
                reviews: 189,
                badges: ['sale'],
                images: [
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Белый', colorCode: '#FFFFFF', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Серый', colorCode: '#808080', available: true },
                    { color: 'Желтый', colorCode: '#FCD34D', available: true }
                ],
                sizes: ['XS', 'S', 'M', 'L', 'XL']
            },
            {
                id: 12,
                name: 'Jogger Pants Premium',
                price: 9990,
                oldPrice: null,
                category: 'pants',
                brand: 'LUXE STREET',
                rating: 4.7,
                reviews: 156,
                badges: ['bestseller'],
                images: [
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Серый', colorCode: '#6B7280', available: true },
                    { color: 'Темно-синий', colorCode: '#1E3A8A', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL', 'XXL']
            },
            {
                id: 13,
                name: 'Windbreaker Jacket',
                price: 8990,
                oldPrice: 11990,
                category: 'jackets',
                brand: 'LUXE STREET',
                rating: 4.5,
                reviews: 98,
                badges: ['sale'],
                images: [
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Красный', colorCode: '#DC2626', available: true },
                    { color: 'Синий', colorCode: '#2563EB', available: true },
                    { color: 'Зеленый', colorCode: '#16A34A', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 14,
                name: 'Polo Shirt Classic',
                price: 6990,
                oldPrice: null,
                category: 'tshirts',
                brand: 'LUXE STREET',
                rating: 4.6,
                reviews: 143,
                badges: ['new'],
                images: [
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Белый', colorCode: '#FFFFFF', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Темно-синий', colorCode: '#1E3A8A', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL', 'XXL']
            },
            {
                id: 15,
                name: 'Chino Pants Slim',
                price: 11490,
                oldPrice: 13990,
                category: 'pants',
                brand: 'LUXE STREET',
                rating: 4.8,
                reviews: 201,
                badges: ['sale', 'bestseller'],
                images: [
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Бежевый', colorCode: '#F5F5DC', available: true },
                    { color: 'Темно-синий', colorCode: '#1E3A8A', available: true },
                    { color: 'Хаки', colorCode: '#556B2F', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 16,
                name: 'Puffer Jacket Winter',
                price: 18990,
                oldPrice: null,
                category: 'jackets',
                brand: 'LUXE STREET',
                rating: 4.9,
                reviews: 87,
                badges: ['new'],
                images: [
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Темно-синий', colorCode: '#1E3A8A', available: true },
                    { color: 'Хаки', colorCode: '#556B2F', available: false }
                ],
                sizes: ['S', 'M', 'L', 'XL', 'XXL']
            },
            {
                id: 17,
                name: 'Long Sleeve Tee',
                price: 5490,
                oldPrice: 6990,
                category: 'tshirts',
                brand: 'LUXE STREET',
                rating: 4.3,
                reviews: 167,
                badges: ['sale'],
                images: [
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Белый', colorCode: '#FFFFFF', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Серый', colorCode: '#6B7280', available: true },
                    { color: 'Красный', colorCode: '#DC2626', available: true }
                ],
                sizes: ['XS', 'S', 'M', 'L', 'XL']
            },
            {
                id: 18,
                name: 'Zip Hoodie Sport',
                price: 10990,
                oldPrice: null,
                category: 'hoodies',
                brand: 'LUXE STREET',
                rating: 4.7,
                reviews: 112,
                badges: ['bestseller'],
                images: [
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Серый', colorCode: '#6B7280', available: true },
                    { color: 'Темно-синий', colorCode: '#1E3A8A', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL', 'XXL']
            },
            {
                id: 19,
                name: 'Denim Shorts Ripped',
                price: 6990,
                oldPrice: 8990,
                category: 'pants',
                brand: 'LUXE STREET',
                rating: 4.4,
                reviews: 89,
                badges: ['sale'],
                images: [
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Синий', colorCode: '#2563EB', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Светло-синий', colorCode: '#60A5FA', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 20,
                name: 'Varsity Jacket Retro',
                price: 16990,
                oldPrice: 21990,
                category: 'jackets',
                brand: 'LUXE STREET',
                rating: 4.8,
                reviews: 134,
                badges: ['sale', 'bestseller'],
                images: [
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Черно-белый', colorCode: '#000000', available: true },
                    { color: 'Красно-белый', colorCode: '#DC2626', available: true },
                    { color: 'Сине-белый', colorCode: '#2563EB', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 21,
                name: 'Tank Top Muscle',
                price: 2990,
                oldPrice: null,
                category: 'tshirts',
                brand: 'LUXE STREET',
                rating: 4.2,
                reviews: 76,
                badges: ['new'],
                images: [
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Белый', colorCode: '#FFFFFF', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Серый', colorCode: '#6B7280', available: true },
                    { color: 'Красный', colorCode: '#DC2626', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 22,
                name: 'Sweatpants Comfort',
                price: 8490,
                oldPrice: 9990,
                category: 'pants',
                brand: 'LUXE STREET',
                rating: 4.6,
                reviews: 198,
                badges: ['sale', 'bestseller'],
                images: [
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Серый', colorCode: '#6B7280', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Темно-синий', colorCode: '#1E3A8A', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL', 'XXL']
            },
            {
                id: 23,
                name: 'Trench Coat Classic',
                price: 22990,
                oldPrice: null,
                category: 'jackets',
                brand: 'LUXE STREET',
                rating: 4.9,
                reviews: 45,
                badges: ['new'],
                images: [
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Бежевый', colorCode: '#F5F5DC', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Темно-синий', colorCode: '#1E3A8A', available: false }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 24,
                name: 'Henley Shirt Long',
                price: 7490,
                oldPrice: 8990,
                category: 'tshirts',
                brand: 'LUXE STREET',
                rating: 4.5,
                reviews: 123,
                badges: ['sale'],
                images: [
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Белый', colorCode: '#FFFFFF', available: true },
                    { color: 'Серый', colorCode: '#6B7280', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Темно-синий', colorCode: '#1E3A8A', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 25,
                name: 'Cropped Hoodie Trendy',
                price: 9490,
                oldPrice: null,
                category: 'hoodies',
                brand: 'LUXE STREET',
                rating: 4.7,
                reviews: 167,
                badges: ['new', 'bestseller'],
                images: [
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Розовый', colorCode: '#EC4899', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Белый', colorCode: '#FFFFFF', available: true },
                    { color: 'Лавандовый', colorCode: '#A78BFA', available: true }
                ],
                sizes: ['XS', 'S', 'M', 'L', 'XL']
            },
            {
                id: 26,
                name: 'Wide Leg Jeans',
                price: 13490,
                oldPrice: 15990,
                category: 'pants',
                brand: 'LUXE STREET',
                rating: 4.8,
                reviews: 145,
                badges: ['sale', 'bestseller'],
                images: [
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Синий', colorCode: '#2563EB', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Светло-синий', colorCode: '#60A5FA', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 27,
                name: 'Blazer Casual Smart',
                price: 19990,
                oldPrice: null,
                category: 'jackets',
                brand: 'LUXE STREET',
                rating: 4.6,
                reviews: 78,
                badges: ['new'],
                images: [
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Темно-синий', colorCode: '#1E3A8A', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Серый', colorCode: '#6B7280', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            },
            {
                id: 28,
                name: 'Oversized Tee Graphic',
                price: 4490,
                oldPrice: 5990,
                category: 'tshirts',
                brand: 'LUXE STREET',
                rating: 4.4,
                reviews: 234,
                badges: ['sale'],
                images: [
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Белый', colorCode: '#FFFFFF', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Серый', colorCode: '#6B7280', available: true },
                    { color: 'Желтый', colorCode: '#FCD34D', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL', 'XXL']
            },
            {
                id: 29,
                name: 'Fleece Pullover Warm',
                price: 11990,
                oldPrice: null,
                category: 'hoodies',
                brand: 'LUXE STREET',
                rating: 4.8,
                reviews: 156,
                badges: ['bestseller'],
                images: [
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Коричневый', colorCode: '#8B4513', available: true },
                    { color: 'Зеленый', colorCode: '#16A34A', available: true },
                    { color: 'Черный', colorCode: '#000000', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL', 'XXL']
            },
            {
                id: 30,
                name: 'Skinny Jeans Classic',
                price: 10990,
                oldPrice: 12990,
                category: 'pants',
                brand: 'LUXE STREET',
                rating: 4.5,
                reviews: 289,
                badges: ['sale', 'bestseller'],
                images: [
                    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
                    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800'
                ],
                variants: [
                    { color: 'Черный', colorCode: '#000000', available: true },
                    { color: 'Синий', colorCode: '#2563EB', available: true },
                    { color: 'Серый', colorCode: '#6B7280', available: true },
                    { color: 'Белый', colorCode: '#FFFFFF', available: true }
                ],
                sizes: ['S', 'M', 'L', 'XL']
            }
        ];
    }

    // Cart methods
    addToCart(productId, variant = null, size = 'M', quantity = 1) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return false;

        const cartItem = {
            id: productId,
            name: product.name,
            price: product.price,
            image: product.images[0],
            variant: variant || product.variants[0],
            size: size,
            quantity: quantity,
            timestamp: Date.now()
        };

        const existingIndex = this.cart.findIndex(item => 
            item.id === productId && 
            item.variant?.color === cartItem.variant?.color && 
            item.size === size
        );

        if (existingIndex > -1) {
            this.cart[existingIndex].quantity += quantity;
        } else {
            this.cart.push(cartItem);
        }

        this.saveCart();
        this.updateCartUI();
        return true;
    }

    removeFromCart(productId, variant = null, size = null) {
        this.cart = this.cart.filter(item => 
            !(item.id === productId && 
              (!variant || item.variant?.color === variant.color) && 
              (!size || item.size === size))
        );
        this.saveCart();
        this.updateCartUI();
    }

    updateCartQuantity(productId, variant, size, newQuantity) {
        const item = this.cart.find(item => 
            item.id === productId && 
            item.variant?.color === variant?.color && 
            item.size === size
        );

        if (item) {
            if (newQuantity <= 0) {
                this.removeFromCart(productId, variant, size);
            } else {
                item.quantity = newQuantity;
                this.saveCart();
                this.updateCartUI();
            }
        }
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartUI();
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCartItemsCount() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
    }
    // Wishlist methods
    addToWishlist(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return false;

        if (!this.isInWishlist(productId)) {
            this.wishlist.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.images[0],
                timestamp: Date.now()
            });
            this.saveWishlist();
            this.updateWishlistUI();
            return true;
        }
        return false;
    }

    removeFromWishlist(productId) {
        this.wishlist = this.wishlist.filter(item => item.id !== productId);
        this.saveWishlist();
        this.updateWishlistUI();
    }

    isInWishlist(productId) {
        return this.wishlist.some(item => item.id === productId);
    }

    clearWishlist() {
        this.wishlist = [];
        this.saveWishlist();
        this.updateWishlistUI();
    }

    // Storage methods
    saveCart() {
        localStorage.setItem('luxeStreetCart', JSON.stringify(this.cart));
    }

    saveWishlist() {
        localStorage.setItem('luxeStreetWishlist', JSON.stringify(this.wishlist));
    }

    // UI update methods
    updateCartUI() {
        const cartCount = document.getElementById('cartCount');
        const count = this.getCartItemsCount();
        
        if (cartCount) {
            cartCount.textContent = count;
            cartCount.classList.toggle('show', count > 0);
        }
    }

    updateWishlistUI() {
        const wishlistCount = document.getElementById('wishlistCount');
        const count = this.wishlist.length;
        
        if (wishlistCount) {
            wishlistCount.textContent = count;
            wishlistCount.classList.toggle('show', count > 0);
        }

        // Update wishlist buttons
        document.querySelectorAll('.action-btn[data-action="wishlist"]').forEach(btn => {
            const productId = parseInt(btn.dataset.productId);
            btn.classList.toggle('active', this.isInWishlist(productId));
        });
    }
}

// Initialize store
console.log('🏪 Initializing Store...');
const store = new Store();
console.log('✅ Store initialized with', store.products.length, 'products');

// UI Manager
class UIManager {
    constructor() {
        this.modals = {
            cart: document.getElementById('cartModal'),
            wishlist: document.getElementById('wishlistModal'),
            quickView: document.getElementById('quickViewModal')
        };
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.notificationContainer = document.getElementById('notificationContainer');
    }

    showLoading() {
        if (this.loadingOverlay) {
            this.loadingOverlay.style.display = 'flex';
        }
    }

    hideLoading() {
        if (this.loadingOverlay) {
            this.loadingOverlay.style.display = 'none';
        }
    }

    showModal(modalName) {
        const modal = this.modals[modalName];
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Render modal content
            switch (modalName) {
                case 'cart':
                    this.renderCartModal();
                    break;
                case 'wishlist':
                    this.renderWishlistModal();
                    break;
            }
        }
    }

    hideModal(modalName) {
        const modal = this.modals[modalName];
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    hideAllModals() {
        Object.values(this.modals).forEach(modal => {
            modal.style.display = 'none';
        });
        document.body.style.overflow = 'auto';
    }

    showNotification(title, message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        const iconMap = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        notification.innerHTML = `
            <div class="notification-content">
                <i class="notification-icon ${iconMap[type]}"></i>
                <div class="notification-text">
                    <div class="notification-title">${title}</div>
                    <div class="notification-message">${message}</div>
                </div>
            </div>
        `;

        this.notificationContainer.appendChild(notification);

        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);

        // Auto remove
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }
    renderCartModal() {
        const cartItems = document.getElementById('cartItems');
        const cartSubtotal = document.getElementById('cartSubtotal');
        const cartTotal = document.getElementById('cartTotal');

        if (store.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">
                        <i class="fas fa-shopping-cart"></i>
                    </div>
                    <h3>Корзина пуста</h3>
                    <p>Добавьте товары для оформления заказа</p>
                    <button class="btn-primary" onclick="ui.hideModal('cart')">
                        Продолжить покупки
                    </button>
                </div>
            `;
            return;
        }

        cartItems.innerHTML = store.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-details">
                        ${item.variant ? `Цвет: ${item.variant.color}` : ''} 
                        ${item.size ? `• Размер: ${item.size}` : ''}
                    </div>
                    <div class="cart-item-price">${item.price.toLocaleString()} сом</div>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-selector">
                        <button class="qty-btn minus" onclick="store.updateCartQuantity(${item.id}, ${JSON.stringify(item.variant)}, '${item.size}', ${item.quantity - 1})">-</button>
                        <input type="number" class="qty-input" value="${item.quantity}" min="1" max="10" 
                               onchange="store.updateCartQuantity(${item.id}, ${JSON.stringify(item.variant)}, '${item.size}', parseInt(this.value))">
                        <button class="qty-btn plus" onclick="store.updateCartQuantity(${item.id}, ${JSON.stringify(item.variant)}, '${item.size}', ${item.quantity + 1})">+</button>
                    </div>
                    <button class="action-btn" onclick="store.removeFromCart(${item.id}, ${JSON.stringify(item.variant)}, '${item.size}')" title="Удалить">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');

        const subtotal = store.getCartTotal();
        cartSubtotal.textContent = `${subtotal.toLocaleString()} сом`;
        cartTotal.textContent = `${subtotal.toLocaleString()} сом`;
    }

    renderWishlistModal() {
        const wishlistItems = document.getElementById('wishlistItems');

        if (store.wishlist.length === 0) {
            wishlistItems.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">
                        <i class="fas fa-heart"></i>
                    </div>
                    <h3>Избранное пусто</h3>
                    <p>Добавьте товары в избранное</p>
                    <button class="btn-primary" onclick="ui.hideModal('wishlist')">
                        Продолжить покупки
                    </button>
                </div>
            `;
            return;
        }

        wishlistItems.innerHTML = store.wishlist.map(item => `
            <div class="wishlist-item">
                <div class="wishlist-item-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="wishlist-item-info">
                    <div class="wishlist-item-name">${item.name}</div>
                    <div class="wishlist-item-price">${item.price.toLocaleString()} сом</div>
                    <div class="wishlist-item-actions">
                        <button class="quick-btn primary" onclick="store.addToCart(${item.id}); ui.showNotification('Добавлено в корзину', '${item.name}')">
                            <i class="fas fa-shopping-cart"></i> В корзину
                        </button>
                        <button class="quick-btn secondary" onclick="store.removeFromWishlist(${item.id})">
                            <i class="fas fa-trash"></i> Удалить
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    showQuickView(productId) {
        const product = store.products.find(p => p.id === productId);
        if (!product) return;

        // Update modal content
        document.getElementById('quickViewTitle').textContent = product.name;
        document.getElementById('quickViewName').textContent = product.name;
        document.getElementById('quickViewPrice').textContent = `${product.price.toLocaleString()} сом`;
        
        if (product.oldPrice) {
            document.getElementById('quickViewOldPrice').textContent = `${product.oldPrice.toLocaleString()} сом`;
            document.getElementById('quickViewOldPrice').style.display = 'inline';
            const discount = Math.round((1 - product.price / product.oldPrice) * 100);
            document.getElementById('quickViewDiscount').textContent = `-${discount}%`;
            document.getElementById('quickViewDiscount').style.display = 'inline';
        } else {
            document.getElementById('quickViewOldPrice').style.display = 'none';
            document.getElementById('quickViewDiscount').style.display = 'none';
        }

        // Update main image
        document.getElementById('quickViewMainImage').src = product.images[0];

        // Update thumbnails
        const thumbnailsContainer = document.getElementById('quickViewThumbnails');
        thumbnailsContainer.innerHTML = product.images.map((image, index) => `
            <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="this.parentElement.parentElement.querySelector('.main-image img').src='${image}'; this.parentElement.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active')); this.classList.add('active');">
                <img src="${image}" alt="${product.name}" loading="lazy">
            </div>
        `).join('');

        // Update badges
        const badgesContainer = document.getElementById('quickViewBadges');
        badgesContainer.innerHTML = product.badges.map(badge => `
            <span class="product-badge ${badge}">${this.getBadgeText(badge)}</span>
        `).join('');

        // Update variants
        const variantsContainer = document.getElementById('quickViewVariants');
        if (product.variants && product.variants.length > 1) {
            variantsContainer.innerHTML = `
                <div class="option-group">
                    <label>Цвет:</label>
                    <div class="color-variants">
                        ${product.variants.map(variant => `
                            <div class="variant-option ${variant.available ? '' : 'disabled'}" 
                                 style="background-color: ${variant.colorCode}" 
                                 title="${variant.color}"
                                 onclick="if(${variant.available}) { this.parentElement.querySelectorAll('.variant-option').forEach(v => v.classList.remove('active')); this.classList.add('active'); }">
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            // Set first available variant as active
            const firstAvailable = variantsContainer.querySelector('.variant-option:not(.disabled)');
            if (firstAvailable) firstAvailable.classList.add('active');
        } else {
            variantsContainer.innerHTML = '';
        }

        // Update sizes based on product
        const sizesContainer = document.getElementById('quickViewSizes');
        if (product.sizes && product.sizes.length > 0) {
            sizesContainer.innerHTML = product.sizes.map(size => `
                <button class="size-option ${size === 'M' ? 'active' : ''}" data-size="${size}">${size}</button>
            `).join('');
        }

        // Setup size selection
        sizesContainer.querySelectorAll('.size-option').forEach(btn => {
            btn.addEventListener('click', () => {
                sizesContainer.querySelectorAll('.size-option').forEach(s => s.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // Setup quantity controls
        const qtyInput = document.querySelector('#quickViewModal .qty-input');
        const minusBtn = document.querySelector('#quickViewModal .qty-btn.minus');
        const plusBtn = document.querySelector('#quickViewModal .qty-btn.plus');

        if (minusBtn) {
            minusBtn.onclick = () => {
                const current = parseInt(qtyInput.value) || 1;
                if (current > 1) {
                    qtyInput.value = current - 1;
                }
            };
        }

        if (plusBtn) {
            plusBtn.onclick = () => {
                const current = parseInt(qtyInput.value) || 1;
                if (current < 10) {
                    qtyInput.value = current + 1;
                }
            };
        }

        // Setup action buttons
        document.getElementById('quickViewAddToCart').onclick = () => {
            const selectedVariant = product.variants?.find((v, i) => 
                variantsContainer.querySelector(`.variant-option:nth-child(${i + 1}).active`)
            ) || product.variants?.[0];
            const selectedSize = document.querySelector('#quickViewSizes .size-option.active')?.dataset.size || 'M';
            const quantity = parseInt(document.querySelector('#quickViewModal .qty-input').value) || 1;

            if (store.addToCart(productId, selectedVariant, selectedSize, quantity)) {
                this.showNotification('Добавлено в корзину', `${product.name} добавлен в корзину`);
                this.hideModal('quickView');
            }
        };

        document.getElementById('quickViewAddToWishlist').onclick = () => {
            if (store.isInWishlist(productId)) {
                store.removeFromWishlist(productId);
                this.showNotification('Удалено из избранного', `${product.name} удален из избранного`, 'info');
            } else {
                store.addToWishlist(productId);
                this.showNotification('Добавлено в избранное', `${product.name} добавлен в избранное`);
            }
        };

        this.showModal('quickView');
    }

    getBadgeText(badge) {
        const badgeTexts = {
            new: 'Новинка',
            sale: 'Скидка',
            bestseller: 'Хит',
            limited: 'Лимитед'
        };
        return badgeTexts[badge] || badge;
    }
}

// Initialize UI manager
console.log('🎨 Initializing UI Manager...');
const ui = new UIManager();
console.log('✅ UI Manager initialized');

// Product renderer
class ProductRenderer {
    static renderProductCard(product) {
        const isInWishlist = store.isInWishlist(product.id);
        const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
                    
                    ${product.badges.length > 0 ? `
                        <div class="product-badges">
                            ${product.badges.map(badge => `
                                <span class="product-badge ${badge}">${ui.getBadgeText(badge)}</span>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    <div class="product-actions">
                        <button class="action-btn ${isInWishlist ? 'active' : ''}" 
                                data-action="wishlist" 
                                data-product-id="${product.id}"
                                title="${isInWishlist ? 'Удалить из избранного' : 'Добавить в избранное'}">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button class="action-btn" 
                                data-action="quickview" 
                                data-product-id="${product.id}"
                                title="Быстрый просмотр">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn" 
                                data-action="compare" 
                                data-product-id="${product.id}"
                                title="Сравнить">
                            <i class="fas fa-balance-scale"></i>
                        </button>
                    </div>
                    
                    ${product.variants && product.variants.length > 1 ? `
                        <div class="product-variants">
                            ${product.variants.slice(0, 4).map(variant => `
                                <div class="variant-option ${variant.available ? '' : 'disabled'}" 
                                     style="background-color: ${variant.colorCode}" 
                                     title="${variant.color}">
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
                
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    
                    <div class="product-rating">
                        <div class="stars">
                            ${Array.from({length: 5}, (_, i) => `
                                <i class="fas fa-star ${i < Math.floor(product.rating) ? '' : 'inactive'}"></i>
                            `).join('')}
                        </div>
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    
                    <div class="product-price">
                        <span class="current-price">${product.price.toLocaleString()} сом</span>
                        ${product.oldPrice ? `
                            <span class="old-price">${product.oldPrice.toLocaleString()} сом</span>
                            <span class="discount">-${discount}%</span>
                        ` : ''}
                    </div>
                    
                    <div class="quick-actions">
                        <button class="quick-btn primary" 
                                onclick="store.addToCart(${product.id}); ui.showNotification('Добавлено в корзину', '${product.name}')">
                            <i class="fas fa-shopping-cart"></i>
                            В корзину
                        </button>
                        <button class="quick-btn buy-now" 
                                onclick="buyNow(${product.id})">
                            <i class="fas fa-bolt"></i>
                            Купить
                        </button>
                        <button class="quick-btn secondary" 
                                onclick="ui.showQuickView(${product.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    static renderProductGrid(products, containerId = 'productsGrid') {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (products.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">
                        <i class="fas fa-search"></i>
                    </div>
                    <h3>Товары не найдены</h3>
                    <p>Попробуйте изменить параметры поиска</p>
                </div>
            `;
            return;
        }

        container.innerHTML = products.map(product => ProductRenderer.renderProductCard(product)).join('');
        
        // Add event listeners
        this.addProductEventListeners(container);
    }

    static addProductEventListeners(container) {
        // Wishlist buttons
        container.querySelectorAll('[data-action="wishlist"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = parseInt(btn.dataset.productId);
                
                if (store.isInWishlist(productId)) {
                    store.removeFromWishlist(productId);
                    ui.showNotification('Удалено из избранного', 'Товар удален из избранного', 'info');
                } else {
                    store.addToWishlist(productId);
                    ui.showNotification('Добавлено в избранное', 'Товар добавлен в избранное');
                }
            });
        });

        // Quick view buttons
        container.querySelectorAll('[data-action="quickview"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = parseInt(btn.dataset.productId);
                ui.showQuickView(productId);
            });
        });

        // Product card click
        container.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.product-actions') && !e.target.closest('.quick-actions')) {
                    const productId = parseInt(card.dataset.productId);
                    // Navigate to product page
                    window.location.href = `product.html?id=${productId}`;
                }
            });
        });
    }
}

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 LUXE STREET - Initializing...');
    
    // Initialize UI
    store.updateCartUI();
    store.updateWishlistUI();
    
    // Render initial products
    ProductRenderer.renderProductGrid(store.products);
    
    // Setup event listeners
    setupEventListeners();
    
    // Setup tab functionality
    setupTabs();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Setup modals
    setupModals();
    
    console.log('🔥 LUXE STREET - Professional E-commerce Platform Loaded!');
});
// Event listeners setup
function setupEventListeners() {
    // Navigation buttons
    const cartBtn = document.getElementById('cartBtn');
    const wishlistBtn = document.getElementById('wishlistBtn');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', () => ui.showModal('cart'));
    }
    
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', () => ui.showModal('wishlist'));
    }
    
    // Cart actions
    const clearCartBtn = document.getElementById('clearCart');
    const checkoutBtn = document.getElementById('checkout');
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            if (confirm('Вы уверены, что хотите очистить корзину?')) {
                store.clearCart();
                ui.renderCartModal();
                ui.showNotification('Корзина очищена', 'Корзина успешно очищена', 'info');
            }
        });
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (store.cart.length === 0) {
                ui.showNotification('Ошибка', 'Корзина пуста!', 'error');
                return;
            }
            
            const total = store.getCartTotal();
            ui.showNotification('Заказ оформлен', `Заказ на сумму ${total.toLocaleString()} сом успешно оформлен!`, 'success');
            
            setTimeout(() => {
                store.clearCart();
                ui.hideModal('cart');
                ui.renderCartModal();
            }, 2000);
        });
    }
    
    // Wishlist actions
    const clearWishlistBtn = document.getElementById('clearWishlist');
    
    if (clearWishlistBtn) {
        clearWishlistBtn.addEventListener('click', () => {
            if (confirm('Вы уверены, что хотите очистить избранное?')) {
                store.clearWishlist();
                ui.renderWishlistModal();
                ui.showNotification('Избранное очищено', 'Избранное успешно очищено', 'info');
            }
        });
    }
}

// Tab functionality
function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all tabs
            tabBtns.forEach(tab => tab.classList.remove('active'));
            
            // Add active class to clicked tab
            btn.classList.add('active');
            
            // Filter products based on tab
            const filter = btn.dataset.tab;
            let filteredProducts = store.products;
            
            switch (filter) {
                case 'new':
                    filteredProducts = store.products.filter(p => p.badges.includes('new'));
                    break;
                case 'sale':
                    filteredProducts = store.products.filter(p => p.badges.includes('sale'));
                    break;
                case 'bestseller':
                    filteredProducts = store.products.filter(p => p.badges.includes('bestseller'));
                    break;
                default:
                    filteredProducts = store.products;
            }
            
            ProductRenderer.renderProductGrid(filteredProducts);
        });
    });
}

// Mobile menu setup
function setupMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close on background click
    if (mobileMenu) {
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
}

// Modal setup
function setupModals() {
    // Close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // Close on background click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // ESC key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            ui.hideAllModals();
        }
    });
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Buy Now function
function buyNow(productId) {
    const product = store.products.find(p => p.id === productId);
    if (!product) return;
    
    // Add to cart first
    store.addToCart(productId);
    
    // Show purchase modal
    showPurchaseModal(product);
}

function showPurchaseModal(product) {
    // Create purchase modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'purchaseModal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-shopping-bag"></i> Оформление заказа</h2>
                <button class="modal-close" onclick="closePurchaseModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="purchase-product">
                    <img src="${product.images[0]}" alt="${product.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
                    <div class="purchase-info">
                        <h3>${product.name}</h3>
                        <p class="purchase-price">${product.price.toLocaleString()} сом</p>
                    </div>
                </div>
                
                <div class="purchase-form">
                    <div class="form-group">
                        <label>Имя и фамилия *</label>
                        <input type="text" id="buyerName" placeholder="Введите ваше имя" required>
                    </div>
                    <div class="form-group">
                        <label>Номер телефона *</label>
                        <input type="tel" id="buyerPhone" placeholder="+996 XXX XXX XXX" required>
                    </div>
                    <div class="form-group">
                        <label>Адрес доставки *</label>
                        <textarea id="buyerAddress" placeholder="Введите адрес доставки" required></textarea>
                    </div>
                    <div class="form-group">
                        <label>Способ оплаты</label>
                        <select id="paymentMethod">
                            <option value="cash">Наличными при получении</option>
                            <option value="card">Банковской картой</option>
                            <option value="transfer">Банковский перевод</option>
                        </select>
                    </div>
                </div>
                
                <div class="purchase-total">
                    <div class="total-row">
                        <span>Товар:</span>
                        <span>${product.price.toLocaleString()} сом</span>
                    </div>
                    <div class="total-row">
                        <span>Доставка:</span>
                        <span>200 сом</span>
                    </div>
                    <div class="total-row total">
                        <span>Итого:</span>
                        <span>${(product.price + 200).toLocaleString()} сом</span>
                    </div>
                </div>
                
                <div class="purchase-actions">
                    <button class="btn-secondary" onclick="closePurchaseModal()">Отмена</button>
                    <button class="btn-primary" onclick="completePurchase(${product.id})">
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

function closePurchaseModal() {
    const modal = document.getElementById('purchaseModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.removeChild(modal);
        document.body.style.overflow = 'auto';
    }
}

function completePurchase(productId) {
    const product = store.products.find(p => p.id === productId);
    const name = document.getElementById('buyerName').value;
    const phone = document.getElementById('buyerPhone').value;
    const address = document.getElementById('buyerAddress').value;
    const paymentMethod = document.getElementById('paymentMethod').value;
    
    // Validate form
    if (!name || !phone || !address) {
        ui.showNotification('Ошибка', 'Пожалуйста, заполните все обязательные поля', 'error');
        return;
    }
    
    // Simulate order processing
    ui.showNotification('Заказ принят!', `Спасибо, ${name}! Ваш заказ на ${product.name} принят. Мы свяжемся с вами в течение часа.`, 'success');
    
    // Close modal
    closePurchaseModal();
    
    // Clear cart
    store.removeFromCart(productId);
    
    // Log order (in real app would send to server)
    console.log('Order placed:', {
        product: product.name,
        price: product.price + 200,
        customer: { name, phone, address },
        paymentMethod,
        timestamp: new Date().toISOString()
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});