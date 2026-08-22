// sender.js
// This script creates a message and "seals" it with a secret using HMAC.

const crypto = require('crypto');

// Step 1: The secret both sides agree on ahead of time
const SECRET = 'my-secret-123';

// Step 2: The message we want to send
//const payload = JSON.stringify({ event: 'payment_success', amount: 100 });
const payload = JSON.stringify({
    event: "stock_updated",
    product: "Carton of Indomie",
    quantity: 20
});


// Step 3: Create the "seal" (signature) using HMAC-SHA256
const signature = crypto
    .createHmac('sha256', SECRET)
    .update(payload)
    .digest('hex');

// Step 4: Show what we'd send: the message + its seal
console.log('Payload:', payload);
console.log('Signature:', signature);




// TEMPORARY TEST: tamper with payload after signing, to prove rejection works
//const tamperedPayload = payload.replace('20', '9999');

// Step 5: Actually SEND the message + seal to the receiver
fetch('http://localhost:3000/webhook', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'x-signature': signature
    },
    body: payload

    //to test for rejected tamperpeed error uncomment //const tamperedPayload = payload.replace('20', '999');
    //and uncomment // body: tamperedPayload
    //body: tamperedPayload
})
    .then(res => res.text())
    .then(text => console.log('Receiver responded:', text))
    .catch(err => console.error('Error sending webhook:', err));
