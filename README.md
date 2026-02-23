# Todo Dashboard

A React dashboard built with JSONPlaceholder API featuring search, pagination, and modal views.

## Features
- Fetch and display todos from REST API
- Search by title, ID, or user ID
- Pagination — 10 items per page
- View todo details in a modal
- Dark theme UI with Inter font

## Screenshots

### With CSS
![Dashboard](public/Snapshots/css1.png)
![Dashboard 2](public/Snapshots/css2.png)
![Modal](public/Snapshots/css3.png)

### Without CSS
![Without CSS 1](public/Snapshots/withoutCss1.png)
![Without CSS 2](public/Snapshots/without%20css%202.png)

## Tech Stack
- React 18
- JavaScript (ES6+)
- CSS3 — Inter + JetBrains Mono fonts
- JSONPlaceholder API

## Getting Started

Clone the repo and run locally:
```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
```

---

Two things to notice:

**1. Folder name is `Snapshots` not `screenshots`** — I matched it exactly to your folder name in the image.

**2. The space in `without css 2`** — GitHub needs `%20` instead of a space in file paths:
```
without css 2.png  →  without%20css%202.png
