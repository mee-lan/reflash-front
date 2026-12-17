# Reflash frontend

React 19, TypeScript, Vite, Redux Toolkit. Use Node >=22.12.

```sh
npm ci
npm run dev
npm run build
npm run lint
```

Vite proxies `/api` to the backend at localhost:8080. Leave `VITE_API_URL` empty for same-origin production hosting. The recruiter overview is `/`; `/login` opens the sign-in screen. The backend repository Dockerfile builds this frontend at a pinned Git commit, packages `dist/` into Spring Boot, and handles SPA deep links.

One-click student and teacher demo entry points appear on the landing page only when the backend reports the demo profile. All demo changes and sessions reset when the backend restarts. Backend-only Gemini/Supabase secrets must never be set as `VITE_*` variables. Optional feature availability comes from `/api/public/config`.

See [the backend deployment guide](https://github.com/mee-lan/reflash-backend/blob/main/DEPLOYMENT.md) for the complete setup and verification checklist.

### Landing page walkthrough

The landing page plays the bundled trailer inline when it comes into view.
If the browser blocks sound on scroll, the trailer starts muted and shows a
Play with sound button. The Watch button in the top bar scrolls to the video
and starts it with sound. The animated workflow preview appears if the video
fails to load.

To replace the trailer, set `VITE_DEMO_VIDEO_URL` to a public MP4 or WebM URL
at build time. Update the pinned frontend revision in the backend Dockerfile
when releasing a frontend change to Render.
