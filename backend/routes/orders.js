const express = require('express');
const router = express.Router();

// In-memory orders database (in production, use database)
const orders = [];
let orderIdCounter = 1000;

// Get all orders (for admin)
router.get('/', (req, res) => {
    try {
        res.json({
            success: true,
            data: orders,
            total: orders.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get order by ID
router.get('/:orderId', (req, res) => {
    try {
        const { orderId } = req.params;
        const order = orders.find(o => o.id === parseInt(orderId));

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        res.json({
            success: true,
            data: order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get orders for a user
router.get('/user/:userId', (req, res) => {
    try {
        const { userId } = req.params;
        const userOrders = orders.filter(o => o.userId === userId);

        res.json({
            success: true,
            data: userOrders,
            total: userOrders.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Create new order
router.post('/create', (req, res) => {
    try {
        const {
            userId,
            items,
            total,
            shippingAddress,
            billingAddress,
            email,
            phone,
            paymentMethod
        } = req.body;

        // Validation
        if (!items || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Order must contain at least one item'
            });
        }

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }

        const order = {
            id: orderIdCounter++,
            userId: userId || `guest_${Date.now()}`,
            items,
            total,
            shippingAddress,
            billingAddress,
            email,
            phone,
            paymentMethod: paymentMethod || 'credit_card',
            status: 'pending',
            createdAt: new Date(),
            updatedAt: new Date(),
            notes: `Order #${orderIdCounter - 1} for testing`
        };

        orders.push(order);

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Update order status
router.put('/:orderId/status', (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
        
        if (!status || !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
            });
        }

        const order = orders.find(o => o.id === parseInt(orderId));

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        order.status = status;
        order.updatedAt = new Date();

        res.json({
            success: true,
            message: 'Order status updated',
            data: order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Calculate order statistics
router.get('/stats/summary', (req, res) => {
    try {
        const stats = {
            totalOrders: orders.length,
            totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
            averageOrderValue: orders.length > 0 
                ? (orders.reduce((sum, order) => sum + order.total, 0) / orders.length).toFixed(2)
                : 0,
            statusBreakdown: {
                pending: orders.filter(o => o.status === 'pending').length,
                processing: orders.filter(o => o.status === 'processing').length,
                shipped: orders.filter(o => o.status === 'shipped').length,
                delivered: orders.filter(o => o.status === 'delivered').length,
                cancelled: orders.filter(o => o.status === 'cancelled').length
            }
        };

        res.json({
            success: true,
            data: stats
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
