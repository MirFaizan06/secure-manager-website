# VaultKeeper Website

Official website for VaultKeeper password manager with payment integration.

## Tech Stack

- React 18
- Vite
- Tailwind CSS v4
- Firebase (Firestore, Storage, Functions)
- Razorpay Payment Gateway

## Setup

```bash
npm install
npm run dev
```

## Firebase Setup

See `FIREBASE_SETUP.md` for detailed instructions.

1. Create Firebase project
2. Enable Firestore & Storage
3. Deploy Cloud Functions
4. Configure Razorpay
5. Update `src/firebase.js` with your config

## Deploy

```bash
npm run build
firebase deploy
```

## Pages

- **Home**: Features, pricing, purchase
- **Downloads**: Free & Pro downloads
- **Contact**: Support & feedback

## Environment Variables

Firebase config in `src/firebase.js`

## License

MIT License - See LICENSE file

## Copyright

© 2025 Mir Faizan
