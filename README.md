# Post Office Demo (Expo React Native)

This is a small demo mobile app (Android/iOS) that mimics basic features of a postal service app: P.O. Box login, parcel list, and parcel trace. It uses local sample data for demo purposes only.

Getting started

1. Install dependencies (requires Node.js and npm/yarn):


npm install

# or

yarn install
```

2. Start the Expo dev server:


npx expo start
```

3. Run on device or simulator using the Expo UI (scan QR for physical device or choose emulator).

Usage

- Login using sample PO boxes from `/data/sampleData.js` (e.g., `BOX101` / phone `5551001`).
- Use "Add PO Box (demo)" on the login screen to create a temporary demo box you can log into.
- Tap a parcel to view its trace and current status.

Notes

- This is a demo with in-memory sample data and no backend. Adapt as needed to connect to a real API.
