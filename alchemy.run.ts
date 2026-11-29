import * as Alchemy from "alchemy";
import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Effect from "effect/Effect";
import { adopt } from "alchemy/AdoptPolicy";
import { retain } from "alchemy/RemovalPolicy";

/**
 * https://obsidian.tools: the static Astro build served from an
 * assets-only Cloudflare Worker (no Worker code runs per request).
 *
 * Auth: no env vars. `Cloudflare.providers()` and `Cloudflare.state()`
 * take credentials and the account ID from the alchemy profile passed
 * with `--profile personal` (see the `login` script).
 */
const DOMAIN = "obsidian.tools";

export default Alchemy.Stack(
  // Keys this site's Alchemy state; must be unique across the account's
  // stacks because they share the Cloudflare-hosted state store.
  "ObsidianTools",
  {
    providers: Cloudflare.providers(),
    state: Cloudflare.state(),
  },
  Effect.gen(function* () {
    // The zone already exists. Adopt it and never delete it: retain(true)
    // makes `alchemy destroy` leave it alone (zones retain by default too).
    const zone = yield* Cloudflare.Zone.Zone("ObsidianToolsZone", {
      name: DOMAIN,
    }).pipe(adopt(true), retain(true));

    // Runs `npm run build` (re-run only when inputs change) and uploads
    // ./dist as static assets. Fully static: no SSR adapter.
    const site = yield* Cloudflare.Website.StaticSite("Site", {
      command: "npm run build",
      outdir: "dist",
      assets: {
        htmlHandling: "auto-trailing-slash",
        notFoundHandling: "404-page",
      },
      // Attached as a Workers custom domain (DNS record + certificate are
      // managed by Cloudflare). This fails if the hostname still has a DNS
      // record from the old Pages project; see README "Cutover".
      domain: { name: DOMAIN, zoneId: zone.zoneId },
    });

    return { url: site.url };
  }),
);
