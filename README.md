# Maison — Premium Restaurant Website

A premium, production-ready static restaurant website built with vanilla HTML, CSS, and JavaScript. Designed to be deployed on Vercel in minutes, with a clean structure that makes it easy to resell and customise for different restaurant clients.

---

## Live Preview

After deploying to Vercel, your site will be live at:
```
https://maison-restaurant.vercel.app
```
(or your custom domain — see [Custom Domain](#custom-domain) below)

---

## Project Structure

```
maison-restaurant/
├── index.html           # Public website — all page sections
├── dashboard.html       # Admin dashboard — client content management
├── vercel.json          # Vercel deployment config (routing + cache headers)
├── .gitignore           # Files excluded from Git
├── README.md            # This file
├── css/
│   ├── styles.css       # Public website styles
│   └── dashboard.css    # Admin dashboard styles
└── js/
    ├── main.js          # Public website interactions
    └── dashboard.js     # Dashboard state, CRUD, localStorage persistence
```

---

## Admin Dashboard

Access the dashboard at `/dashboard.html` after deploying.

**Default password:** `maison2025`

Change it immediately after first login via **Settings → Change Dashboard Password**.

### What clients can manage

| Section | What they can do |
|---|---|
| Menu Manager | Add / edit / delete dishes, set prices, mark featured or sold out, filter by category |
| Page Content | Edit hero text, about section, special offer, testimonials |
| Hours & Contact | Set opening times per day, mark days closed, update phone/email/address |
| Gallery | Add photos by URL, remove photos, live image preview |
| Settings | Change restaurant name, tagline, accent colour, and dashboard password |

### How it works

All data is saved to the browser's `localStorage` — no database or backend required. Every change the client makes persists across sessions on the same device/browser.

> **Production note:** For multi-device editing (e.g. the client edits from both their phone and laptop), swap localStorage for a real backend. See [Upgrading to a database](#upgrading-to-a-database) below.

### Upgrading to a database

When the client needs multi-device sync, replace the `save()`/`load()` functions in `dashboard.js` with API calls:

```js
// Replace this:
const save = (key, value) => localStorage.setItem('maison_' + key, JSON.stringify(value));

// With this (example using your own API):
const save = async (key, value) => {
  await fetch('/api/content', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key, value })
  });
};
```

Recommended backends: **Supabase** (free tier), **PlanetScale**, or a Vercel Serverless Function + KV store.

---

## Quick Start (Local Development)

You don't need a build tool. Just open the file:

**Option 1 — VS Code Live Server (recommended)**
1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
2. Open the project folder in VS Code
3. Right-click `index.html` → **Open with Live Server**
4. Your browser opens at `http://127.0.0.1:5500`

**Option 2 — Python (no install needed)**
```bash
cd maison-restaurant
python3 -m http.server 8080
# Open http://localhost:8080
```

**Option 3 — Node (npx)**
```bash
cd maison-restaurant
npx serve .
# Open http://localhost:3000
```

---

## Deploying to Vercel

### Method 1 — Vercel CLI (fastest)

```bash
# Install Vercel CLI globally (once)
npm install -g vercel

# Inside your project folder
cd maison-restaurant
vercel

# Follow the prompts:
# - Set up and deploy? → Y
# - Which scope? → your account
# - Link to existing project? → N
# - Project name → maison-restaurant (or anything)
# - In which directory is your code? → ./ (press Enter)
# - Want to override the settings? → N

# Vercel will output a live URL like:
# ✅ https://maison-restaurant-abc123.vercel.app
```

To deploy updates later:
```bash
vercel --prod
```

### Method 2 — GitHub + Vercel Dashboard (recommended for ongoing work)

1. Push this folder to a GitHub repository (see [Git Setup](#git-setup))
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repository
4. Framework Preset: **Other** (it's a static site)
5. Root Directory: `./` (leave as-is)
6. Click **Deploy**

Every `git push` to `main` will auto-deploy from this point.

---

## Git Setup

```bash
# Initialise a new repo inside the project folder
cd maison-restaurant
git init
git add .
git commit -m "Initial commit — Maison restaurant site"

# Create a repo on GitHub (github.com → New repository)
# Then link and push:
git remote add origin https://github.com/YOUR_USERNAME/maison-restaurant.git
git branch -M main
git push -u origin main
```

---

## Custom Domain

1. In the [Vercel dashboard](https://vercel.com), go to your project → **Settings → Domains**
2. Add your domain, e.g. `maisonaa.com`
3. Vercel will show you DNS records to add at your registrar (usually an A record and CNAME)
4. SSL is handled automatically by Vercel — no config needed

---

## Customising for a New Client

All content is in `index.html`. Here's where to find each section:

| Section | Search for in index.html |
|---|---|
| Restaurant name | `Maison` (appears in nav, footer, meta) |
| Hero headline | `class="hero__headline"` |
| Hero subtext | `class="hero__sub"` |
| About text | `class="about__body"` |
| Menu items | `class="menu-card"` blocks |
| Special offer | `class="offer__inner"` |
| Gallery images | `class="gallery__mosaic"` |
| Testimonials | `class="testimonial"` blocks |
| Opening hours | `class="reserve__hours"` |
| Address | `class="contact__address"` |
| Phone / Email | `class="reserve__contact-link"` |
| Social links | `class="contact__socials"` |
| Footer tagline | `class="footer__tagline"` |

### Changing the colour scheme

Open `css/styles.css` and edit the tokens at the top of the file under `:root`:

```css
:root {
  --clr-bg:      #0e1510;   /* Main background */
  --clr-surface: #1a2b1f;   /* Card / section background */
  --clr-gold:    #c9a84c;   /* Accent colour — change this to match brand */
  --clr-cream:   #f2ead8;   /* Primary text colour */
}
```

Change `--clr-gold` to any brand colour — every button, label, and accent in the site will update automatically.

### Swapping images

All images are loaded from [Unsplash](https://unsplash.com) URLs. To replace them:

1. Upload your image to a CDN (Cloudinary, Vercel Blob, AWS S3, etc.)
2. Find the `<img src="https://images.unsplash.com/...">` tag in `index.html`
3. Replace the `src` with your image URL

For best results:
- Hero image: at least 1200 × 900px
- Menu card images: 800 × 600px (landscape)
- Gallery images: at least 800 × 800px

### Adding / removing menu items

Each menu item follows this pattern in `index.html`:

```html
<article class="menu-card fade-in" data-cat="mains">
  <div class="menu-card__img-wrap">
    <img src="YOUR_IMAGE_URL" alt="Dish name">
    <!-- Optional: add this for a featured badge -->
    <span class="menu-card__featured">Chef's Choice</span>
  </div>
  <div class="menu-card__body">
    <div class="menu-card__top">
      <h3>Dish Name</h3>
      <span class="menu-card__price">000 ETB</span>
    </div>
    <p>Short description of the dish.</p>
    <!-- Optional: dietary tag -->
    <span class="menu-card__tag">Vegan</span>
  </div>
</article>
```

`data-cat` must be one of: `starters`, `mains`, `desserts`

To add a new category:
1. Add a new filter button in the `.menu__filters` section: `<button class="menu__filter" data-cat="drinks">Drinks</button>`
2. Add menu items with `data-cat="drinks"`

---

## Reservation Form

The form currently simulates a submission (shows a success message after 1.2 seconds). To make it actually send reservations, connect it to one of these services:

### Option A — Formspree (free tier available)
1. Create an account at [formspree.io](https://formspree.io)
2. Create a new form → get your endpoint URL
3. In `index.html`, update the form tag:
```html
<form class="reserve__form" id="reserveForm" 
      action="https://formspree.io/f/YOUR_FORM_ID" 
      method="POST">
```
4. In `js/main.js`, remove the `e.preventDefault()` line and the simulated timeout block, or let Formspree handle the redirect.

### Option B — EmailJS (no backend)
1. Sign up at [emailjs.com](https://emailjs.com)
2. Follow their SDK setup — add their script before `</body>`
3. In `main.js`, replace the `setTimeout` block with an `emailjs.send()` call

### Option C — Vercel Serverless Function
Create `api/reserve.js` in the project:
```js
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { fname, lname, email, date, time, guests } = req.body;
  // Send email via Nodemailer, SendGrid, Resend, etc.
  res.status(200).json({ ok: true });
}
```
Then update `main.js` to `fetch('/api/reserve', { method: 'POST', body: formData })`.

---

## Performance Notes

- No JavaScript frameworks — the page loads instantly
- Images served from Unsplash with `?w=` sizing parameters to avoid oversized downloads
- CSS uses `will-change: transform` only on elements that actually animate
- All animations use `transform` and `opacity` only (GPU-composited, no layout thrash)
- `IntersectionObserver` used for scroll reveals — no scroll event listeners on most elements
- Fonts loaded with `display=swap` to prevent render-blocking

Typical Lighthouse scores on a production deploy:
- Performance: 95+
- Accessibility: 90+
- Best Practices: 100
- SEO: 95+

---

## Browser Support

| Browser | Support |
|---|---|
| Chrome / Edge (latest) | ✅ Full |
| Firefox (latest) | ✅ Full |
| Safari 15+ | ✅ Full |
| Safari 14 | ✅ Full (minor animation differences) |
| IE 11 | ❌ Not supported |

---

## Selling This to Clients

This site is structured to be cloned and reskinned per client:

1. **Duplicate the folder** → rename to `client-name-restaurant`
2. **Update `index.html`** → replace all text content and image URLs
3. **Update `css/styles.css` `:root`** → change `--clr-gold` to the brand colour
4. **Push to a new GitHub repo** → connect to Vercel → set custom domain
5. **Connect the form** → Formspree or EmailJS (5 min setup)

Total setup time per new client: ~2–3 hours including content gathering.

---

## Roadmap / Upgrade Ideas

- [ ] Connect to a headless CMS (Sanity, Contentful) for client-managed content
- [ ] Add online ordering with Stripe
- [ ] Build an admin dashboard (Next.js + Supabase)
- [ ] Add multi-language support
- [ ] Integrate Google Maps embed for the contact section
- [ ] Add Instagram feed via API
- [ ] Build a booking system with real-time availability

---

## License

This project is proprietary. Do not redistribute without permission.

---

*Built with care. No frameworks harmed.*
