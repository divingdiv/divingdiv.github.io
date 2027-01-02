# Div

[Personal site](https://divingdiv.github.io/) about my research and scientific software.

## Updating the site

Edit my [public GitHub profile](https://github.com/divingdiv/divingdiv/blob/main/README.md). The site fetches that public file when opened. GitHub caching can delay changes. If the request fails or scripts are disabled the site keeps its published snapshot. The build renders Markdown as sanitized HTML. Keep the existing headings for the illustrated project layout. New sections appear as ordinary Markdown. The checked in profile.md is a snapshot for local previews.

For an independent update, add a Markdown file such as notes/2027-01-01.md with a heading and text. The newest filename comes first. Run `npm run sync` and commit your notes and rebuilt docs folder to main. Only add public notes.

## Experience

Edit the milestones in `timeline.mjs` in chronological order and run `npm run build`. Use the month of the work, talk or publication to place each point. A negative `stem` places the label above the curve and a positive one places it below. The length is in pixels. Set `art` to the name of an SVG in `docs/art` without its extension.

The figure is a schematic inspired by [David Bloomin’s timeline](https://daveey.github.io/). The reward trace is illustrative. The dates represent actual milestones. Hover or focus a point to preview a note. Click or tap to keep it open and press Escape or tap again to close it. On small screens the notes appear below the curve. Native disclosures work without JavaScript.

## Local preview

Use Node 24 or newer. Run `npm ci --ignore-scripts` and `npm run build`. Open docs/index.html. Use `npm run sync` to refresh the local snapshot from GitHub. Edit template.html and docs/style.css for the layout. Run `python3 diagrams.py` to regenerate the schematic illustrations.
