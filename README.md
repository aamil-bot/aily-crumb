# Daily Crumb: Neighbourhood Bakery Website
A four-page static website for Daily Crumb, a neighbourhood bakery in Bhopal, Madhya Pradesh (sourdough, pastries, cakes and coffee). Built with HTML5, CSS3 and vanilla JavaScript. No frameworks or backend.

## Folder structure
```
daily-crumb/  index.html  menu.html  about.html  contact.html
              style.css   script.js (site settings + behaviour)
              images/ (local fallback images)  README.md  CODE_EXPLANATION.md  IMAGE_CREDITS.md
```

## Run locally (VS Code Live Server)
1. Open the `daily-crumb` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

## Configure business details (before launch)
The `CONFIG` block in `script.js` is already populated with the contact details supplied for this project. Review them with the owner before launch. One edit updates every page. Optional details that are not yet verified (such as the street address and map location) remain blank and are not presented as confirmed.

| Setting | What to enter | While empty |
|---|---|---|
| `email` | `hussain67@gmail.com` | Displayed as a mail link; mail app handoff is used by the form |
| `phone` | `+91 87650 98348` | Displayed as a telephone link |
| `whatsapp` | `918765098348` (country code + supplied number) | Used for product and general order enquiries |
| `address` | Not supplied yet | Only Bhopal, Madhya Pradesh is shown |
| `mapQuery` | Not supplied yet | No exact map pin or directions link is shown |
| `hours` | Monday–Saturday 8:00 AM–8:00 PM; Sunday 9:00 AM–2:00 PM | Displayed on contact page and footer; confirm with owner before launch |
| `social` | Instagram: `https://www.instagram.com/daily.crumbsss/` | Instagram link is displayed; unconfigured networks are hidden |
| `formEndpoint` | Not configured | Form opens the visitor's email app with a prefilled message; visitor must press Send |

## WhatsApp ordering
Each Buy Now button opens WhatsApp with a message built from the product name and the price on the card, for example: "Hello Daily Crumb, I would like to order Classic Butter Croissant (₹120). Could you please confirm availability?" This is an enquiry flow only. There is no checkout or online payment.

## Contact form
The form validates name, email, subject and message. The current configuration uses a `mailto:` handoff: the visitor's email application opens with a prefilled message addressed to `hussain67@gmail.com`; the visitor must press Send. This is not an automatic server-side submission. For automatic submissions, configure and test a form service endpoint in `formEndpoint`.

## Publish on GitHub Pages
1. Create a GitHub repository and upload the *contents* of `daily-crumb/` (so `index.html` is at the root).
2. Go to **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
3. After a minute the site is live at `https://<username>.github.io/<repo>/`.

## Images
Photos load from the Unsplash CDN, with the files in `images/` as local fallbacks if a photo cannot load. Credits are in `IMAGE_CREDITS.md`. For production, consider downloading and compressing the photos into `images/` and updating the `src` values.

## Features
Responsive layout, hamburger menu, category filters, WhatsApp Buy Now buttons, validated contact form, skip link, visible focus states, reduced-motion support.

## Known limitations
No backend, payments or order database. Photos and Google Fonts need an internet connection. The supplied phone, email, WhatsApp and Instagram details are configured. The exact street address and a verified map location are still not supplied. Confirm the published opening hours with the owner. The WhatsApp link assumes the supplied phone number is registered on WhatsApp.
