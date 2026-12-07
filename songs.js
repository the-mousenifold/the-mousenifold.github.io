// THE MOUSENIFOLD: LYRICS
//
// This is the only file you need to edit to add or change songs.
//
// To add a song, copy one { ... } block below (including the comma after it),
// change the title, and paste the lyrics between the two backticks ` `.
//
// Each song has:
//   title   the song name
//   note    optional one liner under the title, for example "to the tune of ...". Leave "" if not needed.
//   story   optional background story. It is hidden behind a "Context" button
//           under the title. Leave it as `` (empty) and no button is shown.
//           Leave an empty line between paragraphs.
//   lyrics  the lyrics
//
// Rules for the lyrics:
//   * Leave an empty line between verses, choruses, etc.
//   * A line in brackets at the start of a block, like (Chorus), becomes its label.
//   * A whole line in brackets anywhere else, like (Shaaahd), is shown as a backing vocal.
//   * Do not use the backtick character ` inside the story or the lyrics.
//
// Songs appear on the page in the same order as here.

const SONGS = [
  {
    title: "Song one",
    note: "",
    story: `
The background story for this song goes here.

A second paragraph, if you want one.
`,
    lyrics: `
(Verse 1)
Paste the first verse here
One line per sung line

(Chorus)
Paste the chorus here
`,
  },
  {
    title: "Song two",
    note: "",
    story: `
The background story for this song goes here.
`,
    lyrics: `
(Verse 1)
Paste the lyrics here

(Chorus)
Paste the chorus here
`,
  },
  {
    title: "Song three",
    note: "",
    story: `
The background story for this song goes here.
`,
    lyrics: `
(Verse 1)
Paste the lyrics here
`,
  },
  {
    title: "Song four",
    note: "",
    story: `
The background story for this song goes here.
`,
    lyrics: `
(Verse 1)
Paste the lyrics here
`,
  },
  {
    title: "Song five",
    note: "",
    story: `
The background story for this song goes here.
`,
    lyrics: `
(Verse 1)
Paste the lyrics here
`,
  },
  {
    title: "Song six",
    note: "",
    story: `
The background story for this song goes here.
`,
    lyrics: `
(Verse 1)
Paste the lyrics here
`,
  },
];
