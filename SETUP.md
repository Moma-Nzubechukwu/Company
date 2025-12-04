# Complete Setup Guide: Frontend + Backend Integration

## 📂 Project Structure

```
Company/
├── Frontend Files
│   ├── index.html           # Main website
│   ├── styles.css           # Styling
│   ├── script.js            # Frontend logic
│   ├── api-client.js        # API client for backend
│   ├── README.md            # Frontend docs
│   └── hubspot-setup.md     # HubSpot guide
│
└── backend/                 # Backend Server
    ├── server.js            # Express server
    ├── package.json         # Dependencies
    ├── .env                 # Environment config
    ├── routes/
    │   ├── products.js      # Product endpoints
    │   ├── cart.js          # Cart endpoints
    │   ├── orders.js        # Order endpoints
    │   ├── contacts.js      # Contact endpoints
    │   └── health.js        # Health check
    ├── README.md            # Backend docs
    └── .gitignore
```

## 🚀 Quick Start

### Step 1: Start the Backend Server

```bash
cd backend
npm install
npm start
```

Expected output:
```
🚀 TechFlow Backend Server running on http://localhost:5000
Environment: development
```

### Step 2: Start the Frontend

```bash
# In another terminal, in the Company directory
python -m http.server 8000
# or
npx http-server
```

Open your browser to `http://localhost:8000`

### Step 3: Test the Integration

1. Open browser DevTools (F12)
2. Go to Console tab
3. The frontend will automatically fetch products from the backend
4. Add items to cart and test checkout

## 🔌 API Endpoints Reference

### Products API
```
GET /api/products                    List all products
GET /api/products/:id                Get single product
GET /api/products/search/query?q=    Search products
```

### Cart API
```
GET /api/cart/:userId                Get cart
POST /api/cart/:userId/add           Add to cart
POST /api/cart/:userId/remove        Remove from cart
POST /api/cart/:userId/clear         Clear cart
```

### Orders API
```
GET /api/orders                      List all orders
POST /api/orders/create              Create order
GET /api/orders/:orderId             Get order details
GET /api/orders/user/:userId         Get user orders
PUT /api/orders/:orderId/status      Update status
GET /api/orders/stats/summary        Get stats
```

### Contacts API
```
GET /api/contacts                    List all contacts
POST /api/contacts/create            Create contact
GET /api/contacts/email/:email       Get by email
```

### Health Check
```
GET /api/health                      Server status
```

## 🛠️ Configuration

### Backend `.env` File

The backend uses environment variables. Edit `/backend/.env`:

```env
# Server
PORT=5000
NODE_ENV=development

# HubSpot (optional)
HUBSPOT_API_KEY=your_key_here
HUBSPOT_PORTAL_ID=your_portal_id_here
```

### Frontend Configuration

The frontend automatically detects the backend at:
- **Development:** `http://localhost:5000/api`
- **Production:** Update `API_BASE_URL` in `api-client.js`

## 📝 Using the Backend

### Fetch Products

```javascript
// In script.js or browser console
const products = await fetchProductsFromBackend();
console.log(products);
```

### Add to Cart (Backend)

```javascript
const userId = 'user123';
const cart = await addToCartBackend(userId, 1, 1, 79.99, 'Wireless Headphones');
console.log(cart);
```

### Create Order

```javascript
const order = await createOrder({
    userId: 'user123',
    email: 'customer@example.com',
    phone: '555-1234',
    items: [
        { productId: 1, name: 'Headphones', quantity: 1, price: 79.99 }
    ],
    total: 79.99
});
console.log(order);
```

### Create Contact (Syncs to HubSpot)

```javascript
const contact = await createContact({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '555-5678',
    message: 'I have a question'
});
console.log(contact);
```

## 🧪 Testing with cURL

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Add to Cart
```bash
curl -X POST http://localhost:5000/api/cart/user123/add \
  -H "Content-Type: application/json" \
  -d '{
    "productId": 1,
    "quantity": 1,
    "price": 79.99,
    "name": "Wireless Headphones"
  }'
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders/create \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "email": "test@example.com",
    "items": [
      {"productId": 1, "name": "Headphones", "quantity": 1, "price": 79.99}
    ],
    "total": 79.99
  }'
```

### Create Contact
```bash
curl -X POST http://localhost:5000/api/contacts/create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-1234",
    "message": "Test message"
  }'
```

## 🔍 Debugging

### Check Server Status
```bash
curl http://localhost:5000/api/health
```

### View Backend Logs
The backend prints all API calls to the console. Look for:
- Request method and endpoint
- Response status
- Error messages (if any)

### Check Frontend Connection
Open browser DevTools Console and type:
```javascript
getServerHealth()
```

## 🎯 Features to Test

### ✅ Product Management
- [x] Fetch all products from backend
- [x] Search products
- [x] Filter by category

### ✅ Shopping Cart
- [x] Add items to cart
- [x] Remove items from cart
- [x] Update quantities
- [x] Calculate totals

### ✅ Orders
- [x] Create new order
- [x] Track order status
- [x] View order history
- [x] Get order statistics

### ✅ Contact Management
- [x] Collect contact information
- [x] Sync to HubSpot
- [x] Subscribe to newsletter
- [x] View contact stats

### ✅ HubSpot Integration
- [x] Track page views
- [x] Sync contacts
- [x] Track form submissions
- [x] Custom event tracking

## 🚨 Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
lsof -i :5000

# If in use, kill the process
kill -9 <PID>

# Then try again
npm start
```

### "Cannot find module" error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
npm start
```

### Frontend can't reach backend
1. Verify backend is running on port 5000
2. Check CORS is enabled (it is by default)
3. Look at browser Console for errors
4. Check backend logs for requests

### HubSpot sync not working
1. Verify `HUBSPOT_API_KEY` in `.env`
2. Check HubSpot Portal ID is correct
3. Monitor console for sync messages
4. Verify in HubSpot Contacts dashboard

## 📊 Development Workflow

### Local Development
```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
python -m http.server 8000

# Open browser to http://localhost:8000
```

### Make API Call Example
```javascript
// In browser console or script
const response = await apiCall('/products');
console.log(response);
```

### Debug API Requests
```javascript
// Enable detailed logging
localStorage.debug = 'api:*';
```

## 🌐 Production Deployment

### Deploy Backend to Heroku

```bash
cd backend

# Initialize git repo (if not already)
git init

# Create Heroku app
heroku create techflow-api

# Set environment variables
heroku config:set HUBSPOT_API_KEY=xxx
heroku config:set HUBSPOT_PORTAL_ID=xxx

# Deploy
git push heroku main
```

### Deploy Frontend

Use services like:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

Update `API_BASE_URL` in `api-client.js` to your backend URL:
```javascript
const API_BASE_URL = 'https://techflow-api.herokuapp.com/api';
```

## 📚 Documentation

- **Frontend:** `/README.md`
- **Backend:** `/backend/README.md`
- **HubSpot Setup:** `/hubspot-setup.md`
- **API Docs:** See endpoint sections above

## 🎓 Learning Resources

### Express.js
- [Express Documentation](https://expressjs.com)
- [Middleware Guide](https://expressjs.com/en/guide/using-middleware.html)

### HubSpot Integration
- [HubSpot API Docs](https://developers.hubspot.com)
- [Tracking Code Guide](https://knowledge.hubspot.com/tracking-code)

### Frontend Integration
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

## 💡 Tips & Best Practices

1. **Use Browser DevTools**
   - Network tab: See all API calls
   - Console: Check for errors
   - Storage: View localStorage/cookies

2. **Test Different Scenarios**
   - Add multiple items to cart
   - Create orders with different statuses
   - Test with different user IDs

3. **Monitor HubSpot**
   - Check Contacts dashboard
   - View analytics
   - Set up workflows for automation

4. **Keep Logs**
   - Backend logs to console
   - Frontend logs to browser console
   - Use these for debugging

## 🤝 Support

For issues:
1. Check console logs (backend and browser)
2. Verify `.env` configuration
3. Test endpoints with cURL
4. Review documentation in README files

---

**Created:** December 2025  
**Version:** 1.0  
**Status:** Ready for HubSpot Testing
