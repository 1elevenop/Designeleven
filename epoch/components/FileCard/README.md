# FileCard

The index card in the Tools and Audio Lab drawers. Its numbered file tab is Epoch's signature shape.

- `.drawer` stacks `.file` cards with an `s6` gap so each tab has room above its card.
- `.file`: `surface`, `border` hairline, `r-md`. `.file-n` is the tab: 20px tall, at least 56px wide, `r-sm` top corners, `caption` type, the number and the name. Stagger tabs with `--tab-x` so the drawer reads like real index cards.
- Open card: the tab inverts to `text` fill with `bg` type, the icon turns `accent`, the chevron flips, and the tool renders in `.file-body`.
- The consumer supplies the number (two digits), the name, a 24px tool icon and an optional `.file-sub` summary.
