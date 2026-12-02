# Davit Karseladze — portfolio

A samurai-themed portfolio: scroll to draw a katana from its scabbard, read the story in chapters, turn the sound on.

- **The katana is generated in code** (`src/lib/katana.ts`) — no 3D model to download.
- **The soundtrack is synthesized live** with Web Audio (`src/lib/ambient.ts`) — no audio file.
- **three.js loads only near the sword section**; the rest of the page is static HTML.
- **The contact form sends real email** through Resend (`src/app/api/contact/route.ts`).

## Edit the content

Everything the site says is in **`src/content/profile.ts`**: name, tagline, the five blade chapters, career path, projects, certificates, skills, languages and links. Components only render it.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in to test the contact form
npm run dev                  # http://localhost:3000
```

## Contact form setup (free)

1. Create an account at [resend.com](https://resend.com) and an API key.
2. Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (in `.env.local` locally, in Vercel's environment variables in production).
3. Without your own domain, Resend sends from `onboarding@resend.dev` and only delivers to the email of your Resend account — so use that email as `CONTACT_TO_EMAIL`. With a domain verified in Resend, set `CONTACT_FROM_EMAIL` and any recipient works.

## Deploy to Vercel (free)

1. Push this repository to GitHub.
2. On [vercel.com](https://vercel.com), **Add New → Project**, import the repository. The defaults are right for Next.js.
3. Under **Settings → Environment Variables**, add `RESEND_API_KEY` and `CONTACT_TO_EMAIL`, then redeploy.
4. The site is live at `https://<project>.vercel.app`. A custom domain can be added under **Settings → Domains**.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
