/*// receiver.js
// A real HTTP server that receives webhook messages and verifies them.

const express = require('express');
const crypto = require('crypto');

const app = express();
const SECRET = 'my-secret-123'; // same secret as the sender

// IMPORTANT: we need the RAW body (not auto-parsed JSON) to verify the signature correctly.
// This is a well-known gotcha with webhook verification.
app.use(express.raw({ type: 'application/json' }));

app.post('/webhook', (req, res) => {
    const receivedSignature = req.headers['x-signature'];
    const rawBody = req.body.toString(); // raw bytes -> string

    const expectedSignature = crypto
        .createHmac('sha256', SECRET)
        .update(rawBody)
        .digest('hex');

    // Timing-safe comparison (better security practice than ===)
    const valid = crypto.timingSafeEqual(
        Buffer.from(expectedSignature),
        Buffer.from(receivedSignature)
    );

    if (valid) {
        console.log('✅ Verified:', rawBody);
        res.status(200).send('Verified');
    } else {
        console.log('❌ Rejected: signature mismatch');
        res.status(401).send('Rejected');
    }
});

app.listen(3000, () => {
    console.log('Webhook receiver listening on http://localhost:3000');
});*/

// receiver.js
const express = require('express');
const crypto = require('crypto');

const app = express();
const SECRET = 'my-secret-123';

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    next();
});

// Simple in-memory stock data (stand-in for a real database)
let stockCache = [
    { name: "Carton of Indomie", inStock: true, quantity: 42 },
    { name: "Carton of Sugar", inStock: false, quantity: 0 },
    { name: "Bag of Rice", inStock: true, quantity: 7 },
];

app.use(express.raw({ type: 'application/json' }));

app.post('/webhook', (req, res) => {
    const receivedSignature = req.headers['x-signature'];
    const rawBody = req.body.toString();

    const expectedSignature = crypto
        .createHmac('sha256', SECRET)
        .update(rawBody)
        .digest('hex');

    const valid = crypto.timingSafeEqual(
        Buffer.from(expectedSignature),
        Buffer.from(receivedSignature)
    );

    if (valid) {
        console.log('✅ Verified:', rawBody);

        // Parse the verified message and update our stock data
        const data = JSON.parse(rawBody);

        if (data.event === "stock_updated") {
            const item = stockCache.find(p => p.name === data.product);
            if (item) {
                item.quantity = data.quantity;
                item.inStock = data.quantity > 0;
                console.log(`📦 Stock updated: ${item.name} → ${item.quantity}`);
            }
        }

        res.status(200).send('Verified');
    } else {
        console.log('❌ Rejected: signature mismatch');
        res.status(401).send('Rejected');
    }
});

// NEW: query endpoint for the frontend
app.get('/stock', (req, res) => {
    res.json(stockCache);
});

app.listen(3000, () => {
    console.log('Webhook receiver listening on http://localhost:3000');
});
