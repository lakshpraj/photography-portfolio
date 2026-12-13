# Photography Portfolio Website

Frontend-only photography portfolio built with HTML, CSS and JavaScript.

## Features
- Responsive navbar with mobile menu
- Hero section with animated film strip
- Gallery with category filters and lightbox (keyboard: Esc, left/right arrows)
- About, Services and Contact sections
- Contact form validation
- Automatic dark mode

## Project structure
```
photography-site/
├── index.html
├── style.css
├── script.js
├── images/        <- put your photos here
└── README.md
```

## Run locally
Open `index.html` in a browser. Or use the VS Code "Live Server" extension.

## Add your own photos
1. Copy photos into the `images/` folder.
2. In `script.js`, add `src` to an item in the `photos` array:
```js
{t:"Golden hour", c:"Landscape", h:260, src:"images/photo1.jpg"},
```

## Git quick start
```
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
