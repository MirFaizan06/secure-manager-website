# Firebase Setup Guide

## 1. Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Name: `vaultkeeper`
4. Enable Google Analytics (optional)

## 2. Enable Firestore Database
1. Click "Firestore Database" in left menu
2. Click "Create database"
3. Choose production mode
4. Select location closest to you

## 3. Enable Storage
1. Click "Storage" in left menu
2. Click "Get started"
3. Use default security rules

## 4. Upload Installers to Storage
1. Go to Storage in Firebase Console
2. Create folder: `downloads`
3. Upload files:
   - `VaultKeeperFree.exe`
   - `VaultKeeperPro.exe`
4. Make files publicly downloadable:
   - Click each file > Get download URL

## 5. Setup Firebase Config
1. Click gear icon > Project settings
2. Scroll to "Your apps" > Web app
3. Copy the config object
4. Paste into `src/firebase.js`

## 6. Deploy Firebase Functions (API)
```bash
cd functions
npm install
firebase deploy --only functions
```

## 7. Payment Integration (Razorpay)
1. Sign up at https://razorpay.com/
2. Get API keys from Dashboard
3. Add to Firebase Functions environment:
```bash
firebase functions:config:set razorpay.key_id="YOUR_KEY" razorpay.key_secret="YOUR_SECRET"
```

## 8. Email Setup (SMTP)
Using SendGrid free tier:
1. Sign up at https://sendgrid.com/
2. Create API key
3. Add to Firebase Functions:
```bash
firebase functions:config:set sendgrid.api_key="YOUR_API_KEY"
```

## Firestore Collections Structure

### `licenses` collection
```json
{
  "key": "XXXX-XXXX-XXXX-XXXX",
  "email": "user@example.com",
  "name": "User Name",
  "country": "USA",
  "purchaseDate": "2025-01-15T10:30:00Z",
  "expiryDate": "2025-07-15T10:30:00Z",
  "active": true,
  "orderId": "order_xxx",
  "paymentId": "pay_xxx"
}
```

### `feedback` collection
```json
{
  "name": "User Name",
  "email": "user@example.com",
  "message": "Feedback message",
  "timestamp": "2025-01-15T10:30:00Z"
}
```

## Security Rules

### Firestore Rules
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /licenses/{license} {
      allow read: if request.auth != null;
      allow write: if false; // Only via Cloud Functions
    }
    match /feedback/{feedback} {
      allow create: if true;
      allow read, update, delete: if false;
    }
  }
}
```

### Storage Rules
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /downloads/{file} {
      allow read: if true; // Public downloads
      allow write: if false;
    }
  }
}
```
