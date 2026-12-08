# Saffron & Stone — Restaurant Website

A responsive, single-page restaurant menu and information portal created for **Lab 14 (Open Ended Lab)**. The fictional restaurant concept uses a modern, professional visual style with warm colors, editorial typography, a menu filter, and a validated contact form.

> **Student project notice:** Saffron & Stone is a fictional brand. Menu items, prices, location, opening hours, and contact details are sample content. Replace them with verified information before any real-world use.

## Features

- Semantic HTML5 structure with header, navigation, main, sections, form, and footer
- Responsive layout for desktop, tablet, and mobile screens
- External stylesheet (`styles.css`), internal page-specific CSS, and one inline style demonstration
- Mobile navigation menu
- Interactive menu category filters (DOM manipulation and event handling)
- Client-side contact form validation with feedback
- AI prompt documentation in `prompts.txt`

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, media queries, custom properties)
- Vanilla JavaScript (DOM manipulation and event listeners)
- Google Fonts and remote Unsplash image URLs

## Project Structure

```text
lab14-restaurant-project/
├── index.html
├── styles.css
├── script.js
├── prompts.txt
├── README.md
└── assets/
    ├── images/
    └── fonts/
```

The `assets/images/` and `assets/fonts/` folders are included for any local assets you choose to add. The current design loads its sample photographs and Google Fonts from external URLs.

## Run Locally

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or use the VS Code Live Server extension.
4. Check the navigation, menu filters, responsive layout, and contact form.

No build tools or package installation are required.

## Publish with GitHub Pages

1. Sign in to [GitHub](https://github.com/) and create a **public** repository named `lab14-restaurant-project` (or another descriptive name).
2. Open a terminal in the project folder and run:

   ```bash
   git init
   git add .
   git commit -m "Create Lab 14 restaurant website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/lab14-restaurant-project.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME` with your GitHub username. If the repository already exists and has been cloned, copy the project files into that repository instead of running `git init`.

3. On GitHub, open the repository and go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to finish publishing. Refresh the Pages settings page to find the live URL.

### Live Demo

After deployment, the website URL will be:

`https://YOUR-USERNAME.github.io/lab14-restaurant-project/`

Replace `YOUR-USERNAME` and the repository name as needed. Add the final working URL here after GitHub Pages has published the site.

## Lab 14 Requirement Checklist

- [x] Semantic HTML5 document structure
- [x] Header and navigation menu
- [x] Three or more content sections
- [x] Contact form with validation
- [x] Footer section
- [x] External CSS stylesheet
- [x] Internal CSS in a `<style>` element
- [x] Inline CSS styling demonstration
- [x] Borders, backgrounds, margins, padding, and text formatting
- [x] JavaScript DOM manipulation
- [x] Event handling
- [x] Form validation and user feedback
- [x] AI prompt documentation
- [x] GitHub repository and Pages deployment instructions

## Important Notes

- The contact form is a front-end demonstration. It validates user input in the browser but does **not** send or store messages. A backend or form service is required for real submissions.
- External photos and fonts require an internet connection. For a fully offline submission, download permitted image assets and update the image/font references to local files.
- Test the published website on both desktop and mobile before submitting your repository and live demo links.
