# Duck Express: Subject-Verb Agreement

A grammar game for Class 11 and 12 students. Station 1: play / plays.

## Put it online

1. On github.com, create a new repository called `duck-express`.
2. Upload everything **inside** this folder: `public`, `wrangler.jsonc` and `README.md`.
3. In Cloudflare: Workers & Pages > Create application > Import a repository (Get started)
   > choose `duck-express`.
4. Project name: `duck-express`. Build command: leave empty. Deploy command: `npx wrangler deploy`.
   Then select Save and Deploy.

   If `duck-express` is not in the list: on GitHub, open your profile picture > Settings >
   Applications > Installed GitHub Apps > Cloudflare Workers and Pages > Configure, and add it.
5. In the new project: Settings > Domains & Routes > Add > Custom domain >
   `duck-express.thekairoseducation.com`.

## Files

- `public/index.html` - the whole game
- `public/fonts/` - the fonts and their licences (no calls to Google)

Students' carriages and stamps are saved in their own browser only.
