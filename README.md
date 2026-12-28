# Website with AI Course

The course website for students of coHub's Website with AI Course, in Khmer and English.
It is for business owners, CEOs, management teams, and people who want to build technology with AI but have no IT background.
It has the lesson slides, how three kinds of website are made step by step (landing page, online shop, POS system), a word library, sentences to copy into an AI, and a checklist for going online.

There is nothing to install or build. To see it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Where things are

| To change | Open |
|---|---|
| Steps, lessons, sentences, the three processes, checklist | `js/content.js` |
| Words | `js/words.js` |
| Slides | `slides/lesson-1.html` and so on |
| The two example websites in lesson 8 | `famous/` |
| Samples opened from lesson 9: Mini App and Google Sheets setup | `sites/telegram/`, `sites/sheets/` |
| Colours and layout | `css/site.css` |
| Pictures in the word library | `js/visuals.js`, `css/visuals.css` |

**Add the slides of a lesson:** put the file in `slides/`, then in `js/content.js` change that lesson's `slides: null` to `slides: "slides/lesson-2.html"`.

**Add a recorded lesson:** change that lesson's `video: null` to the link of the video.

## Keep out of this folder

Everything here can be read by anyone who opens the website. Do not add recording scripts, teacher notes, passwords or customer information.
`practice/cafe-order.html` has one mistake on purpose. Do not fix it here.

## Hosting on GitHub Pages

The site is live at https://chenglyqin-stack.github.io/Website-with-AI-Course/ (the capital letters matter). Every push to this branch updates it. All paths are relative; keep them that way. `.nojekyll` tells GitHub to serve the files as they are.
To turn it on: Settings, Pages, Deploy from a branch, choose the branch and `/ (root)`. A free account needs a public repository.
A public repository also shows every earlier version. To open only some lessons, publish from a new repository that holds only those files.

## Still to do

- A native speaker checks the Khmer. It is an AI draft.
- Remove the `robots` line from `index.html` if Google should find the site.

Photos in `famous/`: Amazon Berkeley Objects, credit Amazon.com, CC BY 4.0. Keep the credit on those pages.
Photos in `slides/`: from Start Bootstrap templates, MIT License. The example screenshots in lesson 8 keep the Amazon credit.
Coffee photo: Rachel Michetti, CC0. Fonts: Outfit and Kantumruy Pro, SIL Open Font License.

## Pictures and numbers in the process pages

- `img/steps/` holds screenshots of pages that were really made: `examples/landing.html` in this repo, and the sample data of the coHub shop system.
- `examples/landing.html` uses 3 photos from "Business Casual" by Start Bootstrap (MIT licence). Keep the note at the top of the file.
- Time and money are in `KINDS` and `SOURCES` in `js/content.js`. Checked on 28 December 2026. Where `estimate` is set, the time is our own estimate. Check the prices again before a new class.
