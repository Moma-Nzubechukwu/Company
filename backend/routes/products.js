const express = require('express');
const router = express.Router();

// Mock products database
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 79.99,
        description: "Premium noise-cancelling headphones with 30-hour battery life",
        category: "Audio",
        stock: 50,
        icon: "🎧",
        rating: 4.5,
        reviews: 127
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        description: "Track your fitness and stay connected with advanced health metrics",
        category: "Wearables",
        stock: 35,
        icon: "⌚",
        rating: 4.7,
        reviews: 89
    },
    {
        id: 3,
        name: "USB-C Cable",
        price: 14.99,
        description: "Fast charging and data transfer cable, 6ft length",
        category: "Accessories",
        stock: 200,
        icon: "🔌",
        rating: 4.3,
        reviews: 456
    },
    {
        id: 4,
        name: "Webcam",
        price: 89.99,
        description: "4K ultra HD video quality with built-in microphone",
        category: "Video",
        stock: 25,
        icon: "📹",
        rating: 4.6,
        reviews: 78
    },
    {
        id: 5,
        name: "Portable Speaker",
        price: 49.99,
        description: "Waterproof with 360° sound, 12-hour battery",
        category: "Audio",
        stock: 60,
        icon: "🔊",
        rating: 4.4,
        reviews: 234
    },
    {
        id: 6,
        name: "Phone Stand",
        price: 19.99,
        description: "Adjustable and rotatable design, fits all phones",
        category: "Accessories",
        stock: 150,
        icon: "📱",
        rating: 4.2,
        reviews: 567
    },
    {
        id: 7,
        name: "Mechanical Keyboard",
        price: 129.99,
        description: "RGB backlit with mechanical switches, wireless",
        category: "Peripherals",
        stock: 40,
        icon: "⌨️",
        rating: 4.8,
        reviews: 345
    },
    {
        id: 8,
        name: "External Hard Drive",
        price: 99.99,
        description: "1TB storage capacity with USB 3.0 speed",
        category: "Storage",
        stock: 45,
        icon: "💾",
        rating: 4.5,
        reviews: 198
    }
];

// Get all products
router.get('/', (req, res) => {
    try {
        res.json({
            success: true,
            data: products,
            total: products.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get single product by ID
router.get('/:id', (req, res) => {
    try {
        const product = products.find(p => p.id === parseInt(req.params.id));
        
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Search products
router.get('/search/query', (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q) {
            return res.status(400).json({
                success: false,
                message: 'Search query is required'
            });
        }

        const results = products.filter(p =>
            p.name.toLowerCase().includes(q.toLowerCase()) ||
            p.description.toLowerCase().includes(q.toLowerCase()) ||
            p.category.toLowerCase().includes(q.toLowerCase())
        );

        res.json({
            success: true,
            data: results,
            total: results.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get products by category
router.get('/category/:category', (req, res) => {
    try {
        const { category } = req.params;
        
        const results = products.filter(p =>
            p.category.toLowerCase() === category.toLowerCase()
        );

        res.json({
            success: true,
            data: results,
            total: results.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;
