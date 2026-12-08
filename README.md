# Luis Alfonso A. Gonzalez — Portfolio

A responsive personal portfolio built with plain HTML, CSS, and vanilla JavaScript. It highlights three projects, current skills, university milestones, and direct email contact.

## Live site

Replace this placeholder after publishing: `[YOUR_GITHUB_PAGES_URL]`

## Features

- Hero with a typing name effect, personal portrait, and direct email contact
- Three project cards for the Coffee Management System, Spoonful, and DICT Cybercage
- Skills grouped into languages, web fundamentals, and frameworks/tools
- Click-to-expand skill cards with locally stored Devicon logos
- About section with university and capstone milestones
- Sticky navigation with active-section highlighting and an accessible mobile menu
- Light and dark pink-accented themes
- Animated orbiting language logos and subtle side lighting, disabled for reduced-motion preferences
- Responsive layouts for mobile, tablet, and desktop
- Accessible labels, keyboard focus states, skip link, and semantic page structure
- Resume status message while the resume is being prepared

## Tech used

- HTML5
- CSS3 (custom properties, responsive media queries, and reduced-motion support)
- Vanilla JavaScript
- Project skills shown: Java, Python, HTML, CSS, JavaScript, React, Tailwind CSS, and FastAPI

There is no build step, package manager, or API key. Skill logo SVGs are included locally from [Devicon](https://github.com/devicons/devicon).

## Folder structure

```text
.
├── assets/
│   ├── favicon.svg
│   ├── luis-alfonso-gonzalez.png
│   └── skills/
│       └── (local technology logo SVGs)
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── .gitignore
├── finalprojITEC80.html
├── index.html (redirects to finalprojITEC80.html)
└── README.md
```

## Run locally

Open `finalprojITEC80.html` in a browser. The root `index.html` redirects to it. Alternatively, run a simple local server from the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` or `http://localhost:8000/finalprojITEC80.html`.

## Deploy on GitHub Pages

1. Create a public GitHub repository and add these project files.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your default branch and the root (`/`) folder, then save.
5. After GitHub Pages publishes the site, replace `[YOUR_GITHUB_PAGES_URL]` above with the live URL.

## AI usage

AI used for layout scaffolding only; project details and personal information should be reviewed for accuracy before submission.

## Personalization checklist

- [ ] Remove the resume ignore rule and add a real resume PDF when it is ready
- [ ] Add accurate tech stacks and demo/source URLs for the Coffee Management System and Spoonful
- [ ] Add live demo/source URLs for DICT Cybercage when available
- [ ] Confirm that the GitHub profile link is yours
- [ ] Add a LinkedIn profile URL if you have one
- [ ] `[YOUR_GITHUB_PAGES_URL]` after publishing
