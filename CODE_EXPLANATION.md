# Code Explanation (for your mentor viva)

## 1. HTML structure
Each page uses semantic tags: `<header>` (logo + `<nav>`), `<main>` (page content in `<section>` blocks), `<article>` (each product), `<footer>`. Each page has one `<h1>`, then `<h2>` and `<h3>` below it.
```html
<article class="product"><img src="images/croissant.jpg" alt="Classic Butter Croissant..."> ... </article>
```
## 2. External CSS
All pages link one file, `<link rel="stylesheet" href="style.css">`. One change in that file updates all four pages. Colours live in variables: `--walnut:#4A3025;` used as `color:var(--walnut)`.

## 3. Flexbox
Flexbox lays items in a row or column and spaces them. Used in the header, hero, split image/text sections, values and footer links.
```css
.header-inner{display:flex;align-items:center;justify-content:space-between}
```
`justify-content` spreads items along the row; `align-items` centres them vertically. Product grids use CSS Grid: `grid-template-columns:repeat(4,1fr)`.

## 4. Media queries
They apply CSS only at certain screen widths. `@media (max-width:960px)` (tablet) changes grids to 2 columns and shows the hamburger; `@media (max-width:600px)` (mobile) makes everything one column.

## 5. Navigation
Normal `<a href="menu.html">` links connect pages. `aria-current="page"` marks the current page and the CSS underlines it. On small screens the nav is hidden and the hamburger button reveals it.

## 6. JavaScript (script.js)
- Toggles class `open` on the nav when the hamburger is clicked (and updates `aria-expanded`).
- Menu filter buttons add class `hidden` to categories that do not match.
- `CONFIG` (top of the file) holds email, phone, WhatsApp number, address, hours and social links. JavaScript fills them into the contact page and footer, and hides any that are empty (it also hides empty email, phone and social links).
- Buy Now buttons: JavaScript reads the product name and price from the card and builds a `wa.me` WhatsApp link. If no WhatsApp number is set, the button becomes a disabled "Ordering soon" state instead of a broken link.
- The contact form checks each field and shows error messages. A valid form then posts to `formEndpoint` if set, or opens a prefilled email (`mailto:`), or says it is not switched on yet. It never claims delivery unless a form service confirms it.

## 7. Images and alt text
`<img src="..." alt="...">` loads the picture. Alt text is read by screen readers and shown if the image fails. `max-width:100%;height:auto` makes images scale; `object-fit:cover` crops neatly; `loading="lazy"` delays offscreen images.

## 8. GitHub Pages
GitHub serves your static files for free from a repository. Because paths are relative (`style.css`, `images/...`) and `index.html` is in the root, the site works unchanged online.


## Image loading and fallback
Product and editorial images are requested from Unsplash so the site displays genuine bakery photography when connected to the internet. Each image has a `data-fallback` attribute pointing to the bundled local fallback. The JavaScript listens for an image load error and switches to that local file, preventing broken image icons when the remote image is unavailable. Photo credits are recorded in `IMAGE_CREDITS.md`.
