# Signup Sample

Sample demo for the Founder Unblock Sprint. This repository contains a deliberately planted bug. It is not client work.

## Overview

This is a minimal Next.js (App Router + TypeScript) demo application with a signup form at `/signup` and an in-memory mock API route at `POST /api/signup`.

- The broken behavior is intentionally kept on the `main` branch.
- The fix lives in an open pull request.

## Running the App

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000/signup](http://localhost:3000/signup) in your browser and submit the form with a name, email, and password (at least 8 characters).

On `main`, submitting a valid signup returns HTTP 500 and displays an error message instead of creating the account.

## Checks & Tests

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

`npm test` runs the built-in `node:test` suite against the `POST /api/signup` route handler and is expected to fail on `main` until the fix PR is merged.
