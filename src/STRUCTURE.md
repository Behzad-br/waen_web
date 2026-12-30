# Source layout (MVC style)

| Folder | What goes in it |
|---|---|
| `models/` | Website content and data: page text (`content.ts`, `curriculumContent.ts`, `opportunitiesScrollData.ts`, `aboutData.js`, `forSchoolsConfig.ts`), chat answers. |
| `views/pages/<page>/` | One folder per page, with its components and CSS. A section used by only one page lives in that page's folder (e.g. `home/WAENSection.tsx`). |
| `views/components/` | Parts shared by several pages: header and navigation (`Systems.tsx`), tab bars, footer, chat window. |
| `views/styles/` | Shared style sheets (`global.css`, `royal.css`, `world.css`). |
| `controllers/` | Behaviour: page loading and prefetching (`pageLoaders.ts`), pausing off-screen animations (`animationGate.ts`), smooth scrolling, GSAP setup, 3D scroll state, PDF building, emailing meeting requests through FormSubmit (`meetingRequest.ts`). |
| `assets/` | Images imported by the code. Other public files live in `/public`. |
| `App.tsx`, `main.tsx` | Routes and start-up. |

## Speed rules

- Each page is its own chunk (`controllers/pageLoaders.ts`). Nav links prefetch the next page on hover or touch.
- three.js loads only on pages with 3D. On the home page the 3D section is lazy-loaded below the hero.
- Looping CSS animations pause while their section is off screen (`[data-offscreen]`, set by `animationGate.ts`).
- Animate `transform` and `opacity` only. Animating `left`, `top`, `box-shadow` or `background-position`, or anything under a `backdrop-filter`, repaints on every frame.

Commands: `npm run dev` to work locally, `npm run build` to create the live version, `npm run lint` to check the code, `npm test` to run the browser smoke tests on the build (desktop, tablet and phone; run `npm run test:install` once first to download the test browser).
