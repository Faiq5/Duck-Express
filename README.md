# Duck Express: Subject-Verb Agreement

A grammar game for Class 11 and 12 students. Station 1: play / plays. Station 2: has / have. Station 3: is / am / are.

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

- `public/questions/station1.js` - **the Station 1 question bank** (play / plays; edit this to change questions)
- `public/questions/station2.js` - **the Station 2 question bank** (has / have)
- `public/questions/station3.js` - **the Station 3 question bank** (is / am / are)
- `public/questions/exam.js` - **the Exam practice question bank**
- `public/exam.js` - how Exam practice works
- `public/game.js` - how the game works, and the drawings of the characters
- `public/scenes.js` - the pictures for the added Station 1 sentences
- `public/scenes2.js` - the pictures for Station 2
- `public/scenes3.js` - the pictures for Station 3
- `public/style.css` - colours and layout
- `public/index.html` - the page
- `public/fonts/` - the fonts and their licences (no calls to Google)
- `tests/` - plays through the game and reports problems (needs Python and Playwright)

The first page has a card with a tab for each station, Teach me (the tutorial) and Play. Exam practice is a separate
button below the card, because it is not part of any station.
Station 2 opens when a student finishes any Station 1 level. A student who already knows Station 1 can
"Skip test": 5 Station 1 Hard sentences, where 4 right open Station 2 and 5 right also open Exam practice.
Station 3 works the same way: any Station 2 level opens it, or 4 of 5 Station 2 Hard sentences.
Exam practice also opens when a student gets 5 Hard sentences right in the usual unlock test.
There is no sign-up: all of this is saved in the student's own browser.

## Exam practice

Each question has four full sentences and one is correct. Nothing is marked until the end.

| Level | What it asks | Paper | To open the next level |
| --- | --- | --- | --- |
| 1 | Simple sentences | 5 questions, 7:30 | 4 marks |
| 2 | A second noun that can trick | 5 questions, 7:30 | 4 marks |
| 3 | New ideas | 5 questions, 7:30 | 4 marks |
| 4 | Full paper: all of them mixed | 10 questions, 10:00 | top level |

The questions are in `public/questions/exam.js`. Each one stores the two tested words with their wrong forms, and the
game builds the four choices from them. Levels 1 to 3 have 80 questions each: 40 on play / plays, then 40 on has / have
and is / am / are. Level 4 takes questions from those three levels, plus 60 made by joining two Play sentences from
different stations. Every paper includes all three verb types (see `RECIPE` in `public/exam.js`).
If a student changes a Play sentence, change its joined copy in Level 4 too.

## Sounds

All sounds are made by the browser, so there are no audio files. `public/sounds.js` holds them (three first-page
tunes, three playing tunes, and click, right, wrong, success and try-again sounds) and `public/music.js` decides
when each one plays. Sound starts at the first tap, is silent during the 5-question tests and Exam practice papers,
and the speaker button turns it off (remembered in the student's browser).

`public/sounds.html` is a listening page for choosing between them. The choices it saves stay in that browser only;
to change the sounds for everyone, edit `picks` at the top of `music.js`.

## Station questions

Each station level has 40 sentences. A game is 8 of them, picked at random, with the ones the student has not
seen yet coming first. Every set of 8 keeps the same mix (see `RATIO` in `public/game.js`).
To add a question, put it at the end of its level. For a second noun that can mislead add `trick: true`,
and for a new idea add `mystery: true`. Easy and Medium questions also need a `picture:`.
`many: true` means the sentence takes the form without S in Station 1 ("play"), "have" in Station 2 and "are" in
Station 3. In Station 3, `verb:` is the correct answer itself: "is", "am" or "are".

Students' carriages and stamps are saved in their own browser only.
