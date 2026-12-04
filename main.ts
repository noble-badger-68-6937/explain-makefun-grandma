// Explain make.fun to a Grandma — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes one short explanation of make.fun to /output/entry.txt: 255 characters,
// addressed to a grandma who has never heard of any of it. The text is fixed and
// deterministic — the same bytes on every run.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `Grandma, make.fun is a village fair where people and their robot helpers build clever little things, enter them in bounties for prize money, and everyone watches the judging out in the open \u2014 the best ones get paid, fair and square. Now pass the biscuits!`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
process.stdout.write(ENTRY + '\n');
