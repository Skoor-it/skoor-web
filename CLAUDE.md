# skoor-web: the website skoor.it

**The name is always written SK00R: capitals, two zeros, the zeros always slashed like the logo
(titles: Skoor Condensed; running text: the normal font and weight, only the zeros slashed). Never
Skoor, Sk00r or SKOOR** (D43, hard rule): every text,
title, alt text and e-mail. Only the domain skoor.it, e-mail addresses, the font name "Skoor Condensed",
file names and the screen-reader-only text of the slogan keep the old spelling.

The rules of the main repository (`Skoor-it/skoor-app`, CLAUDE.md) apply here too: plain words,
UK English, every text in English **and** Dutch, buttons never hidden (disabled, saying why), the
house colours, and the design board first: a page changes on its board (58–64) before it changes
here. See README.md for where everything is.

**One temporary branch per task** (as in the main repository's CLAUDE.md): commit on
`task/<short-name>`, and merge into `main` with one push only when the task is finished and
checked, then delete the branch. A push to `main` publishes the site and starts runs.

Checks before saying something works: `npm run build`, `npm test` (report the count), and
screenshots of the changed page on a phone (390 wide) and a computer (1440 wide), English and
Dutch. No model names anywhere in the repository.
