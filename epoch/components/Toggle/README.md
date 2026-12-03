# Toggle

The on/off switch on alarm rows and settings: a 52 x 30 pill track inside a 48px touch area.

- Off: `raised` track, `border` hairline, `text-2` knob. On: `accent` track, `on-accent` knob slid 22px.
- A real `<input type="checkbox">` sits invisibly over the track, so it works with screen readers and the keyboard; focus draws the `accent` ring.
- The consumer supplies an `aria-label` that names what is switched ("Alarm 06:45 on").
