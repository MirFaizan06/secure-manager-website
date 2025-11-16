# VaultKeeper Website - Deployment Guide

## Overview
VaultKeeper is a password manager SaaS website with integrated payment processing and license management.

## Tech Stack
- **Frontend**: React 18 + Vite 5 + TailwindCSS v4
- **Backend**: Firebase Cloud Functions v2 (Node.js 20)
- **Database**: Firebase Firestore
- **Payment**: Razorpay (₹850 for 6 months)
- **Email**: SendGrid
- **Hosting**: Netlify (Frontend) + Firebase (Functions)

## Project Structure

```
vaultkeeper-website/
├── src/
│   ├── components/
│   │   ├── Footer.jsx          # Unified footer with all links
│   │   ├── Navbar.jsx          # Navigation bar
│   │   └── Screenshots.jsx     # Screenshot gallery section
│   ├── pages/
│   │   ├── Home.jsx           # Landing page
│   │   ├── Pricing.jsx        # Dedicated pricing & purchase page
│   │   ├── Downloads.jsx      # Software download page
│   │   ├── Contact.jsx        # Contact page
│   │   ├── ShippingPolicy.jsx
│   │   ├── TermsOfService.jsx
│   │   └── RefundPolicy.jsx
│   ├── firebase.js            # Firebase configuration
│   └── main.jsx               # App entry point
├── functions/
│   ├── index.js               # Firebase Cloud Functions
│   ├── .env.yaml              # Environment variables
│   └── package.json
├── public/
│   └── screenshots/           # Add screenshots here
│       ├── dashboard.png
│       ├── generator.png
│       └── security.png
└── firebase.json              # Firebase configuration
```

## Firebase Functions (Backend)

### Endpoints:
1. **createOrder** - Creates Razorpay order
   - URL: `https://us-central1-vault-keeper-b0720.cloudfunctions.net/createOrder`
   - Method: POST
   - Body: `{ amount: 85000 }` (₹850 in paise)

2. **verifyPayment** - Verifies payment and generates license
   - URL: `https://us-central1-vault-keeper-b0720.cloudfunctions.net/verifyPayment`
   - Method: POST
   - Body: `{ orderId, paymentId, signature, name, email, country }`

3. **validate** - Validates license key
   - URL: `https://us-central1-vault-keeper-b0720.cloudfunctions.net/validate`
   - Method: POST
   - Body: `{ key, email }`

4. **activate** - Activates license for first time
   - URL: `https://us-central1-vault-keeper-b0720.cloudfunctions.net/activate`
   - Method: POST
   - Body: `{ key, email }`

### Environment Variables (`.env.yaml`):
```yaml
RAZORPAY_KEY_ID=rzp_live_RgOkmtWqKYR6Rr
RAZORPAY_KEY_SECRET=IPqkGfiOsOGYyIPzINBbssyO
SENDGRID_API_KEY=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
```

## Deployment Instructions

### 1. Frontend Deployment (Netlify)

```bash
# Build the project
npm run build

# The dist/ folder will be generated
# Upload dist/ to Netlify or connect your GitHub repo
```

**Netlify Settings:**
- Build command: `npm run build`
- Publish directory: `dist`
- Site URL: `https://vault-keeper.netlify.app`

### 2. Backend Deployment (Firebase Functions)

```bash
# Deploy all functions
firebase deploy --only functions

# Or deploy specific function
firebase deploy --only functions:createOrder
```

### 3. Firebase Setup

1. **Initialize Firebase** (if not done):
```bash
firebase init
```

2. **Enable required services**:
   - Firestore Database
   - Cloud Functions
   - Hosting (optional)

3. **Deploy functions with environment variables**:
```bash
cd functions
firebase deploy --only functions
```

## Razorpay Setup

### Required Steps:

1. **Add Website URL**:
   - Go to Settings → Website Details
   - Add: `https://vault-keeper.netlify.app`

2. **Add Policy Pages**:
   - Terms & Conditions: `/terms`
   - Privacy Policy: `/privacy-policy`
   - Refund Policy: `/refund-policy`
   - Shipping Policy: `/shipping-policy`
   - Contact: `/contact`

3. **Complete KYC Verification**:
   - Submit PAN card
   - Business proof
   - Bank details

4. **Test vs Live Mode**:
   - Currently using LIVE keys (`rzp_live_*`)
   - Ensure dashboard is in Live Mode to accept real payments

## SendGrid Setup

1. **Create Account** at sendgrid.com
2. **Verify Sender Email**: mirfaizan8803@gmail.com
3. **Create API Key** with "Mail Send" permissions
4. **Add to `.env.yaml`** in functions folder

## Screenshots Setup

Add 3 screenshots to `public/screenshots/`:
- `dashboard.png` - Main dashboard interface
- `generator.png` - Password generator feature
- `security.png` - Security settings page

## Testing Payment Flow

### Test Mode (Recommended First):
1. Switch Razorpay to Test Mode
2. Use test keys: `rzp_test_*`
3. Update `RAZORPAY_KEY_ID` in Pricing.jsx
4. Use test cards from Razorpay docs

### Live Mode:
1. Ensure all Razorpay requirements met
2. Use live keys: `rzp_live_*`
3. Test with small amount first

## Common Issues & Fixes

### 1. Firebase Functions Timeout
**Fix**: Lazy initialization is already implemented for Razorpay and SendGrid

### 2. CORS Errors
**Fix**: Using `{cors: true}` in all function definitions

### 3. Email Not Sending
**Check**:
- SendGrid API key is valid
- Sender email is verified
- Check Firebase Functions logs: `firebase functions:log`

### 4. Payment Verification Failed
**Check**:
- Razorpay secret key is correct
- Signature verification uses correct algorithm (HMAC SHA256)
- Check functions logs for detailed error

## Monitoring & Logs

```bash
# View Firebase Functions logs
firebase functions:log

# View specific function
firebase functions:log --only createOrder

# Real-time logs
firebase functions:log --only verifyPayment
```

## Security Checklist

- [x] API keys stored in environment variables
- [x] `.env.yaml` added to `.gitignore`
- [x] Payment signature verification implemented
- [x] HTTPS-only endpoints
- [x] Email validation before license creation
- [x] License expiry validation

## Pricing Structure

- **Amount**: ₹850 INR
- **Duration**: 6 months
- **Features**: All Pro features unlocked
- **Payment Method**: Razorpay (UPI, Cards, Net Banking)
- **Delivery**: Instant via email

## Support

For issues:
- Email: mirfaizan8803@gmail.com
- Check Firebase logs
- Review Razorpay dashboard for payment issues

## Next Steps After Deployment

1. **Test complete purchase flow**:
   - Visit pricing page
   - Make test purchase
   - Verify email received
   - Check Firestore for license entry

2. **Add screenshots**:
   - Take 3 screenshots of your desktop app
   - Add to `public/screenshots/`
   - Redeploy frontend

3. **Monitor**:
   - Check Firebase Functions usage
   - Monitor Razorpay transactions
   - Review SendGrid email delivery stats

4. **Optional Enhancements**:
   - Add Google Analytics
   - Set up error monitoring (Sentry)
   - Add customer dashboard for license management
   - Implement license renewal system

## Build & Deploy Commands

```bash
# Frontend
npm install        # Install dependencies
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview production build

# Backend (Functions)
cd functions
npm install        # Install dependencies
firebase deploy --only functions  # Deploy functions
firebase functions:log  # View logs

# Full Deployment
npm run build && firebase deploy --only hosting,functions
```

## License Key System

- **Format**: XXXX-XXXX-XXXX-XXXX (16 characters, 4 groups)
- **Storage**: Firestore `licenses` collection
- **Validation**: Email + Key match
- **Expiry**: 180 days (6 months)
- **Status**: Active/Inactive flag

---

**Last Updated**: November 2025
**Version**: 1.0.0
**Status**: Production Ready ✅
