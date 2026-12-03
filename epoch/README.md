# Epoch

Epoch is an offline Android alarm, timer and focus app that wakes you reliably and keeps exact time. Its character is **exact, quiet, unhurried**. Its world is an archive drawer at night: black, creme paper and one scarlet mark, with index cards that carry numbered file tabs.

This system is taken from the app's own code: `src/styles/tokens.css`, `src/core/theme.js`, the component styles in `src/styles/` and BLUEPRINT §10. When the code and this page disagree, the code wins.

## Content fundamentals

- **Say what happens.** Buttons are verbs: Start, Lap, Save, Delete alarm, Stop. A toast confirms in the past tense: "Alarm saved".
- **Plain and calm.** No exclamation marks, no jokes in errors. An error says what went wrong and how to fix it: "Exact alarms are off. Turn on Alarms & reminders in Settings."
- **Name things the way people do.** "Reliability", "Snooze budget", "Wake check", not system terms.
- **Times are numbers, not prose.** `06:45`, `8 × 0:40`, `Lap 3 01:02.48`, always in Geist Mono with tabular figures.
- Sentence case everywhere. Day names are three letters: Mon Tue Wed.

## Visual foundations

### Two themes

| Theme | Ground | Surface | Raised | Text | Accent |
|---|---|---|---|---|---|
| **Black** (default) | `bg` #000000 | `surface` #0F0F0E | `raised` #1B1B19 | `text` #E8E5DA | `accent` #F5332C |
| **Light** | `bg` #E2DFD6 | `surface` #EBE8E1 | `raised` #D5D1C5 | `text` #111110 | `accent` #B01C16 |

Black is pure black for OLED screens at night. Light is creme paper with ink type. Secondary (`text-2`) and muted (`text-3`) text both clear 4.5:1 on `bg` and `surface` in each theme.

### Colour rules

- **One scarlet mark.** `accent` is used for three things only: the primary action, live progress, and the 1px hairline on the active tab. Everything else is black, creme and ink.
- The user may swap the accent for one of eight swatches (`swatch-*`). `on-accent` is then recomputed as black or white, whichever contrasts more.
- **Semantic colours carry meaning only**: `success` (done), `danger` (delete, overtime), `focus` and `break` (Pomodoro phases). They are never decoration and never the accent.
- **Borders, not shadows.** Separation is a 1px `border` hairline (creme at 14% on Black, ink at 12% on Light). There are no drop shadows.

### Type

- **Geist Sans** for words, **Geist Mono** for every time and number (tabular). Weights 400 and 500 only.
- Scale: 12 `caption`, 14 `small`, 16 `body`, 20 `heading`, 28 `title`, plus the display numerals (22vw clock, 18vw timer on the phone).
- Both faces ship inside the app (offline), Latin subset.

### Space, shape, size

- A 4px grid: `s1` 4 · `s2` 8 · `s3` 12 · `s4` 16 (the default gap and screen gutter) · `s5` 20 · `s6` 24 · `s8` 32 · `s10` 40 · `s12` 48.
- Radii: controls `r-sm` 8, cards and rows `r-md` 12, sheets `r-lg` 16. Pills (`r-pill`) only for toggles and round icon buttons.
- Every control is at least `touch` 48px. Primary buttons sit in the bottom third for one-hand use. The tab bar is `tabbar-h` 64px.

### Motion

- One curve: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Presses and toggles 150ms (buttons scale to 0.97). Screen entrances 200ms, opacity only (transforms would break fixed bottom actions).
- No loops. The ring-screen mascot shakes once. `prefers-reduced-motion` sets every duration to 0.

### Signature

- **The numbered file tab.** Tools and Audio Lab are index-card drawers; each card carries a tab with its number and name (see FileCard). The open card's tab inverts to ink.
- **The scarlet hairline.** A single 1px accent line marks the active tab and live progress.
- Key moments: the live numerals, and the ringing-alarm screen.

## Iconography

- One set, drawn in Affinity, stored as path data in `src/core/icons.js`: 24px grid, 1.5 stroke, round caps and joins, `fill: none`, `stroke: currentColor`.
- Icons take the text colour of their context (`text-2` in the tab bar, `text` when selected, `accent` on an open file card).
- No emoji, no text glyphs as icons (chevrons are drawn with borders).

## Mascot

A sleepy 3D creature, recoloured to scarlet. It is decorative, at most one per screen: empty lists (snooze, bored, focused, happy, confused), Settings About (wave), the ring screen (alarmed, one short shake) and wake check (sleepy). The launcher icon is the mascot bust on black; the themed and status-bar icons are a flat head silhouette (see Logos).

## Accessibility

Labels on every button (icon buttons carry an `aria-label`), 48px touch targets, text contrast at least 4.5:1, a visible 2px `accent` focus ring, and reduced motion respected.

## Not in this system yet

- The ring screen, challenge screens, big display and widgets are app screens built from these parts; they have no cards here.
- Background images (theme / colour / image, §6.8) are user content.
- Previews are static HTML styled by `components/bundle.css`; the app has no component library to bundle (vanilla JS).
