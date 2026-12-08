# The Mousenifold

Lyrics site for The Mousenifold, live at https://the-mousenifold.github.io

## Adding or changing a song

Edit `songs.js` only. You can do it straight on github.com: open `songs.js`, click the pencil icon, edit, then "Commit changes". The site updates about a minute later.

Each song is a block like this:

```js
  {
    title: "Song title",
    note: "",
    story: `
The background story. It is hidden behind a "Context" button under the title.

Leave an empty line between paragraphs.
`,
    lyrics: `
(Verse 1)
First line
Second line

(Chorus)
Chorus line
`,
  },
```

* `note` is an optional one liner under the title, like "to the tune of ...". Leave it as `""` if not needed.
* `story` is optional. Leave it empty (two backticks with nothing between) and it is skipped. For a clickable link, write `[the words to click](https://the-web-address)`.
* `images` is optional: pictures shown in the Context panel under the story. Upload the picture into the `images` folder, then list it as `images: [ { src: "images/picture.jpg", caption: "What it shows" } ],`. Tapping a picture opens it full size.
* A song with no story and no images gets no Context button.
* Leave an empty line between verses and choruses.
* A line in brackets at the start of a block, like `(Chorus)` or `[Chorus]`, becomes its label. Blocks labelled as a chorus get a different colour.
* A block with no label carries on the section above it (so the second half of a chorus stays chorus coloured).
* A whole line in brackets anywhere else, like `(Shaaahd)`, is shown as a backing vocal.
* Do not use the backtick character inside the story or the lyrics.
* Songs appear in the same order as in the file.

## Who are we and the meme wall

The Ontological Noise section at the end of the page comes from `about.js`:

* `ABOUT` is the text about the band. Empty line between paragraphs, links as `[words](https://address)`.
* `MEMES` is the meme wall. Upload the picture into the `memes` folder, then add a line like `{ src: "memes/my-meme.jpg", caption: "#relatable" },`. Tapping a meme opens it full size.

## Files

* `index.html`: the page
* `songs.js`: the lyrics
* `about.js`: the who are we text and the memes
* `memes/`: the meme pictures
* `app.js`: builds the setlist and lyrics, draws the manifold
* `style.css`: the look
* `images/`: pictures for the Context panels
* `mousenifold.jpg`: the figure on the first screen
