# Resumind

Resumind helps you review resumes against a target role. Upload a PDF, add the company and job details, and get AI-generated feedback, including an ATS score and suggestions. Your saved resumes and uploaded files are managed through Puter.js.

## Features

- Upload resumes with drag-and-drop or file selection.
- Convert PDFs to preview images and view the original document.
- Generate role-specific resume feedback and ATS suggestions.
- Browse saved resume reviews from the home page.
- Sign in with Puter.js to use its authentication, file storage, key-value storage, and AI services.
- Clear stored app data from the dedicated `/wipe` route.

## Tech stack

- React and TypeScript
- React Router (Framework Mode)
- Tailwind CSS and `tw-animate-css`
- Zustand for client-side state
- Puter.js for authentication, cloud file/key-value storage, and AI feedback
- `pdfjs-dist` for PDF processing
- `react-dropzone` for file uploads
- `clsx` and `tailwind-merge` for composing CSS classes

## Routes

| Route | Purpose |
| --- | --- |
| `/` | View your saved resume reviews. Sign-in is required. |
| `/auth` | Sign in or out with Puter.js; returns to the requested page after sign-in. |
| `/upload` | Add job details and a PDF resume to generate feedback. |
| `/resume/:id` | View a saved resume and its feedback. |
| `/wipe` | Review files in your Puter filesystem and wipe app data. This is destructive: the action deletes the listed files and flushes the Puter key-value store. |

## Getting started

### Requirements

- Node.js and npm
- A browser with access to the Puter.js service
- A Puter account to sign in and use the app's cloud storage and AI features

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by the development server (usually `http://localhost:5173`).

Puter.js is loaded from `https://js.puter.com/v2/` by the app, so the browser needs network access to that service. No project-specific environment variables are currently required.

### Validate and build

```bash
npm run typecheck
npm run build
```

To serve a production build:

```bash
npm run start
```

Build the app with `npm run build` before starting the production server.
