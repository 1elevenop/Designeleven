# Designeleven

Permanent home for Jaydeep's design systems. Each folder holds one system.

| Folder | System | Use | Source artifact |
|---|---|---|---|
| `deep-research/` | Deep Research | Self-explaining, research-style documents | https://claude.ai/artifact/Q5N7ziavmV894QfmyNZ8hc |
| `epoch/` | Epoch | Android alarm, timer and focus app UI | https://claude.ai/artifact/WM5AFwiXb4rZWoJtXBHaoX |
| `echoline/` | Echoline | Windows virtual audio cable manager (WPF), Light and Midnight | Built app: Virtual Cable repo, `manager/Echoline.Gui` |
| `sageledger/` | Sage Ledger | Flat sage, yellow and olive system for money and stock apps (YUG Business Desk), Sage and Olive | Reference images in `sageledger/reference/` + YUG Business Desk artifact |

## Inside each system

- `README.md` — principles, content rules, visual foundations
- `tokens.json` — colors, type, spacing, radius
- `design-system.json` — system metadata
- `components/` — one folder per component (`README.md` + `preview.html`) and a shared `bundle.css`
- `fonts/` — where the system has them
- `reference/` — the original brief, where kept

## Adding a new system

1. Make a new folder with a short lowercase name.
2. Keep the same layout as above.
3. Add a row to the table.
