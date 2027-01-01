# BerEalIzan portfolio

A mobile-first personal portfolio built with plain HTML, CSS and JavaScript. It is hosted on GitHub Pages and has no framework, package manager, bundler or build step.

## Project structure

- `index.html` — page shell, metadata, navigation and social preview metadata
- `css/style.css` — responsive science-lab visual system, themes, weather sky, cards and accessibility motion rules
- `js/data.js` — project catalogue, project-detail placeholders, contact links and lab log data
- `js/app.js` — hash navigation, project search and category filters, project detail pages, theme and optional weather sky
- `favicon.svg` — browser icon
- `social-preview.svg` — Open Graph / social preview artwork
- `.github/workflows/deploy.yml` — static GitHub Pages deployment and syntax validation

## Run locally

No installation or build command is required:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Contact details

The contact page uses the supplied public email address and GitHub profile. Other empty social fields are omitted rather than displayed as dead links.

## Projects and factual accuracy

The catalogue contains 51 project entries. Five entries have additional notes in `DEEP` and are highlighted on the home page. These are selected because the repository already contains additional notes, not because completion or success has been independently verified.

Project statuses are not shown. Project cards show their existing category and short description. Technology tags, detailed build descriptions, lessons, next steps, screenshots and individual repository links are visibly marked as not provided until verified information is added to `PROJECT_DETAILS` in `js/data.js`.

The portfolio does not claim that planned architecture is a completed implementation. The project detail page separates existing notes from missing information.

## Search and category filters

On the Projects page, search text and category selection are combined. Both are stored in the URL query string:

- `?q=router`
- `?category=Networking+and+telecommunications`
- Both can be used together.

Use the **Clear filters** control to remove both filters.

## Experiments / Lab Log

The Lab Log reads entries from `LAB_LOG` in `js/data.js`. Each entry uses:

- `date`
- `question`
- `method`
- `result`

The list is intentionally empty until real experiment notes are provided. No dates or results are fabricated.

## Theme and optional weather sky

Dark/light theme is available from the header. The atmospheric sky uses browser geolocation only after the visitor accepts the browser permission prompt. If permission is declined or unavailable, the page uses the device's local time for a non-location-based sky. When enabled, coordinates are sent directly to Open-Meteo to retrieve current weather code and day/night state. They are held in page memory only and refreshed every 15 minutes while the page is visible. Weather is decorative and is not a safety-critical forecast.

## Accessibility and responsive behavior

- Semantic links and buttons with visible keyboard focus
- Mobile navigation with Escape and outside-click dismissal
- Minimum touch target sizing
- Reduced-motion support for decorative animations
- Responsive CSS intended for 360px phones, 768px tablets and 1280px desktop layouts

## GitHub Pages deployment

The workflow deploys the repository root directly. It does not run a framework build. It checks JavaScript syntax before uploading the static site.

1. Open **Settings → Pages → Build and deployment**.
2. Select **GitHub Actions** as the source.
3. Push changes to `main` or run the workflow manually from Actions.
4. Confirm the deployment job succeeds.

Live site: https://realizanbernie.github.io/ber-personal-portfolio/

## Validation

Automated workflow checks cover JavaScript syntax and static deployment. Browser-level checks at 360px, 768px and 1280px, geolocation permission behavior, screen-reader interaction and social crawler compatibility should be verified in real browsers after deployment.
