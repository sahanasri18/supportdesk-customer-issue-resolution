# Deployment Guide

SupportDesk is a static React application. It can be hosted on a static site platform without a backend.

## Build settings

- Framework preset: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: repository root
- Node.js: 22

No environment variables are required.

## Deploy with Vercel

1. Sign in to Vercel and choose **Add New → Project**.
2. Import this GitHub repository.
3. Confirm the build settings above.
4. Deploy and wait for the build to finish.
5. Open the generated URL and test creating, editing, filtering and exporting tickets.

## Deploy with Netlify

1. Sign in to Netlify and choose **Add new site → Import an existing project**.
2. Connect GitHub and select this repository.
3. Set the build command to `npm run build` and publish directory to `dist`.
4. Deploy and test the generated URL.

## Important limitations

- A hosting account must be connected and deployment must be approved by the repository owner; this repository does not currently contain a confirmed live deployment URL.
- Ticket records are stored in each visitor's browser local storage. They are not shared between visitors or devices.
- There is no server-side database, authentication, or access control. Do not enter real customer or confidential information.
- Browser storage may be cleared by the user or browser.
