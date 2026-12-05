# Deploying to Netlify

The site is static: `npm run build` emits `dist/`. Netlify builds and serves it on the
free tier. No server runtime, and no account beyond Netlify itself.

## One-time setup

1. Push this repo to GitHub (it is public).
2. In Netlify: add a new site → import from Git → choose the repo.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Node version: 24 (also set in `netlify.toml`)
6. Deploy.

`netlify.toml` already declares the build command and publish directory, so steps 3–4
should be pre-filled.

## Local checks before pushing

```bash
npm ci
npm run verify
npm run preview
```

## Notes

- Push to `main` to redeploy.
- The repository is public, so everything in it is public. Keep client/NDA work and
  personal data out of `src/content` until you have decided to publish it.
- Netlify can also build private repositories; public is a choice here, not a requirement.
