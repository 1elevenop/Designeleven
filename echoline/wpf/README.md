# WPF source

The shipped XAML and controls from the Echoline manager, copied unchanged on 2026-12-06 from `manager/Echoline.Gui` in the Virtual Cable repo. Drop them into another WPF app to get the same look.

| File | What it holds |
|---|---|
| `Themes/Light.xaml`, `Themes/Midnight.xaml` | Every colour key, with the same keys in both files |
| `Themes/Controls.xaml` | Type styles, buttons, nav item, segment, switch, inputs, dropdown, scroll bar, tooltip, card |
| `Themes/Brand.xaml` | Wordmark and E-mark geometry, the app icon drawing, custom cable icons |
| `Themes/Icons.xaml` | Lucide icons as WPF geometry (ISC, see `../LICENSE-Lucide.txt`) |
| `Controls/*.cs` | `Caps`, `Icon`, `SegmentMeter`, `RouteLine`, `Motion` |
| `ThemeManager.cs` | Swaps Light / Midnight / System at runtime |

To reuse:

1. Change the namespace `Echoline.Gui.Controls` (and the `ui:` xmlns in `Controls.xaml`) to yours.
2. Copy `../fonts/*.ttf` into a `Fonts/` folder as Resources. `Controls.xaml` loads them from `pack://application:,,,/Fonts/`.
3. Merge one theme file, `Icons.xaml`, `Brand.xaml` and `Controls.xaml` into `App.xaml`, in that order (Controls.xaml uses keys from the files before it). `ThemeManager` swaps the theme file at index 0.
4. Refer to colours with `DynamicResource` so a theme swap repaints everything.
