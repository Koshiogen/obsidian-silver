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

1. Download `Obsidian_Silver.theme.css` and put it in BetterDiscord's Themes folder.
2. In Discord, disable older Obsidian Silver and ClearVision theme files, then enable this loader.
3. Reload Discord with `Ctrl + R`.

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

## Version 1.3.2 — Four-point star twinkle
- Replaces round sparkle spots with three slim four-point silver-white stars.
- Keeps the stars fixed in place while a simple two-second opacity animation makes them blink softly.
- Removes the broad hover glow that made buttons look like lamps.
- The stars appear only while hovered; GIF, emoji and sticker picker controls remain excluded.


## Version 1.4.5 — Extra-fine server rim
- The selected server's outer 48x48 SVG has a extra-fine 0.5px silver / obsidian rim that keeps rotating.
- Hover applies one entrance animation to the outer SVG, so the nested 40x40 icon moves with it as a single unit.
- The server animation uses CSS only; no companion BetterDiscord plugin is required.

## Version 1.4.6 — Message action micro-motion
- Gives each reaction and action in the message hover bar its own icon animation.
- Adds a staggered entrance and distinct icon motion to the message More (…) menu.
- Limits the effects to message-action labels and IDs; unrelated emoji, GIF and sticker pickers remain native.

## Version 1.4.7 — User avatar hover motion
- Adds a restrained hover animation to clickable user avatar images: a small scale / tilt motion and a fine silver halo.
- Targets Discord avatar images carrying both the `avatar_` and `clickable_` class fragments.
- Server icons, status indicators, emoji and sticker art are not targeted; reduced-motion preferences are respected.

## Version 1.4.8 — Two-phase user avatar motion
- Replaces the old hover keyframe with two state-driven transitions: a short mouse-enter lift and a slower mouse-leave return.
- Removes repeated keyframe playback to prevent avatar hover jitter.
- Reduces the transform to a 5.5% scale and 1.5-degree tilt so the pointer stays within a stable hover target.

## Version 1.4.9 — Fixed-position avatar hover
- Removes all avatar transforms and positioning changes from the previous hover treatment.
- Mouse enter brightens the avatar and reveals a silver halo; mouse leave fades those effects out.
- The avatar's original size, position, layout and pointer hitbox are unchanged.

## Version 1.4.10 — Stable member avatar alignment
- Removes the horizontal hover translation from member-list row layouts so nested user avatars remain in their original position.
- Keeps the existing silver avatar hover glow; unrelated sidebar channel hover motion is unchanged.

## Version 1.4.11 — Anchored user avatar hover
- Removes horizontal hover translations from private-channel, selected-DM and sidebar rows.
- Adds a `:has(img.avatar_* + clickable_*)` guard for common avatar-containing row types so those parents remain anchored.
- Avatar hover is image-only brightness / silver glow; image geometry is explicitly left unchanged.

## Version 1.4.12 — Visible, position-locked avatar hover
- Replaces the barely visible avatar glow with a crisp silver outline and a clearer multi-layer halo.
- Mouse enter uses a faster transition; mouse leave fades the rim and glow more slowly.
- Keeps the avatar image and any containing member / DM / sidebar row anchored: no transform, scale, rotation, translation, sizing or position changes.
- Uses state transitions only; no repeating keyframes or continuous hover animation. Reduced-motion preferences remain supported.

## Version 1.4.13 — Silver flare avatar hover
- Adds a one-shot 760ms silver flare on mouse enter: the halo blooms outward, flashes softly, then settles into the existing silver glow.
- Mouse leave fades the outline and halo; hovering does not trigger a continuous or repeating animation.
- Only paint properties are animated (filter and outline offset). Avatar and containing rows retain their original layout coordinates and dimensions.
- Reduced-motion preferences disable the flare and keep a static silver hover indication.

## Version 1.4.14 — Working silver flare animation
- Fixes the 1.4.13 cascade bug: CSS keyframe declarations no longer contain invalid `!important` declarations, and the base avatar filter / outline offset are no longer locked with `!important`.
- The 760ms mouse-enter flare now animates the filter and outline offset, then holds a silver halo until pointer exit.
- Mouse leave transitions back to the native appearance. No avatar or parent-row geometry transforms are introduced.
- Reduced-motion preferences continue to disable the flare.

## Version 1.4.15 — DM header toolbar micro-motion
- Adds distinct one-shot hover motion to Start Voice Call, Start Video Call, Pinned Messages, Add to DM and Show User Profile.
- Search and Clear icons receive their own icon-only hover motion; the search surface gains a restrained silver focus glow.
- Toolbar button containers and the search editor do not translate or scale; animation is limited to inner SVGs and paint properties.
- Keyboard focus has silver feedback, pinned-message expanded state remains visibly selected, and reduced-motion preferences disable motion.

## Version 1.4.16 — Aria-anchored DM toolbar motion
- Replaces brittle hashed-class toolbar selectors with Discord's provided accessible `aria-label` targets for voice, video, pinned messages, add-to-DM and user profile.
- Adds clearer silver hover plates and icon-only one-shot motion; search / clear controls are targeted independently through their nested SVGs.
- Toolbar button hit targets and search editor stay in place; only inner SVGs and surface paint respond.
- Reduced-motion preferences remain respected.

## Version 1.4.17 — Member list micro-interactions
- Adds individual hover treatment to normal member rows: anchored silver row surface, avatar-only halo flare, username clarity and a brief status-marker glint.
- Activity cards receive their own glass highlight, thumbnail illumination and title emphasis.
- Group headings gain a restrained silver hover highlight; keyboard focus receives an anchored outline.
- No member row, avatar, thumbnail or list layout is translated, scaled or rotated. No entrance animation is applied to virtualized list rows.
- Reduced-motion preferences disable motion while preserving static hover feedback.

## Version 1.4.18 — Light surface contrast repair
- Completes the Light Theme color-token bridge for Discord's `--text-normal`, header and interactive text variables.
- Adds dark text and icon ink for explicitly light surfaces, light panels and inline white surfaces; input text and placeholders receive their own contrast-safe colors.
- Fixes voice-control buttons: pale silver buttons now use dark foregrounds, while the dark red hang-up control keeps its light foreground.
- Avatars, emoji, presence colors and image content are excluded from the light-surface icon override.

## Version 1.4.19 — Reward contrast and server menu motion
- Fixes dark-text contrast for the supplied View Reward / Claim Reward button structure without changing unrelated buttons.
- Scopes server-name menu colors to Discord's `guild-header-popout` item IDs; default actions use readable dark ink while brand and danger actions keep their semantic colors.
- Adds a dedicated one-shot entrance animation to the server-name popout, silver hover plates, subtle icon response and a refined scrollbar.
- Keeps menu rows anchored and preserves native scrolling; reduced-motion preferences disable the animations and transitions.

## Version 1.4.20 — Direct contrast targeting and server menu fallback
- Targets the supplied View Reward text wrapper itself, so the dark foreground no longer depends on the unknown outer button element.
- Styles server-name menu items directly through their stable `guild-header-popout` IDs and `menuitem` roles, with an explicit fallback independent of the scroller's generated class.
- Preserves blue brand actions and red danger actions; labels, icons and check marks inherit the correct semantic foreground.
- Adds a one-shot entrance animation for the server-name popout, a subtle silver hover plate and a restrained scrollbar treatment without changing native scrolling or row geometry.
- Reduced-motion preferences disable motion while keeping the contrast fixes active.

## Version 1.4.21 — Direct selectors, no ancestor matching
- Replaces the View Reward color rule with a plain descendant selector matching the exact supplied wrapper, child wrapper and text span.
- Replaces server popout `:has()` / `:is()` matching with direct `guild-header-popout` ID plus `menuitem` / `menuitemcheckbox` selectors.
- Applies readable foregrounds to nested labels and SVG icons, preserving blue brand actions and red danger actions.
- Adds a dedicated per-item blur-to-clear entrance animation and silver hover/focus surface without changing native scroll mechanics or row geometry.
- Reduced-motion settings disable menu motion while retaining the contrast corrections.

## Version 1.4.22 — Server popout opacity and hover stability
- Gives the server-name popout an opaque obsidian surface so channel text behind it no longer bleeds through.
- Uses light readable menu text and icons on the dark surface; invite/brand actions stay blue and destructive actions stay red.
- Excludes server-header menu rows from the global menu-item lift/brightness hover effect.
- Keeps server menu rows anchored with a contained silver hover plate and a single subtle entrance animation on the popout surface.
- Preserves native scrolling and honors reduced-motion preferences.

## Version 1.4.23 — Quick Switcher contrast and dedicated animation
- Styles the supplied `quickswitcher_a1DYes` surface as an opaque obsidian panel with readable silver text and icons.
- Gives the search input a dark field, clear placeholder, caret contrast and a subtle focus ring.
- Styles section headings, channel / user names, notes, metadata and result badges for the dark surface.
- Adds distinct silver hover and selected-result treatments; result rows opt out of generic option lift / scale / filter animations so their geometry stays fixed.
- Adds a dedicated one-shot Quick Switcher entrance animation and respects reduced-motion settings.

## Version 1.4.24 — Quick Switcher inner result surface repair
- Fixes the white horizontal strip inside Quick Switcher results by explicitly clearing the inner `contentDefault_hm_rAU` and `contentUnread_hm_rAU` surfaces.
- Keeps the parent result row responsible for the dark base, silver hover and selected-state backgrounds.
- Forces the primary result text and secondary server / channel metadata to readable silver tones, with full opacity.
- Preserves native result layout and scrolling, and retains the dedicated Quick Switcher entrance animation from 1.4.23.

## Version 1.4.25 — Reward CTA restore and DM context menu scrollbar
- Restores dark readable text on the pale View Reward / Claim Reward button using the supplied `buttonChildrenWrapper_F7qvhY > buttonChildren_F7qvhY > lineClamp1_MMUIw6` DOM.
- Styles only the DM user-context popout identified by `user-context-` item IDs with an opaque obsidian surface and readable silver labels / icons.
- Adds a dedicated slim silver scrollbar with a brighter hover gleam, subtle section dividers and a restrained popout entrance.
- Keeps destructive actions red, disabled actions muted, native scrolling and menu row geometry intact; reduced-motion is respected.

## Version 1.4.26 — Full Profile motion suite
- Adds a dedicated entrance sequence for the supplied Full Profile DOM: shell, header, banner, rotating avatar settle, avatar decoration, status, action buttons, profile frame and effect layer.
- Adds staggered reveals for profile sections, tabs, connection rows and game/widget cards.
- Adds contained hover motion for profile actions, tabs, game covers and badges. Every base state uses `transform: none`; hover transitions return to that exact state on pointer leave.
- Entrance keyframes finish at identity / `transform: none`, so no persistent translation, rotation or scale remains after the animation.
- Keeps profile scroll containers, drag handles, widget ordering and hit-area geometry untouched; honors reduced-motion preferences.

## Version 1.4.27 — Full Profile transform cascade fix
- Removes important base transform locks from Full Profile entrance targets so their dedicated keyframes can actually animate rotation and movement.
- Keeps every entrance keyframe's final transform at `none`; hover states also transition back to their untransformed base.
- Retains important transform / animation locks only inside the reduced-motion media query.

## Version 1.4.28 — Composer autocomplete contrast repair
- Targets the composer autocomplete class families used by Discord when typing `@` (mentions) and `:` (emoji suggestions).
- Gives the popup an opaque obsidian surface, readable silver text / metadata and matching icon contrast.
- Clears separately painted inner white surfaces and applies dark silver hover / selected states to suggestion rows.
- Preserves native emoji images, avatars, picker controls and composer input; adds a short popup entrance and respects reduced-motion.

## Version 1.4.29 — Exact composer @ / : suggestion surfaces
- Replaces the guessed autocomplete class-family targeting with the exact `CAMiwx` DOM supplied for user mentions and emoji suggestions.
- Gives `.base_CAMiwx` mention rows and `.clickable_CAMiwx.autocompleteRow...` emoji options opaque obsidian backgrounds and readable silver text.
- Clears the emoji option's inner base surface so it cannot repaint a pale strip over the dark row.
- Adds a short arrival and a gentle hover / selected bounce. Every motion keyframe ends at `transform: none`, so rows return to their original position after animation.
- Preserves native avatar and emoji art; reduced-motion disables movement while keeping contrast fixes.

## Version 1.4.30 — CAMiwx autocomplete cascade and bounce repair
- Uses the exact supplied `CAMiwx` DOM for user mention rows and emoji `role=option` rows.
- Excludes `.autocompleteRow_CAMiwx` options from the generic global role=option lift / selected-pop rules so the dedicated bounce animation controls motion.
- Removes the important base transform lock from the emoji option; arrival and bounce keyframes can now animate and terminate at `transform: none`.
- Keeps the obsidian background, silver text, selected / hover plate and native avatar / emoji imagery.

## Version 1.4.31 — Keyboard navigation bounce for composer autocomplete
- Adds a dedicated bounce trigger to the actual selected autocomplete row (`aria-selected="true"`) and focus-visible state, so Arrow Up / Arrow Down selection changes animate without requiring pointer hover.
- For user mentions, animates the outer `autocompleteRow_CAMiwx` selection's inner `.base_CAMiwx` surface; for emoji, animates the exact `clickable_CAMiwx` option.
- Separates keyboard-selected bounce from pointer-hover motion. The selected row receives a stronger two-beat settle; hover keeps a gentler motion.
- All motion ends at `transform: none`; the existing exclusion from generic global `role=option` transforms remains.

## Version 1.4.32 — Individual framed autocomplete cards
- Gives each user-mention suggestion its own inset card frame using the outer `autocompleteRow_CAMiwx` wrapper, rather than painting a full-width bar on the inner `.base_CAMiwx`.
- Matches emoji suggestion options to the same individual-card treatment: side gutters, rounded silver rim, dark obsidian face and contained shadow.
- The outer card owns hover / selected styling and the keyboard bounce; its inner mention content stays clear and anchored.
- Card motion keyframes settle at `transform: none`, preserving original positions after the animation; reduced-motion remains supported.

## Version 1.4.33 — Other-user profile popout background separation
- Separates `--user-popout-image` from the global `--background-image`; the app wallpaper remains on the app canvas but is no longer reused for compact user profile popouts.
- Applies a dedicated obsidian gradient to the supplied `.inner_P1YEjQ` profile card, with separate graphite body and footer surfaces.
- Keeps the `.header_NOlkhE` transparent and preserves the profile owner's actual `.banner_vNEdYY` image / color, avatar, status and decoration.
- Scopes the correction to the compact other-user profile popout, leaving the app wallpaper and full profile modal background settings unchanged.

## Version 1.4.34 — Restore Discord / ClearVision default user popout
- Removes the custom other-user profile popout background, header, body, footer, border and pseudo-element overrides added in 1.4.33.
- Removes Obsidian Silver's explicit user-popout wallpaper variables so the imported ClearVision / Discord defaults control that surface again.
- Leaves the app wallpaper, Full Profile animation suite, other theme surfaces and the user's own profile assets unchanged.
- Also removes the generic `[class*="userPopout"]` border / radius / shadow rule, so the compact other-user popout is no longer directly styled by the theme.
- Removes the broad user-popout entrance animation and no-backdrop-filter overrides as well, leaving compact profile popouts entirely to Discord / ClearVision.

## Version 1.4.35 — Return other-user profiles to Discord / ClearVision styling
- ClearVision V7 maps both `--user-popout-image` and `--user-modal-image` to the global `--background-image`. Obsidian Silver now disables only those two inherited wallpaper images so the app wallpaper stays on the app canvas, not inside another user's profile.
- Removes Obsidian Silver's extra frame, shadow, translucent body, footer and tab styling from `.user-profile-modal-v2`.
- Removes generic profile-modal entrance and backdrop-filter overrides. Discord / ClearVision controls the profile surfaces and their layout again.
- The previously requested dedicated Full Profile content animation suite remains; unrelated theme features are unchanged.
- Removes the remaining profile position / size / attachment / filter mappings from Obsidian Silver settings; only the two image opt-outs remain.
- Scopes the separately requested Full Profile animation suite to the account's own editable profile (identified by the `Edit avatar and decoration` control); other users' profiles are not animated by Obsidian Silver.

## Version 1.4.36 — Opaque native Discord profile surface
- Keeps the app wallpaper image disabled inside non-Nitro user popouts and modals.
- Adds only one property to the non-custom profile outer shell: `background-color: var(--bg-surface-overlay, var(--background-base-lower, #232428))`. This uses Discord's floating surface token, with an opaque native dark fallback.
- No custom border, radius, shadow, gradient, filter, animation, transform, padding or layout rule is added. Profile contents and banner remain owned by Discord / ClearVision.
