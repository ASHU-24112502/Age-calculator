# Age Calculator App

A simple Next.js application that computes a user's current age from a birth date input. The app includes a clean UI and a serverless API endpoint for performing the age calculation.

## Features

- Calculate age based on a user-provided birth date
- Built with Next.js app router
- Serverless API route at `app/api/age/route.js`
- Responsive UI and modern React architecture

## Project Structure

- `app/page.tsx` - user-facing page and age input form
- `app/layout.tsx` - application layout and metadata
- `app/api/age/route.js` - API route that calculates age
- `app/globals.css` - global styles
- `public/` - static assets folder

## Requirements

- Node.js 18 or newer
- npm, Yarn, or pnpm

## Setup

1. Clone or copy the repository.
2. Install dependencies:

```bash
npm install
```

> Use `yarn install` or `pnpm install` if you prefer those package managers.

## Run Locally

Start the development server:

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Usage

1. Enter your birth date in the form.
2. Submit the form to calculate your age.
3. The result is returned from the backend API and displayed on the page.

## API Endpoint

The application exposes a serverless API at:

- `POST /api/age`

This endpoint accepts a date value and returns the calculated age in JSON format.

## Production Build

Build the application for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Deployment

This app can be deployed to any Next.js hosting provider, including Vercel, Netlify, and Azure Static Web Apps.

### Deploy to Vercel

1. Install the Vercel CLI if needed:

```bash
npm install -g vercel
```

2. Deploy the app:

```bash
vercel
```

## Notes

- The age calculation logic is implemented in `app/api/age/route.js`.
- The UI is implemented with the Next.js app router and modern React.

## License

Use this project as needed and customize the README for your distribution or licensing preferences.
