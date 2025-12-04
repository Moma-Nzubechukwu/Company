# 🚀 TechFlow Backend - Installation & Getting Started

## ✨ What You've Got

A complete e-commerce backend API built with:
- **Express.js** - Fast, minimal web framework
- **Node.js** - JavaScript runtime
- **CORS** - Cross-origin resource sharing
- **Axios** - HTTP client for API calls
- **HubSpot Integration** - Automatic contact syncing

## 📋 Prerequisites

Before you start, make sure you have:
- ✅ Node.js (v14+) - [Download](https://nodejs.org/)
- ✅ npm (comes with Node.js)
- ✅ Basic command line knowledge
- ✅ Port 5000 available (or change in `.env`)

## 🎯 Quick Start (5 Minutes)

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- `express` - Web framework
- `cors` - Enable cross-origin requests
- `dotenv` - Environment variables
- `axios` - HTTP requests
- `body-parser` - Parse JSON

### Step 3: Start the Server
```bash
npm start
```

You should see:
```
🚀 TechFlow Backend Server running on http://localhost:5000
Environment: development
```

### Step 4: Test It Works
Open a new terminal and run:
```bash
curl http://localhost:5000/api/health
```

You should get a JSON response with server status.

## 🛠️ Development Mode (With Auto-Reload)

Want the server to restart automatically when you make changes?

```bash
npm run dev
```

This uses `nodemon` to watch for file changes.

## 📁 Backend Structure

```
backend/
├── server.js              # Main Express server (START HERE)
├── package.json           # Dependencies list
├── .env                   # Configuration (keep secret!)
├── .env.example           # Template for .env
├── README.md              # Backend documentation
├── .gitignore             # Git ignore rules
└── routes/                # API endpoints
    ├── products.js        # Product catalog
    ├── cart.js            # Shopping cart
    ├── orders.js          # Order management
    ├── contacts.js        # Lead generation
    └── health.js          # Server status
```

## 🔑 Configuration (.env File)

The `.env` file contains secrets and settings:

```env
PORT=5000
NODE_ENV=development
HUBSPOT_API_KEY=your_api_key_here
HUBSPOT_PORTAL_ID=your_portal_id_here
```

**Important:** Never commit `.env` to Git!

### Getting HubSpot API Key

1. Log in to HubSpot
2. Go to Settings → Integrations → Private apps
3. Create new private app
4. Get API key
5. Add to `.env` as `HUBSPOT_API_KEY=xxx`

## 🔌 API Endpoints

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Search Products
```bash
curl "http://localhost:5000/api/products/search/query?q=headphones"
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
    "email": "customer@example.com",
    "items": [
      {"productId": 1, "name": "Headphones", "quantity": 1, "price": 79.99}
    ],
    "total": 79.99
  }'
```

### Create Contact (Syncs to HubSpot!)
```bash
curl -X POST http://localhost:5000/api/contacts/create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-1234",
    "message": "Interested in products"
  }'
```

## 🧪 Testing the Backend

### Using Browser Console

```javascript
// Get all products
fetch('http://localhost:5000/api/products')
  .then(r => r.json())
  .then(data => console.log(data));

// Create a contact
fetch('http://localhost:5000/api/contacts/create', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    phone: '555-1234',
    message: 'Test message'
  })
})
.then(r => r.json())
.then(data => console.log(data));
```

### Using Postman

1. Download [Postman](https://www.postman.com/downloads/)
2. Create new request
3. Set method to POST (for data endpoints)
4. Enter URL: `http://localhost:5000/api/products`
5. Click Send

### Using cURL (Terminal)

All examples above use cURL, which is pre-installed on most systems.

## 🐛 Troubleshooting

### Error: "Port 5000 already in use"
```bash
# Find what's using port 5000
lsof -i :5000

# Kill the process (replace PID with actual ID)
kill -9 PID

# Or use a different port
PORT=3000 npm start
```

### Error: "Cannot find module"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
npm start
```

### Error: "HUBSPOT_API_KEY is not defined"
- Open `.env`
- Make sure `HUBSPOT_API_KEY=` line exists
- Add your actual key: `HUBSPOT_API_KEY=pat-xxxx`
- Restart server

### Server crashes on startup
1. Check error message in terminal
2. Look at line number mentioned
3. Review that file in code editor
4. Common issues:
   - Missing dependencies (run `npm install`)
   - Port in use (change PORT in `.env`)
   - Syntax error (check for typos)

## 📊 Understanding the Code

### server.js (Main File)
```javascript
// This sets up the Express server
// It imports all routes
// It handles errors
// It listens on port 5000
```

### routes/products.js (Example)
```javascript
// GET /api/products - Returns all products
// GET /api/products/:id - Returns one product
// GET /api/products/search - Search products
```

### routes/contacts.js (HubSpot Integration)
```javascript
// POST /api/contacts/create - Creates contact
// Automatically syncs to HubSpot if API key is set
// Catches errors gracefully
```

## 🚀 Next Steps

### 1. Integrate with Frontend
- Update frontend `api-client.js`
- Test API calls from browser
- Add loading indicators

### 2. Add Database
- Install MongoDB or PostgreSQL
- Replace in-memory storage
- Add data persistence

### 3. Add Authentication
- Implement JWT tokens
- Add user login/registration
- Secure API endpoints

### 4. Deploy to Production
- Push to GitHub
- Deploy to Heroku/AWS/DigitalOcean
- Set production environment variables

## 📚 Learning Resources

- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [REST API Best Practices](https://restfulapi.net/)
- [Node.js Docs](https://nodejs.org/en/docs/)
- [HubSpot API Docs](https://developers.hubspot.com/docs/api/overview)

## 💻 Useful Commands

```bash
# Install all dependencies
npm install

# Start server (production)
npm start

# Start server with auto-reload (development)
npm run dev

# List installed packages
npm list

# Update packages
npm update

# Remove a package
npm uninstall package-name

# Clear npm cache
npm cache clean --force
```

## 🔒 Security Tips

✅ Do:
- Keep `.env` file secret (add to `.gitignore`)
- Validate all user input
- Use HTTPS in production
- Limit API request rates
- Hide error details from users

❌ Don't:
- Commit `.env` to Git
- Expose API keys in code
- Skip input validation
- Use HTTP in production
- Log sensitive data

## 📞 Getting Help

If something isn't working:

1. **Check the logs** - Look at terminal output
2. **Test with cURL** - Verify API is responding
3. **Read error messages** - They usually tell you what's wrong
4. **Check documentation** - See README.md files
5. **Inspect network** - Use browser DevTools

## ✅ Verification Checklist

Before moving forward:
- [ ] Node.js installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Backend dependencies installed (`ls backend/node_modules`)
- [ ] Server starts without errors (`npm start`)
- [ ] Health check works (`curl http://localhost:5000/api/health`)
- [ ] Can create products request
- [ ] Can create orders request
- [ ] Can create contacts request

## 🎉 You're Ready!

Congratulations! Your backend is set up and running. Now:

1. Keep backend running in one terminal
2. Start frontend in another terminal
3. Visit http://localhost:8000
4. Test the shopping experience
5. Monitor HubSpot for synced contacts

For next steps, see `SETUP.md` in the main project directory.

---

**Version:** 1.0  
**Last Updated:** December 2025  
**Status:** ✅ Ready to Use
