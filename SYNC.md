# How this repo stays in sync

Each folder mirrors the `project/` files of one Design System artifact. `sync.json` lists each artifact and the version last copied here.

## Sync steps

1. For each entry in `sync.json`, get the artifact's current version.
2. If the version is the same, skip it.
3. If it changed, list its files. Copy every file that is not marked `of_type` from `project/<path>` to `<folder>/<path>`. Delete files here that the artifact no longer has.
4. Write the new version into `sync.json`.
5. Commit and push to `main`.
6. Pull into the local copy at `D:\Aa Dev\Designeleven`.

## Adding a system

Add an entry to `sync.json` and a row to the table in `README.md`.

## Not artifact-backed

`echoline/` is copied from the Echoline app in the Virtual Cable repo (`manager/Echoline.Gui`, `docs/brand`), not from an artifact, so it has no entry in `sync.json`. Refresh it by copying the theme, control and font files again.

`sageledger/` is also not artifact-backed. It was built from two reference images and the YUG Business Desk app. Edit it here directly.
