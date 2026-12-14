# Personal CV and Portfolio

This repository contains a bilingual, printable CV and portfolio built with Astro. It is a static site: the English and Spanish pages read their content from separate JSON files, and there is no backend or database.

## Routes and content

| Route | Page | CV data | UI labels |
| --- | --- | --- | --- |
| `/` | `src/pages/index.astro` | `cv.json` | English labels in `src/i18n/cvUi.ts` |
| `/es` | `src/pages/es.astro` | `cv_spanish.json` | Spanish labels in `src/i18n/cvUi.ts` |

Both pages use the same presentation components and render the CV sections in this order: hero, about, experience, education, projects, certificates, languages, and skills. The language switch links the two routes. The command palette provides print, language-switch, and social-profile actions.

To update CV content, edit the corresponding JSON file in the language you want to change. Keep the two files' structure aligned so both routes can use the shared components. The visible page currently renders `basics`, `work`, `education`, `projects`, `certificates`, `languages`, and `skills`; `interests` and `references` are present in the data but are not rendered by the pages.

Section headings and other interface copy (including command palette labels and skill category names) live in `src/i18n/cvUi.ts`, not in the CV JSON. Add or update translations there when changing shared interface text. The skills section also groups skill names into categories and maps names to icons in `src/components/sections/Skills.astro`; update those mappings if adding a skill that needs a category or icon.

## Project structure

```text
.
├── cv.json                         # English CV content
├── cv_spanish.json                 # Spanish CV content
├── public/
│   ├── favicon.svg                 # Site favicon
│   └── ...                         # Public images and other static assets
├── src/
│   ├── pages/
│   │   ├── index.astro             # English route (/)
│   │   └── es.astro                # Spanish route (/es)
│   ├── layouts/
│   │   └── Layout.astro            # HTML document, metadata, global and print styles
│   ├── components/
│   │   ├── sections/               # CV section rendering components
│   │   ├── Section.astro           # Shared section wrapper
│   │   └── KeyboardManager.astro   # Command palette, print and profile actions
│   ├── icons/                      # SVG icon components used by sections
│   ├── i18n/
│   │   └── cvUi.ts                 # English and Spanish interface labels
│   ├── cv.d.ts                     # CV data type definitions
│   └── types.d.ts                  # Shared TypeScript types
├── astro.config.mjs                # Astro configuration and React integration
├── package.json                   # Dependencies and project scripts
└── LICENSE.txt                     # License
```

The `src/components/LogoLoop/` React component and `src/components/SkillsLogoLoop.jsx` are also in the repository, but the current `/` and `/es` pages do not import them. The active skills display is implemented in `src/components/sections/Skills.astro`.

## How the application is assembled

- Each route imports its language's JSON data and the shared section components.
- `Layout.astro` supplies the document shell, page metadata, favicon, global styles, and print rules.
- Files in `src/components/sections/` turn individual JSON fields into the visible CV sections. `Section.astro` provides their shared wrapper.
- `cvUi.ts` supplies translated labels to the pages and components. The CV content itself remains in the language-specific JSON files.
- `KeyboardManager.astro` builds the command palette from the page's profile links and translated labels. Its actions include printing the page and switching languages.
- `src/icons/` contains the icon components used by the active sections. Static files such as profile images and the favicon are served from `public/`.

When adding a section, update both route pages, create or reuse a component in `src/components/sections/`, and provide its data in both CV JSON files when applicable.

## Development

Node.js and npm or pnpm are required. Install dependencies with one package manager:

```bash
npm install
# Or: pnpm install
```

Start the local development server:

```bash
npm run dev
# Or: pnpm dev
```

Open [http://localhost:4321](http://localhost:4321). To check the project and create a production build:

```bash
npm run build
# Or: pnpm build
```

Preview the production build locally:

```bash
npm run preview
# Or: pnpm preview
```

The `build` script runs `astro check` followed by `astro build`; generated production files go to `dist/`.
