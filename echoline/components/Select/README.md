# Select

The closed box matches the text field: `Bg.Card`, `Line.Strong`, radius 9, chevron-down 15px in `Text.Muted` 10px from the right. Text sits at 11, 8, 32, 8.

The open list:

| Part | Value |
|---|---|
| Popup | `Bg.Card`, 1px `Line.Strong`, radius 10, 4px padding, `Effect.Popup`, fades in 4px below |
| Row | radius 7, 10 x 7 padding, `Text.Body` |
| Highlighted row | `Bg.Hover` |
| Selected row | `Nav.SelectedBg`, `Nav.SelectedFg` |

- Keyboard focus shows the same 3px `Accent` glow as the text field.
- WPF: the implicit `ComboBox` and `ComboBoxItem` styles.
