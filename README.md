# obsidian.tools

Source for [obsidian.tools](https://obsidian.tools), a small site listing plugins and developer tools for [Obsidian](https://obsidian.md).

Built with [Astro](https://astro.build) as a fully static site, and deployed with [Alchemy](https://alchemy.run) to a Cloudflare Worker that serves the build as static assets. Node version: see `.node-version` (Astro 7 needs Node 22.23.4 or newer).

## Development

```sh
npm install
npm run dev      # local dev server
npm run build    # static build to ./dist
npm run preview  # serve the build
npm run check    # type-check with astro check
```

## Adding a tool

Edit [`src/data/tools.ts`](src/data/tools.ts); each entry has a `name`, a one-line `description`, and a GitHub `repo` URL.

## Deploying

The stack is defined in [`alchemy.run.ts`](alchemy.run.ts) (stack `ObsidianTools`):

- adopts the existing `obsidian.tools` zone (retained: `alchemy destroy` never deletes it), and
- deploys a `Cloudflare.Website.StaticSite` Worker that runs `npm run build` and uploads `./dist` as static assets, with `obsidian.tools` attached as a Workers custom domain.

Credentials and the account come from the `personal` Alchemy profile (the personal Cloudflare account that owns the `obsidian.tools` zone); no environment variables are needed. The scripts always use the `prod` stage.

```sh
npm run login    # once: configure the `personal` profile's Cloudflare credentials
npm run plan     # preview changes
npm run deploy   # build and deploy
npm run destroy  # remove the Worker (the zone is kept)
```

Deploys are manual. Pushing to GitHub does not deploy anything.
