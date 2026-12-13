# Orilla website

This Astro site introduces [Orilla Core](https://github.com/orilla-video/orilla) and links to the [developer guides](https://github.com/orilla-video/docs) and installation instructions. It builds from this repository alone. To run the video platform, follow the Core installation instructions.

## Run locally

Use Node.js 22.23.1 and pnpm 11.26.0. With Node installed, you can install the pinned package manager with `npm install --global pnpm@11.26.0`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local site](http://127.0.0.1:5180). Edit `src/pages/index.astro` and `src/styles/site.css`. For a local build, run `pnpm check`, `pnpm build` and then `pnpm preview` after stopping the development server.

## Set public links

Copy [.env.example](.env.example) to `.env` for local overrides. Use full public origins without paths or trailing slashes. Set `PUBLIC_SITE_URL` to this site and `PUBLIC_DOCS_URL` to the guides. Keep installation links pointed at the deployment guide. Visitors get their workspace URL from their own administrator.

These values are public and used at build time. Never place credentials in them. Rebuild after changing a URL.

## Search and sharing

The site builds `/robots.txt`, `/sitemap.xml`, `/llms.txt` and the canonical and social metadata from the two public origins. Use HTTPS origins for production. The home page is the only indexable page. The Nginx container redirects `/index.html` to `/` and serves the error page with HTTP 404 for missing URLs. Configure the same behavior on other hosts.

Run `pnpm build` followed by `pnpm test` to verify the generated links, social card, structured data and visible answers. Keep the FAQ and its source links in `src/site.ts` so search metadata stays in sync with the page.

## Deploy

Changes on `main` deploy independently to [orilla-site.orbicloud.app](https://orilla-site.orbicloud.app/) through a signed GitHub push webhook to Coolify. Forks need their own deployment configuration.

Publish `dist/` at the domain root or build the Nginx image. In Coolify, use the Dockerfile build pack, repository root as the build context, `/Dockerfile`, and container port 80. Supply the public URLs as **build arguments**. The container build ignores local environment files.

```sh
docker build --target public-site -t orilla-site \
  --build-arg PUBLIC_SITE_URL=https://www.example.com \
  --build-arg PUBLIC_DOCS_URL=https://docs.example.com .
docker run --rm -p 127.0.0.1:8080:80 orilla-site
```

Replace the example origins before deploying. Test the home page, sample video, links and mobile navigation.

## Licensing

[AGPL-3.0-only](LICENSE). The [Orilla marks](TRADEMARKS.md) are reserved. See [third-party notices](NOTICES.md) and [media credits](public/media/SOURCES.md).
