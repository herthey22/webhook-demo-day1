// // receiver.js
// // This script pretends to receive a message + signature, then checks if it's real.

// const crypto = require('crypto');

// const SECRET = 'my-secret-123'; // same secret as the sender

// // Simulate receiving this from sender.js
// const receivedPayload = '{"event":"payment_success","amount":100}';

// // the real code
// // const receivedSignature = 'c8cf97b5a9bf465e89b549c145a52a1132be25a46c8c39018c348369be7048ad';

// //the fake  code
// const receivedSignature = 'c8cf97b5a9bf465e89b549c145a52a1132be25a46c8c39018c348369be7048ax';

// // Step 1: recompute the signature ourselves, using the same payload + secret
// const expectedSignature = crypto
//     .createHmac('sha256', SECRET)
//     .update(receivedPayload)
//     .digest('hex');

// // Step 2: compare what we received vs what we calculated
// if (expectedSignature === receivedSignature) {
//     console.log('✅ Verified: this message is real and untampered.');
// } else {
//     console.log('❌ Rejected: signature does not match — fake or tampered message.');
// }




