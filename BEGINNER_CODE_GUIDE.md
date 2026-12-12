# Daily Crumb — Beginner's Code Guide

This guide explains the files in this repository in plain language. Read it alongside the source code in VS Code.

## 1. What this project is

Daily Crumb is a fictional artisan bakery website with four static pages. It uses HTML for structure, CSS for appearance and responsive layout, and vanilla JavaScript for a few interactions. It does not have a backend or database.

## 2. Project file map

| File or folder | Purpose |
|---|---|
| `index.html` | Homepage and featured products |
| `menu.html` | Full menu and category filters |
| `about.html` | Bakery story and concept |
| `contact.html` | Contact details, demo form and illustrated map |
| `style.css` | Shared styling for all four pages |
| `script.js` | Shared JavaScript interactions |
| `images/` | Local fallback image files |
| `README.md` | Setup and publishing instructions |
| `CODE_EXPLANATION.md` | Short technical summary |
| `IMAGE_CREDITS.md` | Image credit record |

## 3. How the files connect

Every HTML page links to the same external stylesheet with `<link rel="stylesheet" href="style.css">`. Each page loads `script.js` near the end of its body. Shared files keep the design and behaviour consistent. JavaScript checks whether an element exists before attaching page-specific behaviour, because not every element appears on every page.

## 4. HTML concepts used

- `<header>`: top area with the brand and navigation.
- `<nav>`: links between pages.
- `<main>`: main content of the page.
- `<section>`: a themed group of related content.
- `<article>`: a self-contained item, such as a product card.
- `<footer>`: closing information and secondary links.
- `<h1>`, `<h2>`, `<h3>`: headings at different levels.
- `<a href="...">`: a link to another page or destination.
- `<img alt="...">`: an image with alternative text for screen readers or when the image cannot be viewed.

A class such as `class="product"` gives CSS and JavaScript a way to select related elements. The same class can be used on many elements.

## 5. CSS concepts used

The `:root` section defines custom properties (variables), such as `--cream` and `--walnut`. Variables store reusable values so the colour palette can be updated consistently.

- `display: flex` arranges items in a row or column.
- `justify-content` distributes items along the main axis.
- `align-items` aligns items along the cross axis.
- `gap` sets spacing between flex or grid items.
- `display: grid` creates rows and columns.
- `grid-template-columns: repeat(4, 1fr)` creates four equal-width columns.
- `max-width: 100%` prevents images from overflowing their container.
- `object-fit: cover` fills an image box while cropping excess edges.
- `transition` animates a change smoothly.
- `@media` applies styles only when a condition, such as viewport width, is met.

This stylesheet has breakpoints at 960px and 600px to adapt the layout for tablet and mobile screens.

## 6. JavaScript concepts used

- `document.querySelector(".nav-toggle")` finds the first matching element.
- `document.querySelectorAll(".filter")` finds all matching elements.
- `addEventListener("click", ...)` runs a function after a click.
- `classList.toggle("open")` adds a class if it is absent or removes it if present.
- `setAttribute(...)` updates an HTML attribute.
- `dataset.filter` reads a custom `data-filter` attribute.
- `classList.toggle("hidden", condition)` adds or removes a class based on a condition.
- `preventDefault()` stops the browser's normal form submission.
- `textContent` changes the text displayed inside an element.
- `form.reset()` clears the form controls.

The four main behaviours are commented in `script.js`: mobile navigation, image fallback, menu category filters and the contact-form demonstration.

## 7. How the menu filter works

Each filter button has a `data-filter` value, such as `bread`. The matching menu section has a `data-group` value. When a visitor clicks a filter, JavaScript compares the values. Non-matching sections receive the `hidden` class, which CSS sets to `display: none`. Selecting “All” shows every category.

## 8. How the mobile menu works

A CSS media query displays the hamburger button on smaller screens. When clicked, JavaScript toggles the `open` class on the navigation. CSS uses that class to reveal the links. JavaScript also updates `aria-expanded` so assistive technology can understand whether the menu is open. Pressing Escape closes it.

## 9. Limitations — explain these honestly

- The bakery and its business details are fictional.
- The contact form only displays a demo confirmation. It does not send or store messages.
- The map is an illustration, not a live map or verified location.
- WhatsApp, phone and social links are placeholders.
- Remote Unsplash images need internet access. Local files in `images/` are fallbacks if a remote image fails.

## 10. Run and test the website

1. Open the `aily-crumb` folder in VS Code.
2. Install the Live Server extension if needed.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Visit all four pages through the navigation.
5. Resize the browser and test the mobile menu. Press Escape to close it.
6. On the Menu page, test All, Bread, Pastries and Sweet Treats.
7. On the Contact page, submit the form and confirm the demo message appears.
8. Check that images load and that the page does not scroll horizontally on a narrow screen.

## 11. Short viva explanation

“My project is a four-page static bakery website. HTML provides the semantic structure, CSS controls the visual design and responsive layouts, and JavaScript adds interactive features. I used one shared external stylesheet and one shared JavaScript file so the pages stay consistent. Flexbox is used for one-dimensional layouts such as the header and split sections, while CSS Grid is used for product and footer columns. Media queries adapt the layout for tablet and mobile screens. The contact form is a front-end demo and is not connected to a backend.”

Do not memorise this paragraph alone. Practise opening each file and pointing to the code that performs each feature.
