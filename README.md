# pro-white-noise

Current state: this repo is now aligned to the final Google Stitch mobile design Ray selected as the implementation baseline.

## What this currently is

A static landing page implementation of the selected "Finding Calm" design for a baby white-noise website.

## Current structure

- `index.html` — the exact selected Stitch-based design implementation
- `styles.css` — legacy stylesheet from the previous prototype, currently no longer used by `index.html`
- `reviews/design-01-editorial-serenity.html` — older design review artifact
- `main.py` / `pyproject.toml` — leftover scaffolding from the earlier prototype stage

## Notes

The current page relies on:
- Tailwind via CDN
- Google Fonts
- externally hosted image assets referenced directly in the HTML

## Next likely cleanup step

If desired, the next pass should remove obsolete prototype files and restructure this into a cleaner production repo with separated assets, real content, and interactive behavior.
