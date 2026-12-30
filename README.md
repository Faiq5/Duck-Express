# Duck Express: Subject-Verb Agreement

A grammar game for Class 11 and 12 students. Station 1: play / plays.

## Put it online

1. On github.com, create a new repository called `duck-express`.
2. Upload everything **inside** this folder: `public`, `tests`, `wrangler.jsonc` and `README.md`.
3. In Cloudflare: Workers & Pages > Create application > Import a repository (Get started)
   > choose `duck-express`.
4. Project name: `duck-express`. Build command: leave empty. Deploy command: `npx wrangler deploy`.
   Then select Save and Deploy.

   If `duck-express` is not in the list: on GitHub, open your profile picture > Settings >
   Applications > Installed GitHub Apps > Cloudflare Workers and Pages > Configure, and add it.
5. In the new project: Settings > Domains & Routes > Add > Custom domain >
   `duck-express.thekairoseducation.com`.

## Files

- `public/questions/station1.js` - **the question bank** (edit this to change questions)
- `public/game.js` - how the game works, and the drawings of the characters
- `public/scenes.js` - the pictures for the added sentences
- `public/style.css` - colours and layout
- `public/index.html` - the page
- `public/fonts/` - the fonts and their licences (no calls to Google)
- `tests/` - plays through the game and reports problems (needs Python and Playwright)

The first page offers Teach me (the tutorial), Play, and Exam practice (not built yet). Exam practice is locked until a student gets 5 Hard sentences right.
There is no sign-up: this is saved in the student's own browser.

Each level has 40 sentences. A game is 8 of them, picked at random, with the ones the student has not
seen yet coming first. Every set of 8 keeps the same mix (see `RATIO` in `public/game.js`).
To add a question, put it at the end of its level. For a second noun that can mislead add `trick: true`,
and for a new idea add `mystery: true`. Easy and Medium questions also need a `picture:`.

Students' carriages and stamps are saved in their own browser only.
