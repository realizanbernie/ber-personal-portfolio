# BER — Personal Technology Portfolio

A responsive personal portfolio for BER, presenting technical interests, project ideas, self-directed practice, research directions and development goals.

## Stack
- Semantic HTML, CSS and vanilla JavaScript
- No build step or runtime server
- GitHub Pages via GitHub Actions

## Local preview
Run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000`.

## GitHub Pages
1. Keep the repository public.
2. Open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
3. Push to `main` or manually run the workflow from **Actions**.
4. Wait for the **Deploy BER portfolio to GitHub Pages** workflow to succeed.

## Update content
- Project names and descriptions: `js/data.js`
- Layout and behavior: `index.html` and `js/app.js`
- Styling: `css/style.css`

All project statuses default to **Status not yet verified**. Verify the real state before publishing a stronger claim. Add only contact information and credentials that are yours and intended to be public.

## Privacy and accuracy
This portfolio intentionally avoids claiming professional employment, certifications, verified customer deployments or completed products without evidence. It includes a public GitHub profile link; add other contact channels only when ready.