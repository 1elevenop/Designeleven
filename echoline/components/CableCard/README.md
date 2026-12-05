# Cable card

One card per cable. Everything a cable can tell you sits on it.

| Zone | Contents |
|---|---|
| Header | Name (Manrope 19 Bold), status pill, format line in mono (sample rate, bit depth, channels). Right: switch, divider, Restart, Settings, Remove |
| Note | Only when the cable carries no audio: why, in a `Bg.Sunken` well with an icon |
| Route | Input port box, route line with latency chip, Output port box. Port boxes are 210 to 360px wide |
| Port box | Caps label with PortIn/PortOut icon, device name (14 SemiBold), app names (12 `Text.Muted`), radius 12, 15 x 12 padding |
| Levels | Caps "Level", one meter row per channel |
| Footer | Added latency, Dropouts, Uptime as Caps + mono value; instance ID on the right |

| State | What changes |
|---|---|
| Streaming | Card and port borders `Accent.Edge`, Streaming pill, live route |
| Connected | Ok dot, idle route |
| Off, Stopped, Problem | Route at 50%, levels at 40%, note shown. Problem and Stopped tint the pill and note icon |
| Dropouts above 0 | Dropouts value turns `Bad` |
| Busy | Whole card at 60% and disabled |

- Card: `Bg.Card`, 1px `Line`, radius 16, padding 26/22/26/18, 18px between cards, `Effect.Card` shadow.
- In WPF the shadow sits on a separate empty Border behind the card, so live meters never re-render the effect.
