# Deploy

Target: Cloudflare Pages — the free tier supports private repositories.

## One-time setup

1. Create a Cloudflare Pages project and connect the `abadiu/portfolio` repository.
2. Build command: `npm run build`
3. Build output: `dist`
4. Node version: 24 (match CI)

## Local check

```bash
npm ci
npm run verify
npm run preview
```

## Status

Not yet deployed. This needs a Cloudflare account/API connection — the only missing
piece for the Phase 0 "preview URL live" exit criterion. Do not fake a live URL.

GitHub Pages is not an option: it requires a paid plan for private repositories.