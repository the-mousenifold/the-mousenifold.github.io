// THE MOUSENIFOLD: LYRICS
//
// This is the only file you need to edit to add or change songs.
//
// To add a song, copy one { ... } block below (including the comma after it),
// change the title, and paste the lyrics between the two backticks ` `.
//
// Rules for the lyrics:
//   * Leave an empty line between verses, choruses, etc.
//   * A line in brackets at the start of a block, like (Chorus), becomes its label.
//   * Do not use the backtick character ` inside the lyrics.
//   * "note" is optional (for example "to the tune of ..."). Leave it as "" if not needed.
//
// Songs appear on the page in the same order as here.

const SONGS = [
  {
    title: "First song title",
    note: "",
    lyrics: `
(Verse 1)
Paste the first verse here
One line per sung line

(Chorus)
Paste the chorus here
And so on
`,
  },
  {
    title: "Second song title",
    note: "To the tune of something everyone knows",
    lyrics: `
(Verse 1)
Paste the lyrics here

(Chorus)
Paste the chorus here
`,
  },
];
