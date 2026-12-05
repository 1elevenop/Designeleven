# Nav item

The sidebar's three destinations: Cables, Settings, About. 40px high, radius 10, 12px side padding, 11px icon gap, Manrope 13.5 SemiBold, 4px between items.

| State | Fill | Text | Extra |
|---|---|---|---|
| Rest | none | `Text.Muted` | |
| Hover | `Bg.Hover` | `Text.Primary` | |
| Selected | `Nav.SelectedBg` | `Nav.SelectedFg` | 3 x 16 pip in `Accent.Ink` on the left edge |

- Light selects with solid Lavender. Midnight selects with a dim lavender wash and Lavender text, so the sidebar stays quiet.
- Cables carries a count chip: JetBrains Mono 10.5 in a `Bg.Sunken` capsule.
- Sidebar: 232px wide, `Bg.Sidebar`, 1px `Line` on the right.
- WPF: `Nav.Item` (a RadioButton).
