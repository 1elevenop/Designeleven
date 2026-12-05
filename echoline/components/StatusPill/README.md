# Status pill

Shows a cable's state next to its name. Radius 11, 9/10 x 4 padding, 6px dot, Caps 9.5.

| State | Fill | Dot | Text |
|---|---|---|---|
| Streaming | `Accent` | `Accent.Text` | `Accent.Text` |
| Connected | `Bg.Sunken` | `Ok` | `Text.Primary` |
| Off | `Bg.Sunken` | `Text.Faint` | `Text.Muted` |
| Stopped | `Warn.Soft` | `Warn` | `Warn` |
| Problem | `Bad.Soft` | `Bad` | `Bad` |

Lavender means audio is flowing. Green means healthy but idle. Amber and red only for real states.
