# Photography Portfolio

A minimalist static photography portfolio — plain HTML/CSS/JS, no build step.
Inspired by the clean, gallery-style layout of rezepkinavalerie.com.

## Pages
- `index.html` — main photo + name + Price / Terms buttons; fits one screen (split layout on wide screens)
- `price.html` — pricing packages
- `info.html` — booking terms & conditions

## Languages (UA / EN)
The header has a UA | EN switcher; the choice is remembered between pages.
- **Ukrainian** text is written directly in the HTML pages.
- **English** text lives in `i18n.js` (`TRANSLATIONS.en`). Each key there matches a
  `data-i18n="..."` (element text) or `data-i18n-attr="attr:..."` (attribute) in the HTML.
- When you add or change a text, update both places.
- A link can force a language: `price.html?lang=en`.

## Run locally
Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Customize (the quick checklist)
1. **Name / brand** — search-and-replace `Your Name` across the `.html` files;
   update the brand in the header and the `<title>` tags.
2. **Photos** — drop images in an `images/` folder. In `index.html`, replace the
   placeholder gallery by either:
   - adding `<figure><img src="images/01.jpg" alt="..."></figure>` blocks inside
     `#gallery` and removing the tile-generator in `script.js`, or
   - pointing the script at your real files.
3. **Hero image** — in `styles.css`, set `background-image` on `.hero-image`
   (commented line is there).
4. **Portrait** — same for `.about-photo` in `styles.css`.
5. **Links** — replace the `instagram.com/` and `hello@example.com` placeholders.
6. **Prices** — edit the three cards in `price.html`.
7. **Contact form** — currently front-end only. Connect it to
   [Formspree](https://formspree.io) or Netlify Forms to actually receive messages.

## Colors & fonts
All design tokens live at the top of `styles.css` under `:root`
(`--ink`, `--bg`, `--accent`, serif/sans fonts). Change them in one place.

## Deploy
Drag the folder onto [Netlify](https://app.netlify.com/drop), or push to a
GitHub repo and enable GitHub Pages. No build needed.
