# Key Reach Trainer

Practice touch typing the keys that are easy to look down for: number-row reaches, symbols, shortcuts, function keys, and code.

**[Open Key Reach Trainer](https://garold664.github.io/key-reach-trainer/)**

![Key Reach Trainer preview](social-preview.png)

## Practice modes

- **Number row:** digits, finger drills, real-world formats, and numbers with words.
- **Number row + Shift:** digits and symbols, including extra practice with backtick (`` ` ``) and tilde (`~`).
- **Ring fingers:** practice reaching between the home row, number row, and optionally F2 and F8.
- **Key combos:** practice keyboard shortcuts and left/right modifier combinations.
- **TypeScript:** type short code snippets, with optional editor-style auto-closing pairs.
- **Function keys:** practice F1–F12 individually or in neighboring runs.
- **Vim in Zed:** practice interactive editing challenges and recall default Vim and Zed shortcuts. The editing exercises use a limited Vim simulator with multiline navigation and word, quote, and bracket text objects; it is not Zed itself.

Choose a style and either a fixed number of items or a timed run. Click keys in the guide to include or exclude them, and enable **Focus on my weak keys** where available to emphasize keys you miss more often. The app shows finger guidance, speed, accuracy, recent runs, and error rates. Press **Ctrl + Enter** to start a new run in any mode. Settings and practice history are saved in your browser's local storage.

The symbol and finger guidance assumes a US English keyboard layout. Some keyboard shortcuts may be intercepted by your browser or operating system; use **Skip combo** when needed.

## Run locally

Open `index.html` in a browser. The app needs no build or installation step; keep the HTML, CSS, JavaScript, and image files together. Its main page loads display fonts from Google Fonts when available.

## Deploy

The site is hosted with GitHub Pages from the `main` branch. Changes pushed to that branch are deployed automatically.

## No-arrow typing

Practice alternating between typing and Vim navigation in the No-arrow typing mode. Start with six project briefs in one file. Alternate writing notes and revising earlier lines for 60 tasks. Press Esc to navigate, v to select, and c to replace the selection in Insert mode. Use viw for a word, vi( for arguments, or v$ to select through the line ending. Arrow keys are blocked. Reset task restores the current checkpoint, and Ctrl + Enter starts a new run.

## Vim code challenge

[Practice in one file](https://garold664.github.io/key-reach-trainer/vim.html) with 35 tasks in a generated JavaScript file. Jump with a line number and G, then edit using Vim commands. Return to Normal mode to check the entire file. Each successful edit carries forward. Reset task restores the current checkpoint. Ctrl + Enter generates a fresh file. Practice literal search with `/`, `n` and `N`, matching brackets with `%`, surrounding text objects with `ysiw)` or `ysi{(`, and renaming seven occurrences with `:%s/old/new/g`. Arrow keys and pasted edits are blocked in the simulator.
