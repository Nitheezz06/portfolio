# NITHEESH — Portfolio (React + Vite + Tailwind v4 + Framer Motion)
## Run
    npm install
    npm run dev        # local
    npm run build      # production build in dist/
## Update details
- `src/data/profile.js`: set `email`, `linkedin`, achievements. Empty values are hidden.
- `src/data/skills.js`: tech stack.
## Add a project
Append an object to `src/data/projects.js` (`title, category, desc, tech[], github`, optional `live`). Filters update automatically.
Projects with "TODO" text could not be verified (empty/unreadable repos): rewrite them from your real READMEs.
## Connect the contact form
1. Create a form at formspree.io and copy its endpoint URL.
2. Create `.env` with `VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx`.
3. Restart `npm run dev`. Until then, the form validates but says nothing was sent.
## Deploy
Push to GitHub, import the repo in Vercel or Netlify (build: `npm run build`, output: `dist`). Add `VITE_FORM_ENDPOINT` in the host's environment settings.
