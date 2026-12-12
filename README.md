# Mubarik Detamo Lire — Portfolio

A small, front-end-only React portfolio built with Vite. The personal details, projects, skills, social links, journey items and services live in one data file (`src/data/portfolio.js`) so they are easy to update.

## Reference and design direction

The supplied reference page is reachable at [Kitzu Personal Portfolio](https://kaleidoscopic-pie-2341a3.netlify.app/template/). Its long-form personal portfolio flow includes an intro, profile, services, résumé, skills, work, writing, and contact. This project adapts that clear section-by-section journey for a software engineering student: a code-editor hero, an honest learning story, editable skills, project cards, a learning timeline, possible services, and direct contact. It uses a warm neutral canvas, deep green, a small lime accent, compact mono labels, generous section spacing, and restrained reveal and hover effects.

## Project structure

```text
mubarik-portfolio/
├── index.html
├── package.json
├── vite.config.js              (Vite + the small plugin that builds absolute social-preview URLs)
├── README.md
├── public/
│   ├── favicon.svg
│   ├── og-image.jpg            (link-preview image, 1200×630)
│   ├── profile.webp            (About-section photo)
│   ├── project-placeholder.svg (temporary image for projects without a screenshot)
│   └── projects/               (project screenshots)
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── Header.jsx
    │   ├── ProjectCard.jsx
    │   └── SectionHeading.jsx
    ├── data/
    │   └── portfolio.js
    └── styles/
        └── global.css
```

## What you need

- [Node.js](https://nodejs.org/) version 22.12 or later (npm is included; this is the minimum required by the pinned Vite version).
- [Visual Studio Code](https://code.visualstudio.com/).
- Git for version control. GitHub and Vercel accounts are needed only when you are ready to publish.

## Open and run it in VS Code

1. Download or clone this project, then open the `mubarik-portfolio` folder in VS Code (`File → Open Folder`).
2. In VS Code, open a terminal (`Terminal → New Terminal`). Check that `node --version` and `npm --version` both return version numbers.
3. Install the project packages once:

   ```bash
   npm install
   ```

4. Start the local development server:

   ```bash
   npm run dev
   ```

5. Open the local address printed in the terminal (usually `http://localhost:5173`). Leave the terminal running while you work. Vite refreshes the page when you save edits.
6. To make a production build before deployment, run `npm run build`. To preview that build locally, run `npm run preview`.

## Important files

- `src/data/portfolio.js` holds the content you will edit most: profile, contact links, skill groups, project cards, journey entries, services, and navigation.
- `src/App.jsx` lays out the page sections and adds the lightweight scroll-reveal behavior.
- `src/components/` contains the reusable header, section heading, and project card.
- `src/styles/global.css` contains the colors, typography, layout, responsive rules, interaction styling, and reduced-motion support.
- `index.html` contains the page title, search description, social-sharing metadata, and favicon reference.
- `public/` contains the favicon, the profile photo, the Open Graph preview image, and `projects/` for project screenshots. `project-placeholder.svg` is a temporary image for any project without a real screenshot.

## Update your content

Everything you edit regularly is in `src/data/portfolio.js`.

1. **Contact and profile:** edit `profile` (name, intro, email, GitHub, LinkedIn, location, photo path and its alt text).
2. **Skills:** `skills` is a list of three groups. Each has an `id` (`practical`, `familiar` or `learning`, which picks the card style and icon), a `label`, a `description` and an `items` list of `{ name, note }`.
   - Only list technologies you can honestly place in a group. No percentages or progress bars are used.
   - To move a technology (for example JavaScript from "Currently learning" to "Practical skills"), cut its object from one `items` list and paste it into the other. Update its `note` to match.
3. **Positioning sentence:** `profile.positioning` is the sentence that follows your name in the hero introduction.
4. **Projects:** each entry in `projects` has a name, description, type, `stack`, `image`, `imageAlt`, `repo` and `demo`.
   - Save the screenshot in `public/projects/` (a `.webp` or `.jpg` around 1400 px wide works well) and set `image: '/projects/your-file.webp'`.
   - Write `imageAlt` as a one-sentence description of what the screenshot shows.
   - Leave `repo` or `demo` as `''` when you do not have a verified link. The button is then hidden automatically.
   - `fullImage` (optional) adds a "Full-page screenshot" link that opens a tall screenshot saved in `public/projects/`.
   - An empty `stack: []` hides the technology tags.
   - To add a card, copy an object in the `projects` array and give it a new `number`. To remove one, delete its object.
5. **Journey:** edit `journey` with real education, courses and experience.
6. **Services:** `services.available` lists what you can deliver now. `services.developing` lists areas you are still learning. Move an item between the two only when your experience supports it.
7. **Profile photo:** replace `public/profile.webp` (a square image around 900 px wide) and update `photoAlt`.
8. **Social links and contact:** the buttons read from `profile`, so changing `profile` updates the hero, contact section and footer.

## Social-sharing previews and SEO

- `index.html` holds the title, description, Open Graph tags (LinkedIn, Facebook, Telegram, WhatsApp), Twitter/X card tags and a small structured-data block.
- The preview image is `public/og-image.jpg` (1200×630). Replace it with another genuine image if you like.
- Social platforms need an absolute web address for the preview image. `vite.config.js` builds it automatically when you deploy on Vercel (it uses the `VERCEL_PROJECT_PRODUCTION_URL` that Vercel provides). If you later use a custom domain, add an environment variable named `SITE_URL` (for example `https://yourname.com`) in the Vercel project settings and redeploy.
- On your own computer these URL-based tags are left out; this is expected.
- After deploying, test the preview with the sharing debuggers of the platform you care about, for example the LinkedIn Post Inspector.

## Change the appearance

- Main colors are CSS variables at the top of `src/styles/global.css`: `--paper`, `--forest`, `--green`, and `--ink`.
- The site uses Manrope for interface and headings, and DM Mono for small technical labels. The font links are in `index.html`; the system will fall back if Google Fonts cannot load.
- Section spacing and layouts are in the same CSS file. The two responsive breakpoints are near the end (`900px` and `680px`), with a smaller-phone adjustment at `390px`.
- Reveal effects use `IntersectionObserver` in `src/App.jsx`. Their timing and visible state are styled by `.reveal` in CSS. Visitors who prefer reduced motion get visible content without the reveal movement.
- Navigation labels and anchors are in `navigation` in `src/data/portfolio.js`; keep each link's `#id` matched to a section `id` in `src/App.jsx`.
- Sections are composed in `src/App.jsx`. You can remove a section from the page by removing its component from the return near the bottom. If you add a section, give it a unique ID and a navigation entry if needed.

## Add a backend later

The current portfolio is static and does not need a server. When a future project needs live data, add a small `src/services/` folder for browser-side API calls and keep that code separate from page components. Put a public API base URL in a Vite environment variable such as `VITE_API_BASE_URL`; values with the `VITE_` prefix are included in browser code, so never put passwords, private API keys, or database credentials there. For private credentials or database access, add a server-side endpoint (for example, a Vercel Function under `api/`) and store secrets in that server environment. Add only the backend packages the new feature actually needs.

## GitHub and Vercel deployment

### Create a GitHub repository and upload the project

1. Sign in to GitHub and choose **New repository**. Give it a name such as `mubarik-portfolio`; a public repository is convenient for a portfolio. Do not initialize it with a README because this project already has one.
2. In the VS Code terminal, make sure you are in the project folder, then run:

   ```bash
   git init
   git add .
   git commit -m "Create developer portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/mubarik-portfolio.git
   git push -u origin main
   ```

3. Replace `YOUR-USERNAME` in the remote URL with your GitHub username. If Git asks you to sign in, follow the browser prompt or use GitHub's supported credential manager; a regular account password is not accepted for Git over HTTPS.

### Connect it to Vercel

1. Sign in at [Vercel](https://vercel.com/) using GitHub and choose **Add New → Project**.
2. Import the `mubarik-portfolio` repository and select **Deploy**.
3. Vercel should detect Vite. Confirm the project root is the repository root, the build command is `npm run build`, and the output directory is `dist`. No environment variables or backend services are needed.
4. After deployment succeeds, Vercel provides a `*.vercel.app` address. Open it and check the page on both a phone and a desktop-sized window.

### Publish later edits

Save your edits, then run `npm run build` locally if you want to catch build errors before publishing. Commit and push the changes:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

Vercel watches the connected GitHub branch and builds a new deployment after each push. The latest successful production deployment becomes the live site.

## Common problems

- **`npm` or `node` is not recognized:** install Node.js LTS, close and reopen VS Code, then check both version commands again.
- **`npm install` fails:** check your internet connection and Node.js version, then retry `npm install`. If a previous install was interrupted, close the dev server and retry before removing any files.
- **Port 5173 is already in use:** Vite will offer another local port in the terminal. Open the address it prints.
- **The page is blank or a change is missing:** check the terminal and browser developer console for the first error. Confirm file names and import paths match their capitalization, then save and reload.
- **A project image is missing:** put the image under `public/` and use a path beginning with `/`, such as `/projects/reading-app.webp`. Keep filenames lowercase and avoid spaces.
- **A project shows the grey placeholder image:** add a real screenshot to `public/projects/` and set `image` in `src/data/portfolio.js`.
- **A project button is missing:** that project has an empty `repo` or `demo`. Add the verified link and the button appears.
- **Git says the remote already exists:** use `git remote -v` to inspect it, then update the URL with `git remote set-url origin https://github.com/YOUR-USERNAME/mubarik-portfolio.git`.

## Accessibility and performance notes

The page uses semantic sections, a skip link, keyboard-operable links and menu button, descriptive labels, a responsive layout, locally stored decorative artwork, and reduced-motion handling. Fonts are loaded from Google Fonts with local fallbacks. The contact action uses `mailto:`; there is no fake message form or backend.
