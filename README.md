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

The landing page uses an animated workflow preview until a recording is available.
To replace it, add a public MP4/WebM URL as `VITE_DEMO_VIDEO_URL` at build time,
then rebuild and deploy. Alternatively, put the file in `public/demo/` and set the
URL to `/demo/walkthrough.mp4`. The recording loads only when the visitor opens
it; native video controls provide playback and fullscreen. A failed video falls
back to the animated preview. Do not put API keys in any `VITE_` variable.

For the combined Render Docker deployment, set `VITE_DEMO_VIDEO_URL` in the
backend service's environment and redeploy after updating the pinned frontend
revision in the backend Dockerfile. Use a recording with on-screen labels, and
include captions if adding narration.
