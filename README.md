# Advanced Java Study Hub — CSC409

Comprehensive study hub for **Advanced Java Programming (CSC409)** — BSc CSIT 7th Semester, Tribhuvan University.

## Features

- 📋 **Syllabus** — 8 units with BM25 importance scoring based on past papers
- 📝 **Question Bank** — 5 past papers (2077–2081) + 2 model sets + question collection (140+ questions with detailed answers)
- 📖 **Notes** — Comprehensive unit-wise notes with code examples, comparison tables, and exam tips
- 🔍 **Fuzzy Search** — BM25 + Levenshtein typo tolerance + prefix/substring matching (Ctrl+K)
- 🌙 **Dark/Light Mode** — Persisted via session → localStorage → system preference
- 📱 **PWA** — Installable, offline-capable with service worker
- 🔥 **Popular Questions** — Jaccard similarity detects frequently recurring questions

## Directory Structure

```
website/
├── index.html              # SPA shell + SEO + JSON-LD
├── .htaccess               # Apache SPA routing + caching + gzip
├── sw.js                   # Service worker (cache-first)
├── README.md
├── css/
│   └── index.css           # Design system (dark/light, glassmorphism)
├── js/
│   ├── app.js              # SPA router + theme + page renderers
│   └── search.js           # BM25 fuzzy search engine
├── data/
│   ├── syllabus.js         # Course info + 8-unit syllabus + PAPERS[]
│   ├── engine.js           # BM25 scoring, unit tagging, NOTES{}, ANSWERS{}
│   ├── papers/
│   │   ├── 2077.js         # Past paper 2077
│   │   ├── 2078.js         # Past paper 2078
│   │   ├── 2079.js         # Past paper 2079
│   │   ├── 2080.js         # Past paper 2080
│   │   ├── 2081.js         # Past paper 2081
│   │   ├── model-i.js      # Model Set I
│   │   ├── model-ii.js     # Model Set II
│   │   └── collection.js   # Question collection (63 practice Qs)
│   ├── notes/
│   │   ├── unit1.js        # Unit 1: Programming in Java
│   │   ├── unit2.js        # Unit 2: Swing GUI
│   │   ├── unit3.js        # Unit 3: Event Handling
│   │   ├── unit4.js        # Unit 4: JDBC
│   │   ├── unit5.js        # Unit 5: Network Programming
│   │   ├── unit6.js        # Unit 6: JavaFX
│   │   ├── unit7.js        # Unit 7: Servlets & JSP
│   │   └── unit8.js        # Unit 8: RMI & CORBA
│   └── answers/
│       ├── 2077.js         # Answers for 2077 paper
│       ├── 2078.js         # Answers for 2078 paper
│       ├── 2079.js         # Answers for 2079 paper
│       ├── 2080.js         # Answers for 2080 paper
│       ├── 2081.js         # Answers for 2081 paper
│       ├── model-i.js      # Answers for Model Set I
│       └── model-ii.js     # Answers for Model Set II
└── favicon/
    ├── favicon.svg
    ├── favicon.ico
    ├── favicon-96x96.png
    ├── apple-touch-icon.png
    ├── web-app-manifest-192x192.png
    ├── web-app-manifest-512x512.png
    └── site.webmanifest
```

## Script Load Order

```
syllabus.js → papers/*.js → engine.js → notes/*.js → answers/*.js → search.js → app.js
```

## Quick Start

### Local (Python)
```bash
cd website
python3 -m http.server 8080
# → http://localhost:8080
```

### Local (PHP / XAMPP)
1. Copy `website/` contents to `htdocs/aj/` (or any subfolder)
2. Start Apache
3. Open `http://localhost/aj/`

### Production
Copy to any Apache-enabled hosting. The `.htaccess` handles SPA routing, caching, and compression.

## Tech Stack

- **Vanilla JS** — No frameworks, no build step, 39 files
- **CSS Custom Properties** — Dark/light theming with glassmorphism
- **BM25 + Levenshtein** — Real fuzzy search engine
- **Service Worker** — Offline-first PWA
- **JSON-LD** — Structured data for SEO
