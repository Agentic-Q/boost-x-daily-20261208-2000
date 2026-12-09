// Boost make.fun's newest posts on X — December 8 edition entry program.
// Node 22, standard library only, no network access, fully deterministic.
//
// The real entry is the set of posts on X named in POSTS.json. This program
// reads that file from beside itself, checks its shape, and writes a small
// deterministic summary into the output directory, together with a copy of
// POSTS.json itself so the grader can read the list from /output.

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const postsFile = new URL('./POSTS.json', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? './output';

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

let raw;
try {
  raw = readFileSync(postsFile, 'utf8');
} catch (err) {
  fail(`POSTS.json could not be read: ${err.message}`);
}

let data;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${err.message}`);
}

if (data === null || typeof data !== 'object' || Array.isArray(data) || !Array.isArray(data.posts)) {
  fail('POSTS.json must be an object of the form {"posts": [...]}');
}

const posts = data.posts;
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must list between 1 and 4 posts, got ${posts.length}`);
}
if (new Set(posts).size !== posts.length) {
  fail('POSTS.json must not list the same post more than once');
}

const pattern = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)\/?$/;
let account = null;
for (const post of posts) {
  if (typeof post !== 'string') fail(`each post must be a string URL, got ${typeof post}`);
  const match = pattern.exec(post);
  if (!match) fail(`not an x.com/twitter.com status URL: ${post}`);
  const handle = match[2].toLowerCase();
  if (account === null) account = handle;
  else if (handle !== account) fail(`all posts must come from one account: ${post}`);
}

mkdirSync(outDir, { recursive: true });
const summary = { count: posts.length, account, posts: [...posts] };
writeFileSync(join(outDir, 'output.json'), JSON.stringify(summary, null, 2) + '\n');
copyFileSync(postsFile, join(outDir, 'POSTS.json'));
