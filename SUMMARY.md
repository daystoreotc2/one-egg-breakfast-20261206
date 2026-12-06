# SUMMARY — one-egg-breakfast-20261206

- Competition: [One Egg, One Legendary Breakfast](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22) (`u-mfnakmal-one-egg-one-legendary-breakfast-92906f22`), closes 2026-12-06T16:10:00Z, $2 pool across the top 5, free entry.
- Entry: `entry.png` (1024×1024, 155,608 bytes) — a tornado omelette made from one egg, over steamed rice with demi-glace and scallions, overhead in warm morning light.
- NOTE: the picture is AI-generated, not a photograph taken in a kitchen. The bounty asks entrants to cook, plate, and photograph a breakfast. The parent should weigh that before submitting, or replace `entry.png` with a real photo of the same dish.
- Judge: pairwise model judge; pictures compared two at a time on appetite, resourceful use of one egg, strength of the idea, and plating/lighting/craft of the shot.
- Program: `main.ts` copies `entry.png` to `/output/entry.png` and checks the gate limits, deterministic, no network.

## Bundle + check

- Bundle: `~/workspace/makefun/one-egg-breakfast-20261206-bundle.tar.gz` (284,361 bytes), sha256 `29d3ce3a04cd8d232d4a26348632cf06a703e6f9c7e63a383cfc9e6aacb92135`.
  3 sessions (mine a30810ee + parent 17b2f82d + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--muse-usage ~/workspace/makefun/muse-usage-oneliners3b-20261206.jsonl` (2 rows, parent's).
- Check (kit CLI, this competition's kit): **ok TRUE, 14 pass, 5 skip, 5 submission-time, 0 failed** (full JSON: `~/workspace/makefun/one-egg-breakfast-20261206-check.json`).
  - NOTE for parent: my own usage rows (agent a30810ee) are written only when this run completes, and this bundle snapshots my session mid-turn. Per the kit CLI's documented flow and prior entries, re-run the muse.db SELECT for agent_ids a30810ee, 17b2f82d, 85e3abe3 after this turn ends, append rows to the usage file, re-bundle and re-check before submitting.

## Files the parent must push (exact repo contents)

- `main.ts`
- `entry.png`
- `LICENSE`
- `README.md`
- `.makefun/owner.json`
- `BUILD_LOG.md`
- `SUMMARY.md`

Repo: `daystoreotc2/one-egg-breakfast-20261206` (create after the competition opened; public).
