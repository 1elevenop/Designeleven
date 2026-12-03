# Deep Research

A quiet, editorial system for self-explaining research documents. Heavy headlines give the answer. Short blocks carry one idea each. Mist panels hold the evidence. Every claim shows how sure we are.

Inspired by minimal business-plan slide layouts: warm paper, black condensed grotesk, pale blue-grey blocks, thin rules, mono micro-labels.

## Principles

1. **Answer first.** The headline or answer box states the finding. Detail follows.
2. **One idea per block.** Short sentences. Active voice. One point, one box.
3. **Show the evidence.** Tables, figures and sources sit beside the claim they support.
4. **Label certainty.** Every important claim is Known, Inferred or Guessed. Never mixed silently.

## Content fundamentals

- Write in simplified technical English: short sentences, common words, active voice, one instruction or fact per sentence.
- Headlines are uppercase and name the topic (`MARKET SIZE`). The kicker beside them gives the answer in five words.
- Body paragraphs: four lines at most, 60–75 characters a line.
- Missing facts are shown as placeholders in square brackets: `[YOUR FIGURE]`. Never fill with invented numbers.
- Each page ends with a sources list (`SourceLine`), primary sources first.

| Do | Don't |
|---|---|
| "Demand grew because prices fell." | "It could be argued that a number of factors may have contributed to growth." |
| `[00]%` until the figure is sourced | A plausible-looking guess with no label |
| One stat accented in steel | Three colours of emphasis on one page |

## Visual foundations

**Colour.** Paper and ink do most of the work. Rough page proportion: 70 `paper`, 15 `ink`, 12 `mist`, 3 `steel`. `mist` is reserved for evidence and figures. `steel` is the only coloured text (links, cross-references, one accented stat). If a page looks busy, remove colour before you remove words. A Night theme inverts paper and ink for screen reading.

**Type.** Three families. `display` (Archivo 800/900, uppercase) for headlines, kickers and stats. `sans` (Inter 400/500) for reading. `mono` (JetBrains Mono) for labels, sources and numbers in tables. Never more than three sizes in one block. Headlines are never italic.

**Structure.** Square corners everywhere (`radius-0`). Rules, not shadows: `stroke-hair` in `rule` between rows, `ink` for section tops, `stroke-strong` for the answer box and table headers. `radius-disc` is for figure shapes only (market rings, Venn discs).

**Layout.** Landscape page 1440 × 900. Margins `space-8` left, `space-7` top. A vertical mono strip on the right edge carries the section name. Footer: `MINIMAL · CLEAR · EVIDENCED` left, a boxed page tag `DR / 04` right.

**Imagery.** Greyscale photos only, cropped hard, never decorative filler. Line art (topographic curves, hairline arcs) in `ink` on `mist`.

## Certainty system

| Level | Mark | Meaning |
|---|---|---|
| Known | solid ink square | Backed by a cited primary source |
| Inferred | hatched square | Reasoned from known facts; show the reasoning |
| Guessed | dashed outline | Speculation; say what would confirm it |

The marks differ by pattern, not hue, so they survive print, photocopy and grayscale. Use `CertaintyChip`, and reuse the same patterns in charts (solid, hatched and dashed fills).

## Page anatomy

1. `SectionHeader` — number, topic, five-word answer.
2. `AnswerBox` — the finding in one sentence.
3. Body text — how we know, four lines max.
4. Figure or `DataTable` / `StatRow` — the evidence, with a `Label` caption.
5. `EvidencePanel` — "Why this matters" and "What would change this".
6. `CertaintyChip`s — how sure we are, per key number.
7. `SourceLine`s — the sources.

## Iconography

No icon set. Use plain inline stroke arrows (1.2px, `ink`) and simple geometric marks. No emoji, no illustrated icons.
