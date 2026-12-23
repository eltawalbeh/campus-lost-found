# FindBack Make setup

This repository uses React/Vite with static publishing. The Vite development server proxies /api requests to the deployed Neon Function. The published frontend calls Neon directly. There are no frontend environment variables or secrets to enter. Publish, then open the published URL or append /admin for the separate administrator dashboard. To troubleshoot connectivity, check the Neon Function /api/health endpoint and Figma organization Write access for its exact hostname. The source syntax has been checked. No live NVIDIA key is configured.
