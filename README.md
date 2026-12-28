# Maha AI Talent website

React + Vite, JSX, client-side rendered. 3D by three.js, motion by GSAP.

    npm install
    npm run dev      # local development
    npm run build    # production files in dist/

## Pages
`/`, `/about`, `/services`, `/industries`, `/privacy` (draft), `/insights`, `/insights/<article>`, `/contact`, `/partner`, `/partner/employers`

## Where things are
- `src/content.js`: wording, contact details and `THEME`, the colours a first-time visitor sees (`'pink'` or `'yellow'`)
- `src/theme.js`: the colour switch in the header; the choice is remembered in the browser
- `src/assets/photos/`: every photo at 1280, 2560 and 3840 pixels wide. Browsers pick the size the screen needs
- `src/articles.js`: the Insights articles (bodies are drafts to review)
- `src/pages/`, `src/components/`: pages and shared sections
- `src/three/`, `src/motion/`: 3D models, scroll motion and page transitions

## Collecting leads
Copy `.env.example` to `.env` and set `VITE_LEADS_ENDPOINT` to a URL that accepts a JSON POST
(a Flask route or a form service). It must allow requests from the site's domain (CORS).
Until then, forms open an email for the visitor to send and nothing is stored.

## Deploying
On Vercel, import the repo with the default Vite settings; `vercel.json` handles direct links to pages.
