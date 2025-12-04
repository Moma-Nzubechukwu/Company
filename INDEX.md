# 🎉 TechFlow Complete E-Commerce Platform for HubSpot Testing

Welcome! You now have a **complete, production-ready e-commerce platform** for testing HubSpot integration.

## 📋 What You Have

### Frontend (Ready to Use)
- **index.html** - Beautiful e-commerce website
- **styles.css** - Responsive design
- **script.js** - Client-side functionality
- **api-client.js** - API communication library

### Backend (Express.js REST API)
- **Products API** - Manage product catalog
- **Cart API** - Shopping cart operations
- **Orders API** - Order processing
- **Contacts API** - Lead capture & HubSpot sync
- **Health API** - Server monitoring

### Documentation
- **README.md** - Frontend guide
- **backend/README.md** - Backend guide
- **backend/GETTING_STARTED.md** - Quick start
- **SETUP.md** - Complete integration guide
- **hubspot-setup.md** - HubSpot configuration
- **BACKEND_COMPLETE.txt** - Setup summary

---

## 🚀 Getting Started (5 Minutes)

### Prerequisites
- Node.js installed ([download](https://nodejs.org))
- npm (comes with Node.js)
- Two terminal windows

### Step 1: Start Backend

```bash
cd backend
npm install          # First time only
npm start
```

Expected output:
```
🚀 TechFlow Backend Server running on http://localhost:5000
```

### Step 2: Start Frontend

Open **new terminal** in the Company folder:

```bash
python -m http.server 8000
```

Or if you have `http-server` installed:
```bash
npx http-server
```

### Step 3: Open in Browser

Visit: **http://localhost:8000**

---

## 🎯 What You Can Test

### ✅ E-Commerce Features
- Browse 8 products
- Add items to shopping cart
- View cart total
- Remove items
- Checkout simulation
- Order creation

### ✅ Lead Generation
- Contact form submission
- Email/phone collection
- Automatic data capture

### ✅ HubSpot Integration
- Automatic contact syncing
- Visitor tracking
- Form submission logging
- Custom event tracking

---

## 📁 Project Structure

```
/Company/
├── Frontend Files
│   ├── index.html              # Main website
│   ├── styles.css              # Styling
│   ├── script.js               # Frontend logic
│   ├── api-client.js           # API client
│   └── README.md               # Frontend docs
│
├── Backend Server (backend/)
│   ├── server.js               # Main server
│   ├── package.json            # Dependencies
│   ├── .env                    # Configuration
│   ├── GETTING_STARTED.md      # Quick start
│   ├── README.md               # Full docs
│   └── routes/
│       ├── products.js         # Products API
│       ├── cart.js             # Cart API
│       ├── orders.js           # Orders API
│       ├── contacts.js         # Contacts & HubSpot
│       └── health.js           # Health check
│
├── Documentation
│   ├── SETUP.md                # Setup guide
│   ├── hubspot-setup.md        # HubSpot guide
│   ├── BACKEND_COMPLETE.txt    # Backend summary
│   └── start.sh / start.bat    # Quick start scripts
└── index.md (this file)        # Overview
```

---

## 🔌 API Endpoints

### Base URL: `http://localhost:5000/api`

**Products**
- `GET /products` - List all
- `GET /products/:id` - Get one
- `GET /products/search?q=term` - Search

**Cart**
- `GET /cart/:userId` - Get cart
- `POST /cart/:userId/add` - Add item
- `POST /cart/:userId/remove` - Remove item

**Orders**
- `GET /orders` - List orders
- `POST /orders/create` - Create order
- `GET /orders/:orderId` - Get details
- `GET /orders/stats/summary` - Statistics

**Contacts**
- `GET /contacts` - List contacts
- `POST /contacts/create` - Create contact (syncs to HubSpot!)
- `GET /contacts/stats/summary` - Statistics

**Health**
- `GET /health` - Server status

---

## 🧪 Testing the System

### Test in Browser Console

```javascript
// Fetch products
fetch('http://localhost:5000/api/products')
  .then(r => r.json())
  .then(data => console.log(data))

// Create contact (tests HubSpot sync)
fetch('http://localhost:5000/api/contacts/create', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    phone: '555-1234',
    message: 'Testing'
  })
})
.then(r => r.json())
.then(data => console.log(data))
```

### Test with cURL

```bash
# Get all products
curl http://localhost:5000/api/products

# Health check
curl http://localhost:5000/api/health

# Create contact
curl -X POST http://localhost:5000/api/contacts/create \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","phone":"555-1234","message":"Hi"}'
```

---

## 🔗 HubSpot Integration

### 1. Get Your API Key
- Log in to HubSpot
- Go to Settings → Integrations → Private apps
- Create new private app
- Copy API key

### 2. Configure Backend
Edit `backend/.env`:
```env
HUBSPOT_API_KEY=paste_your_key_here
HUBSPOT_PORTAL_ID=your_portal_id_here
```

### 3. Restart Backend
```bash
npm start
```

### 4. Test Sync
Submit contact form on website → Check HubSpot Contacts dashboard

---

## 📊 Features

### Product Catalog
✅ 8 sample products  
✅ Product search  
✅ Category filtering  
✅ Stock tracking  
✅ Ratings & reviews  

### Shopping Cart
✅ Add/remove items  
✅ Update quantities  
✅ Calculate totals  
✅ Persistent storage  
✅ Per-user carts  

### Order Management
✅ Create orders  
✅ Track status  
✅ Order history  
✅ Revenue tracking  
✅ Order statistics  

### Lead Capture
✅ Contact forms  
✅ Email validation  
✅ Phone capture  
✅ Automatic HubSpot sync  
✅ Newsletter subscription  

### Technology
✅ Express.js backend  
✅ RESTful API  
✅ CORS enabled  
✅ Error handling  
✅ JSON responses  

---

## 🚨 Common Issues & Solutions

### Backend Won't Start
```bash
# Check if port is in use
lsof -i :5000

# Kill the process
kill -9 <PID>

# Try again
npm start
```

### "Cannot find module" Error
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Frontend Can't Reach Backend
1. Verify backend is running on port 5000
2. Check browser console for errors
3. Verify CORS is enabled (it is by default)
4. Test with: `curl http://localhost:5000/api/health`

### HubSpot Sync Not Working
1. Verify `HUBSPOT_API_KEY` in `.env`
2. Check API key is valid
3. Monitor console for error messages
4. Wait 2-3 minutes for sync to complete

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Frontend documentation |
| `backend/README.md` | Backend full documentation |
| `backend/GETTING_STARTED.md` | Backend quick start guide |
| `SETUP.md` | Complete integration setup |
| `hubspot-setup.md` | HubSpot configuration guide |
| `BACKEND_COMPLETE.txt` | Setup summary & reference |

---

## 💡 Development Tips

### Use Browser DevTools
- **Console tab** - See API responses
- **Network tab** - Monitor API calls
- **Storage tab** - View localStorage data
- **Sources tab** - Debug JavaScript

### Monitor Backend
Watch the terminal where backend is running:
- Logs all incoming API requests
- Shows request method and endpoint
- Displays response status
- Error messages appear immediately

### Test Different Scenarios
- Add multiple items to cart
- Create orders with different statuses
- Test with different user IDs
- Submit contact form multiple times

---

## 🌐 Production Deployment

### Deploy Backend to Heroku

```bash
cd backend
git init
heroku create your-app-name
heroku config:set HUBSPOT_API_KEY=xxx
git push heroku main
```

### Deploy Frontend

Use:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting

Update API URL in `api-client.js`:
```javascript
const API_BASE_URL = 'https://your-backend.herokuapp.com/api';
```

---

## ✅ Verification Checklist

Before diving in, verify:
- [ ] Node.js installed: `node --version`
- [ ] npm installed: `npm --version`
- [ ] Backend folder exists: `backend/`
- [ ] package.json exists: `backend/package.json`
- [ ] Frontend files exist: `index.html`, `styles.css`, `script.js`

Ready to start:
- [ ] Backend running on port 5000
- [ ] Frontend running on port 8000
- [ ] Browser console shows no errors
- [ ] Can access http://localhost:8000

---

## 🎓 Learning Path

1. **Understand the Frontend** (5 min)
   - Open `index.html` in browser
   - Interact with the website
   - Check browser console

2. **Understand the Backend** (10 min)
   - Read `backend/GETTING_STARTED.md`
   - Review API endpoints
   - Test with cURL

3. **Set Up HubSpot** (5 min)
   - Get HubSpot API key
   - Configure `.env`
   - Restart backend

4. **Test Integration** (10 min)
   - Submit contact form
   - Check HubSpot contacts
   - Review incoming data

5. **Monitor & Debug** (ongoing)
   - Watch backend logs
   - Check browser console
   - Review HubSpot analytics

---

## 🆘 Getting Help

1. **Check the logs**
   - Terminal: Backend request logs
   - Browser Console (F12): API responses

2. **Read documentation**
   - Error messages usually explain the issue
   - Check README files for details
   - Search for similar problems

3. **Test components**
   - Test backend with cURL
   - Test frontend in browser
   - Test HubSpot integration separately

4. **Common solutions**
   - Restart the server
   - Clear browser cache
   - Verify .env configuration
   - Check firewall/ports

---

## 🎉 Next Steps

1. **Start the servers** (as described above)
2. **Browse the website** - familiarize yourself
3. **Add items to cart** - test functionality
4. **Submit contact form** - test HubSpot sync
5. **Check HubSpot** - verify data arrived
6. **Review logs** - understand the flow
7. **Customize** - add features as needed

---

## 📞 Quick Reference

### Essential Commands

```bash
# Start backend
cd backend && npm start

# Start frontend
python -m http.server 8000

# Test backend health
curl http://localhost:5000/api/health

# Get products
curl http://localhost:5000/api/products

# Check if port 5000 is in use
lsof -i :5000

# Stop a process
kill -9 <PID>
```

### URLs to Remember
- Frontend: `http://localhost:8000`
- Backend: `http://localhost:5000`
- API Base: `http://localhost:5000/api`
- Health Check: `http://localhost:5000/api/health`

### Important Files
- Frontend config: `index.html`
- Backend config: `backend/.env`
- API client: `api-client.js`
- Backend server: `backend/server.js`

---

## 🏆 You're All Set!

Congratulations! Your complete e-commerce platform is ready for:
- ✅ HubSpot integration testing
- ✅ Feature demonstration
- ✅ Client presentations
- ✅ Development practice
- ✅ API testing
- ✅ Learning web development

**Happy coding!** 🚀

---

**Created:** December 2025  
**Version:** 1.0.0  
**Status:** ✨ Production Ready for Testing  
**Support:** See documentation files for detailed guides
