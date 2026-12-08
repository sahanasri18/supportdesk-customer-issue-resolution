# SupportDesk – Customer Issue Resolution Simulator

A lightweight customer-support ticket management application built with React, TypeScript, and browser local storage.

## Features

- Create support tickets with customer, issue, category, and priority details.
- Search tickets and filter by status, category, and priority.
- Assign tickets to a support agent.
- Track Open, In Progress, and Resolved states.
- Record troubleshooting steps and resolution notes.
- Review a timestamped activity timeline for each ticket.
- View live ticket totals and status distribution.
- Export the current filtered ticket list as CSV.
- Validate required ticket fields and reject blank-only entries.
- Show a clear warning if browser storage cannot save changes.
- Reset the workspace to its original fictional demo tickets with confirmation.
- Provide accessible dialog labels, alert messaging, and visible keyboard focus.
- Persist ticket data in the current browser using localStorage.
- Use fictional sample records to explore the workflow.
- Receive automated dependency update pull requests through Dependabot.

## Tech stack

- React 18
- TypeScript
- Vite
- CSS
- Lucide React
- Vitest

## Getting started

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

## Data and privacy

This is a front-end simulator. Ticket data is stored in the current browser's local storage and is not sent to a server. CSV export is generated in the browser. Use fictional customer information when demonstrating the application.

Clearing this browser's site data removes locally stored tickets. The **Reset demo data** control replaces current tickets with the original fictional examples.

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
```

## Current scope

Authentication, multi-user access, server-side storage, email notifications, and real customer integrations are not included. Dependabot is configured to check npm dependencies weekly and GitHub Actions monthly. Dependency alerts still require review and testing before updates are merged. This project demonstrates a single-agent support workflow without a backend.
