# Button

Text buttons. 36px min height, 14 x 8 padding, radius 10, Manrope 13 SemiBold. Icon left, 7px gap.

| Variant | Fill | Text | Hover | Use |
|---|---|---|---|---|
| Primary | `Primary.Bg` | `Primary.Fg` | `Primary.Hover` | The one main action per view (Add cable, Save) |
| Ghost | transparent, `Line.Strong` border | `Text.Primary` | `Bg.Hover`, pressed `Bg.Pressed` | Secondary actions, Cancel |
| Danger | `Danger.Bg` | `Danger.Fg` | 90% opacity | Confirming a removal |

- Primary flips with the theme: Deep Navy on Lavender text in Light, Lavender with navy text in Midnight.
- Disabled: 45% opacity. Focus: the 2px `Focus` ring, 3px outside.
- WPF: `Button.Primary`, `Button.Ghost`, `Button.Danger` in `wpf/Themes/Controls.xaml`.
