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
//           To add a clickable link: [the words to click](https://the-web-address)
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
//   * A line in brackets at the start of a block, like (Chorus) or [Chorus], becomes its label.
//   * A block with no label carries on the section above it.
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
      {
        src: "images/spike-train.webp",
        caption: "Everybody, look at these spike trains! Each action potential in the membrane potential becomes one tick in the spike train.",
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
    title: "Total Collapse of the Training",
    note: "To the tune of Total Eclipse of the Heart by Bonnie Tyler",
    story: `
Isn't it traumatic and heartbreaking when the model you spent so long to train, actually just overfitted the data? It memorised the problem and that's it, it's just as accurate as... I don't know, as accurate as me when I pretend I paid attention but actually I zoned out mid conversation and now I'm not really sure what we are even talking about, but you have been talking for so long that it would be SO rude if I asked you to repeat the whole thing so instead I cling hard to the last 2 words I heard before I realised that you were looking for my input. That.

We will cover attention and its importance in another song. This song is about much more than that. Forget publish or perish. This is generalise or we both perish. And it's beautiful.
`,
    images: [
      {
        src: "images/grokking.webp",
        caption: "Grokking: the model gets the training data right almost straight away, but only works out the general rule, and starts getting the test data right, tens of thousands of steps later.",
      },
    ],
    lyrics: `
[Verse 1]
TURN IT UP
every now and then I get a little bit hopeful,
when I check my training logs

TURN IT UP
every now and then I get a little less hopeful,
cause the training loss just isn't enough

TURN IT UP
every now and then I get a little bit nervous,
as my testing scores are flat

TURN IT UP
every now and then I get a little bit terrified,
but then I see a jump in the graph...

[Refrain]
TURN IT UP, TRAIN MORE
just a thousand steps, you memorise
TURN IT UP, TRAIN MORE
but a million more to generalise

[Chorus]
I need you to grok tonight (AND I NEED YOU)
I need you to save my models
With the deadline getting tight
stop just memorising problems
THE COMPUTE COSTS ARE GETTING TOO HIGH
But the test scores are low
together we can train until your test loss declines
your test scores have been zero, but your train scores are fine
You don't know what to do, overfitting every time
you have tuned all those of weights, still you cannot divide

need you to generalise

real learning's gonna start tonight
real learning's gonna start tonight

[Post-chorus]
once upon a time we were coding just fine
now we watch our test loss flatline

When model doesn't grok
there's total collapse of the training

for the longest time you only memorised lines
finally you learned to divide

When model doesn't grok
there's total collapse of the training

[Refrain]
TURN IT UP, TRAIN MORE
just a thousand steps, you memorise
TURN IT UP, TRAIN MORE
but a million more to generalise

[Chorus]
I need you to grok tonight (AND I NEED YOU)
I need you to save my models
With the deadline getting tight
stop just memorising problems
THE COMPUTE COSTS ARE GETTING TOO HIGH
But the test scores are low
together we can train until your test loss declines
your test scores have been zero, but your train scores are fine
You don't know what to do, overfitting every time
you have tuned all those of weights, still you cannot divide

need you to generalise

real learning's gonna start tonight
real learning's gonna start tonight

[Post-chorus]
once upon a time we were coding just fine
now we watch our test loss flatline

When model doesn't grok
there's total collapse of the training
`,
  },
  {
    title: "Neuron That Was Pruned Too Soon",
    note: "To the tune of Somebody That I Used to Know by Gotye",
    story: `
This song was actually really fun to write because it really could have gone in two completely different directions: this cortical optimisation path, or a much darker schizophrenia path.

I didn't even know that schizophrenia is linked to excessive synaptic pruning during adolescence (particularly in the prefrontal cortex) until I started researching "can a neuron be pruned too soon?". A neuron can indeed be pruned too soon and I'm sure we can all identify with the poor bastard being tagged by complement proteins, ready to be removed. We have all been there. And it's okay.
`,
    images: [
      {
        src: "images/synaptic-pruning.webp",
        caption: "From birth to about two years old the brain makes far more synapses than it needs. After that it prunes away the ones that are not used.",
      },
    ],
    lyrics: `
[Verse 1]
Now and then I think of when we wired together
Like when the growth factors made us feel so high
Told myself that we would fit so right
We're just an axon and a dendrite
but that was when I thought there's space for all the branching

You can get addicted to a certain kind of pathway
"Use it or lose it," in the end is always the end
So when we found that we were in excess
Well, you said that's inefficient
But I'll admit that I was glad we're optimising

[Chorus]
But you didn't have to cut me off!
Let the microglia eat the synapse like it's nothing
And I don't even need your charge
But you treat me like I'm static and that feels so rough
No, you didn't have to shrink so low
Have the proteins come to tag me and prepare me for removal
I guess the apoptosis is through
Now I'm just a neuron that was pruned too soon
A neuron
that was pruned too soon
Now I'm just a neuron that was pruned too soon

[The optimised network's perspective]
Now and then I think of all the cortex noise you added
Part of me believing that the signal was way too weak
But I don't wanna wire that way
Wasting energy on your spike trains
I told you it's potentiate or prune
But I wouldn't catch you hung up on a neuron that was pruned too soon!!

[Chorus]
But you didn't have to cut me off!
Let the microglia eat the synapse like it's nothing
And I don't even need your charge
But you treat me like I'm static and that feels so rough
No, you didn't have to shrink so low
Have the proteins come to tag me and prepare me for removal
I guess the apoptosis is through
Now I'm just a neuron that was pruned too soon
`,
  },
  {
    title: "LTP",
    note: "To the tune of Whenever, Wherever by Shakira",
    story: `
Thank you Antonio for getting married and requesting that the guests learn your choreographed dance. Some of us can't dance (not me, I am an incredible dancer. Other people though.), so there was a necessity to strengthen some synaptic weights through repetition. Which meant that the original song was played so many times that it became impossible not appreciating the mechanisms (allegedly) underlying learning and memory.

But the hippocampus is so much more than this, so make sure to stop our incredible bassist Doran, to ask him everything hippocampus.
`,
    images: [
      {
        src: "images/ltp-ampa-nmda.webp",
        caption: "LTP at the synapse: glutamate opens AMPA receptors and sodium rushes in. That depolarisation knocks the magnesium block out of NMDA receptors, calcium gets in, and kinases (CaMKII, PKC) make the synapse stronger.",
      },
      {
        src: "images/hippocampus-circuit.webp",
        caption: "The hippocampus: signals run from the entorhinal cortex through the dentate gyrus, CA3 and CA1. For everything else, ask Doran.",
      },
    ],
    lyrics: `
[Verse 1]
Lucky that the signal's coming through so
We can change the cell resistance
Lucky that the glutamate is loose so
That it can bridge synaptic distance
Baby, when the channels open wide
The sodium can come rushing in
Depolarizing CA1 from inside
That is how it all begins

[Pre-chorus]
AMPA NMDA
AMPA NMDA
can't you see
It's LTP

[Chorus]
Whenever wherever two neurons fire together
Neuron A and neuron B
You get some LTP
It's hebbian
It's plastic
This process is fantastic
Neuron A and Neuron B
Encoding memory

[Verse 2]
Lucky that the block begins to tumble
Freeing up the pore's dimension
Lucky that Magnesium is humble
So that the Calcium gets attention
Kinases wake up inside the cover
To make it stronger when we need it
these two cells are bound to one another
And that's how hippocampus reads it

[Pre-chorus]
AMPA NMDA
AMPA NMDA
can't you see
It's LTP

[Chorus]
Whenever wherever two neurons fire together
Neuron A and neuron B
You get some LTP
It's hebbian
It's plastic
This process is fantastic
Neuron A and Neuron B
Encoding memory

[Bridge]
AMPA NMDA
AMPA NMDA
Feel it gain
Synaptic weight

AMPA and the NMDA
Tell me one more time
All this firing
Leads to more wiring!!

[Chorus]
Whenever wherever two neurons fire together
Neuron A and neuron B
You get some LTP
It's hebbian
It's plastic
This process is fantastic
Neuron A and Neuron B
Encoding memory
`,
  },
  {
    title: "All You Need Is Attention",
    note: "To the tune of All You Need Is Love by The Beatles",
    story: `
See? I told you 3 songs ago that attention was coming back. It is so important it is literally all you need. Forget grokking for now (should be easy with all the misfolding).

If you have NEVER read or heard of [this paper](https://papers.nips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf), have you been living under a rock?
`,
    images: [
      {
        src: "images/transformer.webp",
        caption: "The Transformer from Attention Is All You Need (Vaswani et al., 2017): an encoder and a decoder built from attention layers, with no recurrence and no convolutions.",
      },
    ],
    lyrics: `
[Intro: everyone, sing along]
AAAAAAATTEEEENTIOOOOON

[Verse 1]
there's nothing RNNs can do at once
there's nothing they can read before its turn
there's nothing they can do but wait for all the words before
it's limiting

[Verse 2]
there's nothing CNNs can see that's far
there's nothing in their layers reach beyond ...
there's nothing they can do but stack more layers to connect
it's limiting

[Chorus]
all you need is attention,
all you need is attention,
all you need is attention, attention,
attention is all you need

[Verse 3]
now nothing's out of reach for any word
now nothing's in the text too far to see
now nothing they must wait for, every word attends to all
it's easy

[Chorus]
all you need is attention,
all you need is attention,
all you need is attention, attention,
attention is all you need
`,
  },
];
