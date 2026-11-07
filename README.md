# Headlight Master

Static one-page site for a mobile headlight restoration business. Plain HTML/CSS/JS — no build step, no dependencies.

## Structure

```
index.html        all content/markup
css/style.css      theme + layout (colors are CSS variables at the top)
js/script.js       mobile nav, scroll effect, reveal animations, contact form
images/            put your real photos here
```

## Things to edit before going live

- **Phone number** — search `tel:+61000000000` in `index.html` (hero + contact).
- **WhatsApp number** — search `wa.me/61000000000` in `index.html`.
- **Email** — search `hello@headlightmaster.com.au` in `index.html` and `js/script.js`.
- **Prices** — `#pricing` section in `index.html`, currently placeholders in AUD.
- **Service area** — the "📍 Servicing Greater Area" line in `#contact`.
- **Gallery photos** — replace the 4 placeholder `<div class="gallery-item">` blocks in `#gallery` with real `<img src="images/your-photo.jpg" alt="...">` tags.
- **Hero photo** — `images/headlight.jpg` is a free stock photo (Pexels license, free for commercial use, no attribution required — photo by Vija Rindo Pratama). Swap it for a real before/after shot of your own work as soon as you have one; real photos convert far better than stock for a local service business.
- **Colors** — `:root` block at the top of `css/style.css` (`--bg`, `--accent`, etc).
- **Business name** — `<title>`, `.logo`, and footer in `index.html`.

## Contact form

The form currently falls back to opening the visitor's email app (`mailto:`), which works with zero setup but isn't ideal on desktop.

- **Deploying on Netlify?** Add `data-netlify="true"` and a hidden `<input type="hidden" name="form-name" value="contact">` to the `<form>` in `index.html` — Netlify Forms will capture submissions automatically, no JS needed. You can then remove the `mailto` fallback in `js/script.js` if you want.
- **Deploying on Vercel?** Wire the form to a free service like [Formspree](https://formspree.io) (just change the form's `action`/`method`) or a small serverless function.

## Running locally

No build tools needed — just open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploying

**Vercel**
```bash
npm i -g vercel
vercel
```
Framework preset: "Other" (static site).

**Netlify**
- Drag-and-drop the folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or
- Connect the GitHub repo, build command: *(none)*, publish directory: `.`
