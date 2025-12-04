# TechFlow Backend API

A Node.js/Express backend server for the TechFlow e-commerce website with HubSpot integration.

## Features

- 📦 **Product Management** - List, search, and filter products
- 🛒 **Shopping Cart** - Add/remove items, manage quantities
- 📋 **Order Management** - Create orders, track status
- 👥 **Contact Management** - Collect and manage leads
- 🔗 **HubSpot Integration** - Sync contacts and track events
- 🏥 **Health Check** - Monitor server status

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

3. **Edit `.env` and add your HubSpot credentials:**
   ```
   HUBSPOT_API_KEY=your_key_here
   HUBSPOT_PORTAL_ID=your_portal_id_here
   ```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Products
```
GET /api/products                    - Get all products
GET /api/products/:id                - Get single product
GET /api/products/search/query?q=    - Search products
GET /api/products/category/:category - Get products by category
```

### Cart
```
GET /api/cart/:userId                - Get user's cart
POST /api/cart/:userId/add           - Add item to cart
POST /api/cart/:userId/remove        - Remove item from cart
POST /api/cart/:userId/update        - Update item quantity
POST /api/cart/:userId/clear         - Clear entire cart
```

### Orders
```
GET /api/orders                      - Get all orders
GET /api/orders/:orderId             - Get single order
GET /api/orders/user/:userId         - Get user's orders
POST /api/orders/create              - Create new order
PUT /api/orders/:orderId/status      - Update order status
GET /api/orders/stats/summary        - Get order statistics
```

### Contacts
```
GET /api/contacts                    - Get all contacts
POST /api/contacts/create            - Create new contact
GET /api/contacts/email/:email       - Get contact by email
GET /api/contacts/status/:status     - Get contacts by status
POST /api/contacts/:contactId/subscribe - Subscribe to newsletter
GET /api/contacts/stats/summary      - Get contact statistics
```

### Health
```
GET /api/health                      - Check server status
```

## API Examples

### Get All Products
```bash
curl http://localhost:5000/api/products
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "price": 79.99,
      "description": "Premium noise-cancelling headphones",
      "stock": 50
    }
  ],
  "total": 8
}
```

### Add Item to Cart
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
    "email": "customer@example.com",
    "phone": "555-1234",
    "items": [
      {
        "productId": 1,
        "name": "Wireless Headphones",
        "quantity": 1,
        "price": 79.99
      }
    ],
    "total": 79.99,
    "shippingAddress": {
      "street": "123 Main St",
      "city": "New York",
      "zip": "10001"
    }
  }'
```

### Create Contact
```bash
curl -X POST http://localhost:5000/api/contacts/create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-5678",
    "message": "I am interested in your products"
  }'
```

## HubSpot Integration

### Setup Instructions

1. **Get your HubSpot API Key:**
   - Go to HubSpot Settings
   - Navigate to Integrations → Private apps
   - Create a new private app with contacts scope
   - Copy the API key

2. **Add to `.env`:**
   ```
   HUBSPOT_API_KEY=pat-xx-xxxxx
   HUBSPOT_PORTAL_ID=123456789
   ```

3. **Sync Contacts:**
   - When a contact is created via `/api/contacts/create`, it automatically syncs to HubSpot
   - No additional configuration needed

### What Gets Synced to HubSpot
- First name
- Last name
- Email
- Phone
- Message
- Lead status (NEW)

## Data Storage

Currently using in-memory storage (Map objects) for:
- Products
- Cart items
- Orders
- Contacts

**Note:** Data is lost when the server restarts. For production, replace with:
- PostgreSQL
- MongoDB
- MySQL
- Firebase

## CORS Configuration

The server accepts requests from:
- `http://localhost:3000` (default frontend)
- `http://localhost:8000` (alternative frontend)
- All origins in development

To restrict CORS in production, edit `server.js`:
```javascript
const corsOptions = {
  origin: ['https://yourdomain.com'],
  credentials: true
};
app.use(cors(corsOptions));
```

## Error Handling

All endpoints return standardized responses:

**Success:**
```json
{
  "success": true,
  "data": {},
  "message": "Operation successful"
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description"
}
```

## Debugging

Enable verbose logging:
```bash
DEBUG=* npm run dev
```

Check console for:
- API requests and responses
- HubSpot sync operations
- Database errors
- Connection issues

## Production Deployment

### Heroku
```bash
heroku login
heroku create techflow-backend
git push heroku main
```

### Environment Variables
Set these in your production environment:
- `NODE_ENV=production`
- `PORT=5000`
- `HUBSPOT_API_KEY=xxx`
- `DATABASE_URL=xxx` (if using database)

## Testing

### Manual Testing
Use Postman, cURL, or VSCode REST Client extension

### Automated Testing
```bash
npm test
```

## Security Considerations

- [ ] Add authentication (JWT, OAuth)
- [ ] Validate all inputs
- [ ] Rate limit API endpoints
- [ ] Use HTTPS in production
- [ ] Add API key for external access
- [ ] Implement CORS restrictions
- [ ] Add request logging

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### CORS Error
- Check CORS middleware in `server.js`
- Verify frontend URL is allowed
- Check browser console for specific error

### HubSpot Sync Not Working
- Verify API key is correct
- Check Portal ID is set
- Monitor console for error messages
- Check HubSpot contacts dashboard

## Support

For issues or questions:
1. Check the console logs
2. Verify `.env` configuration
3. Test endpoints with cURL
4. Check HubSpot API documentation

## License

MIT

---

**Last Updated:** December 2025
**Backend Version:** 1.0.0
