# Caps label

Small uppercase labels that name a section or a figure.

- Manrope 10.5 Bold, uppercase, tracking 0.09 em, `Text.Faint`.
- 9.5 inside status pills and port boxes.
- WPF draws it with the `Caps` control (`wpf/Controls/Caps.cs`) because WPF TextBlock has no letter spacing. It also sets the accessible name.
- Never use Caps for sentences or for anything a user has to read twice.
