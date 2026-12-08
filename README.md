# SupportDesk — Customer Issue Resolution Simulator

A lightweight support-ticket workflow simulator built with React and TypeScript. It lets a support agent manage customer issues from ticket creation through troubleshooting and resolution.

## What it demonstrates

- **Ticket intake:** create tickets with customer, subject, description, category and priority.
- **Ticket handling:** search and filter tickets by status, category and priority.
- **Assignment:** assign each ticket to a fictional support agent.
- **Troubleshooting:** record investigation steps and review a timestamped activity timeline.
- **Resolution:** add a resolution note and move a ticket to Resolved.
- **Dashboard:** view ticket totals and status distribution.
- **Reporting:** export the currently filtered ticket list to CSV.
- **Data controls:** validate required fields, show a storage warning when browser storage fails, and reset demo data with confirmation.
- **Maintenance:** run automated tests and builds through GitHub Actions; Dependabot checks supported dependency updates.

## Tech stack

- React 18 and TypeScript
- Vite
- CSS and Lucide React
- Browser localStorage
- Vitest

## Run locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Quality checks

```bash
npm test
npm run build
npm audit
```

GitHub Actions runs the unit tests and production build for pushes to the main branch and pull requests.

## Deployment

The app can be hosted as a static site. See [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel and Netlify build settings and setup steps. A live deployment has not been configured in this repository.

## Data and privacy

This is a **front-end simulator**, not a production support system. Ticket data is stored only in the current browser's localStorage. CSV files are generated in the browser. Data is not sent to a server and is not shared across users or devices.

Use fictional information only. Do not enter real customer details, passwords, tokens or confidential data. Clearing browser site data removes locally stored tickets. The **Reset demo data** control restores the original fictional sample records.

## Project structure

```text
src/
  data/
    sampleTickets.ts
  utils/
    ticketUtils.ts
    ticketUtils.test.ts
  App.tsx
  main.tsx
  styles.css
  types.ts
.github/
  workflows/
    ci.yml
  dependabot.yml
SECURITY.md
DEPLOYMENT.md
```

## Scope and limitations

Authentication, multi-user access, server-side storage, email notifications and real customer integrations are not included. The application demonstrates a single-agent workflow using fictional sample records. Dependabot is configured for weekly npm checks and monthly GitHub Actions checks; major npm upgrades are left for deliberate manual review because they can require coordinated changes across related packages.
