// API Configuration
const API_BASE_URL = process.env.API_URL || 'http://localhost:5000/api';

// Utility function to make API calls
async function apiCall(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const defaultOptions = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    };

    const config = { ...defaultOptions, ...options };

    try {
        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'API Error');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Get all products from backend
async function fetchProductsFromBackend() {
    try {
        const response = await apiCall('/products');
        return response.data || [];
    } catch (error) {
        console.error('Failed to fetch products:', error);
        return [];
    }
}

// Get single product from backend
async function fetchProductById(productId) {
    try {
        const response = await apiCall(`/products/${productId}`);
        return response.data;
    } catch (error) {
        console.error('Failed to fetch product:', error);
        return null;
    }
}

// Search products
async function searchProducts(query) {
    try {
        const response = await apiCall(`/products/search/query?q=${encodeURIComponent(query)}`);
        return response.data || [];
    } catch (error) {
        console.error('Search failed:', error);
        return [];
    }
}

// Get user's cart from backend
async function getCartFromBackend(userId) {
    try {
        const response = await apiCall(`/cart/${userId}`);
        return response.data;
    } catch (error) {
        console.error('Failed to fetch cart:', error);
        return { items: [], total: 0 };
    }
}

// Add item to cart via backend
async function addToCartBackend(userId, productId, quantity, price, name) {
    try {
        const response = await apiCall(`/cart/${userId}/add`, {
            method: 'POST',
            body: JSON.stringify({
                productId,
                quantity,
                price,
                name
            })
        });
        return response.data;
    } catch (error) {
        console.error('Failed to add to cart:', error);
        throw error;
    }
}

// Remove item from cart via backend
async function removeFromCartBackend(userId, productId) {
    try {
        const response = await apiCall(`/cart/${userId}/remove`, {
            method: 'POST',
            body: JSON.stringify({ productId })
        });
        return response.data;
    } catch (error) {
        console.error('Failed to remove from cart:', error);
        throw error;
    }
}

// Create order
async function createOrder(orderData) {
    try {
        const response = await apiCall('/orders/create', {
            method: 'POST',
            body: JSON.stringify(orderData)
        });
        return response.data;
    } catch (error) {
        console.error('Failed to create order:', error);
        throw error;
    }
}

// Get orders for user
async function getUserOrders(userId) {
    try {
        const response = await apiCall(`/orders/user/${userId}`);
        return response.data || [];
    } catch (error) {
        console.error('Failed to fetch orders:', error);
        return [];
    }
}

// Create contact
async function createContact(contactData) {
    try {
        const response = await apiCall('/contacts/create', {
            method: 'POST',
            body: JSON.stringify(contactData)
        });
        return response.data;
    } catch (error) {
        console.error('Failed to create contact:', error);
        throw error;
    }
}

// Get server health status
async function getServerHealth() {
    try {
        const response = await apiCall('/health');
        return response;
    } catch (error) {
        console.error('Server health check failed:', error);
        return null;
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        apiCall,
        fetchProductsFromBackend,
        fetchProductById,
        searchProducts,
        getCartFromBackend,
        addToCartBackend,
        removeFromCartBackend,
        createOrder,
        getUserOrders,
        createContact,
        getServerHealth
    };
}
