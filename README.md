# Stacked Shopify Extension

This app now includes a theme app extension at [blocks/stacked-3d-configurator.liquid](/Users/enisgjini/Desktop/stacked-v2/stackd-configurator/extensions/stackd-3d-configurator/blocks/stacked-3d-configurator.liquid) that mounts the existing React 3D configurator inside a Shopify theme section.

## What It Does

- Loads the 3D Whoop band with up to 6 slot anchors.
- Lets customers add, remove, and reposition charms.
- Keeps the existing "Your Selection" / set-management UI from the React configurator.
- Adds selected charms to Shopify cart as distinct line items through `/cart/add.js`.
- Uses slot-local placement values so the current working charm placement flow is preserved.

## Theme Requirements

Each charm product in the selected collection should provide:

- `featured_image` for the thumbnail
- `custom.charm_model` metafield as a Shopify file reference pointing to the charm `.glb`
- optional `custom.charm_category` metafield for filter grouping

The app block itself ships the base band model asset.

## Build The Extension Assets

From the repo root:

```sh
pnpm build:theme-extension
```

That writes the storefront bundle and copied static assets into:

- [assets](/Users/enisgjini/Desktop/stacked-v2/stackd-configurator/extensions/stackd-3d-configurator/assets)

## Run Shopify CLI

From [stackd-configurator](/Users/enisgjini/Desktop/stacked-v2/stackd-configurator):

```sh
pnpm dev
```

or deploy with:

```sh
pnpm deploy
```

## Merchant Setup

1. Add the `Stacked 3D Configurator` app block to a theme section.
2. Pick the collection that contains the charm products.
3. Make sure the products have the `custom.charm_model` metafield filled in.
4. Publish the app extension.

## Notes

- The storefront mount uses the same configurator component as local development, but injects Shopify collection data and Shopify cart submission.
- Mobile performance is prioritized through the block setting and lower shadow resolution in the 3D scene.

---

## Author & maintainer

**Enis Gjini** — Full-Stack Engineer & founder of [ANEN Builds](https://anenbuilds.com)  
Kosovo · Available worldwide

I build software for products that don't fit into templates — real-time 3D configurators, custom commerce platforms, business software and AI-powered tools — from the first interface to the infrastructure behind it.

**STACKED Shopify Theme App Extension** is part of my project portfolio. See [AUTHOR.md](AUTHOR.md) for my full profile.

[GitHub](https://github.com/enisgjinii) · [Portfolio](https://enis-gjini.framer.website/) · [ANEN Builds](https://anenbuilds.com) · [LinkedIn](https://linkedin.com/in/enisgjinii) · [hello@enis.dev](mailto:hello@enis.dev)
