# Awais Ali Portfolio

A modern personal portfolio for Awais Ali, built with React, TypeScript, Vite, Framer Motion, Three.js, Zustand, and Google Gemini. It includes an animated portfolio experience, admin editing panel, CV viewer, project archive, contact flow, and an AI assistant for portfolio-related questions.

## Features

- Responsive portfolio interface with animated navigation and sections
- Admin panel for editing local portfolio content
- Project archive with live links, GitHub links, categories, and status labels
- CV PDF viewer and external CV download/open support
- Portfolio chatbot powered by Google Gemini
- Local browser database using `localStorage`
- Optimized Vite production build with code splitting
- SEO files including `sitemap.xml`, `robots.txt`, and page metadata

## Tech Stack

- React 18
- TypeScript
- Vite
- Zustand
- Framer Motion / Motion
- Three.js and React Three Fiber
- Google Gemini SDK
- Lucide React icons
- Tailwind utility helpers

## Requirements

Install these before running the project:

- Node.js 18 or newer
- npm
- A Google Gemini API key, only if you want the chatbot and AI insight generation to work

## Quick Start

Clone the project:

```bash
git clone https://github.com/awais-sufi/beautiful-portfolio.git
cd beautiful-portfolio
```

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
touch .env.local
```

Add your Gemini key to `.env.local`:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
API_KEY=your_google_gemini_api_key_here
```

`GEMINI_API_KEY` is used by the portfolio chatbot and AI cards. `API_KEY` is kept for compatibility with the existing insight form.

Start the development server:

```bash
npm run dev
```

The app runs on:

```text
http://localhost:3000
```

## Available Scripts

Run the local development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## Admin Panel

The admin panel uses a simple frontend password check.

To update the admin password, open:

```text
store/useStore.ts
```

Find the `login` function:

```ts
login: (password) => {
  if (password === "Awais") {
```

Change `"Awais"` to your new password.

Important: this password is bundled into the frontend build. It is acceptable for a personal/local portfolio admin, but it is not secure for a production admin system. For a real private admin dashboard, move authentication to a backend service.

## Chatbot API Key

The chatbot uses Google Gemini through the `@google/genai` package.

Add the API key in:

```text
.env.local
```

Use:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
```

The Vite config exposes this value in:

```text
vite.config.ts
```

Relevant chatbot files:

```text
components/PortfolioGPT.tsx
components/InsightCard.tsx
components/InsightForm.tsx
```

Security note: environment variables used in a Vite frontend are included in the browser bundle. For production-grade protection, call Gemini from a backend API route instead of directly from the browser.

## Where To Update Portfolio Data

Main portfolio defaults and profile information:

```text
services/db.ts
```

Projects, archive items, skills, tools, and insight content:

```text
data/mockData.ts
```

CV PDF file:

```text
public/awais-ali-cv.pdf
```

CV viewer component:

```text
components/ResumeViewer.tsx
```

Contact section:

```text
components/Contact.tsx
```

Footer and social links:

```text
components/Footer.tsx
components/Dock.tsx
```

Chatbot behavior and prompts:

```text
components/PortfolioGPT.tsx
```

SEO and public metadata:

```text
index.html
public/sitemap.xml
public/robots.txt
```

## Local Data Storage

The admin panel saves content in the browser using `localStorage`.

The storage key is defined in:

```text
services/db.ts
```

Current key:

```ts
awais_ali_portfolio_db_v2
```

If you update default data in code but the website still shows old content, clear the browser's local storage for this site or change the database key in `services/db.ts`.

## Replacing The CV

To replace the current CV:

1. Put your new PDF in the `public` folder.
2. Name it `awais-ali-cv.pdf`, or update the path in `components/ResumeViewer.tsx`.
3. Run the app and open the CV section to confirm it loads.

## Deployment

This project can be deployed to Vercel, Netlify, or any static hosting provider.

For Vercel:

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Set the build command to `npm run build`.
4. Set the output directory to `dist`.
5. Add `GEMINI_API_KEY` in the Vercel environment variables if the chatbot should work.

## Troubleshooting

If the chatbot does not reply:

- Check that `.env.local` contains `GEMINI_API_KEY`.
- Restart `npm run dev` after changing environment variables.
- Confirm the Gemini API key is active.

If admin changes do not appear:

- Clear local storage for `localhost:3000`.
- Check the `DB_KEY` value in `services/db.ts`.

If the CV does not open:

- Confirm `public/awais-ali-cv.pdf` exists.
- Confirm `components/ResumeViewer.tsx` points to the same file.

If the project feels slow:

- Run `npm run build` and test with `npm run preview`.
- Check heavy animated sections and 3D components first.
- Avoid adding very large uncompressed images or PDFs.

## Project Structure

```text
.
├── components/        # React UI components
├── data/              # Portfolio projects, skills, and mock content
├── public/            # Static files, CV, robots, sitemap
├── services/          # Local database and data helpers
├── store/             # Zustand app state and admin login
├── types.ts           # Shared TypeScript types
├── vite.config.ts     # Vite configuration and environment variables
└── README.md
```

## License

This is a personal portfolio project. Update this section if you want to publish the project under a specific open-source license.
