# Personal website

Static Astro site. `npm install`, then:

- `npm run dev`: local server (`npx astro dev stop` to stop it)
- `npm run build`: type-check and build to `dist/`
- `npm run placeholders`: list everything still to fill in

| To change | Edit |
| --- | --- |
| Name, role, profile links, CV | `src/data/site.ts` |
| News, experience, projects | `src/data/*.ts` |
| Bio, education | `src/pages/index.astro` |
| Papers (body = one-sentence takeaway) | `src/content/publications/*.md` |
| Headshot | add `src/assets/headshot.jpg` |
| Design tokens | top of `src/styles/global.css` |

Deploy: push to `main` on GitHub with Settings > Pages > Source set to "GitHub Actions". The workflow reads the URL and base path from the Pages settings.

The blog is switched off. To bring it back, rename `src/pages/_writing` to `src/pages/writing` and add `{ label: 'Writing', href: '/writing/', from: 'phone' }` to `nav` in `src/data/site.ts`. Posts go in `src/content/writing/` (copy `template.mdx`).
