# Source layout (MVC style)

| Folder | What goes in it |
|---|---|
| `models/` | Website content and data: page text, chat answers, programme lists. |
| `views/pages/<page>/` | One folder per page, with its components and CSS. |
| `views/components/` | Parts shared by several pages: header, footer, chat window. |
| `views/styles/` | Shared style sheets. |
| `controllers/` | Behaviour: smooth scrolling, animation setup, 3D scroll state, PDF building. |
| `assets/` | Images imported by the code. Other public files live in `/public`. |
| `App.tsx`, `main.tsx` | Routes and start-up. |

Commands: `npm run dev` to work locally, `npm run build` to create the live version.
