# CampusFind — Campus Lost & Found

A responsive, client-side lost-and-found web application prototype designed for university students. Students can quickly search recent listings, filter by status/category/building, report lost or found belongings with optional photo previews, save items to a watchlist, and find official campus drop-off desks.

## Features

- **Browse & Search Listings** — Real-time search across item names, descriptions, colors, categories, and campus buildings.
- **Smart Filtering & Sorting** — Filter by status (`All`, `Lost`, `Found`, `Reunited`), category, and building; sort by newest, oldest, or title A–Z.
- **Report Lost or Found Items** — Validated form with a lost/found toggle, optional local photo preview upload (`FileReader`), and turn-in desk selection for found items.
- **Item Detail View** — Full item details, handover/pickup instructions, **Save/Watchlist** toggle, **Mark as Reunited / Reopen** status switch, and a **Claim / Contact** modal.
- **Saved Watchlist** — Bookmarked items persisted locally in the browser via `localStorage`.
- **Drop-off Desks Directory** — Hours, locations, and contact info for campus lost-and-found desks.
- **Responsive Navigation** — Hash-based SPA routing (`#/browse`, `#/report`, `#/saved`, `#/locations`, `#/item/<id>`) with a mobile-friendly navigation drawer.

## Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Responsive grid/flexbox layouts with CSS custom properties
- **Vanilla JavaScript (ES6+)** — Zero dependencies, client-side state & `localStorage` persistence

## Getting Started

No build step or package installation is required.

### Option 1: Open directly
Open `index.html` in any modern web browser.

### Option 2: Run a local server
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## Project Structure

```text
.
├── index.html      # App shell, navigation, contact modal, and toast container
├── styles.css      # Responsive design system and component styles
├── app.js          # Routing, search/filter logic, forms, and sample data
├── .gitignore      # Protects environment files, secrets, and local artifacts
└── README.md       # Project documentation
```

## Demo Data & Privacy Note

All sample listings, student names, and `@westbrook.edu` emails included in `app.js` are fictional demo data. Submitted reports, uploaded photos, and saved items are stored locally in your browser's `localStorage` and are not sent to any external server. Use the **Reset Demo Data** button in the footer to restore the original sample listings.
