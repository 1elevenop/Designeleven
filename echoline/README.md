# Echoline

The design system of the Echoline manager, a Windows app for virtual audio cables. It is taken from the shipped WPF app, not from a mockup. Two themes, Light and Midnight, share every token name.

| Item | Where |
|---|---|
| Tokens | `tokens.json` (colour for both themes, type, radius, spacing, size, motion, meter, route line) |
| Components | `components/<Name>/README.md` + `preview.html` (both themes), shared `components/bundle.css` |
| WPF source | `wpf/` (theme XAML and custom controls, ready to reuse) |
| Fonts | `fonts/` Manrope 400 to 800, JetBrains Mono 400 and 500, with their OFL licences |
| Brand marks | `brand/echoline-wordmark.svg`, `brand/echoline-icon.svg` |
| Original prompt | `reference/brief.md` |
| Early mockup | `reference/echoline-manager-mockup.html` (superseded, see below) |

Source: `manager/Echoline.Gui` and `docs/brand` in the Virtual Cable repo, copied 2026-12-06.

## Principles

| Principle | In practice |
|---|---|
| Lavender means sound | Lavender fills and glow mark live audio, selection and focus. Never decoration |
| Navy carries weight | Deep Navy is text and the primary button in Light. In Midnight the two swap |
| Quiet by default | Hairlines and soft shadows separate surfaces. One glowing thing at a time |
| Data is mono | Every number, unit, ID and format line is JetBrains Mono with tabular figures |
| Real data only | Meters, latency and dropouts are measured. Previews may use examples; the app never does |
| Motion is optional | Every animation has a still version for Reduce motion and Windows' "Show animations" off |

## Brand colours

| Name | Hex | Role |
|---|---|---|
| Echoline Lavender | `#E6CFFD` | Accent, selection, streaming |
| Deep Navy | `#070029` | Light text, primary button, Midnight sidebar |
| Charcoal | `#282828` | Light body text |
| Soft White | `#F8F5FC` | Light window ground, Midnight text |

The approved app icon uses `#E5CFFC` and `#06002A`, a hair off the brand hexes. Keep them as they are: the brief says never to recolour the icon.

## Theme colours

Names match the XAML keys. In CSS, `Bg.Card` is `--bg-card`.

| Token | Light | Midnight | Use |
|---|---|---|---|
| `Bg.App` | `#F8F5FC` | `#0B0721` | Window ground |
| `Bg.Sidebar` | `#F2ECF9` | `#070029` | Sidebar |
| `Bg.Card` | `#FFFFFF` | `#130E2D` | Cards, inputs, popups |
| `Bg.Sunken` | `#F6F2FB` | `#0E0A25` | Wells: ports, totals, notes |
| `Bg.Hover` / `Bg.Pressed` | `#EFE7F8` / `#E6DBF3` | `#1C1640` / `#251D4F` | Interaction fills |
| `Line` / `Line.Strong` | `#E7DFF1` / `#CDBFE0` | `#251E45` / `#3A3163` | Hairlines / input borders |
| `Text.Primary` | `#070029` | `#F8F5FC` | Headings, values |
| `Text.Body` | `#282828` | `#E2DCEE` | Running text |
| `Text.Muted` | `#5E5873` | `#ABA2C6` | Subtitles, descriptions |
| `Text.Faint` | `#77718C` | `#8D85AB` | Caps labels, units |
| `Accent` | `#E6CFFD` | `#E6CFFD` | Lavender |
| `Accent.Soft` | `#F3E9FE` | `#221A47` | Lavender wash |
| `Accent.Edge` | `#C7A6F2` | `#6E58A8` | Streaming borders, selection |
| `Accent.Ink` | `#070029` | `#E6CFFD` | Nav pip, focused input border |
| `Primary.Bg` / `.Fg` | `#070029` / `#F8F5FC` | `#E6CFFD` / `#070029` | Primary button, tooltip |
| `Ok` / `Warn` / `Bad` | `#16865A` / `#A9680C` / `#C8323F` | `#4CC890` / `#E9B54A` / `#FF7083` | States only |
| `Focus` | `#9A6FE0` | `#E6CFFD` | Focus ring |

All 47 keys, with usage notes, are in `tokens.json`.

The brief asked for charcoal surfaces in Midnight. The built theme uses navy-tinted darks (`#0B0721`, `#130E2D`) so that Midnight reads as the same product as Light. This system records what was built.

## Type

| Style | Font | Size / weight | Use |
|---|---|---|---|
| H1 | Manrope | 28 Bold | Page title |
| Card title | Manrope | 19 Bold | Cable name |
| H2 | Manrope | 16 Bold | Section, dialog, empty state |
| Lead | Manrope | 14 Regular, 21 line | Page subtitle, `Text.Muted` |
| Body | Manrope | 13.5 SemiBold | Nav, inputs |
| Button | Manrope | 13 SemiBold | Buttons |
| Muted | Manrope | 12.5 Regular | Descriptions |
| Caps | Manrope | 10.5 Bold, uppercase, +0.09 em | Labels (9.5 in pills and ports) |
| Mono | JetBrains Mono | 12 Regular | Formats, IDs, dB, latency |
| Mono figure | JetBrains Mono | 22 Medium | Totals |

The wordmark's lettering is never used as a UI font.

## Shape, space and depth

| Radius | px | | Elevation | Light | Midnight |
|---|---|---|---|---|---|
| Tooltip, dropdown row | 7 | | `Effect.Card` | blur 28, y 6, 7% `#2A1A55` | blur 28, y 6, 35% black |
| Segment | 8 | | `Effect.Lift` | blur 6, y 1, 12% | blur 6, y 1, 40% |
| Input | 9 | | `Effect.Popup` | blur 18, y 4, 16% | blur 18, y 4, 50% |
| Button, nav item, popup | 10 | | | | |
| Status pill | 11 | | | | |
| Port box | 12 | | | | |
| Totals strip | 14 | | | | |
| Card | 16 | | | | |

| Layout | Value |
|---|---|
| Window | 1280 x 820 default, 960 x 620 minimum |
| Sidebar | 232 wide |
| Page | padding 44/36/44/28, content max 1240 |
| Card | padding 26/22/26/18, 18 apart |
| Controls | 36 high; icon buttons 34; nav items 40 |
| Icons | Lucide, 16px, 1.6px stroke in screen pixels, round caps |

## Motion

| What | How |
|---|---|
| Switch knob | 140 ms slide |
| Meters | redraw every 50 ms |
| Route pulses | three dots travel Input to Output, fading at the ends |
| Dropdown | fade |
| Reduce motion | pulses rest evenly spaced, switch jumps, meters keep updating |

## Glow

Glow is allowed only where it means something: the live route line (10px halo at alpha 70), the focus glow on inputs (3px `Accent`), and the streaming card's lavender border. Nothing glows at rest.

## Iconography

Lucide is the base set (`wpf/Themes/Icons.xaml`, ISC licence in `LICENSE-Lucide.txt`). Four custom icons in the same style cover the cable's own ideas: `PortIn`, `PortOut`, `Route`, `Signal` (`wpf/Themes/Brand.xaml`). The app icon and wordmark appear in two places only: the sidebar header (icon 34px, wordmark 19px high in `Wordmark`) and the About page (icon 64px).

## Components

| Component | Purpose |
|---|---|
| Button | Primary, ghost, danger |
| IconButton | 34px icon actions |
| NavItem | Sidebar destinations |
| SegmentedControl | One of a few options |
| Switch | On / off |
| TextField | Text input with lavender focus glow |
| Select | Dropdown and its list |
| Caps | Uppercase section and metric labels |
| StatusPill | Streaming, Connected, Off, Stopped, Problem |
| SegmentMeter | Live channel level |
| RouteLine | The Input to Output signature |
| CableCard | Everything about one cable |
| TotalsStrip | Page metrics |
| SettingsGroup | Grouped settings rows |
| Tooltip | Hover help |
| EmptyState | First run, with the ASCII route sketch |

## About the early mockup

`reference/echoline-manager-mockup.html` was an exploration before the build. It uses a different palette (`#06002A`, an orange signal colour) and Hanken Grotesk. It is kept for history only. Use the tokens above.
