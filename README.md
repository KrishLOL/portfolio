# srikrishna-venugopal-portfolio

My portfolio. One page with anchor links, plus a page for each project.

Built with Next.js (App Router), TypeScript and Tailwind CSS v4, exported as plain static files. Dark only, no analytics, no cookies.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the static site to out/
```

## Add or edit a project

Projects are typed objects in `content/projects/`. To add one:

1. Copy an existing file, say `dishpatch.ts`, and change the fields. `Project` in `content/types.ts` lists them all.
2. Add it to the array in `content/projects/index.ts`.
3. `featured: true` puts it in the main list. `false` puts it under More work.
4. Leave out `sections` if it only needs a card and no page of its own.

Personal details, experience, skills and education are in `content/site.ts`.

## Images

Everything in `public/images/` is already resized WebP (1600 px wide at most), because a static export has no image server to do it on request. Keep new images under about 150 KB and give every one real alt text.

The schematic crops on the TSSI/RTML page are my Altium export with the colours inverted so they sit on the dark background. The full sheet is left as exported.

## Design notes

- Type: Schibsted Grotesk for text, IBM Plex Mono for labels and specs, both self-hosted through `next/font`.
- One accent colour, copper `#C98A5B`, used only for links, focus rings and status tags. It passes WCAG AA on the `#0E0E10` background (6.7:1).
- Section labels use PCB reference designators (U1 Projects, J1 Experience, and so on). That's the only electrical theme on the site.
- Corners are 3 px and borders are 1 px hairlines. No shadows, no scroll animations.

## Deploy

Vercel picks up a Next.js static export with no extra config:

1. Push this repo to GitHub.
2. On vercel.com, choose Add New → Project and import the repo. Keep the defaults.
3. Under Settings → Environment Variables, set `NEXT_PUBLIC_SITE_URL` to the final address, e.g. `https://srikrishna-venugopal.vercel.app` or a custom domain. Canonical URLs, the sitemap and the Open Graph image all use it.
4. Under Settings → Domains, add the domain and set the DNS records Vercel shows you at your registrar.
