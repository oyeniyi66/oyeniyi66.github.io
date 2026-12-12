# Oyeniyi John Ayomide — Portfolio Website

Personal developer portfolio for **Oyeniyi John Ayomide**, Flutter Developer and Mathematics Graduate.

---

## Running locally

No build step or dependency installation is needed. Open the project in one of these ways:

### Option A — VS Code Live Server (recommended)
1. Open VS Code and install the **Live Server** extension (Ritwick Dey).
2. Right-click `index.html` in the Explorer panel.
3. Select **"Open with Live Server"**.
4. The site opens at `http://127.0.0.1:5500` and reloads automatically when you save a file.

### Option B — Python HTTP server
```bash
# Python 3
python -m http.server 8080
```
Then visit `http://localhost:8080`.

### Option C — Node `serve`
```bash
npx serve .
```

---

## Configuration checklist

Before sharing or deploying the site, update the following:

### 1. Your name and biography
- **`index.html`** — The About section (`<section id="about">`) contains the biography paragraphs. Edit these directly.

### 2. Your photograph
Replace the initials avatar with your actual photo:
1. Save your photo as `assets/images/profile.jpg` (or `.png`, `.webp`).
2. In `index.html`, find:
   ```html
   <div class="hero-avatar" ...>
     <span class="avatar-initials">OJA</span>
   ```
3. Replace with:
   ```html
   <div class="hero-avatar" ...>
     <img src="assets/images/profile.jpg" alt="Oyeniyi John Ayomide" />
   ```
The `avatar-initials` span will automatically be hidden when an `<img>` is present (via CSS).

### 3. Contact and social links
In `index.html`, search for these placeholders and replace each one:

| Placeholder | Where | What to put |
|---|---|---|
| `YOUR_EMAIL` | `<a href="mailto:YOUR_EMAIL">` and the form's `mailtoHref` in `js/main.js` | Your actual email address |
| `YOUR_LINKEDIN_URL` | `<a href="YOUR_LINKEDIN_URL">` | Your LinkedIn profile URL |
| `YOUR_X_URL` | `<a href="YOUR_X_URL">` | Your X (Twitter) profile URL |

Also update `YOUR_EMAIL` in **`js/main.js`** — look for the line:
```js
const mailtoHref = `mailto:YOUR_EMAIL?subject=...`
```

### 4. Project repository URLs
In **`js/projects.js`**, find the project objects and set `repoUrl` for any project that has a public GitHub repository:
```js
repoUrl: "https://github.com/YOUR_USERNAME/REPO_NAME",
```
If a project has no public repo yet, leave `repoUrl: null` — the Source Code button will be hidden automatically.

### 5. Project descriptions
Each project in `js/projects.js` has a `summary` (shown on the card) and a `description` (shown in the modal). Edit these freely.

### 6. Open Graph / social preview image
- Replace `assets/images/og-preview.png` with a real **1200×630 px** PNG before deploying.
- A simple design: your name, title, and a dark background matching the site palette.
- After deploying, update the `<meta property="og:url">` tag in `index.html` with your canonical URL.

### 7. Canonical URL and sitemap
In `index.html`, uncomment and fill in:
```html
<meta property="og:url" content="https://YOUR_DOMAIN" />
```
In `sitemap.xml`, replace `https://YOUR_DOMAIN` with your actual URL.
In `robots.txt`, uncomment and update the Sitemap line.

---

## Adding a new project
Open `js/projects.js` and add a new object to the `PROJECTS` array:
```js
{
  id: "my-new-project",       // unique, kebab-case
  number: "04",
  title: "My New Project",
  summary: "One-sentence teaser.",
  description: "Full description shown in the modal.",
  tech: ["Flutter", "Dart", "Firebase"],
  repoUrl: "https://github.com/oyeniyi66/my-repo",  // or null
  demoUrl: null,
  icon: `<svg ...></svg>`,    // copy an existing icon and customise
},
```

---

## Deploying for free

### GitHub Pages
1. Create a new public GitHub repository (e.g. `portfolio`).
2. In VS Code, open the integrated terminal and run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/oyeniyi66/portfolio.git
   git push -u origin main
   ```
3. In the repository on GitHub.com, go to **Settings → Pages**.
4. Under **Source**, select **Deploy from a branch → main → / (root)**.
5. Click **Save**.
6. Your site will be live at `https://oyeniyi66.github.io/portfolio` within a few minutes.

### Netlify (alternative)
1. Go to [netlify.com](https://netlify.com) and sign up with your GitHub account.
2. Click **"Add new site" → "Import an existing project"**.
3. Authorise Netlify and select your portfolio repository.
4. No build command or publish directory changes needed — just click **Deploy**.
5. Netlify gives you a free subdomain immediately (e.g. `amazing-name-123.netlify.app`).
6. You can set a custom subdomain under **Site settings → Domain management**.

---

## Getting your final public URL
After deployment:
- GitHub Pages: `https://oyeniyi66.github.io/REPO_NAME`
- Netlify: shown in the Netlify dashboard

Share this URL in job applications, LinkedIn, your resume, and anywhere else you want recruiters and clients to find your work.

---

## File structure
```
oyeniyi_portfolio/
├── index.html          ← main page (all sections)
├── css/
│   └── style.css       ← all styles
├── js/
│   ├── main.js         ← navigation, scroll, contact form
│   └── projects.js     ← project data and card rendering
├── assets/
│   ├── images/
│   │   └── og-preview.png   ← replace with your 1200×630 social preview
│   └── icons/
│       └── favicon.svg
├── robots.txt
├── sitemap.xml
└── README.md
```
