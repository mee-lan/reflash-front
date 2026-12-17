# Reflash

Reflash is a spaced-repetition learning platform. Teachers turn lessons into flashcard decks, and students rate how well they remember each answer to schedule their next review.

**[Open the live app](https://reflash-app.onrender.com/)** · [Watch the 27-second trailer](https://reflash-app.onrender.com/#walkthrough) · [Backend repository](https://github.com/mee-lan/reflash-backend)

## Try it in a minute

1. Select **Watch** in the top bar for a quick walkthrough.
2. Select **Try student demo**, open **Computer Networks**, and start a deck. Reveal an answer and rate your recall.
3. Select **Try teacher demo** to explore deck editing, draft flashcards from sample notes with Gemini, or add an image to a card.

The public demo uses fictional data and offers one-click sign-in. The first request may take about a minute while the free host starts. Demo edits and progress reset when the app restarts.

## Project and contribution

Reflash was a seventh-semester team project at IOE Pulchowk Campus. **Milan Gyawali** built most of the frontend with help from teammates and contributed to the backend and frontend–backend integration.

The frontend uses React, TypeScript, Vite, and Redux Toolkit. Spring Boot serves the production frontend and API from one Docker service on Render. The demo uses H2 for its resettable data, Supabase Storage for uploaded images, and Gemini for optional teacher draft generation.

## Run the frontend locally

Use Node 22.12 or newer. [Start the backend](https://github.com/mee-lan/reflash-backend#run-the-backend-locally) on port 8080, then run:

```sh
npm ci
npm run dev
```

Vite proxies `/api` to localhost:8080. Use `npm run build` for the production bundle and `npm run lint` to check the code. The backend Dockerfile pins the frontend revision used by the live site.

The landing page uses a bundled trailer. To substitute another video, set `VITE_DEMO_VIDEO_URL` to a public MP4 or WebM URL at build time.
