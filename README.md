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

Credentials and the account come from the `personal` Alchemy profile; no environment variables are needed.

```sh
npm run login    # once: configure the `personal` profile's Cloudflare credentials
npm run plan     # preview changes
npm run deploy   # build and deploy
npm run destroy  # remove the Worker (the zone is kept)
```

Deploys are manual. Pushing to GitHub does not deploy anything (once the cutover below is done).

## Cutover from Cloudflare Pages

`obsidian.tools` used to be served by a Cloudflare Pages project connected to this repo through the Cloudflare Workers and Pages GitHub app. To move it to the Alchemy-managed Worker:

1. **Stop Pages auto-deploys.** In the Cloudflare dashboard, open Workers & Pages → the obsidian.tools Pages project → Settings → Builds → Branch control, and turn off automatic production (and preview) deployments. Do this before pushing these changes, so a push doesn't trigger a Pages build of the new code.
2. **Check the plan.** `npm run plan` should show `ObsidianToolsZone` adopted and `Site` / `Site/Build` created, with nothing deleted.
3. **Detach the domain from Pages.** In the Pages project → Custom domains, remove `obsidian.tools`. The site goes down from this step until step 5 finishes, so do steps 3–5 back to back.
4. **Delete the leftover DNS record.** Removing a Pages custom domain does not remove its DNS record. In the zone's DNS settings, delete the `obsidian.tools` CNAME that points at `<project>.pages.dev`. Otherwise attaching the Workers custom domain fails because the hostname already has a record.
5. **Deploy.** `npm run deploy`. Alchemy builds the site, uploads the Worker, and attaches `obsidian.tools` (Cloudflare creates the DNS record and certificate). Check https://obsidian.tools.
6. **Clean up.** Once the Worker is serving, delete the Pages project (Settings → Delete project). If nothing else in the org uses it, you can also uninstall the Cloudflare Workers and Pages GitHub app or remove this repo from its access.

To roll back before step 6: `npm run destroy`, then re-add `obsidian.tools` as a custom domain on the Pages project.
