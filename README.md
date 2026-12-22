# Anjali Gupta — Developer Portfolio

A responsive React and Vite portfolio featuring project experience, education, technical learning, and career goals.

## Run locally

Use Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Customize

Edit `src/profile.js` to update education, skills, projects, and links.

- Add your LinkedIn URL and email to the `profile` object.
- Add a resume URL or a path to a file in `public/` to enable the download button.
- Add repository URLs to project entries when available.
- Update the text in `src/main.jsx` as your introduction or career goals change.
- Edit `src/styles.css` to adjust the theme and responsive layout.

Empty contact fields appear as placeholders. No resume button is shown until a resume is provided.

## Structure

```text
src/
  main.jsx       Page sections and navigation
  profile.js     Portfolio content and links
  Icons.jsx      Reusable icons
  OrbitArt.jsx   Animated SVG artwork
  styles.css     Theme and responsive styles
```

