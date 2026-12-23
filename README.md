# FindBack - Campus Lost & Found
A workshop MVP. Frontend: React + Vite. Backend: Express + Neon PostgreSQL. AI provider: NVIDIA NIM.
## Setup
- Use a dedicated Neon PostgreSQL project and database for the pilot.
- Copy .env.example to .env on the **server** and add DATABASE_URL (from Neon Console), PILOT_INVITE_CODE and a strong ADMIN_PASSWORD. No secrets in GitHub or frontend.
- npm install; npm run start for backend, npm run dev for frontend. For a combined deployment run npm run build before npm run start.
- For Figma Make import the repository, use React/Vite files. A separately hosted backend and a correctly configured VITE_BACKEND_URL are necessary for shared data. Configure trusted origins and session deployment before exposing it cross-origin.
- Live AI remains disabled until explicitly authorized. Set NVIDIA_API_KEY only in server secrets, sign in using admin password, select model in Super Admin, and enable. Default: nvidia/nemotron-3-nano-omni-30b-a3b-reasoning.
- Never submit actual IDs, serials, private data or real people's photos during workshop.
## Demo
Join on four devices with the same pilot code. Create opposite lost/found reports in same category and approximate date. View suggested matches, submit private identifying detail, manually approve, confirm return from both sides. Dismiss unrelated matches. Enable simulated outage to check the non-AI shortlist. Photos are private and visible only to uploader. Model requests use general report descriptions, not private proof.
## Status
Source prepared; runtime deployment, full security review, and acceptance testing still required. Do not treat as production service.

For cross-origin hosting set FRONTEND_ORIGIN to the exact Figma Make origin and configure VITE_BACKEND_URL in the frontend. Guest server-issued session bearer tokens are kept in browser sessionStorage, not report data; use HTTPS only. The server-side model key is never sent to the browser.



## Figma Make deployed backend
The Neon Function source is in `neon-function/index.mjs`. Use its deployment HTTPS base URL without `/api` or a trailing slash as `VITE_BACKEND_URL`. Its bearer sessions work across separate frontend deployment origins; the database and access codes are server-side. The hosted version currently matches sanitized general text and stores uploaded photos privately; vision processing requires a later privacy-reviewed upload integration. The NVIDIA live key is not configured. Deployment completed but end-to-end behavior has not been tested.

## Current Figma Make backend
The frontend now defaults to https://findback-campus-api.vercel.app (Vercel serverless API using the existing Neon database). A stale prior Neon Functions `VITE_BACKEND_URL` is ignored. Source and deployment config are provided under `vercel-api/`; do not put server-only env in the frontend. Guest identities use personal six-digit PINs hashed server-side; admin sign-in remains separate.
