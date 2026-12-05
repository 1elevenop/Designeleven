# Segment meter

One row per channel: label (36px), meter, dB value (64px).

| Property | Value |
|---|---|
| Segments | 48, 2px gap, radius 1.5, 8px high |
| Scale | -60 dB to 0 dB |
| Colours | `Meter.On` below -6 dB, `Meter.Warm` -6 to -1 dB, `Meter.Hot` above -1 dB |
| Peak hold | one segment in `Meter.Hold` |
| Unlit | `Meter.Off` |
| Labels | JetBrains Mono 11 `Text.Faint`; dB 11.5 `Text.Primary` with " dB" in `Text.Faint` |
| Refresh | 50 ms |

- Meters show real measured levels only. Never fake them in the app.
- The preview shows fixed example levels.
- WPF: `SegmentMeter` (`wpf/Controls/SegmentMeter.cs`) draws straight to the render context so it stays cheap at 20 fps.
