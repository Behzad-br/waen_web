# SCSA Website — Complete Source Code

This is the complete code for your SCSA scroll-animation website. It includes your original content, all styles, the actual 3D models and animation, Three.js, fonts and fallback images.

## Run locally

1. Extract this ZIP.
2. Open a terminal inside the `scsa-website` folder.
3. Run one of these commands:

   Windows: `py -m http.server 8000`
   macOS / Linux: `python3 -m http.server 8000`

4. Open http://localhost:8000 in your browser.

Alternatively, open the folder in VS Code and use the Live Server extension on `index.html`.

Use a local HTTP server. Double-clicking `index.html` can block JavaScript modules in the browser.
No npm installation, API key, login or build step is needed.

## Edit the website

- `index.html` — page markup and visible content.
- `education-story.mjs` — original SCSA headings and paragraphs.
- `education.css` and `styles.css` — layout, typography, colours and mobile styles.
- `cinematic-state.mjs` — world positions and camera paths.
- `cinematic-objects.js` — actual 3D books, pages, building, students and graduation objects.
- `education-scene.js` — renderer, lighting, environment and animation rendering.
- `education-controller.js` — scroll progress, chapter navigation and reduced motion.
- `app.js` — mobile menu, motion control and reading progress.
- `assets/` and `fonts.css` — local library, fonts, images and licence files.

The page contains only the supplied SCSA content, apart from interface controls. Keep the HTML and `education-story.mjs` text in sync when editing content.

## Hosting

Upload the contents of this folder to any static website host. The entry point is `index.html`. HTTPS is recommended for a public website. A current browser with WebGL supports the full animation; reduced-motion and static reading modes are included.

## Licences

Three.js is MIT licensed. DM Sans and Playfair Display use the SIL Open Font License. Their licence notices are included in `assets/licenses/`. Education models and procedural textures were created for this project. The illustrative fallback PNGs were AI-generated for this project.

No hosting account settings, Git history, credentials or private temporary files are included.


Theme: `theme.css` applies the white, lavender and purple palette. 3D materials and lighting use matching colours in `cinematic-objects.js` and `education-scene.js`. Layout and animation controls are unchanged.
