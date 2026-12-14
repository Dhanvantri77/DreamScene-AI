# DreamScene AI

**Imagine it. Create it. Watch it.**

DreamScene AI is a multilingual AI video and micro-drama studio concept for creating vertical Shorts/Reels, cinematic clips, and episodic stories in animated or realistic styles.

## Current build
- Responsive studio interface with prompt, genre, language, format, duration, visual style, and episode controls.
- Launch access policy documented in the UI: days 1–7 guest trial; days 8–30 account required; first 30 days free with no app-imposed quota.
- A server-side generation readiness endpoint that explicitly reports when a real video provider has not yet been configured. It does not create fake videos.

## Local development
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Production requirements still to connect
1. A real video generation provider and server-side API credentials.
2. Authentication and durable user/project storage.
3. Object storage for generated MP4 files and thumbnails.
4. A launch timestamp and server-enforced access policy / abuse protection.
5. Provider-specific queues, progress updates, retries, and cost monitoring.

Never put provider API keys in browser code or commit secrets.
