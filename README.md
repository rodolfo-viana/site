# rodolfoviana.com.br

This repository contains the bilingual Portuguese/English Zola site published at `rodolfoviana.com.br`. It uses [Serene](https://github.com/isunjn/serene), pinned and vendored at version 5.6.3 under `themes/serene`, with a small compatibility layer for multilingual navigation and the site's existing rich content.

## Requirements

The site targets Zola 0.22.1, which is also the minimum version required by the pinned Serene release.

- Zola 0.22.1
- No Node.js or package installation is required

Confirm the local version with:

```bash
zola --version
```

## Local preview

Zola serves the site with live reload. Run the command from the repository root and open the printed local URL.

```bash
zola serve
```

## Production build

The production build writes the complete static site to `public/`. This directory is generated and intentionally excluded from version control.

```bash
zola build
```

Expected outputs include:

- `public/index.html` and `public/en/index.html`
- Portuguese and English pages under `public/artigos/`, `public/projetos/`, `public/publicacoes/`, and `public/en/`
- Local images, fonts, videos, icons, JavaScript, and compiled theme CSS

## Content structure

Portuguese is the default language; English translations use Zola's `.en.md` naming convention. Page bundles keep their media next to each `index.md` file so Zola copies the assets to both localized output paths.

- `content/publicacoes/`: posts and notes
- `content/artigos/`: journal and conference paper metadata shared by the Portuguese and English indexes
- `content/projetos/`: project reports and associated images
- `content/curriculo*.md`: résumé pages
- `content/aulas/`: courses, one subfolder per course and one page bundle per lesson
- `static/assets/`: shared video files

New posts and projects inherit Serene's `post.html` presentation from their section. Use `[extra] math = true`, `mermaid = true`, or `d3 = true` only on pages that need those libraries.

Papers are records in `content/artigos/papers.toml`, not content pages. Each record requires `title`, `journal` or `booktitle`, `date` (ISO publication date), `year`, and `authors`, plus at least one of `doi`, `article_url` (paper page at the publisher), or `pdf_url` (official PDF endpoint); the build fails with a message naming the paper when all three are missing. `volume`, `number` (the issue), `pages`, `series`, and `publisher` are optional.

The venue field sets the paper type, and the build fails when a record has both or neither:

- `journal`: the journal name, for a journal paper. The citation is an `@article`.
- `booktitle`: the full title of the proceedings, for a conference paper. The citation is an `@inproceedings`, and the button labels mention the proceedings instead of the journal.

The page shows a paper or PDF button only when the record has that URL, so a paper can go online with just its DOI and receive the links later. The `papers.html` template sorts records newest-first and generates the BibTeX citation and citation key from the same fields, so no separate BibTeX string should be maintained. The citation includes the DOI or, when there is none, the paper's URL.

The optional `access` field shows a padlock icon before the journal or proceedings name, with the access type as its tooltip and accessible name. The icons are `static/icon/access-<value>.svg`. The build fails on any other value:

- `gold`: published in a fully open-access journal
- `diamond`: fully open-access journal that charges neither authors nor readers
- `hybrid`: open-access article in a subscription journal
- `green`: free copy in a repository, with the journal version behind a paywall
- `bronze`: free to read at the publisher, without an open license
- `closed`: available only to subscribers

## Courses

Each course is a section under `content/aulas/` rendered by `course.html`, and each lesson is a page bundle rendered by `lesson.html`. The course's `_index.md` holds the syllabus in `[[extra.modules]]`. A syllabus entry without `dir` is listed as planned.

To publish a lesson:

1. Create `content/aulas/<course>/NN-<slug>/index.md` with a `slug` that leaves out the number, so reordering lessons keeps the URLs.
2. Set `weight` to the lesson's position in the course; it orders the previous and next links.
3. Add `dir = "NN-<slug>"` to the lesson's entry in the syllabus.
4. For the English version, repeat the steps with `index.en.md` and `_index.en.md`, keeping the `slug`, the `weight` and the `dir`.

Lessons use these shortcodes:

- `result_chart(id, title, description)`: an interactive D3 figure. The page's `chart_script` names the module in `static/js/charts/` that draws it. Lesson modules build on `lesson-kit.js`, and `t(pt, en)` picks the text for the page's language.
- `lesson_video(name, title, caption)`: a muted video in the page bundle, stored as `NAME-light` and `NAME-dark` in both `.mp4` and `.webp` (poster). English renders are named `NAME-en`.
- `solution()`: a collapsible exercise solution, with the text as its body.

The videos are rendered with Manim Community from the local `animations/` folder, which is not versioned. Run `animations/render.sh` to render every scene in both languages and copy the results to the bundles, or pass `pt`, `en` or scene names (`animations/render.sh en SoftmaxSteps`) to render only those.

## Theme maintenance

Serene is vendored to make GitHub Pages builds reproducible without submodule initialization or network access. Site-specific templates live in the root `templates/` directory and override only the interfaces needed by this site.

To update the theme:

1. Review Serene's release notes for breaking changes.
2. Replace `themes/serene` with the selected tagged release, retaining its `LICENSE`.
3. Compare the upstream templates overridden in the root `templates/` directory.
4. Update the pinned version comment in `config.toml` and this README.
5. Run the verification checklist below.

## Deployment

Pushing to `main` triggers `.github/workflows/main.yml`. The workflow builds with Zola 0.22.1, checks internal links, and uploads `public/` as a GitHub Pages artifact. A dependent deployment job publishes that artifact directly to the existing site. Both jobs use Ubuntu 24.04, and the GitHub JavaScript actions use Node.js 24.

In the repository's **Settings → Pages**, the publishing source must be **GitHub Actions**. The custom domain remains `rodolfoviana.com.br`, with HTTPS enforced; `static/CNAME` is also included in the generated site. The workflow can be run manually from the Actions tab, and only `main` can deploy. Publishing no longer creates commits on `gh-pages`.

## Verification checklist

Before publishing, run a clean production build and check the generated site locally.

- [ ] `zola build` exits successfully with Zola 0.22.1
- [ ] Portuguese and English home pages render and switch languages
- [ ] Papers, posts, projects, résumé pages, and tag pages preserve their localized URLs
- [ ] Each paper's BibTeX-copy action works, as do its paper and PDF links when present
- [ ] Math, Mermaid diagrams, the D3 chart, images, and videos render
- [ ] Light/dark theme switching works
- [ ] `public/CNAME` contains `rodolfoviana.com.br`
