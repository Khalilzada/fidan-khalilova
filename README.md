# Dr. Fidan Khalilova — Website

Static website (HTML, CSS, vanilla JavaScript). No build step, no server, no npm.
Works directly on **GitHub Pages**. Languages: Turkish (default), English, Azerbaijani, Russian.

## Pages
| File | Content |
|---|---|
| `index.html` | Home: hero, about, childhood journey, areas, international experience, research, appointment planner, contact |
| `about.html` | Full biography, career timeline + world map, memberships |
| `research.html` | Searchable publication library, posters / abstracts / work in progress |
| `activities.html` | U.S. & European observerships, certifications, volunteer work, training |
| `parents.html` | Articles for parents (drafts), visit checklist |
| `contact.html` | Appointment planner + hospital contact |
| `404.html` | "Page not found" |

## What to edit
| File | What it is for |
|---|---|
| `data/profile.js` | **Edit first:** hospital link, phone, photos, timeline, observerships, certifications, memberships |
| `data/publications.js` | Publications + work in progress / posters |
| `data/activities.js` | Volunteer work, training, observerships |
| `data/articles.js` | Articles for parents (mark `status: "published"` after Dr. Khalilova reviews) |
| `translations/*.js` | All interface texts in each language |
| `css/style.css` | Colours and design (palette at the top) |
| `assets/logo/` | FK logo and favicon |
| `assets/images/` | Photos and `og-image.png` (social sharing picture) |

### Add her photo
1. Put the photo in `assets/images/` (e.g. `fidan-portrait.jpg`, portrait format).
2. In `data/profile.js` set `photos: { hero: "assets/images/fidan-portrait.jpg", about: "assets/images/fidan-portrait.jpg" }`.

### Appointment planner
Visitors choose visit type, age group and preferred time and get a booking summary.
Nothing is stored or sent. Buttons lead to the **hospital phone** and the **official hospital profile page**.
To change them, edit `hospital.phone`, `hospital.tel` and `appointmentUrl` in `data/profile.js`.
Optional: set `appointmentEmail` only if the hospital gives an official appointment e-mail.

## Publish on GitHub Pages
1. Create a new public repository, e.g. `fidan-khalilova`.
2. Click **Add file → Upload files** and drag **all files and folders** from this ZIP (not the ZIP itself).
3. Click **Commit changes**.
4. Go to **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` / `(root)` → **Save**.
5. After 1–2 minutes the site is at `https://USERNAME.github.io/fidan-khalilova/`.
6. Replace `USERNAME` in `data/profile.js`, `sitemap.xml` and `robots.txt` with your GitHub username.

## Privacy
No cookies, analytics or forms. Personal phone numbers and private e-mail addresses are intentionally **not** published.
The language choice is saved only in the visitor's browser. Fonts load from Google Fonts.
