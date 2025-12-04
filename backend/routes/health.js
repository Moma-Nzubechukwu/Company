const express = require('express');
const router = express.Router();

// Health check
router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'TechFlow Backend is running',
        timestamp: new Date(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development',
        endpoints: {
            products: '/api/products',
            cart: '/api/cart/:userId',
            orders: '/api/orders',
            contacts: '/api/contacts'
        }
    });
});

module.exports = router;
