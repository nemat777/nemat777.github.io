# Kian Nematollahi — Personal Portfolio

My personal portfolio site, live at **[nemat777.github.io](https://nemat777.github.io)**.

It's a single-page site with sections for About, Experience, Projects, and Contact, plus
featured cards for two home lab projects: **DorinaServer**, a TrueNAS SCALE media server,
and a self-hosted home automation server with a local LLM assistant ("Jarvis").

<!--![Screenshot of the portfolio homepage](assets/images/screenshot.png) -->

## Built with

- **HTML, CSS, and vanilla JavaScript**: no frameworks or build tools
- **GitHub Pages** for hosting (deploys automatically on every push to `main`)

## Features

- Animated "KN" preloader drawn with SVG
- Sticky sidebar navigation with social links
- Tabbed Experience section
- Project cards styled as live server status widgets, with uptime counters calculated in JavaScript
- Cursor-following light effect (disabled for users who prefer reduced motion)
- Responsive layout for mobile and desktop

## Project structure

```
.
├── index.html            # Page content and structure
├── site.webmanifest      # App icon / theme settings
├── favicon.ico
├── .nojekyll             # Serve as plain HTML (skip Jekyll)
└── assets/
    ├── css/style.css     # All styles
    ├── js/main.js        # Preloader, tabs, cursor light, uptime counters
    ├── images/           # Photos and logo
    └── icons/            # Favicons and app icons
```

## Running locally

No install or build step needed.

1. Clone the repo:
   ```bash
   git clone https://github.com/nemat777/nemat777.github.io.git
   ```
2. Open `index.html` in your browser, or use your editor's built-in preview.

## Contact

- Email: [kiannematollahi7@gmail.com](mailto:kiannematollahi7@gmail.com)
- LinkedIn: [kian-nematollahi](https://www.linkedin.com/in/kian-nematollahi)
- GitHub: [@nemat777](https://github.com/nemat777)