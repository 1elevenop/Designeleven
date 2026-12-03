# TabBar

The fixed bottom bar: Alarm, Timer, Stopwatch, Focus, Tools, Audio Lab. Settings opens from the gear at the top right, not from here.

- `surface` fill, `border` hairline on top, `tabbar-h` (64px) tall plus the bottom safe-area inset.
- Each tab: a 24px line icon over a `caption` label in `text-2`; the selected tab turns `text`.
- Signature: a 1px `accent` hairline across the middle 40% of the selected tab's top edge. It is the only accent in the bar.
- Use `aria-selected` on the tabs.
