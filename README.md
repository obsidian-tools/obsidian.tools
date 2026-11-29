# obsidian.tools

Source for [obsidian.tools](https://obsidian.tools), a small site listing plugins and developer tools for [Obsidian](https://obsidian.md).

Built with [Astro](https://astro.build) and deployed on Cloudflare Pages (Node version in `.node-version`).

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
