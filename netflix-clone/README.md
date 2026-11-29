# Netflix Landing Page Clone

A responsive recreation of the Netflix India landing page, built with plain HTML, CSS and a little JavaScript. **A learning project, not affiliated with Netflix.**

![Hero](screenshots/hero.png)

## What it does

- Full-screen hero with background image, headline and email sign-up form
- Email check on the form (front end only: it shows a message and sends nothing anywhere)
- Feature sections with embedded video (TV, offline downloads, watch everywhere, kids profiles)
- **FAQ accordion**: click a question to open its answer, one open at a time
- Four-column footer that becomes two columns on smaller screens
- Responsive layout with media queries

## Tech

HTML5, CSS3 (Flexbox, media queries), vanilla JavaScript. No frameworks, no build step.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```
then open http://localhost:8000

## Known limits (first draft)

- Several images and videos are loaded from Netflix's own servers (`assets.nflxext.com`). They need an internet connection and may stop working if Netflix moves them
- The Sign In button, language button and footer links do not go anywhere
- No separate mobile menu
- Layout is tuned for desktop and phones; tablets are not tuned

## Ideas to extend it

- Replace hotlinked media with local files
- Language switcher
- A Sign In page with form validation

## Disclaimer

Netflix and the Netflix logo are trademarks of Netflix, Inc. This is a personal practice project for learning front-end development.
