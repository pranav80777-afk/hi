# Design Thinking — Interactive Seminar

An interactive, self-contained HTML presentation on **Design Thinking**, built for a student seminar delivered by **4 presenters**.

## 🌐 View it live
Once GitHub Pages is enabled (see below), the presentation will be at:
**`https://pranav80777-afk.github.io/hi/`**

## 💻 Run it on localhost
No install, no build. Just serve the folder — pick any one:

```bash
# Python 3 (comes pre-installed on macOS / most Linux)
python3 -m http.server 8080

# Node.js
npx serve -l 8080

# PHP
php -S localhost:8080
```

Then open **http://localhost:8080** in your browser.

Or, even simpler: **double-click `index.html`** to open it directly in your browser.

## ⚙️ Enable GitHub Pages (one-time, ~30 seconds)

1. Go to **Settings → Pages** in this repo.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or click "Run workflow" on the `Deploy to GitHub Pages` action).
4. In ~1 minute, your presentation is live at `https://pranav80777-afk.github.io/hi/`.

The workflow file at `.github/workflows/pages.yml` does the rest automatically on every push to `main`.

## 🎮 Controls

| Key | Action |
|-----|--------|
| `→` `Space` | Next slide |
| `←` | Previous slide |
| `F` | Fullscreen |
| `O` | Overview grid |
| `N` | Toggle speaker notes |
| Click left/right of the slide | Prev / Next |

## 📁 Files

- `index.html` — presentation shell, theme, and navigation UI
- `deck.js` — all 29 slides + engine + interactive components
- `.github/workflows/pages.yml` — auto-deploy to GitHub Pages

## ✨ What's inside (4 presenters, 4 color themes)

1. 🟣 **Foundations** — what DT is, origins, mindsets, 5-stage overview *(live poll + flip cards)*
2. 🩷 **Empathize & Define** — empathy map + How Might We *(interactive builder)*
3. 🟢 **Ideate · Prototype · Test** — brainstorming, prototyping *(live Crazy 8s timer)*
4. 🟠 **Real World & Activity** — Airbnb, GE MRI, BofA, Apple *(scored quiz + group challenge)*
