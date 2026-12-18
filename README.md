# FreeDroid Cloud — mobile prototype

This project contains the first React Native / Expo mobile UI for FreeDroid Cloud.

## Included
- Home dashboard and cloud-session status
- Android remote-screen placeholder
- Apps and games library placeholder
- Cloud browser URL-entry screen
- Account and free-tier information

## Important: what this build does not do yet
This is a UI prototype, **not a live cloud phone**. It does not create Android virtual devices, stream a remote screen, install apps, or guarantee 24/7 uptime. The phone must run on a separately hosted server. Closing this mobile app can leave a cloud session running only after the backend is implemented to keep that session alive.

## Run
1. Install Node.js LTS.
2. Run `npm install`.
3. Run `npx expo start`.
4. Scan the QR code using Expo Go on Android, or use `npx expo start --android` with an Android emulator.

## Backend required for the real product
A production service needs:
- User authentication and isolated per-user sessions
- Hosted Android instances (for example, a managed Android virtualization service or appropriately licensed emulator/VM setup)
- A session manager that persists independently of the mobile app
- Remote screen/input streaming, typically WebRTC
- A remote browser service
- A verified app installation/catalogue flow and checks for app/game compatibility
- Resource quotas, queueing, abuse prevention, monitoring, backups and secure data deletion

## 24/7 and free-tier reality
A device can stay online while the app is closed only if the cloud server remains running. Server compute, memory, storage, bandwidth and graphics resources cost money. A public free service therefore needs a funded capacity pool and fair-use limits (for example, limited session hours or queued access); unlimited free 24/7 devices for everyone cannot be promised without a sponsor or budget.
