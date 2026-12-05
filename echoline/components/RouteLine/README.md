# Route line

The signature Echoline element: the line that joins a cable's Input to its Output.

| State | Line | Ports | Motion |
|---|---|---|---|
| Live (streaming) | 2.25px `Route.Live` over a 10px `Color.Glow` halo at alpha 70 | output filled `Route.Live` | three `Route.Pulse` dots (r 4.25) travel Input to Output, fading at each end |
| Idle | 1.5px `Route.Line` | hollow, `Bg.Card` fill | none |
| Off | 1.5px `Route.Line`, dashed 3/3 | hollow | none |

- Ports are 4px-radius circles with a 1.5px ring.
- The latency chip sits on the line's centre: JetBrains Mono 11, `Bg.Card`, `Line` border, radius 9.
- Reduced motion: pulses rest evenly spaced, so the line still reads as live.
- This is the only place glow is always on. Keep it that way.
- WPF: `RouteLine` (`wpf/Controls/RouteLine.cs`).
