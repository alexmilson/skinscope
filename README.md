# SkinScope AI – Skin Analysis Web App

Static, frontend-only skincare recommendation app.  
Works perfectly on **GitHub Pages** (no backend, no build step).

## Features
- Multi-question skin analysis form
- Personalized ingredient & acid recommendations
- Brand suggestions + direct shopping links
- Morning / Night routine
- Modern purple UI matching SkinScope style

## Deploy on GitHub Pages (zero failure)

1. Create a new GitHub repository.
2. Upload **all** files from this folder (keep the structure).
3. Go to **Settings → Pages**.
4. Source: **Deploy from a branch** → Branch: `main` → Folder: `/ (root)`.
5. Save. Your site will be live at:  
   `https://YOUR-USERNAME.github.io/REPO-NAME/`

### Important
- Do **not** put `index.html` inside a subfolder.
- The root of the repo must contain `index.html`, `css/`, `js/`.

## Local preview
Just open `index.html` in any browser, or run:
```bash
npx serve .
```

## Structure
```
skinscope-ai/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

Built for reliability on static hosting.
