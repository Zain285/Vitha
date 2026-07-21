# Vitha AI Experience Booth

Offline-ready, responsive interactive product experience for **Vitha AI — AI Delivery Intelligence**. Optimized for a 32-inch touchscreen kiosk and usable on laptops and mobile.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

- Tap/click through the guided experience, beginning with role selection.
- Press `R` anywhere to restart.
- Auto-resets after 90 seconds of inactivity.
- Use `F11` for kiosk full-screen mode.

Includes Next.js 15, TypeScript, Tailwind, Framer Motion, Lucide, Recharts, local mock data, a PWA manifest, and optional video asset location `public/videos/`.

## Synthesia meeting footage

Add supplied exports in `public/videos/` using the filenames listed below. The meeting screen controls these assets locally and advances when each scene ends. Subtitle copy is local and can be adjusted in `components/MeetingExperience.tsx` to match the approved narration.

## Controlled video sequence

The booth controls the supplied local media rather than treating it as a passive video:

1. `vitha-intro.mp4` → `pm-update.mp4` → `vitha-question.mp4`
2. The visitor chooses **API Dependency**, **Testing Delay**, or **Resource Issue**.
3. The choice plays `developer-update.mp4`, `qa-update.mp4`, or `pm-update.mp4`, then `vitha-analysis.mp4`.
4. The dashboard and sprint challenge remain interactive.
5. `vitha-recommendation.mp4` plays on the recommendation screen and `final-branding.mp4` on the final screen.

Reusable orchestration components are in `components/VideoPlayer.tsx` and `components/MeetingExperience.tsx`.
