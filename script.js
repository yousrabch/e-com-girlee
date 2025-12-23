// Products Data
const products = [
    {
        id: 1,
        name: "Floral Summer Dress",
        category: "clothing",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        rating: 4.5,
        description: "Lightweight floral dress perfect for summer days"
    },
    {
        id: 2,
        name: "Heart Pendant Necklace",
        category: "jewelry",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        rating: 4.8,
        description: "Silver heart pendant necklace with chain"
    },
    {
        id: 3,
        name: "Pink Backpack",
        category: "bags",
        price: 45.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        rating: 4.3,
        description: "Stylish pink backpack with multiple compartments"
    },
    {
        id: 4,
        name: "Hair Accessory Set",
        category: "accessories",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        rating: 4.6,
        description: "Set of 10 hair clips and bands in various colors"
    },
    {
        id: 5,
        name: "Denim Jacket",
        category: "clothing",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        rating: 4.7,
        description: "Classic denim jacket with embroidered details"
    },
    {
        id: 6,
        name: "Stackable Rings",
        category: "jewelry",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        rating: 4.4,
        description: "Set of 5 adjustable stackable rings"
    },
    {
        id: 7,
        name: "Crossbody Bag",
        category: "bags",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80",
        rating: 4.5,
        description: "Leather crossbody bag with adjustable strap"
    },
    {
        id: 8,
        name: "Sunglasses",
        category: "accessories",
        price: 22.99,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80",
        rating: 4.2,
        description: "Trendy cat-eye sunglasses with UV protection"
    }
];

//acount 
const sign = document.querySelector (".fa-user");

sign.addEventListener("click" , () =>{
    window.location.href = 'account.html'
});

// Cart State - FIXED: Start with empty cart
let cart = [];
// Load cart from localStorage if it exists
if (localStorage.getItem('cart')) {
    try {
        cart = JSON.parse(localStorage.getItem('cart'));
        // Validate cart structure
        if (!Array.isArray(cart)) {
            cart = [];
            localStorage.removeItem('cart');
        }
    } catch (e) {
        console.error('Error parsing cart from localStorage:', e);
        cart = [];
        localStorage.removeItem('cart');
    }
}

let currentFilter = 'all';

// DOM Elements
const navLinks = document.getElementById('navLinks');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const productsGrid = document.getElementById('productsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const newsletterForm = document.getElementById('newsletterForm');
const emptyCartMessage = document.getElementById('emptyCartMessage');

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();
    setupEventListeners();
    renderCart(); // Initialize cart display
});

// Render Products
function renderProducts() {
    productsGrid.innerHTML = '';
    
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(product => product.category === currentFilter);
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                </div>
                <p>${product.description}</p>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                    <button class="wishlist-btn"><i class="far fa-heart"></i></button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        });
    });
    
    // Add event listeners to wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const icon = e.target.tagName === 'I' ? e.target : e.target.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            
            // Show feedback
            const productName = e.target.closest('.product-card').querySelector('.product-title').textContent;
            if (icon.classList.contains('fas')) {
                showNotification(`${productName} added to wishlist!`, 'success');
            }
        });
    });
}

// Generate star rating HTML
function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Add product to cart - FIXED VERSION
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // Check if product is already in cart
    const existingItemIndex = cart.findIndex(item => item.id === productId);
    
    if (existingItemIndex !== -1) {
        // Product exists, increase quantity
        cart[existingItemIndex].quantity += 1;
    } else {
        // Add new product to cart
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // Update cart in localStorage
    try {
        localStorage.setItem('cart', JSON.stringify(cart));
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
    
    // Update UI
    updateCartCount();
    renderCart(); // Update cart display immediately
    showNotification(`${product.name} added to cart!`, 'success');
}

// Show notification message
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Update cart count in header - FIXED VERSION
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => {
        // Ensure quantity is a number
        const quantity = Number(item.quantity) || 0;
        return total + quantity;
    }, 0);
    
    // Update cart count display
    cartCount.textContent = totalItems;
    
    // Show/hide cart count badge
    if (totalItems > 0) {
        cartCount.style.display = 'flex';
    } else {
        cartCount.style.display = 'none';
    }
}

// Render cart items - FIXED VERSION
function renderCart() {
    // Clear cart items container
    cartItems.innerHTML = '';
    
    // Check if cart is empty
    if (!cart || cart.length === 0) {
        // Show empty cart message
        const emptyCartDiv = document.createElement('div');
        emptyCartDiv.className = 'cart-empty';
        emptyCartDiv.innerHTML = `
            <i class="fas fa-shopping-cart"></i>
            <p>Your cart is empty</p>
            <p>Add some products to get started!</p>
        `;
        cartItems.appendChild(emptyCartDiv);
        
        // Update total to $0.00
        cartTotal.textContent = '$0.00';
        
        // Disable checkout button
        checkoutBtn.disabled = true;
        checkoutBtn.classList.add('disabled');
        
        return;
    }
    
    let totalPrice = 0;
    
    // Render each cart item
    cart.forEach(item => {
        // Validate item data
        if (!item || !item.price || !item.quantity) {
            console.error('Invalid cart item:', item);
            return;
        }
        
        const itemPrice = parseFloat(item.price) || 0;
        const itemQuantity = parseInt(item.quantity) || 1;
        const itemTotal = itemPrice * itemQuantity;
        totalPrice += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image || 'https://via.placeholder.com/80'}" alt="${item.name || 'Product'}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name || 'Unknown Product'}</h4>
                <div class="cart-item-price">$${itemPrice.toFixed(2)}</div>
                <div class="cart-item-actions">
                    <button class="quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                    <span class="cart-item-quantity">${itemQuantity}</span>
                    <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // Update total
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
    
    // Enable checkout button
    checkoutBtn.disabled = false;
    checkoutBtn.classList.remove('disabled');
    
    // Add event listeners to cart item buttons
    document.querySelectorAll('.decrease-quantity').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id || e.target.closest('.decrease-quantity').dataset.id);
            updateQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.increase-quantity').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id || e.target.closest('.increase-quantity').dataset.id);
            updateQuantity(productId, 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.remove-item').dataset.id);
            removeFromCart(productId);
        });
    });
}

// Update item quantity in cart - FIXED VERSION
function updateQuantity(productId, change) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        // Update quantity
        cart[itemIndex].quantity += change;
        
        // Remove item if quantity is 0 or less
        if (cart[itemIndex].quantity <= 0) {
            const itemName = cart[itemIndex].name;
            cart.splice(itemIndex, 1);
            showNotification(`${itemName} removed from cart`, 'info');
        } else {
            // Quantity changed but not removed
            showNotification(`Quantity updated`, 'info');
        }
        
        // Update localStorage
        try {
            localStorage.setItem('cart', JSON.stringify(cart));
        } catch (e) {
            console.error('Error saving to localStorage:', e);
        }
        
        // Update UI
        updateCartCount();
        renderCart();
    }
}

// Remove item from cart - FIXED VERSION
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        const itemName = cart[itemIndex].name;
        cart.splice(itemIndex, 1);
        
        // Update localStorage
        try {
            localStorage.setItem('cart', JSON.stringify(cart));
        } catch (e) {
            console.error('Error saving to localStorage:', e);
        }
        
        // Update UI
        updateCartCount();
        renderCart();
        showNotification(`${itemName} removed from cart`, 'info');
    }
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target) && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Cart modal toggle - FIXED
    cartIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        cartModal.classList.add('active');
        overlay.classList.add('active');
        renderCart(); // Ensure cart is rendered when modal opens
    });

    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
        overlay.classList.remove('active');
    });

    overlay.addEventListener('click', () => {
        cartModal.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Checkout button - FIXED
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'error');
            return;
        }
        
        const totalAmount = cart.reduce((total, item) => {
            const itemPrice = parseFloat(item.price) || 0;
            const itemQuantity = parseInt(item.quantity) || 1;
            return total + (itemPrice * itemQuantity);
        }, 0).toFixed(2);
        
        showNotification(`Thank you for your order! Total: $${totalAmount}`, 'success');
        
        // Clear cart
        cart = [];
        try {
            localStorage.setItem('cart', JSON.stringify(cart));
        } catch (e) {
            console.error('Error saving to localStorage:', e);
        }
        
        // Update UI
        updateCartCount();
        renderCart();
        
        // Close cart modal after 2 seconds
        setTimeout(() => {
            cartModal.classList.remove('active');
            overlay.classList.remove('active');
        }, 2000);
    });

    // Product filter buttons
    filterBtns.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Filter products
            currentFilter = button.dataset.filter;
            renderProducts();
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Newsletter form submission
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('.newsletter-input');
            const email = emailInput.value.trim();
            
            if (email) {
                if (validateEmail(email)) {
                    showNotification(`Thank you for subscribing with email: ${email}`, 'success');
                    emailInput.value = '';
                } else {
                    showNotification('Please enter a valid email address', 'error');
                }
            } else {
                showNotification('Please enter your email address', 'error');
            }
        });
    }
}

// Email validation
function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// Add CSS for disabled button
const style = document.createElement('style');
style.textContent = `
    .btn.disabled {
        opacity: 0.6;
        cursor: not-allowed;
        pointer-events: none;
    }
    
    .cart-count {
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;
document.head.appendChild(style);