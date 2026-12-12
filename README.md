# Daily Crumb: Rustic European Artisan Bakery Website
A four-page static website for a **fictional** bakery, made for BDes Semester 5, UI/UX Web Coding. It has no real business history, awards or testimonials.

## Objectives
Show HTML5 structure, one external stylesheet, Flexbox, responsive design, alt text and working links, with a consistent brand across Home, Menu, Story and Contact.

## Technologies
HTML5, CSS3 (variables, Flexbox, Grid, media queries), vanilla JavaScript, Google Fonts (Cormorant Garamond, DM Sans). No frameworks.

## Structure
```
daily-crumb/  index.html  menu.html  about.html  contact.html  style.css  script.js
              images/ (10 jpg files)  README.md  CODE_EXPLANATION.md
```
## Learning and viva resources
- `BEGINNER_CODE_GUIDE.md` explains the project structure and HTML, CSS and JavaScript concepts in beginner-friendly language.
- `VIVA_QUESTIONS.md` contains practice questions and a practical demonstration checklist.
- `CODE_EXPLANATION.md` gives a shorter technical summary.

## Run locally
Open the folder in VS Code, install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.

## Publish on GitHub Pages
1. Create a GitHub repository and upload the *contents* of `daily-crumb/` (so `index.html` is at the root).
2. Go to **Settings > Pages**. Under Source choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
3. After a minute your site appears at `https://<username>.github.io/<repo>/`.

## Images (important)
See `IMAGE_CREDITS.md` for the table to fill in as you add photos.
The pages now use genuine Unsplash photographs via the Unsplash image CDN. The original local generated placeholder files remain as fallbacks if a remote photo fails to load. Photo authors, source pages and licence notes are listed in `IMAGE_CREDITS.md`. Internet access is required to load the photographs:

| File | Suggested subject | Source/credit |
|---|---|---|
| hero-bakery.jpg | Bakery table, loaves and pastries | _add_ |
| sourdough.jpg | Sourdough loaf | _add_ |
| croissant.jpg | Butter croissant | _add_ |
| pain-au-chocolat.jpg | Pain au chocolat | _add_ |
| cinnamon-roll.jpg | Cinnamon roll | _add_ |
| baguette.jpg | Baguettes | _add_ |
| multigrain.jpg | Multigrain loaf | _add_ |
| brownie.jpg | Brownie | _add_ |
| lemon-cake.jpg | Lemon drizzle cake | _add_ |
| bakery-interior.jpg | Cosy bakery interior | _add_ |

Landscape images are requested in appropriately sized responsive variants from Unsplash. For a production deployment, consider downloading and optimising the credited images into the `images/` folder to avoid relying on a third-party CDN.

## Features
Responsive layout, hamburger menu, menu category filter, WhatsApp order enquiry links, demo contact form, skip link, focus states, reduced-motion support.

## Placeholders to replace
- WhatsApp number `910000000000` (in every `wa.me` link, `contact.html` and the product cards)
- Phone `tel:+910000000000`, social media links, your name/enrolment in the footer if required.

## Known limitations
The contact form is front-end only; nothing is sent. The map is an illustrated placeholder. Images are placeholders until you replace them. Google Fonts need an internet connection (a serif/sans-serif fallback is used offline).
