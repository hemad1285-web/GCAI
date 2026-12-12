# GCAI by ORTI — Prototype 0.1

## What's included
- Mobile-first Arabic RTL dark-luxury interface.
- Home dashboard, Academy, Advisor demo, Expert Council demo, Simulation Lab, Progress, and Lesson screen.
- Local progress storage using IndexedDB.
- Export and reset of demo progress.
- Basic PWA manifest and service worker.

## Important prototype limitations
- AI Advisor and Expert Council currently use transparent demo responses; no external AI model is connected.
- No user accounts, cloud sync, team/branch management, or encrypted backup in this prototype.
- The lesson content and skill percentages are starter/demo content, not a completed validated curriculum.
- Do not enter sensitive business or personal information.

## Run locally
Serve this folder over HTTPS or localhost (service workers require a secure context). For example:
`python3 -m http.server 8000`
Then open `http://localhost:8000`.

## Install on iPhone
1. Host the folder on an HTTPS site (GitHub Pages or another static host).
2. Open the HTTPS URL in Safari on iPhone.
3. Tap Share → Add to Home Screen.
4. Launch GCAI from the Home Screen.

## Next development gate
Connect a secure backend and real AI model only after validating the mobile UX and core workflows. Never put provider API keys in `index.html` or other frontend files.
