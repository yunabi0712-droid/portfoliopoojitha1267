# Dasari Sai Poojitha — Personal Developer Portfolio

A fast, responsive, zero-dependency static personal portfolio website built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript**, designed for public deployment on **GitHub Pages**.

## Profile Overview

- **Name:** Dasari Sai Poojitha
- **Role:** Python Developer | Software Developer | AI/ML Enthusiast
- **Education:** B.Tech Computer Science and Engineering — Bharath Institute of Higher Education and Research (2023–2027, CGPA: 8.9/10)
- **Location:** Chennai, India
- **Email:** [saipoojitha0725@gmail.com](mailto:saipoojitha0725@gmail.com)

## Key Features

- **Dark-First Developer Aesthetic:** Deep black (`#05070d`) and charcoal (`#0b0f19`) surfaces with electric blue and purple accents, Google Fonts (`Inter`, `Space Grotesk`, `JetBrains Mono`), and a persistent Dark/Light theme toggle.
- **Hero Portrait Stage:** Circular glowing portrait frame configured for `assets/images/profile.jpg` (`object-fit: cover; object-position: center 20%`) surrounded by non-overlapping Python, Java, AI/ML, and code badges.
- **Adaptive Sticky Navigation:** `SP` monogram brand, single-tree navigation (`Home`, `About`, `Skills`, `Projects`, `Education`, `Certificates`, `Contact`) that automatically switches between inline links and a native `popover="auto"` mobile menu, plus scrollspy active section tracking and a `Download CV` button.
- **Interactive Showcase & Forms:** Filterable Featured Projects (`Carbon Emission Prediction Using AI & ML`, `AI-Based Resume Screening System`, `Personal Expense Tracker`) with native `<dialog>` overviews, Intersection Observer scroll reveal animations respecting `prefers-reduced-motion`, typing role reveal, and accessible contact validation (`:user-invalid` + ARIA sync) with a transparent `mailto:` / Formspree flow.

## Project Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── icons/
    │   └── favicon.svg
    ├── images/
    │   ├── profile.jpg          # Add your real profile photograph here
    │   ├── project-carbon.png
    │   ├── project-carbon.webp
    │   ├── project-resume.png
    │   ├── project-resume.webp
    │   ├── project-expense.png
    │   ├── project-expense.webp
    │   └── og-preview.png
    └── resume.pdf
```

All asset references use relative paths so the site works cleanly both at root domains and under GitHub Pages project subpaths.

## Before Deploying

1. **Add Your Real Profile Photograph:** Save your portrait photo as `assets/images/profile.jpg`. The hero frame automatically displays it once the file is present.
2. **Update Social & Repository Links:** Replace the editable placeholder URLs (`https://github.com/your-github-username` and `https://www.linkedin.com/in/your-linkedin-profile`) in `index.html` and `PROJECT_DETAILS` inside `script.js`.
3. **Optional Formspree Integration:** By default, the contact form validates input and opens the visitor's email client to `saipoojitha0725@gmail.com`. To submit directly in the browser, paste your Formspree endpoint URL into `PORTFOLIO_CONFIG.formspreeEndpoint` in `script.js`.

## Run Locally

```bash
cd portfolio
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy Publicly on GitHub Pages

1. Create a public GitHub repository (for example, `portfolio` or `<your-username>.github.io`).
2. Commit and push the contents of `portfolio/` to the `main` branch:
   ```bash
   cd portfolio
   git init
   git branch -M main
   git add .
   git commit -m "Deploy Dasari Sai Poojitha portfolio"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. After 1–2 minutes, GitHub Pages will publish the site at `https://<your-username>.github.io/<your-repo>/` (or `https://<your-username>.github.io/` if named `<your-username>.github.io`).
