# Changelog

## 1.4.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.3.2 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.3.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.
- The keyboard focus stays on its button when the card is drawn again.

## 1.3.0 - 2026-12-22

### Features
- The illustrated header moves from a bare server room to an archive room: shelves of labelled tapes, the server and its backup disk, a crate under the window, the sky behind the cloud. The five states keep their link, marks and animations; the link turns green when everything is up to date, and a failed backup also turns its tape red.

## 1.2.9 - 2026-12-12

### Fixes
- Translations: a card drawn while its language file was loading is redrawn in that language once it is in, even when it is not on the page then (masonry view, a view kept in cache, a cold start of the Home Assistant app), as is its visual editor. A language file that fails to load is fetched again a few times, and the language picked in Home Assistant is fetched at once, before the cards are drawn.
- Buttons: outlined on a see-through face, as on the other ha-* cards (no filled button); the main action keeps an accent outline and icon.

## 1.2.8 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.

## 1.2.7 - 2026-11-27

### Fixes
- Idle states use the theme's secondary text colour (`--secondary-text-color`), like every ha-* card.

## 1.2.6 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/` (entry `src/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.2.5 - 2026-11-23

### Fixes
- Proxmox VE: the Proxmox VE Custom fork (`proxmoxve_custom` platform) is recognised like the core integration, so only its backup entities are read: a node that is up is no longer shown as a backup *Running* (#13).

## 1.2.4 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.2.3 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.2.2 - 2026-11-20

### Fixes
- Visual editor: a `backups` list whose sources carry their own options (`{ entity, name, max_age, button, addon }`) is no longer shown in the entity picker, which listed them as unknown entities and dropped their options on the next change; such a list stays YAML only (README says so).
- Sizes are shown in base 1024 with binary units (KiB, MiB, GiB; 2 decimals under 10, 1 under 100, none above), as on the other ha-* cards: a 1432.6 MB backup reads 1.33 GiB.
- Auto Backup leaves the card as soon as Home Assistant's own backups report a last backup, without waiting for a registry change.
- README: `show_subtitle` applies to both cards (the mini card's detail view uses it).

### Maintenance
- The unit tests report the card's own coverage.
- CI caches npm downloads in the build job.

## 1.2.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.2.0 - 2026-11-17

### Features
- Illustrated header, 90 px on the full and the mini card: the home server and its backup disk on a concrete floor strip, linked to a cloud seen through the window, in the worst status: a green check when up to date, packets going up the link while a backup runs, an amber link when late, a red link, mark and server light when one failed, a grey link with no backup.
- Status pill right after the title and in the icon's colour (Failed, Late, Running, Up to date…), with or without the illustration, as long as the title stays whole and the pill keeps its whole label beside it (measured by the card in every language, no fixed width threshold); otherwise on its own line under a one-line subtitle, and its dot alone when even that does not fit the banner, and below 200 px; the subtitle keeps the counts. The picture steps aside below 260 px. The mini card's expand / collapse button is a 24 px frosted disc in the banner's top-right corner.
- The header icon (a cloud in a round badge) takes the colour of the worst status: green, blue while running, amber, red or grey; it opens the entity of the worst source.
- Night picture after sunset (`sun.sun`) or with a dark theme; `illustration_theme: day | night` forces one, `illustration: false` keeps the classic header with its status chip, now right after the title too and under the subtitle, whole, on a narrow card (its dot alone below 200 px). Both options are in the visual editors and translated in every language; the animations honour `prefers-reduced-motion`.
- **Night picture with the dark theme even while the sun is up**: in `auto`, the banner shows the night picture when the sun is below the horizon or Home Assistant's theme is dark, and it switches at sunrise and sunset without waiting for another update.

## 1.1.0 - 2026-11-16

### Features
- Restyled in the common tile look of the other cards: a summary with an illustration of the worst status (the arrow into the cloud moves while a backup runs), the time since the newest good backup, the failed and late sources, the next backup and the total size.
- Rows as on the other cards: a round icon with the age ring and a status badge, the state in its color with the size and the next backup, and a "Back up" button with its label (round on narrow cards).
- Mini card with the illustration, the sources most in need first and a round back up now button.
- Samba Backup and OneDrive Backup add-ons: found by their sensors, with their state (running, failed, late) and last backup; Samba Backup can be started through the add-on's input (`addon` in `backups`).

### Fixes
- Proxmox VE: only the backup entities of a node are read, whatever the node or guest is called (even "pve-backup"). The node's status (running) and health (problem) no longer show a backup as running or failed, its power buttons are never offered as a back up button, and guests without backups no longer appear as sources.
- Auto Backup next to Home Assistant's own backups: Home Assistant's backups are listed once; Auto Backup is kept while Home Assistant's own backups have none.
- The back up button is disabled while its button entity is unavailable.

## 1.0.0 - 2026-11-16

First release.

### Features
- **Backup Card** (`custom:backup-card`): one row per backup source with the age of its last good backup in a ring against its limit, its status (up to date, late, failed, running), size and next scheduled backup, a summary of the newest backup, the next one and the total size, and back up now buttons.
- **Backup Mini Card** (`custom:backup-mini-card`): compact view with the worst source in a ring, the sources most in need first with their age, and a back up now button; the detail button switches to the full card.
- Home Assistant's backups, the Google Drive Backup add-on, Proxmox VE, Auto Backup, Duplicati, Duplicati Monitor, Backrest and Veeam found through the entity and device registries, plus any "last backup" sensor; each backup started its own way.
- Animation while a backup runs (an arc turning round its source).
- Visual editor for both cards; light and dark themes; 22 languages, English in the bundle and every other language in its own file loaded on demand.
