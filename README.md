# FindBack — Campus Lost & Found

## Architecture
- GitHub: this source repository.
- Figma Make: React/Vite frontend and static publishing.
- Neon PostgreSQL: shared data and sessions.
- Neon Functions: authenticated HTTPS API. No other hosting provider is required by the code.
- NVIDIA NIM: call only from the server, using an encrypted API key and configurable model.

## Figma Make
Pull the latest main branch. Existing .figma/make setup scripts install dependencies, start Vite, build and publish the static site. No database or NVIDIA secret belongs in Make's frontend environment. Vite development proxies /api to the deployed Neon Function; the published frontend calls the public Neon Function directly. Organization sandbox network policies may need the function hostname in the Write allowlist. 
The published site has separate / and /admin/ HTML entries. Admin password is the server-side administrator credential, not a student PIN. Students enter a name and their own six-digit code. Use the same name and code to rejoin. The code is hashed server-side. Use synthetic workshop data only.
 
## Admin
Open the published URL with /admin appended. Enter the administrator password. The page shows pilot counts and NVIDIA configuration. Enter an API key and model ID, save; enable live AI only when authorized. The key is encrypted in Neon using a server-only key and is never returned to the browser or stored in browser storage. Default model: nvidia/nemotron-3-nano-omni-30b-a3b-reasoning. No live AI is enabled by default. Photo analysis requires explicit consent. AI suggestions are not proof of ownership.
 
## API
Neon Function source: neon-function/index.mjs. Function receives its database connection from Neon, with ADMIN_PASSWORD, PIN_PEPPER and KEY_ENCRYPTION_SECRET set as server secrets. Never commit secrets. /api/health checks the database connection. The public function host is used only as transport; report, match, and admin routes require an authenticated bearer session. 
PWA installation requires publishing to an HTTPS origin. Student data and authentication calls are never cached by the service worker. 
