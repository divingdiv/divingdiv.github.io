# Divyansh Goyal

[Personal research site](https://divingdiv.github.io/) with a learning curve, recent work and a research archive. The site is static. GitHub Pages serves the contents of `docs/`.

## Update the resume and portrait

Use [Upload files on GitHub](https://github.com/divingdiv/divingdiv.github.io/upload/main/docs) with repository write access. Name the public PDF `resume.pdf` and commit it to `main`. Both the header and the About section use [the same address](https://divingdiv.github.io/resume.pdf). Review the contact information before publishing. Visitors can view and download the file.

The portrait is `docs/art/divyansh.webp`. Use a square WebP to replace it. The current image comes from the [JuliaCon Paris speaker profile](https://pretalx.com/juliacon-local-paris-2025/speaker/KBBDXE/).

## Add a paper

Open [research.json](research.json) and copy the existing paper object in `entries`. Give the new record a unique `id`, set `type` to `paper`, and fill in the official title, publication date, author list, venue and canonical URL. Keep the same id if the paper is revised so links stay valid. Only keep the optional fields that apply.

* Dates use `YYYY-MM-DD` or `YYYY-MM`. The newest date appears first.
* `short` is a shorter title for the overview. `summary` is the text behind the Summary link.
* `pdf`, `code`, `source`, `slides`, `video` and `project` are optional HTTPS links.
* Use a bare DOI in `doi`. Copy the publisher's `bibKey`, `publisher`, `volume`, `number` and `pages` if available. The citation defaults to an article. Check the resulting BibTeX against the publisher before releasing it.

The build creates the publication, resource links and citation. The two latest papers appear in Papers and all records feed Recent checkpoints. No edits to the page template are needed.

## Other updates

* Add a `talk`, `poster`, `writing` or `update` record to the same list. Give each one an id, date, title and URL. A short update links directly to its URL. The other entries have a stable link at `#entry-ID`.
* For a note hosted here, put a Markdown file in `notes/`, for example `2027-01-02-reading.md`. Begin with a heading. It appears in Writing and Recent checkpoints.
* Edit `policy` in [research.json](research.json) for active roles and research interests.
* Edit [my profile README](https://github.com/divingdiv/divingdiv/blob/main/README.md) for the bio, research questions and illustrated software list. The site reads it at page load and falls back to the last built snapshot. Run `npm run sync` to refresh that snapshot. Keep the existing section headings for the illustrated layout.

## Preview and publish

With Node 24 or newer, run `npm ci --ignore-scripts` once. Run `npm test` and `npm run build` after editing the content. Open `docs/index.html` for a local preview. Commit the source changes and generated files in `docs/` together. Pushing them to the Pages branch, `main`, publishes the changes. Only include material intended for public release.

## Timeline and design

The curve is an illustration inspired by [David Bloomin](https://daveey.github.io/). The research archive draws on [Heejeong Nam](https://hazel-heejeong-nam.github.io/) and [Arth Singh](https://www.arthsingh.com/). IBM Plex Sans and Mono are bundled under the [SIL Open Font License](docs/fonts/OFL.txt).

The chart is curated separately so that adding a paper does not crowd the labels. Edit the milestones in [timeline.mjs](timeline.mjs) in chronological order. The month determines the horizontal position. A negative `stem` places the label above the curve and a positive one places it below. The length is in pixels. Set `art` to the name of an SVG in `docs/art/` without its extension. Check desktop and mobile label spacing after adding points.

The template is in `template.html`. The archive renderer is in `research.mjs`. The styles and interactions live in `docs/style.css`, `docs/experience.css` and `docs/experience.js`. Run `python3 diagrams.py` to regenerate the original neuron and scientific software illustrations.
