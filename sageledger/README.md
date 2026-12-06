# Sage Ledger

A calm, flat design system for money and stock apps. Sage ground, one mustard-yellow block for what matters, an olive ladder for the rest, and a wide grotesk for every word and number. Two themes, Sage (light) and Olive (dark), share every token name.

First used in **YUG Business Desk** (the shop's sales, stock and GST invoice app). Built from two reference images in `reference/`.

| Item | Where |
|---|---|
| Tokens | `tokens.json` (colour for both themes, type, space, pattern, motion) |
| Components | `components/<Name>/README.md` + `preview.html` (both themes), shared `components/bundle.css` |
| All at once | `components/overview.html` |
| Font | `fonts/` Archivo variable (weight 100 to 900, width 62 to 125), OFL licence |
| Reference | `reference/goals-screen.jpg`, `reference/budget-transactions-screens.jpg`, `reference/brief.md` |

## Principles

| Principle | In practice |
|---|---|
| One yellow | Each screen has one yellow thing: the key total, the selected nav item, or the open dialog's header |
| Bands, not boxes | Surfaces are flat colour bands with square corners. No borders around cards, no shadows |
| Olive steps down | Stacked blocks or rows go darkest to lightest: `Olive.1` → `.2` → `.3` → `.4` |
| Two-tone titles | Grey light line 1, dark bold line 2 |
| Wide and calm | Archivo at 112% width for titles, buttons and figures. Normal width in dense tables |
| Lines are quiet | The thin vertical-line pattern is decoration or "amount left". It never pretends to be data |

## How it works

```
 Sidebar (Bg.Sidebar)     Page (Bg.App)
 ┌──────────────┐  ┌──────────────────────────────────────┐
 │ (Y) Firm     │  │ Today,               [B2B] [B2C] [ ] │  ← two-tone title
 │█ Today ███ 3 │  │ 6 Dec 26                              │
 │  Sell        │  │ ┌───YELLOW──┬──OLIVE 1──┬─OLIVE 3─┬O4┐ │  ← totals band
 │  Buy         │  │ │ ₹68,459 ||││ ₹8,984 |||│ ₹31,196 │  │ │
 │  Stock       │  │ └───────────┴───────────┴─────────┴──┘ │
 │  …           │  │ ┌ Panel (Bg.Card) ───────────────────┐ │
 │              │  │ │ [LOW STOCK] Micro Force   [Order]  │ │
 └──────────────┘  └──────────────────────────────────────┘
```

## Colour

Token names map to CSS: `Bg.Card` → `--bg-card`, `Olive.1` → `--olive-1`.

| Token | Sage | Olive | Use |
|---|---|---|---|
| `Bg.App` | `#C4C7B2` | `#23281F` | Window ground |
| `Bg.Sidebar` | `#B4B8A1` | `#1B1F18` | Sidebar |
| `Bg.Card` | `#CED1BD` | `#2D3328` | Panels, tables |
| `Bg.Sunken` | `#BABEA7` | `#282D23` | Fields, segmented strip, neutral tags |
| `Bg.Hover` | `#B9BDA5` | `#343B2E` | Hover fill |
| `Bg.Pressed` | `#ADB199` | `#3D4536` | Pressed fill |
| `Line` | `rgba(28,33,24,.15)` | `rgba(227,230,212,.12)` | Hairlines |
| `Line.Strong` | `rgba(28,33,24,.55)` | `rgba(227,230,212,.45)` | Button outlines, field underline |
| `Text.Primary` | `#1C2118` | `#E9EBDC` | Headings, values, ink |
| `Text.Body` | `#283024` | `#D6D9C6` | Running text |
| `Text.Muted` | `#566050` | `#A8AE99` | Secondary text, nav at rest |
| `Text.Faint` | `#767D6A` | `#8A907C` | Caps labels |
| `Text.Light` | `#8C917D` | `#7E8472` | Title line 1, decimals |
| `Yellow` | `#DCC555` | `#DCC555` | The one block that matters, selection, dialog header |
| `Yellow.Ink` | `#1C2118` | `#1C2118` | Text on yellow |
| `Olive.1` | `#3E4639` | `#3A4235` | Darkest band: table header, readouts, info tag |
| `Olive.2` | `#4D5747` | `#454E3F` | Band step 2 |
| `Olive.3` | `#5E6957` | `#525C4B` | Band step 3, ok tag |
| `Olive.4` | `#6E7966` | `#606B58` | Band step 4 |
| `On.Olive` | `#E3E6D4` | `#E3E6D4` | Text on olive |
| `Primary.Bg` | `#1C2118` | `#DCC555` | Primary button, toast |
| `Primary.Fg` | `#E3E6D4` | `#1C2118` | Text on primary |
| `Primary.Hover` | `#323A2C` | `#E6D373` | Primary hover |
| `Ok` | `#3E6B3A` | `#9CC28F` | Healthy figures |
| `Warn` | `#7A5E00` | `#E3CC5E` | Warning text |
| `Bad` | `#9E3E28` | `#E8957F` | Errors, overdue, delete |
| `Bad.Soft` | `#D9B5A6` | `#4B2D24` | Danger hover |
| `On.Bad` | `#F2EEE4` | `#1C2118` | Text on Bad |
| `Focus` | `#1C2118` | `#DCC555` | Focus ring |

## Type

| Style | Size / weight | Width | Use |
|---|---|---|---|
| Title | 32 / 650, line 1 at 400 in `Text.Light` | 112% | Page title, two lines |
| H3 | 16 / 600 | 112% | Panel and section titles |
| Body | 14 / 450, 1.5 line | 100% | Running text |
| Nav | 13.5 / 500, 650 when selected | 112% | Sidebar |
| Button | 12.5 / 600 | 112% | Buttons, segments |
| Caps | 10 / 650, +0.1em, upper | 100% | Labels (9.5 in tags and table headers) |
| Figure | 23 / 600, tabular | 112% | Totals |
| Decimal | 62% size, 55% opacity | | Optional lighter `.00` after a figure |

## Shape and space

| Item | Value |
|---|---|
| Radius | 0 everywhere. Only the avatar mark is round |
| Sidebar | 232 wide; top bar under 860px |
| Page padding | 40/44/60, 24/16/60 on phones |
| Panel | padding 22/24, 18 apart |
| Controls | 36 high (30 small), fields 38, nav items 44 |
| Icons | Lucide, 17px, 1.5 stroke |
| Elevation | None, except the dialog |

## Components

| Component | Purpose |
|---|---|
| PageTitle | Two-tone page title |
| Button | Primary, ghost, danger, plus |
| NavItem | Sidebar destination |
| TotalsBand | Yellow and olive total blocks |
| GoalBlock | Saved vs goal block |
| StatusTag | Square state tag |
| SegmentedControl | Filter switch |
| TextField | Text, number and readout fields |
| Select | Dropdown |
| Panel | Card surface with alert rows |
| ListRow | Transaction row with icon band |
| DataTable | Dense table |
| Dialog | Form dialog |
| MessageBar | Inline message |
| Toast | Short confirmation |
| EmptyState | Nothing here yet |

## Use it

```html
<link rel="stylesheet" href="sageledger/components/bundle.css">
<body data-theme="sage">   <!-- or data-theme="olive" -->
```

Follow the device setting with `prefers-color-scheme` and switch `data-theme`.
