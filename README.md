# TechNova Digital Website

Static site: HTML + CSS + vanilla JS. No build step.

## Run locally
Open `index.html` in a browser (or use VS Code "Live Server").

## Edit content
Everything editable is at the top of `js/script.js` between `EDIT HERE` and `END EDIT`:
- **Contact**: `CONFIG.whatsapp` (main number, digits only, e.g. `923365219377`; link the same WhatsApp account on a second phone via Linked Devices to receive inquiries on both), `phoneDisplay`, `email`, `social` URLs.
- **Services, portfolio, pricing, FAQ, team, steps**: edit the arrays (`SERVICES`, `PORTFOLIO`, `PRICING`, `FAQ`, `TEAM`...).
- **Prices**: change "Get a Custom Quote" in the `PRICING` renderer when you are ready.
- **Colors**: CSS variables at top of `css/styles.css`.

## Inquiry form
- Default: opens WhatsApp with the visitor's details pre-filled; nothing is stored or emailed.
- To receive inquiries by email: create a free [Formspree](https://formspree.io) form, then paste its URL into `CONFIG.formEndpoint`.

## Deploy (free)
1. Create a GitHub account → **New repository** (`technova-digital`).
2. Upload all files (keep the `css/` and `js/` folders) → **Commit**.
3. Go to vercel.com → sign in with GitHub → **Add New Project** → import the repo → **Deploy** (no settings needed).
4. Open the `*.vercel.app` URL and test: menu, WhatsApp button, form, filters, FAQ on phone and desktop.
5. Custom domain later: Vercel → Project → **Settings → Domains** → add your domain and follow the DNS steps.

## Still to do before launch
- Replace the team placeholders, privacy notice text, and social links.
- Add `og:image`, `sitemap.xml`, and `robots.txt` once you have a domain.
- Admin dashboard, client login, invoices, payments, and chatbot need a backend and are not included.


## Netlify Forms setup

The inquiry form is configured for Netlify Forms (`technova-inquiries`). Deploy this folder to Netlify. After the first successful deployment, open your Netlify site dashboard and go to **Forms** to confirm that Netlify detected the form. You can view customer submissions there.

To receive email alerts for new inquiries, open **Site configuration / Forms / Form notifications** (the exact menu wording may vary), add an email notification, and use the business inbox you want to receive submissions. Netlify Forms stores submissions in the Netlify dashboard; email alerts must be enabled in the Netlify site settings.

The form also opens WhatsApp with the customer's details as before. The customer must press **Send** in WhatsApp to send that WhatsApp message. Netlify form submission and WhatsApp are separate.
