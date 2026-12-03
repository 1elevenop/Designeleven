# LiveTime

The big running numerals on Timer, Stopwatch, Focus and the clock: one of Epoch's two key moments (the other is the ring screen).

- Geist Mono, weight 400, tabular figures, line height 1. On the phone the clock is 22vw and the timer 18vw; previews use 88px.
- The value is always computed from timestamps (`endAt - Date.now()`); the tick only redraws. Fixed-width digit slots keep the numerals from jittering.
- Under it: a `.sub` line in `text-2`. Live progress is a 1px `accent` line on a `border` track, the same hairline as the tab bar.
- `.phase-badge` names the Focus phase: `raised` fill, `accent` text, 6px corners.
