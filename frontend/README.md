# ProFuoye Frontend

ProFuoye is an AI chat assistant and onboarding checklist that guides new students (freshers) of the Federal University Oye-Ekiti (FUOYE) through their 12 required onboarding documents and registration steps.

This React (JavaScript) + Vite + Tailwind CSS application provides a responsive chat interface, live progress tracking, and local persistence backed by the ProFuoye API.

## Running Locally

The ProFuoye backend must be running before starting the frontend.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   (On Windows PowerShell: `Copy-Item .env.example .env.local`)
3. Start the development server:
   ```bash
   npm run dev
   ```

### What `VITE_API_BASE_URL` Does

`VITE_API_BASE_URL` configures the base URL the frontend uses for `GET /checklist` and `POST /chat` requests (`src/config.js`). When unset, it defaults to `http://127.0.0.1:8000` for local development.

## Deploying on Vercel

1. Import the repository in Vercel.
2. Set the **Root Directory** to `frontend` (this app lives in a subfolder of the repository).
3. Set the **Framework Preset** to **Vite**.
4. Add the environment variable `VITE_API_BASE_URL` in Vercel's project settings, set to your deployed backend URL (for example, `https://your-backend.example.com`).

Important deployment notes:
- **Build-time variable:** Vite embeds `VITE_API_BASE_URL` into the bundle at build time. If you change `VITE_API_BASE_URL` in Vercel later, you must trigger a **redeploy** for the new value to take effect.
- **HTTPS required:** The deployed backend URL must use `https://`. Because Vercel serves the frontend over HTTPS, browsers will block requests to an `http://` backend as mixed content.

## Known Limits

- **Local browser storage only:** Chat history and ticked checklist items are stored only in `localStorage` on the current browser (`profuoye_v1`). Clearing browser data or switching devices starts a fresh session.
- **Manual checklist ticking:** The chat assistant uses your ticked items as context, but it does not automatically tick or untick checklist items based on chat messages.
- **Backend-owned school information:** All FUOYE onboarding knowledge and guidance lives in the backend prompt file, not in the frontend.
