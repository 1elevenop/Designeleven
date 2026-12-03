# ListItem

The row every list is made of: alarms, settings, laps, logs.

- `.list-item`: `surface` fill, `border` hairline, `r-md` (`--radius`), `s3` by `s4` padding, at least 48px tall. Rows stack with an `s2` gap.
- A trailing `.value` is `small` type in `text-2`, right-aligned. Numbers use `.digits` (Geist Mono, tabular).
- `.link` rows end in a drawn chevron in `text-3`, never a `>` glyph.
- Alarm rows put the time in `digits-lg` and the days and challenge under it in `text-2`, with a Toggle at the end.
