# Obsidian Silver — ClearVision Edition

A BetterDiscord theme built on ClearVision V7 and customized with an Obsidian black / polished silver palette.

## Repository layout

- `Obsidian_Silver.theme.css` — small BetterDiscord loader. It imports the compiled production CSS from GitHub Pages.
- `dist/obsidian-silver.css` — compiled production stylesheet. The browser loads this one file; the ClearVision imports are kept at the top of the compiled file.
- `src/` — editable source modules, kept in cascade order.
- `build.py` / `build.bat` — rebuild `dist/obsidian-silver.css` after source changes.

## Source modules

- `src/00-clearvision-imports-and-settings.css` — ClearVision imports, theme variables, wallpaper, home icon and watermark URL.
- `src/01-background-and-foundation.css` — app surfaces, silver buttons, voice/profile surfaces and layout foundation.
- `src/02-dm-glass-and-component-motion.css` — DM transparency, component interactions and signature animations.
- `src/03-mentions-badges-and-dm-contrast.css` — mention chips, server notification counters and selected-DM contrast.
- `src/04-performance-refinements.css` — blur layering and animation/performance refinements.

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

## Editing and publishing

1. Edit one or more files in `src/`.
2. On Windows, double-click `build.bat` (Python 3 must be installed), or run `py -3 build.py` in this folder.
3. The script concatenates modules in order into `dist/obsidian-silver.css`. ClearVision imports stay first in the compiled CSS.
4. Commit the updated `dist/obsidian-silver.css` to GitHub. GitHub Pages will serve the new version at the same URL.
5. Reload Discord with `Ctrl + R`. The theme loader uses a version query to help refresh cached CSS after releases.

## Performance notes

- The source is modular for maintainability; modular files alone do not make Discord faster.
- The production build is concatenated into one CSS file to avoid a chain of module imports at runtime.
- Runtime cost is controlled separately: large background panes avoid stacked backdrop blurs, wallpaper uses scroll attachment instead of fixed attachment, and perpetual animations are limited in favor of one-shot interaction feedback.
- The theme keeps its main visual identity (silver palette, wallpaper, watermark, hover motion and modal entrance animations), but uses fewer continuously repainting effects.

## Important

- The repository is public so GitHub Pages can serve the CSS. Do not upload private data, tokens, passwords or other secrets.
- The base ClearVision stylesheets are loaded from the official ClearVision V7 GitHub Pages host.

## Version 1.3.1 — High-brightness silver glitter
- Fixes the sparkle layer's hidden-state declaration so the hover animation can actually control opacity.
- Makes eight fixed silver highlights brighter, with larger crisp white cores and a stronger silver surface tint.
- Uses one hover-only opacity animation (1.65s); no moving streaks, animated blur, filters or animated shadows.
- The sparkle layer stays hidden when not hovered and stops immediately when the pointer leaves.
- Keeps GIF, emoji and sticker picker controls excluded.
