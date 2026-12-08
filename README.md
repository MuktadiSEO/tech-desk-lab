# TechDeskLab

Source for [techdesklab.com](https://techdesklab.com) — independent buying guides for home office and freelancer gear.

## Stack

- [Astro](https://astro.build) static site, content collections for guides
- Plain CSS design system, no client-side framework
- Output is plain HTML (`build.format: 'file'`) so URLs have no trailing slash

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # static output in dist/
npm run preview  # preview the build
```

## Adding a guide

Create a Markdown file in `src/content/guides/` with the frontmatter fields defined in `src/content.config.ts`. The slug is the file name and becomes `/guides/<slug>`.

## Site settings

`src/config.ts` holds the site name, contact email and the `affiliateLive` flag. Keep `affiliateLive` set to `false` until an affiliate program account is approved and links are added.
