const express = require('express');
const router = express.Router();

// In-memory cart storage (in production, use database)
const carts = new Map();

// Get cart for user
router.get('/:userId', (req, res) => {
    try {
        const { userId } = req.params;
        const cart = carts.get(userId) || { items: [], total: 0 };

        res.json({
            success: true,
            data: cart
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Add item to cart
router.post('/:userId/add', (req, res) => {
    try {
        const { userId } = req.params;
        const { productId, quantity, price, name } = req.body;

        if (!productId || !quantity || !price) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields: productId, quantity, price'
            });
        }

        let cart = carts.get(userId) || { items: [], total: 0 };
        
        // Check if item already exists
        const existingItem = cart.items.find(item => item.productId === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                productId,
                name,
                quantity,
                price,
                subtotal: price * quantity
            });
        }

        // Recalculate total
        cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        carts.set(userId, cart);

        res.json({
            success: true,
            message: 'Item added to cart',
            data: cart
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Remove item from cart
router.post('/:userId/remove', (req, res) => {
    try {
        const { userId } = req.params;
        const { productId } = req.body;

        if (!productId) {
            return res.status(400).json({
                success: false,
                message: 'productId is required'
            });
        }

        let cart = carts.get(userId);
        
        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found'
            });
        }

        cart.items = cart.items.filter(item => item.productId !== productId);
        cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        carts.set(userId, cart);

        res.json({
            success: true,
            message: 'Item removed from cart',
            data: cart
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Update cart item quantity
router.post('/:userId/update', (req, res) => {
    try {
        const { userId } = req.params;
        const { productId, quantity } = req.body;

        if (!productId || !quantity) {
            return res.status(400).json({
                success: false,
                message: 'productId and quantity are required'
            });
        }

        let cart = carts.get(userId);
        
        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found'
            });
        }

        const item = cart.items.find(item => item.productId === productId);
        
        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Item not found in cart'
            });
        }

        if (quantity <= 0) {
            cart.items = cart.items.filter(item => item.productId !== productId);
        } else {
            item.quantity = quantity;
            item.subtotal = item.price * quantity;
        }

        cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        carts.set(userId, cart);

        res.json({
            success: true,
            message: 'Cart updated',
            data: cart
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Clear cart
router.post('/:userId/clear', (req, res) => {
    try {
        const { userId } = req.params;
        carts.delete(userId);

        res.json({
            success: true,
            message: 'Cart cleared',
            data: { items: [], total: 0 }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
