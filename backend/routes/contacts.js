const express = require('express');
const router = express.Router();
const axios = require('axios');

// In-memory contacts database (in production, use database)
const contacts = [];

// Get all contacts
router.get('/', (req, res) => {
    try {
        res.json({
            success: true,
            data: contacts,
            total: contacts.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Create contact from form submission
router.post('/create', (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        // Validation
        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Name and email are required'
            });
        }

        const contact = {
            id: `contact_${Date.now()}`,
            name,
            email,
            phone,
            message,
            source: 'website_form',
            createdAt: new Date(),
            status: 'new'
        };

        contacts.push(contact);

        // Sync to HubSpot if API key is provided
        if (process.env.HUBSPOT_API_KEY) {
            syncToHubSpot(contact);
        }

        res.status(201).json({
            success: true,
            message: 'Contact created successfully',
            data: contact
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Sync contact to HubSpot
async function syncToHubSpot(contact) {
    try {
        const hubspotData = {
            properties: [
                {
                    property: 'firstname',
                    value: contact.name.split(' ')[0]
                },
                {
                    property: 'lastname',
                    value: contact.name.split(' ').slice(1).join(' ') || ''
                },
                {
                    property: 'email',
                    value: contact.email
                },
                {
                    property: 'phone',
                    value: contact.phone || ''
                },
                {
                    property: 'message',
                    value: contact.message || ''
                },
                {
                    property: 'hs_lead_status',
                    value: 'NEW'
                }
            ]
        };

        const response = await axios.post(
            'https://api.hubapi.com/crm/v3/objects/contacts',
            hubspotData,
            {
                headers: {
                    'Authorization': `Bearer ${process.env.HUBSPOT_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log('Contact synced to HubSpot:', response.data.id);
        return response.data;
    } catch (error) {
        console.error('Error syncing to HubSpot:', error.response?.data || error.message);
        // Don't fail the request if HubSpot sync fails
        return null;
    }
}

// Subscribe contact to newsletter
router.post('/:contactId/subscribe', (req, res) => {
    try {
        const { contactId } = req.params;
        const contact = contacts.find(c => c.id === contactId);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        contact.subscribed = true;
        contact.subscribedAt = new Date();

        res.json({
            success: true,
            message: 'Contact subscribed to newsletter',
            data: contact
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get contact by email
router.get('/email/:email', (req, res) => {
    try {
        const { email } = req.params;
        const contact = contacts.find(c => c.email.toLowerCase() === email.toLowerCase());

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }

        res.json({
            success: true,
            data: contact
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get contacts by status
router.get('/status/:status', (req, res) => {
    try {
        const { status } = req.params;
        const filtered = contacts.filter(c => c.status === status);

        res.json({
            success: true,
            data: filtered,
            total: filtered.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get contact statistics
router.get('/stats/summary', (req, res) => {
    try {
        const stats = {
            totalContacts: contacts.length,
            newContacts: contacts.filter(c => c.status === 'new').length,
            subscribedContacts: contacts.filter(c => c.subscribed).length,
            lastContactCreated: contacts.length > 0 ? contacts[contacts.length - 1].createdAt : null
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
