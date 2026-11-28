# Obsidian Silver — ClearVision Edition

A BetterDiscord theme built on ClearVision V7 and customized with an Obsidian black / polished silver palette.

## Repository layout

- `Obsidian_Silver.theme.css` — small BetterDiscord loader. It imports the production entrypoint from GitHub Pages.
- `dist/obsidian-silver.css` — GitHub Pages entrypoint. It imports the source modules in their cascade order. Running `build.py` replaces it with a concatenated production CSS file.
- `src/00-clearvision-imports-and-settings.css` — ClearVision imports, theme variables, wallpaper, home icon and watermark URL.
- `src/01-background-and-foundation.css` — app surfaces, silver buttons, voice/profile surfaces and layout foundation.
- `src/02-dm-glass-and-component-motion.css` — DM transparency, component interactions and signature animations.
- `src/03-mentions-badges-and-dm-contrast.css` — mention chips, server notification counters and selected-DM contrast.
- `src/04-performance-refinements.css` — blur layering and animation/performance refinements.
- `build.py` / `build.bat` — optional local build tools.

## GitHub Pages

Repository: https://github.com/Koshiogen/obsidian-silver  
Site: https://koshiogen.github.io/obsidian-silver/  
Production CSS: https://koshiogen.github.io/obsidian-silver/dist/obsidian-silver.css

GitHub Pages should be configured as **Deploy from a branch**, branch `main`, folder `/(root)`.

## Install

1. Download `Obsidian_Silver.theme.css`.
2. Put it in BetterDiscord's Themes folder.
3. In Discord, disable older Obsidian Silver and ClearVision theme files, then enable this loader.
4. Reload Discord with `Ctrl + R`.

## Editing

Edit the appropriate module in `src/`. The live Pages entrypoint imports modules directly, so committed changes are picked up by Pages after deployment. To produce one concatenated stylesheet locally, run `build.bat` or `py -3 build.py`, then commit the generated `dist/obsidian-silver.css`.

## Notes

- The repository is public so GitHub Pages can serve the CSS. Do not upload private data, tokens, passwords or other secrets.
- Modular files make the theme easier to maintain; they do not automatically improve Discord performance. Performance comes from reducing expensive rendering work such as repeated backdrop filters, animated filters/shadows and repaint-heavy effects.
- The base ClearVision stylesheets are loaded from the official ClearVision V7 GitHub Pages host.
