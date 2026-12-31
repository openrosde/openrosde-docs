<h1 align="center">openrosde.org</h1>

<p align="center">
  Source of the <a href="https://openrosde.org/">OpenRoSDE website and documentation</a>.
</p>

<p align="center">
  <a href="https://github.com/openrosde/openrosde-docs/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/openrosde/openrosde-docs/deploy.yml?branch=main&label=deploy" alt="Deploy to GitHub Pages"></a>
  <a href="https://docusaurus.io/"><img src="https://img.shields.io/badge/Docusaurus-3.10.1-3ECC5F?logo=docusaurus&logoColor=white" alt="Docusaurus 3.10.1"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-%E2%89%A520-5FA04E?logo=nodedotjs&logoColor=white" alt="Node.js 20 or later"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-2E5C8A" alt="License: Apache-2.0"></a>
  <a href="https://openrosde.org/"><img src="https://img.shields.io/badge/website-openrosde.org-5E5FC2" alt="Website: openrosde.org"></a>
</p>

---

The site is built with [Docusaurus](https://docusaurus.io/) and deployed to GitHub Pages on every push to `main`.
OpenRoSDE itself lives in [https://github.com/openrosde/openrosde](https://github.com/openrosde/openrosde), and its platforms and devices in the other repositories of [https://github.com/openrosde](https://github.com/openrosde).

## 💻 Develop Locally

Requires [Node.js](https://nodejs.org/) 20 or later.

```bash
npm ci
npm start          # development server with live reload on http://localhost:3000
npm run build      # production build into build/, fails on broken links and anchors
npm run serve      # serve the production build locally
npm run typecheck  # type-check the configuration and the pages
npm run copy-guides  # copy the guides of the core from ../openrosde into docs/
npm run copy-silhouettes  # copy the silhouettes of the robots from ../.github into static/img/robots/
npm run render-videos  # render the animations of the front page from video/ into static/video/
npm run render-videos -- screenshots  # render the pictures of a session for the guides of the core into ../openrosde/docs/images/
```

## 📁 Structure

| Path                                | Contents                                                                                       |
| ----------------------------------- | ---------------------------------------------------------------------------------------------- |
| `src/pages/index.tsx`               | Homepage                                                                                       |
| `src/css/sibling.css`               | Fonts, header, footer, hero, cards, and status pills, shared word for word with `openrois.org` |
| `src/theme/Footer/Layout/index.tsx` | Layout of the footer, shared word for word with `openrois.org`                                 |
| `src/css/custom.css`                | Palette of OpenRoSDE, taken from its logo                                                      |
| `docs/`                             | Documentation, organized as Getting Started, Guides, Reference, and Project                    |
| `sidebars.ts`                       | Documentation navigation                                                                       |
| `scripts/copy-core-guides.mjs`      | Copy of the guides, tables, and diagram of the core into `docs/`, run by `npm run copy-guides` |
| `scripts/record-session.py`         | Recording of a real session of the core into `video/session.json`, which the animation replays |
| `static/img/`                       | Logo, the logo of OpenRoIS for the links to it, favicons, and social card                      |
| `static/img/robots/`                | Silhouettes of the robots and devices, copied by `npm run copy-silhouettes`                    |
| `static/img/guides/`                | Pictures of the guides, copied from the core by `npm run copy-guides`                          |
| `video/`                            | Source of the animations of the front page, drawn from the silhouettes and from the recording  |
| `static/video/`                     | Animations and their posters, rendered by `npm run render-videos`                              |
| `static/CNAME`                      | Custom domain of GitHub Pages                                                                  |
| `docusaurus.config.ts`              | Site configuration                                                                             |
| `.github/workflows/`                | `deploy.yml` builds and deploys `main`, and `test-deploy.yml` builds every pull request        |

## 🚀 Deployment

The workflow `deploy.yml` builds the site on every push to `main` and deploys it with GitHub Pages to the custom domain `openrosde.org`, which `static/CNAME` names.
The workflow `test-deploy.yml` builds the site on every pull request into `dev` or `main`, so a broken link fails the pull request rather than the deployment.
Both workflows pin every action to the full commit SHA of a release, with its version in a comment, and grant each job only the permissions it needs.
The settings of the repository must select GitHub Actions as the source of GitHub Pages, and `openrosde.org` as its custom domain.

## ✍️ Writing Guidelines

- Keep each page faithful to the document of the core it comes from, as the [Directory Structure](docs/reference/directory-structure.md) page lists, and change the document of the core first, so that the site and the core never contradict each other.
- Copy the guides with `npm run copy-guides` from a checkout of the core on the version to publish, and never edit a copied page by hand, apart from its front matter.
- Check the pages that describe the core in words of their own after a copy, such as the [Introduction](docs/intro.md), the [Quick Start](docs/getting-started/quick-start.md), [Platforms & Devices](docs/platforms.md), and the homepage.
- Mark anything not yet implemented as in progress or planned, and never describe a feature the core does not have.
- Write one sentence per line, so that every change reads as a clean diff.
- Use "OpenRoSDE" for the project and "Apache-2.0" for the license.
- Put code identifiers, such as file names, commands, and variables, in backticks.
- Avoid em dashes, en dashes, and semicolons in prose.
- Use Docusaurus admonitions such as `:::note` in `docs/`, since a GitHub alert such as `> [!NOTE]` shows as a plain quote on the site.
- Keep `static/img/logo.svg` a copy of `profile/assets/openrosde-logo.svg` of [https://github.com/openrosde/.github](https://github.com/openrosde/.github), which holds the source of the logo.
- Copy the silhouettes of the robots and devices with `npm run copy-silhouettes` from a checkout of the same repository, which holds their source and says how to draw a new one.
- Render the animations again with `npm run render-videos` after a change of a silhouette, a command, a layout, or the dashboard that they show, since they must match the core as much as the text does.
- Record the session again with `python3 scripts/record-session.py <core> <project>`, on a machine that runs a simulation, after a change of the dashboard, then render its animation and the screenshots of the guides.
- Keep `static/img/openrois-logo.svg` a copy of `static/img/logo.svg` of [https://github.com/openrois/openrois-docs](https://github.com/openrois/openrois-docs).
- Change `src/css/sibling.css` and `src/theme/Footer/Layout/index.tsx` in the same way in [https://github.com/openrois/openrois-docs](https://github.com/openrois/openrois-docs), which shares them word for word.

## 🤝 Contributing

Open pull requests into `dev`, and follow [`AGENTS.md`](AGENTS.md) and the contributing guide of the organization, [https://github.com/openrosde/.github/blob/main/CONTRIBUTING.md](https://github.com/openrosde/.github/blob/main/CONTRIBUTING.md).

## ⚖️ License

Content and code in this repository are licensed under the [Apache License 2.0](LICENSE).
Copyright 2019 Coarobo GK.
