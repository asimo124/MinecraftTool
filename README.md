# Crafting Planner

Enter what you have in Minecraft and see what you can build. Vue 3 frontend for the
`/api/minecraft` endpoints in the `recipes_laravel` repo.

## Develop

Start the Laravel containers (API on http://localhost:8080), then:

    npm install
    npm run dev      # http://localhost:5173 (the API's CORS settings allow this port)
    npm test

## Login

Every page needs a login, and so does the API (`auth:sanctum`). Accounts are the `users` in
`recipes_laravel`, the same ones MyBudgetLP uses. Sessions last as long as the API allows
(`sanctum.expiration`). Inventories stay in the browser and aren't tied to an account.

## Deploy

1. Copy `.env.example` to `.env.production` and set `VITE_API_URL`.
2. `npm run build`, then serve `dist/`.
3. Send unknown paths to `index.html`, e.g. nginx `try_files $uri /index.html;`.
4. Add the site's address to `CORS_ALLOWED_ORIGINS` in the API's `.env`.

## Theme

- `theme/palette.cjs`: the Minecraft palette, used by Tailwind in place of the template's colors.
- `theme/recolor.cjs`: swaps colors hard-coded in the template's CSS on every build.
- `src/assets/minecraft-theme.css`: the few rules that need more than a color swap.

Restart `npm run dev` after changing `recolor.cjs`.

## Template

`src/assets/template/` and `tailwind.config.cjs` come from the Admina template (ThemeForest).
To update it, replace the files in that folder; the theme is applied at build time. `style.scss`
leaves out the template's demo-page styles (`homes/index`).
Its license doesn't allow redistributing the source, so keep this repo private.
