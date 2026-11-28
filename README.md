# Obsidian Silver — ClearVision Edition (GitHub package)

This package separates the editable CSS source into modules and publishes one compiled CSS file for BetterDiscord. The shipped `.theme.css` imports **one** production CSS file from GitHub Pages.

## Files

- `Obsidian_Silver.theme.css` — BetterDiscord loader file. Replace `YOUR_GITHUB_USERNAME` in its URL before installing.
- `dist/obsidian-silver.css` — compiled stylesheet served by GitHub Pages. BetterDiscord downloads this single file.
- `src/` — editable source modules, kept in cascade order.
- `build.py` / `build.bat` — rebuild `dist/obsidian-silver.css` after editing source modules.

## Publish to GitHub Pages

1. Sign in at https://github.com/ and create a **Public** repository named `obsidian-silver`.
2. Upload the contents of this folder to the repository root. The root should contain `Obsidian_Silver.theme.css`, `build.py`, `build.bat`, `src/`, and `dist/`.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then save.
6. Wait for GitHub Pages to finish publishing. Your site URL will be:
   `https://YOUR_GITHUB_USERNAME.github.io/obsidian-silver/`
7. Test this exact CSS URL in a browser:
   `https://YOUR_GITHUB_USERNAME.github.io/obsidian-silver/dist/obsidian-silver.css`
   It should display CSS text, not a 404 page or an HTML error page.
8. Open `Obsidian_Silver.theme.css`, replace both occurrences of `YOUR_GITHUB_USERNAME` with your actual GitHub username, save, and put that one `.theme.css` file into BetterDiscord's Themes folder.
9. In Discord, disable older Obsidian Silver versions and enable this one.

## Editing later

1. Edit one or more files in `src/`.
2. On Windows, double-click `build.bat` (Python 3 must be installed), or run `py -3 build.py` in this folder.
3. The script rebuilds `dist/obsidian-silver.css`.
4. Upload/commit the updated `dist/obsidian-silver.css` to GitHub. GitHub Pages will serve the new version at the same URL.
5. Reload Discord with `Ctrl + R`.

You can edit files directly in GitHub's web interface too, but remember to rebuild `dist/obsidian-silver.css` after changing anything under `src/`.

## Important notes

- The repository needs to be public for the simplest free GitHub Pages setup. This theme's CSS and image URLs will therefore be publicly readable. Do not upload passwords, tokens, private files, or personal data.
- The CSS is split into modules for maintenance, but the browser still receives one compiled CSS file. Splitting the source alone does **not** make Discord faster.
- Performance improvements require changing expensive CSS rules (for example repeated `backdrop-filter`, animated shadows/filters, or infinite repaint-heavy animations). Those changes should be measured and tested separately so visual features are not silently removed.
- The production CSS retains the ClearVision remote imports at its top, so the ClearVision V7 stylesheets are also loaded.
