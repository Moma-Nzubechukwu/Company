// Sample products
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 79.99,
        description: "Premium noise-cancelling headphones",
        icon: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        description: "Track your fitness and stay connected",
        icon: "⌚"
    },
    {
        id: 3,
        name: "USB-C Cable",
        price: 14.99,
        description: "Fast charging and data transfer",
        icon: "🔌"
    },
    {
        id: 4,
        name: "Webcam",
        price: 89.99,
        description: "4K ultra HD video quality",
        icon: "📹"
    },
    {
        id: 5,
        name: "Portable Speaker",
        price: 49.99,
        description: "Waterproof with 360° sound",
        icon: "🔊"
    },
    {
        id: 6,
        name: "Phone Stand",
        price: 19.99,
        description: "Adjustable and rotatable design",
        icon: "📱"
    },
    {
        id: 7,
        name: "Mechanical Keyboard",
        price: 129.99,
        description: "RGB backlit, mechanical switches",
        icon: "⌨️"
    },
    {
        id: 8,
        name: "External Hard Drive",
        price: 99.99,
        description: "1TB storage capacity",
        icon: "💾"
    }
];

// Cart
let cart = [];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
    loadCartFromStorage();
});

// Render products
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-rating">⭐⭐⭐⭐⭐ (${Math.floor(Math.random() * 100) + 50} reviews)</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Cart icon click
    document.querySelector('.cart-icon').addEventListener('click', openCart);

    // Contact form
    document.getElementById('contactForm').addEventListener('submit', handleContactSubmit);
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();
    saveCartToStorage();
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
}

// Open cart
function openCart() {
    document.getElementById('cartModal').style.display = 'block';
    renderCart();
}

// Close cart
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

// Render cart items
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = total.toFixed(2);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    saveCartToStorage();
    renderCart();
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // HubSpot tracking - Track conversion
    if (window.hbspt && window.hbspt.forms) {
        console.log('HubSpot is loaded');
    }

    alert(`Checkout successful! Total: $${total.toFixed(2)}\n\nThank you for your purchase!`);
    
    // Clear cart
    cart = [];
    updateCartCount();
    saveCartToStorage();
    closeCart();
}

// Handle contact form submission
function handleContactSubmit(e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    };

    // Track form submission in HubSpot
    if (window._hsq) {
        window._hsq.push(['identify', {
            email: formData.email,
            firstname: formData.name,
            phone: formData.phone
        }]);
    }

    console.log('Contact Form Submitted:', formData);
    
    alert('Thank you for contacting us! We will get back to you soon.');
    document.getElementById('contactForm').reset();
}

// Scroll to products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1001;
        animation: slideIn 0.3s ease-in-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('techflowCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('techflowCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
