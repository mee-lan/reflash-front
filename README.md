# Reflash

Reflash is a spaced-repetition learning platform for classrooms. It turns course material into short study sessions students can return to over time.

Teachers create flashcard decks for their courses. They can write cards by hand or use Gemini to draft questions and answers from lesson notes, then edit the drafts and add images before saving them.

Students try to answer each card from memory, reveal the answer, and rate their recall. Reflash uses that rating to schedule the next review. Harder cards come back sooner, while well-remembered cards are spaced farther apart. Students can see what’s due and track their progress across study sessions.

[Open the live demo](https://reflash-app.onrender.com/) · [Try the Azure preview](https://reflash.nicecliff-e987959d.japaneast.azurecontainerapps.io/)

The Azure preview scales to zero when idle, so the first request can take longer.

## Architecture

![Platform-independent deployment design. Docker packages the React frontend with Spring Boot, which serves the UI and API and connects to PostgreSQL, Gemini, and Supabase Storage.](.github/assets/architecture.svg)

The diagram shows the deployment design. The linked demo uses a resettable in-memory database.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Redux Toolkit |
| Build and packaging | GitHub, Vite, Node.js 22, Maven, Docker |
| Backend | Java 21, Spring Boot |
| Database | PostgreSQL (deployment design) |
| Integrations | Google Gemini for flashcard drafts, Supabase Storage for uploaded images |

## Try it in a minute

1. Select **Watch** in the top bar for a quick walkthrough.
2. Select **Try student demo**, open **Computer Networks**, and start a deck. Reveal an answer and rate your recall.
3. Select **Try teacher demo** to explore deck editing, draft flashcards from sample notes with Gemini, or add an image to a card.

The public demo uses fictional data and offers one-click sign-in. The first request may take about a minute while the free host starts. Demo edits and progress reset when the app restarts.

## Run the frontend locally

Use Node 22.12 or newer. [Start the backend](https://github.com/mee-lan/reflash-backend#run-the-backend-locally) on port 8080, then run:

```sh
npm ci
npm run dev
```

Vite proxies `/api` to localhost:8080. Use `npm run build` for the production bundle and `npm run lint` to check the code. The backend Dockerfile pins the frontend revision used by the live site.

The landing page uses a bundled trailer. To substitute another video, set `VITE_DEMO_VIDEO_URL` to a public MP4 or WebM URL at build time.
