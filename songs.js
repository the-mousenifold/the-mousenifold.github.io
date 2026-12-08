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
//           under the title. Leave an empty line between paragraphs.
//   images  optional pictures shown in the Context panel, under the story.
//           Put the picture files in the images folder and list them like:
//             images: [
//               { src: "images/my-picture.jpg", caption: "What it shows" },
//             ],
//           With no story and no images, no Context button is shown.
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
    title: "Neurons (are made of this)",
    note: "To the tune of Sweet Dreams (Are Made of This) by Eurythmics",
    story: ``,
    images: [
      {
        src: "images/neurons-purkinje-worksheet.webp",
        caption: "A Purkinje cell drawn by Santiago Ramón y Cajal. Can you find the dendrites, the soma and the axon?",
      },
      {
        src: "images/neurons-types.svg",
        caption: "Some of them are bipolar, some of them are unipolar too: the main types of neurons.",
      },
    ],
    lyrics: `
(Chorus)
Neurons are made of this
Axons, soma, dendrite trees
Action potentials from A to B
Everybody. Look at these spike trains!

(Verse)
Some of them are bipolar
Some of them are unipolar too
Some of them are Purkinje
Some of them are multipolar too

(Chorus)
Neurons are made of this
Axons, soma, dendrite trees
Action potentials from A to B
Everybody. Look at these spike trains!

(Bridge)
(Count your spikes! Sort your spikes!) movin' on
(Count your spikes!) movin' on, (Sort your spikes!) movin' on
(Count your spikes!) movin' on, (Sort your spikes!) movin' on
(Count your spikes!) movin' on (Sort your spikes!)

(Verse)
Some of them are bipolar
Some of them are unipolar too
Some of them are Purkinje
Some of them are multipolar too

(Chorus)
Neurons are made of this
Axons, soma, dendrite trees
Action potentials from A to B
Everybody. Look at these spike trains!
`,
  },
  {
    title: "Amyloid Beta",
    note: "To the tune of Zombie by The Cranberries",
    story: `
This song was fun to write because if we think about it. Realistically. In our heads, in this very moment, proteins are actually misfolding. So it is technically accurate. Isn't that amusing and terrifying?
`,
    images: [
      {
        src: "images/amyloid-healthy-vs-alzheimers.webp",
        caption: "In a healthy brain, tau protein keeps the microtubules inside neurons stable. In Alzheimer's disease, amyloid plaques build up around neurons, tau forms tangles, and the microtubules fall apart.",
      },
    ],
    lyrics: `
(Verse 1)
Another chain is folding, brain in slow decaying
In my mind you're not defined it feels disorientating
But you see it's not me, it is my memory
In my head, in my head, they are misfolding
When the hydrogen bonds break the protein backbones
In our heads, in our heads, they are misfolding

(Chorus)
In our heads, in our heads
Amyloid Beta
Amyloid Beta
Amyloid Beta Beta Beta

What's in our heads, in our heads
Amyloid Beta
Amyloid Beta
Amyloid Beta Beta Beta

(Verse 2)
Another synapse lost, disease has overtaken
When the plaques are slowly rising, they are aggregating
It's the same old theme it's the APOE gene
In our heads, in our heads, still misfolding
When the hydrogen bonds break the protein backbones
In our heads, in our heads, still misfolding

(Chorus)
In our heads, in our heads
Amyloid Beta
Amyloid Beta
Amyloid Beta Beta Beta

What's in our heads, in our heads
Amyloid Beta
Amyloid Beta
Amyloid Beta Beta Beta

(Bridge)
Tau Tau Tau Tau Tau Tau Tau Taaaaaau Taaaaaau

(Chorus)
'Cause in our heads, in our heads
Amyloid Beta
Amyloid Beta
Amyloid Beta Beta Beta

What's in our heads, in our heads
Amyloid Beta
Amyloid Beta
Amyloid Beta Beta Beta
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
