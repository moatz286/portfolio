# Mutaz Eissa — Portfolio

Single-page portfolio built with React + Vite. "The Viewer" design — a dark UI
inspired by medical imaging workstations (DICOM tags, ROI brackets, scan sweep).

## Local development

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Create a new GitHub repository (e.g. `portfolio`) and push this folder to `main`.
2. In the repo: **Settings → Pages → Source → GitHub Actions**.
3. Push to `main` — the included workflow builds and deploys automatically.

Site will be live at `https://moatz286.github.io/<repo-name>/`.

## Notes

- Project screenshots are hotlinked from the old portfolio
  (`moatz286.github.io/cv/assets/...`). To make this repo self-contained,
  copy them into `public/img/` and update the `img` URLs in
  `src/Portfolio.jsx`.
- The contact form is visual-only. Wire `submitForm` in `src/Portfolio.jsx`
  to Formspree / EmailJS / your own endpoint to make it send.
