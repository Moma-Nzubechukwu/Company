# HubSpot Integration Guide for TechFlow

This guide walks you through setting up HubSpot tracking on the TechFlow website.

## Prerequisites

- HubSpot account (Free or paid)
- Your HubSpot Portal ID
- Access to the website files

## Step 1: Get Your HubSpot Portal ID

1. Log in to your HubSpot account
2. Go to **Settings** → **Account Setup** → **Account Details**
3. Look for **Portal ID** (15-digit number)
4. Copy this number

## Step 2: Add HubSpot Tracking Code

### Update index.html

1. Open `index.html`
2. Scroll to the bottom of the `<body>` section
3. Find this line:
   ```html
   <script type="text/javascript" id="hs-script-loader" async defer src="//js.hs-scripts.com/XXXXXXXXXX.js"></script>
   ```
4. Replace `XXXXXXXXXX` with your Portal ID
5. Example:
   ```html
   <script type="text/javascript" id="hs-script-loader" async defer src="//js.hs-scripts.com/123456789012.js"></script>
   ```
6. Save the file

## Step 3: Verify Installation

1. Open your website in a browser
2. Right-click → **Inspect** to open DevTools
3. Go to the **Network** tab
4. Reload the page
5. Look for a request to `js.hs-scripts.com`
6. If you see it, HubSpot is installed! ✅

## Step 4: Create a Form (Optional but Recommended)

### Create a Contact Form in HubSpot

1. In HubSpot, go to **Marketing** → **Lead Capture** → **Forms**
2. Click **Create Form**
3. Choose **Standalone Form**
4. Add fields: Name, Email, Phone, Message
5. Customize appearance
6. Click **Publish**

### Embed Form on Website

1. Get the embed code from HubSpot
2. Add to `index.html` where you want the form to appear

## Step 5: Set Up Contact Properties

In HubSpot, configure these contact properties:
- **First Name** (firstname)
- **Email Address** (email)
- **Phone Number** (phone)
- **Message** (message)

## What Gets Tracked Automatically

Once HubSpot tracking is installed, you'll see:

✅ **Page Views**
- Every page view is tracked
- Time on page
- Device and browser info

✅ **Visitor Information**
- IP address
- Location (country/city)
- Traffic source
- Landing page

✅ **Contact Forms**
- Form submissions
- Contact creation
- Form data capture

✅ **Events** (with proper setup)
- Product views
- Cart additions
- Checkout events

## Step 6: Test the Integration

### Test 1: Check Visitor Tracking
1. Visit your website
2. Wait 10-15 minutes
3. In HubSpot, go to **Contacts** → **View all**
4. You should see yourself as a visitor

### Test 2: Test Form Submission
1. Fill out the contact form
2. Submit it
3. Check HubSpot Contacts within 5 minutes
4. You should see a new contact with your information

### Test 3: View in Analytics
1. Go to **Analytics** → **Visitors** in HubSpot
2. You should see traffic to your website

## Advanced: Track Custom Events

To track custom events (like "Add to Cart"), modify `script.js`:

```javascript
// Example: Track add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    // ... existing code ...
    
    // Track in HubSpot
    if (window._hsq) {
        window._hsq.push(['trackPageView']);
    }
    
    // Or track custom event
    if (window._hsq) {
        window._hsq.push(['trackEvent', {
            id: 'product_added_to_cart',
            value: product.price
        }]);
    }
}
```

## Advanced: Track Form Field Values

The contact form already tracks:
- Email
- Name
- Phone
- Message

These are identified in `script.js` in the `handleContactSubmit` function.

## Troubleshooting

### HubSpot Script Not Loading?
- [ ] Check Portal ID is correct
- [ ] Verify internet connection
- [ ] Check if website is HTTPS (HubSpot prefers HTTPS)
- [ ] Clear browser cache

### No Contacts Showing Up?
- [ ] Wait 15+ minutes for data to sync
- [ ] Verify form is configured correctly
- [ ] Check HubSpot contact properties are correct
- [ ] Use different email address

### Not Seeing Page Views?
- [ ] Verify script is in `<body>` tag
- [ ] Check for JavaScript errors in console
- [ ] Try private/incognito browser window
- [ ] Check HubSpot account permissions

## HubSpot Dashboard Features to Use

### Contacts Dashboard
- View all visitors and leads
- See contact timeline
- View form submissions
- Track engagement

### Analytics Dashboard
- View website traffic
- See most popular pages
- Track conversion metrics
- Monitor campaign performance

### Reports
- Create custom reports
- Track KPIs
- Export data
- Share with team

## Next Steps

1. **Create Email Campaigns:** Segment contacts and send emails
2. **Set Up Workflows:** Automate responses to form submissions
3. **Create Landing Pages:** Use HubSpot's landing page builder
4. **Connect CRM:** Link deals to contacts
5. **Monitor Analytics:** Track performance over time

## Tips for Success

💡 **Best Practices:**
- Wait for sufficient data before analyzing
- Use different test emails for testing
- Check HubSpot in private browser to avoid confusion
- Regular data review and cleanup
- Integrate with other tools (email, social, etc.)

💡 **Testing Tips:**
- Use browser incognito mode for clean sessions
- Check console for any JavaScript errors
- Test on multiple devices (mobile, desktop)
- Verify with HubSpot's debug tools

## Resources

- [HubSpot Tracking Code Docs](https://knowledge.hubspot.com/tracking-code)
- [HubSpot Forms Documentation](https://knowledge.hubspot.com/forms)
- [HubSpot API Reference](https://developers.hubspot.com/docs/api/overview)

---

**Questions?** Check HubSpot's knowledge base or contact HubSpot support.

**Last Updated:** December 2025
