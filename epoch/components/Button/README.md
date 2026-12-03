# Button

The text button: one accent primary per screen, raised secondary for everything else, danger for destructive acts.

- `.btn` is the primary: `accent` fill, `on-accent` text, weight 500, `r-sm` corners, 48px tall (`touch`), `s5` inline padding.
- `.btn-secondary` uses `raised` and `text`. Use it for Lap, Reset, Cancel and every action that is not the one main thing.
- `.btn-danger` uses `danger` / `on-danger`. Only for delete and reset-all.
- `.btn-round` (96 x 64) is the big Start / Stop pair on Timer and Stopwatch; it sits in the bottom third of the screen for one-hand use.
- Press: `transform: scale(0.97)` over 150ms on the one curve. Disabled: opacity 0.4.
- The consumer supplies the label (a verb: Start, Save, Delete alarm) and an `aria-label` when the button holds only an icon.
