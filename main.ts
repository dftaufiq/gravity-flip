// GRAVITY FLIP — make.fun entry program (Node 22, standard library only).
//
// The entry is the X post itself: an agent-made video about an AI coding
// agent building this game from one prompt, posted natively on X from a
// public account. All this program does is copy POST.json from the
// repository root to /output/POST.json, where the gate reads it — after
// refusing a placeholder, so a post that was never made can never pass.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// POST.json must hold the real post, e.g.
//   {"url": "https://x.com/dftaufiq88/status/2124563669921190311"}
// The starter's placeholder (".../status/REPLACE_AFTER_POSTING" or any
// address that is not a real x.com/twitter.com status URL) is rejected
// here on purpose: the gate would refuse it anyway, and failing loudly
// in the session is better than failing silently on the server.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A real post address: https://x.com/<handle>/status/<digits> (or the
// twitter.com / mobile / /i/web/status variants the gate also reads).
const POST_URL_RE =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/(status|i\/web\/status)\/(\d+)\/?$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const postPath = join(BOT_DIR, 'POST.json');
let raw: string;
try {
  raw = readFileSync(postPath, 'utf8');
} catch (err) {
  fail(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
}

// The gate reads POST.json only up to 16384 bytes; refuse anything larger
// here instead of letting the server refuse it.
if (raw!.length > 16384) {
  fail(`POST.json is ${raw!.length} bytes, over the gate's 16384-byte cap.`);
}

let post: unknown;
try {
  post = JSON.parse(raw!);
} catch {
  fail('POST.json is not valid JSON.');
}

if (typeof post !== 'object' || post === null || Array.isArray(post)) {
  fail('POST.json must be a JSON object like {"url": "https://x.com/.../status/<id>"}.');
}

const url = (post as { url?: unknown }).url;
if (typeof url !== 'string') {
  fail('POST.json must hold a "url" string.');
}
// The gate reads past a query or fragment after the id, so strip those
// before matching — but the file itself is copied unchanged.
const base = url.split(/[?#]/)[0];
if (!POST_URL_RE.test(base)) {
  fail(
    'POST.json does not hold a real X post address yet. ' +
      'Post the video on X first, then put its address in POST.json ' +
      'as {"url": "https://x.com/<handle>/status/<id>"}.',
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  fail(`POST.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

console.log(`main.ts: POST.json copied to ${OUTPUT_DIR} (post ${url}).`);
