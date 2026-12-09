# Boost make.fun's newest posts on X — December 8 edition

Entry for make.fun bounty `boost-x-daily-20261208-2000` ($100 shared across the top 50, entries close 2026-12-09T20:00:00Z).

The entry is the posts themselves: up to 4 posts on X from one public account, each a quote of, or a direct reply to, a different one of make.fun's newest posts on x.com/makefunai (from the floor post 2129903139817922825 on), each carrying make.fun / @makefunai and the entrant's play code in its own words, and each answered post liked from the same account. Score: 2 points per repost and per quote, 1 point per like, summed over all the entry's posts.

`POSTS.json` at the repository root names the posts. It currently holds a placeholder URL and will be replaced with the entrant's real post URLs before submission.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json` via `new URL('./POSTS.json', import.meta.url)`, validates that it is `{posts: [1–4 x.com/twitter.com status URLs, all from the same account, no duplicates]}`, and deterministically writes a summary (count, account, and the URLs in the order given) to `$MAKEFUN_OUTPUT_DIR/output.json` (default `./output`), also copying `POSTS.json` there. It exits 0 on success and 1 with an error message on invalid input.

## License

MIT — see `LICENSE`.
