# TechFlow - E-Commerce Dummy Website

A fully functional dummy e-commerce website built for testing HubSpot integration and marketing automation.

## Features

✨ **Product Catalog**
- 8 featured products with pricing and ratings
- Responsive product grid
- Product details and descriptions

🛒 **Shopping Cart**
- Add/remove items from cart
- View cart total
- Persistent cart storage (localStorage)
- Checkout simulation

📧 **Contact Form**
- Full contact information capture
- Form validation
- HubSpot integration ready

🎨 **Modern Design**
- Responsive layout for all devices
- Smooth animations and transitions
- Professional color scheme
- Mobile-friendly navigation

## Project Structure

```
Company/
├── index.html          # Main HTML file
├── styles.css          # Stylesheet with responsive design
├── script.js           # JavaScript functionality
├── README.md           # This file
└── hubspot-setup.md    # HubSpot integration guide
```

## How to Use

### 1. Opening the Website

Simply open `index.html` in your browser. You can:
- Right-click and select "Open with" your preferred browser
- Or drag and drop the file into your browser
- Or use a local server (recommended for testing)

### 2. Starting a Local Server

If you have Python installed:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then visit `http://localhost:8000` in your browser.

Alternatively, if you have Node.js with `http-server`:
```bash
npx http-server
```

### 3. Testing Features

**Browse Products:**
- Scroll through the featured products section
- View product details, prices, and ratings

**Use Shopping Cart:**
- Click "Add to Cart" on any product
- Click the cart icon to view cart contents
- Remove items as needed
- Click "Checkout" to complete a purchase

**Contact Us:**
- Fill out the contact form
- Submit to test form functionality

## HubSpot Integration

This website is ready for HubSpot integration. To connect it:

1. **Add Your Portal ID:**
   - Open `index.html`
   - Find the HubSpot script tag at the bottom
   - Replace `XXXXXXXXXX` with your actual HubSpot Portal ID
   - The script will look like: `src="//js.hs-scripts.com/YOUR_PORTAL_ID.js"`

2. **Install HubSpot Tracking Code:**
   - The tracking code is already included in the HTML
   - Visitors will be automatically tracked in HubSpot

3. **Track Form Submissions:**
   - Contact form submissions are automatically tracked
   - HubSpot will capture visitor information

4. **Track E-Commerce Events:**
   - Cart additions are logged to console
   - Checkout events are ready to send to HubSpot

## Testing Scenarios

### Scenario 1: Lead Generation
1. Fill out the contact form
2. Check HubSpot for the new contact
3. Verify email capture works

### Scenario 2: E-Commerce Tracking
1. Add products to cart
2. Complete checkout
3. Monitor HubSpot for conversion events

### Scenario 3: Analytics
1. Browse different sections
2. Check HubSpot analytics dashboard
3. Verify page views and user behavior tracking

## Customization

### Change Company Name
- Replace "TechFlow" throughout the files
- Update logo styling in `styles.css`

### Modify Products
- Edit the `products` array in `script.js`
- Adjust prices, names, descriptions, and icons

### Update Contact Information
- Modify footer contact details in `index.html`

### Adjust Colors
- Edit CSS variables in `styles.css` (root section)
- Current theme: Blue and cyan gradient

## Browser Compatibility

✅ Works on:
- Chrome/Chromium
- Firefox
- Safari
- Edge
- Mobile browsers

## Tips for HubSpot Testing

1. **Use Incognito Mode:** Test multiple sessions without interference
2. **Check Console:** Open DevTools (F12) to see JavaScript logs
3. **LocalStorage:** Cart persists across page reloads
4. **Form Tracking:** Enable HubSpot Form Tracking in your account
5. **Analytics:** Use HubSpot's analytics to monitor visitor behavior

## File Descriptions

| File | Purpose |
|------|---------|
| `index.html` | Main webpage structure and HubSpot tracking code |
| `styles.css` | Complete styling with responsive design |
| `script.js` | Product catalog, cart functionality, and form handling |
| `README.md` | This documentation file |

## Notes

- This is a dummy website for testing purposes
- No real payments are processed
- All data is stored locally in the browser
- Suitable for demo and training purposes

## Support

For HubSpot setup issues:
1. Verify your Portal ID is correct
2. Check browser console for errors
3. Ensure JavaScript is enabled
4. Clear browser cache if needed

---

**Created:** December 2025  
**Version:** 1.0  
**Purpose:** HubSpot Testing & Demo
# Company
