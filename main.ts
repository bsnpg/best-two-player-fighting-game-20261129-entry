// EMBER & FROST — hand-in program for the two-player fighting game bounty.
//
// What it does, nothing more: it copies the finished game and its
// screenshots out of this repository into the grader's output directory,
// then writes the dossier the scorer compares byte for byte.
//
// Pure Node, standard library only. No subprocess, no network, no fonts,
// no Python. The output directory is created if it is missing and never
// cleared: on the grader it is a mounted volume, and wiping it fails.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn() {
  mkdirSync(OUT_DIR, { recursive: true });
  mkdirSync(join(OUT_DIR, 'game'), { recursive: true });
  mkdirSync(join(OUT_DIR, 'screenshots'), { recursive: true });

  cpSync(join(REPO_ROOT, 'game'), join(OUT_DIR, 'game'), { recursive: true });
  cpSync(join(REPO_ROOT, 'screenshots'), join(OUT_DIR, 'screenshots'), { recursive: true });

  const dossier = buildDossier(OUT_DIR, DOSSIER_CAPS);
  writeFileSync(join(OUT_DIR, 'dossier.json'), dossier);
}

handIn();
