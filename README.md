# SupportDesk – Customer Issue Resolution Simulator

A lightweight customer-support ticket management application built with React, TypeScript, and browser local storage.

## Features

- Submit technical support tickets with customer, issue, category, and priority details.
- Search and filter tickets by status, category, and priority.
- Move tickets through Open, In Progress, and Resolved states.
- Record troubleshooting steps and resolution notes.
- View ticket totals and status breakdowns on a dashboard.
- Persist ticket data in the browser using localStorage.
- Load fictional sample tickets for demonstration.

## Tech stack

- React 18
- TypeScript
- Vite
- CSS
- Lucide React icons

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Data and privacy

This is a front-end demonstration. Ticket data is stored only in the current browser's local storage. It is not sent to a server. Use fictional customer information when demonstrating the application.

## Project structure

```text
src/
  components/
  data/
  types/
  App.tsx
  main.tsx
  styles.css
```

## Scope

Authentication, multi-user access, server-side storage, notifications, and real customer integrations are outside the scope of this simulator.
