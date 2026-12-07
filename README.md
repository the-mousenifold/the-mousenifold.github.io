# The Mousenifold

Lyrics site for The Mousenifold, live at https://the-mousenifold.github.io

## Adding or changing a song

Edit `songs.js` only. You can do it straight on github.com: open `songs.js`, click the pencil icon, edit, then "Commit changes". The site updates about a minute later.

Each song is a block like this:

```js
  {
    title: "Song title",
    note: "",
    lyrics: `
(Verse 1)
First line
Second line

(Chorus)
Chorus line
`,
  },
```

* Leave an empty line between verses and choruses.
* A line in brackets at the start of a block, like `(Chorus)`, becomes its label. Blocks labelled as a chorus get a different colour.
* A whole line in brackets anywhere else, like `(Shaaahd)`, is shown as a backing vocal.
* Do not use the backtick character inside the lyrics.
* Songs appear in the same order as in the file.

## Files

* `index.html`: the page
* `songs.js`: the lyrics
* `app.js`: builds the setlist and lyrics, draws the manifold
* `style.css`: the look
