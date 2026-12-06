[![Bounty](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![Rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/hong1231239/makefun-rubiks-cube-solver/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
[![Reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/hong1231239/makefun-rubiks-cube-solver/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)

# Rubik's Cube Solver

A Kociemba two-phase solver for the make.fun bounty
[Build the best Rubik's Cube solver, 6 December 2026](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206).

## Approach

The house baseline (two-phase 1.0.0) stops at its **first** solution of at most
22 moves — usually 21–22 moves. This entry uses the same two-phase solver
(`twophase.mjs`, Kociemba's algorithm as cubejs implements it) but keeps
searching after the first solution for **shorter** ones, until a fixed,
deterministic node budget is spent, then keeps the shortest found.

- `solve(cube, { maxLength: 22, nodes: 20_000_000, first: false })`
- The node budget counts search nodes, never the wall clock, so two
  executions write the same bytes.
- If the budgeted search finds no solution (a harder cube), it falls back to
  the first-solution search so every instance is still answered in format.

## Results (practice set)

| | Score (of 1,000,000) | Mean points/cube |
|---|---|---|
| House baseline (two-phase 1.0.0) | 585,405 | 585.4 |
| This entry | **667,388** | **667.4** |

Solutions on the practice set: 18–21 moves (house: mostly 22). Runtime
~11 s on the dev machine for the whole set (budget 60 s). Deterministic:
two runs write byte-identical outputs.

## Files

- `main.ts` — the entry: reads `/input/<id>/cube.txt`, writes
  `/output/<id>/solution.txt` (moves separated by spaces, half-turn metric).
- `cube.mjs` — cube representation and move tables (cubejs, MIT).
- `twophase.mjs` — Kociemba two-phase solver with pruning tables (cubejs, MIT).
- `LICENSE` — MIT.

Node 22, pure stdlib, no network, no clock reads, no environment secrets.
