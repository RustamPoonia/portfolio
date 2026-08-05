# Portfolio Site

Plain HTML/CSS/JS — no build tools, no npm install needed. Just open and edit.

## Open in VS Code

1. Unzip/copy this folder somewhere on your laptop
2. Open the folder in VS Code (`File > Open Folder`)
3. Install the **Live Server** extension (search in Extensions panel) — lets you preview with auto-refresh
4. Right-click `index.html` → "Open with Live Server"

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

## Deploy for free (Vercel)

1. Push this folder to a GitHub repo
2. Go to vercel.com → "Add New Project" → import that repo
3. Framework preset: "Other" (it's static, no build step needed)
4. Deploy — you'll get a free `yourproject.vercel.app` URL instantly

Netlify works the same way if you prefer that instead (drag-and-drop the folder
works too on Netlify, even without GitHub).

Every time you push a change to GitHub, it auto-redeploys — no manual re-upload needed.
