# Staff Credit — Netlify Deployment

This project deploys to **Netlify** using TanStack Start's Nitro build with the
`netlify` preset (SSR runs as a Netlify Function, the client bundle is served as
static assets).

## Deploy steps

1. Push the repo to GitHub (Lovable → Connect to GitHub).
2. In Netlify: **Add new site → Import from GitHub** → pick this repo.
3. Netlify reads `netlify.toml` automatically:
   - Build command: `npm ci --legacy-peer-deps && npm run build`
   - Publish directory: `dist`
   - Node version: `22`
   - `NITRO_PRESET=netlify`
4. Add the environment variables below, then **Deploy site**.

The build emits:

- `dist/` — static client assets, plus generated `_redirects` and `_headers`
- `.netlify/functions-internal/server/` — the SSR function (auto-detected)

Do **not** add manual redirect rules; Nitro writes them.

## Environment variables (Netlify → Site settings → Environment variables)

Required for every deploy context (Production, Deploy previews, Branch deploys):

| Variable | Used by | Notes |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | browser | build-time inlined |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | browser | publishable key, safe to expose |
| `VITE_SUPABASE_ANON_KEY` | browser | build-time inlined |
| `VITE_SUPABASE_PROJECT_ID` | browser | build-time inlined |
| `SUPABASE_URL` | server functions | same value as the VITE one |
| `SUPABASE_PUBLISHABLE_KEY` | server functions | auth middleware |
| `SUPABASE_PROJECT_ID` | server functions | project identifier |
| `SUPABASE_SERVICE_ROLE_KEY` | server functions | **optional** for admin actions (delete user, create admin, clear audit logs) |

The `VITE_*` values are the ones already present in this project's `.env`.
`SUPABASE_SERVICE_ROLE_KEY` is **not** exposed by Lovable Cloud — if you deploy
to Netlify against a Supabase project you own, take the service role key from
that project's API settings. Without it the app still runs; only the
admin-privileged server actions fail.

Never commit the service role key — set it only in Netlify's UI.

## Local verification

```bash
NITRO_PRESET=netlify npm run build
```

Should finish with `dist/` and `.netlify/functions-internal/server/` present.

## Troubleshooting

### Build fails during initialization
- Ensure Node 22 is being used (check `.nvmrc` file)
- Verify all environment variables are set in Netlify dashboard
- Check that `npm ci --legacy-peer-deps` runs successfully

### SSR Function errors
- Verify `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` are set in Netlify
- Check function logs in Netlify dashboard

## Notes

- Lovable's in-editor preview always builds with the Cloudflare target; the
  Netlify preset only applies when Netlify runs the build.
- Node 22 is pinned in `netlify.toml` and `.nvmrc`.
- Using npm instead of bun for better compatibility with Netlify's build environment.
