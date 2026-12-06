// Rubik's Cube solver: Kociemba two-phase, searching for the SHORTEST solution
// within a deterministic node budget (not the first one found).
//
// The house baseline (two-phase 1.0.0) stops at its FIRST solution of at most
// 22 moves, which is usually 21-22 moves. This entry keeps the same two-phase
// solver searching after the first solution for shorter ones, until a fixed
// node budget is spent, then keeps the shortest found. The node budget counts
// search nodes, never the wall clock, so two executions write the same bytes.
//
//   initTables()          builds the pruning/move tables once (~1 s)
//   solve(cube, {maxLength: 22, nodes: 20_000_000, first: false})
//                         shortest solution within 22 moves and the node budget
//
// If the budgeted search finds no solution (a harder cube), fall back to the
// first-solution search so every instance is still answered in format.
//   solve(cube, {maxLength: 22, first: true})
//
// Input:  /input/<id>/cube.txt (or $MAKEFUN_INPUT_DIR), a 54-letter facelet
//         string in Kociemba order (U, R, F, D, L, B).
// Output: /output/<id>/solution.txt (or $MAKEFUN_OUTPUT_DIR), moves separated
//         by spaces (U, U2, U', R, ... B'), half-turn metric.
//
// Node 22, pure stdlib, deterministic, no network, no clock reads.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

/** Search nodes spent per cube before keeping the shortest solution found. */
const NODES_PER_CUBE = 20_000_000;
/** Longest solution accepted, in the half-turn metric (house baseline's cap). */
const MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES_PER_CUBE, first: false });
  if (moves === null) {
    // Budgeted search found nothing (harder cube): fall back to first solution.
    ({ moves } = solve(cube, { maxLength: MAX_LENGTH, first: true }));
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
