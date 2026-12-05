# Switch

Turns a cable or a setting on and off.

| Part | Size | Off | On |
|---|---|---|---|
| Track | 40 x 22, radius 11 | `Switch.Off` | `Switch.On` |
| Knob | 16, inset 3 | `Switch.Knob` | `Switch.KnobOn`, slides 18px |

- The knob slides in 140ms. With reduced motion it jumps.
- Keyboard focus draws a 46 x 28 `Focus` ring around the track. Disabled: track at 45%.
- Always give it an accessible name ("Cable on").
- WPF: `Switch` (a CheckBox).
