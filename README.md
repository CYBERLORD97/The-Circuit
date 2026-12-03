# The Circuit — standalone project handoff

This archive contains the standalone React/Vite mentorship prototype, mentor images, and all 14 separate Figma-importable desktop/mobile screens. The Figma screens ZIP is also placed in `public/download/figma-screens.zip` so the site's footer download works in production.

## Run and build

```bash
npm install
npm run dev
npm run build
```

Build output is `dist/`. Deploy that folder using Vercel, Netlify, or another static host. On Vercel, select Vite, use `npm run build`, and set output to `dist`.

The prototype uses illustrative in-memory data only. Authentication, persistence, mentor verification, notifications, and moderation backends are not implemented.

## Figma handoff

`design/figma/pages/` holds separate desktop and mobile SVGs. Import them individually into Figma. The complete bundle is also at `public/download/figma-screens.zip`.
