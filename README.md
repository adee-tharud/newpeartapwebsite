# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## PearTap production SEO

`npm run build` prerenders the homepage and writes the deployable site to `dist/`. Use this build command in Cloudflare Workers Builds so the deployed homepage includes the page content in its initial HTML.

- Configure Workers Static Assets with `assets.not_found_handling = "404-page"` so unknown URLs return the included `404.html` with HTTP status 404. [Cloudflare custom 404 pages](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)
- Permanently redirect `http://www.peartap.com/` and the apex domain `peartap.com` to the HTTPS canonical host `https://www.peartap.com/`. Preserve paths and query strings.
- After publishing, check `/robots.txt` and `/sitemap.xml` on the canonical host, then submit the sitemap in the verified Google Search Console property.
