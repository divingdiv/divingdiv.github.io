# Div

[Personal site](https://divingdiv.github.io/) about my research and scientific software.

## Updating the site

Edit my [public GitHub profile](https://github.com/divingdiv/divingdiv/blob/main/README.md). The site fetches that public file when opened. GitHub caching can delay changes. If the request fails or scripts are disabled the site keeps its published snapshot. The build renders Markdown as sanitized HTML. Keep the existing headings for the illustrated project layout. New sections appear as ordinary Markdown. The checked in profile.md is a snapshot for local previews.

For an independent update, add a Markdown file such as notes/2027-01-01.md with a heading and text. The newest filename comes first. Run `npm run sync` and commit your notes and rebuilt docs folder to main. Only add public notes.

## Local preview

Use Node 24 or newer. Run `npm ci --ignore-scripts` and `npm run build`. Open docs/index.html. Use `npm run sync` to refresh the local snapshot from GitHub. Edit template.html and docs/style.css for the layout. Run `python3 diagrams.py` to regenerate the schematic illustrations.
