# martinemde.com

Visit **[martinemde.com](https://martinemde.com)**.

## Deploy to Cloudflare Workers

Use Node.js 22.23+, 24.22+, or 26.12+ and Bun. Worker settings live in `cloudflare.config.ts`.
The adapter generates the Worker, its `ASSETS` binding, and static files in
`.cloudflare/output/v1/`.

```sh
bun install --frozen-lockfile
bun run build
bunx --no-install cf deploy --prebuilt --dry-run
bunx --no-install cf deploy --prebuilt
```

In Workers Builds, set these commands before merging the adapter 10 upgrade:

- Build command: `bun run build`
- Deploy command: `bunx --no-install cf deploy --prebuilt`
- Non-production deploy command: `bunx --no-install cf workers versions create --prebuilt`

For the separate Cloudflare Previews feature (`CLOUDFLARE_PREVIEW_BUILD=true`),
use `bunx --no-install cf previews deploy --prebuilt` instead of the version-upload
command. Wrangler cannot deploy the adapter's new Build Output format.
