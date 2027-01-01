# BerEalIzan portfolio

A responsive, accessible static portfolio built with plain HTML, CSS and JavaScript. There is no package manager, bundler or build step.

## Contents

- `index.html` — document metadata, navigation shell and background layers
- `css/style.css` — responsive layout, themes, weather skies, carousel and motion preferences
- `js/data.js` — existing project catalogue, project notes, navigation icons, contact placeholders
- `js/app.js` — page routing, project search/filter, featured carousel, detail panel, theme and opt-in weather
- `.github/workflows/deploy.yml` — GitHub Pages deployment workflow

## Run locally

Open `index.html` in a browser. For the most reliable geolocation testing, use localhost over HTTP:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Browser geolocation normally requires HTTPS or localhost.

## Weather privacy and behavior

The site does not request location until a visitor selects **Use my weather**. The browser then asks for permission. If permission is granted, the visitor's latitude and longitude are sent directly from the browser to Open-Meteo's forecast endpoint to request `temperature_2m`, `weather_code` and `is_day` with `timezone=auto`. Coordinates are held only in page memory for refreshes and are not written to local storage or sent to this site's server. Weather refreshes every 15 minutes while the page is visible. If permission is denied or a request fails, the site falls back to the device clock and clear-sky background. Open-Meteo is credited in the weather panel.

The manual light/dark control remains available regardless of weather. The weather sky is an atmospheric visual, not a safety-critical forecast display.

## Publish to GitHub Pages

From the project directory, initialize and push the repository (replace the URL only if using a different repository):

```bash
git init -b main
git add .
git commit -m "Improve BerEalIzan portfolio"
git remote add origin https://github.com/realizanbernie/ber-personal-portfolio.git
git push -u origin main
```

If the repository already has a Git remote and history, use instead:

```bash
git add .
git commit -m "Improve BerEalIzan portfolio"
git push origin main
```

On GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. In **Settings → Actions → General**, allow actions and reusable workflows. The workflow uses the repository-scoped `pages: write` and `id-token: write` permissions declared in its YAML. Open **Actions** and confirm the deployment workflow completes successfully.

For this repository, the expected URL is:

`https://realizanbernie.github.io/ber-personal-portfolio/`

A successful workflow is not proof by itself that every browser feature works; open the published URL and test it on a phone as well.

## Existing content and accuracy

The project names, categories, descriptions, existing project notes, personal biography, learning/experience descriptions, research ideas and recognition wording from the supplied archive are retained. Existing empty email and social link values remain empty. Project statuses remain `Status not yet verified`; no completion claims, credentials or contact details have been added.

## Accessibility and motion

The site supports keyboard navigation, visible focus, semantic buttons and dialog semantics. The carousel can be controlled by arrow buttons, keyboard arrows and pointer/touch drag; tapping a card opens its detail panel. Hover, focus and touch pause the automatic drift. Reduced-motion preferences disable automatic carousel movement and decorative animation. Animations are paused when the document becomes hidden.

## Test notes

The delivery was checked for archive contents, JavaScript syntax and required deployment/configuration files. Browser-specific geolocation, live Open-Meteo responses, screen-reader behavior and real-device touch/landscape rendering still require manual testing on the target browser/device.
