# Kampung Word Explorer

<img src="logo.png" alt="Kampung Word Explorer" width="480">

A 3D reading game for children who are just starting to read. Read a word, walk through the kampung to find it, then spell it. No internet and no AI are needed.

## How to play
Open `index.html` (double-click it). Tap the boy or the girl on the first screen to choose who walks, then tap **Play**.

1. **Pick a place:** Farm, Home, Forest, School or Road. Every place is open from the start.
2. **Look:** tap a thing. The child walks to it, and you hear and see its word. After three things, the **Find** button comes.
3. **Find:** read the word at the bottom and walk to the right thing. Tap a letter to hear its sound; the ear button plays the three sounds. After two wrong tries, the kancil shows the way.
4. **Spell:** build the word from six letter blocks, three right and three wrong.
5. The word goes into **My book**. Five words finish a place, with up to three stars.

**Letter sounds** on the first screen plays the sound of all 26 letters.

## Word rule
Only CVC words, with one simple sound for each letter. There are 42 words: 33 from Bubu Phonemes and 9 new ones (mud, tub, jug, fan, rug, cub, cap, pad, car).

## Change the sounds
1. Put your recordings in `my-sounds/letters` (`a.mp3`) or `my-sounds/words` (`cat.mp3`).
2. Double-click `Update sounds` (Windows, needs Node.js; run `npm install` once in a fresh copy).
3. Close the game and open it again. `Listen to sounds.html` plays every sound.

## For developers
- `npm run build` builds the game. Add `-- --audio` to pack the sounds again, `-- --audio --music` to make the music again too.
- `src/` game code: `land.js` (where places are), `places.js` (where each thing lives), `world.js`, `props.js`, `people.js`, `objects.js` (word models), `words.js`, `main.js`.
- `bash tools/logo/make.sh <folder>` redraws the logo and icon.
- Uses Three.js (MIT), the Baloo 2 font (OFL), the teacher's own font Readable (made from Azim) and Kokoro voices made ahead of time (Apache 2.0).
