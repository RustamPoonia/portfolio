# Portfolio Site

## Pages

- `index.html` — Hero, Projects, and About (with a "Now" list and categorized
  tool tags). Search for `TODO` comments — those mark every spot that needs
  your real info (email, LinkedIn, GitHub links, project 3).
- `resume.html` — dedicated résumé page with an embedded PDF preview plus a
  Download button. The preview renders automatically once you add the PDF
  (see below) — no code changes needed.
- `style.css` — colors are all defined as CSS variables at the very top (`:root`),
  so you can retheme the whole site by changing a handful of hex values there.
  Shared by both pages.
- `script.js` — small, just handles the mobile menu and footer year. Shared by both pages.
- `assets/profile.png` — your photo, already in place.
- `assets/resume.pdf` — add your resume PDF here with this exact filename.
  Once it's there, `resume.html` will preview it automatically.
- `assets/project-superstore.png`, `assets/project-powerbi.png` — screenshots for
  each project card. Add the image files with these exact names, then in
  `index.html` find the matching `<div class="shot">` and add
  `style="background-image: url('assets/project-powerbi.png')"` to it (the
  TODO comment right above each one shows the exact line to add). Until you
  add an image, that card just shows a placeholder note instead of a broken image.

## Deployed on Vercel

