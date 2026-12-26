// Speed-reading practice passages. All text here is ORIGINAL composition written for
// this app (no copyrighted source material), so word counts, difficulty, and the
// comprehension questions are all controllable and copyright-clean. Each passage pairs
// its text with multiple-choice comprehension questions so a speed run can be scored
// for retention, not just raw WPM — reading fast without comprehension isn't reading.

export interface ComprehensionQuestion {
  question: string;
  options: string[]; // first option is the correct answer; the UI shuffles
  answer: string;
}

export interface Passage {
  id: string;
  title: string;
  level: "easy" | "medium" | "hard";
  text: string;
  questions: ComprehensionQuestion[];
}

export const PASSAGES: Passage[] = [
  {
    id: "lighthouse",
    title: "The Lighthouse Keeper",
    level: "easy",
    text: `For forty years, Elias kept the light burning on Gull Rock. Every evening at dusk he climbed the one hundred and sixty steps to the lamp room, trimmed the wick, and set the great lens turning. Ships passing in the dark never saw him, but they saw his light, and they steered by it. When the harbor finally built an automatic beacon, the town held a dinner in his honor. Elias thanked them politely, but the next night he climbed the stairs again anyway, just to watch the sea. He said the light had kept him as much as he had kept the light.`,
    questions: [
      {
        question: "How many years did Elias keep the light?",
        options: ["Forty", "Twenty", "Sixty", "Fifteen"],
        answer: "Forty",
      },
      {
        question: "What finally replaced Elias's work?",
        options: ["An automatic beacon", "A younger keeper", "A new harbor wall", "A fleet of patrol boats"],
        answer: "An automatic beacon",
      },
      {
        question: "What did Elias do the night after the dinner?",
        options: ["Climbed the stairs to watch the sea", "Left the town for good", "Dismantled the lamp", "Slept through the night"],
        answer: "Climbed the stairs to watch the sea",
      },
    ],
  },
  {
    id: "honeybee",
    title: "How Bees Decide",
    level: "medium",
    text: `When a honeybee colony outgrows its hive, it must choose a new home, and it does so without a leader. Scout bees fly out in every direction, inspect possible cavities, and return to perform a waggle dance that encodes the direction and distance of what they found. The better a site, the more vigorously a scout dances, and the longer she keeps advertising it. Other scouts visit the advertised sites and, if impressed, begin dancing for them too. Poor sites lose their dancers; strong sites gain them. No single bee compares all the options. The colony reaches a decision only when enough scouts converge on one site, a threshold called a quorum. The swarm then lifts off together and flies, as one body, to a home that none of them chose alone.`,
    questions: [
      {
        question: "How does a scout bee communicate a site's location?",
        options: ["A waggle dance", "A chemical trail", "A specific buzzing pitch", "By leading others there directly"],
        answer: "A waggle dance",
      },
      {
        question: "What determines how long a scout advertises a site?",
        options: ["How good the site is", "How far away it is", "Her age", "The time of day"],
        answer: "How good the site is",
      },
      {
        question: "What is the 'quorum' described in the passage?",
        options: [
          "Enough scouts converging on one site",
          "The oldest bees voting",
          "The queen's final choice",
          "A fixed number of days",
        ],
        answer: "Enough scouts converging on one site",
      },
      {
        question: "Who makes the final comparison of all options?",
        options: ["No single bee does", "The queen", "The first scout to return", "The largest group of scouts"],
        answer: "No single bee does",
      },
    ],
  },
  {
    id: "clock",
    title: "The Problem of Longitude",
    level: "hard",
    text: `For most of the age of sail, a captain could find his latitude easily by measuring the sun's height at noon, but longitude — his east-west position — was a deadly guess. Longitude is a measure of time as much as space: because the Earth turns fifteen degrees every hour, knowing the difference between local noon and the time at a fixed reference port tells you exactly how far east or west you have traveled. The trouble was keeping that reference time at sea. Pendulum clocks, accurate on land, were useless on a pitching deck, and the heat, cold, and damp of a voyage swelled and shrank their parts until they drifted hopelessly. Astronomers proposed reading the time from the motions of the moon and stars, a method that worked but demanded hours of calculation and clear skies. In the end it was a self-taught carpenter, John Harrison, who solved it, spending decades building sea clocks whose springs and balances canceled out the motion of the ship and the swings of temperature. His final watch lost only a few seconds across a voyage of weeks, and the open ocean, for the first time, had a reliable map in time.`,
    questions: [
      {
        question: "Why is longitude described as a measure of time?",
        options: [
          "The Earth turns fifteen degrees every hour",
          "Clocks were the only tool sailors had",
          "Latitude could not be measured at all",
          "The moon moves once per hour",
        ],
        answer: "The Earth turns fifteen degrees every hour",
      },
      {
        question: "Why did pendulum clocks fail at sea?",
        options: [
          "A pitching deck and changing temperature threw them off",
          "They were too expensive to carry",
          "They required sunlight to run",
          "They could not show seconds",
        ],
        answer: "A pitching deck and changing temperature threw them off",
      },
      {
        question: "What was the drawback of the astronomical method?",
        options: [
          "It demanded hours of calculation and clear skies",
          "It only worked near the equator",
          "It required a second ship",
          "It could not find longitude at all",
        ],
        answer: "It demanded hours of calculation and clear skies",
      },
      {
        question: "Who ultimately solved the longitude problem?",
        options: [
          "John Harrison, a self-taught carpenter",
          "A team of royal astronomers",
          "The captains themselves",
          "A Dutch clockmaking guild",
        ],
        answer: "John Harrison, a self-taught carpenter",
      },
    ],
  },
  {
    id: "roots",
    title: "The Wood Wide Web",
    level: "medium",
    text: `Beneath a forest floor runs a network almost no one sees. The roots of most trees are wrapped in fungal threads so fine that thousands can fit in a handful of soil. The fungus feeds on sugars the tree makes in its leaves, and in return it reaches far beyond the tree's own roots to gather water and scarce minerals, handing them back. But the threads also link tree to tree. Through them, a dying tree can pass its remaining carbon to its neighbors, and a tall tree in full sun can send sugars down to a seedling struggling in the shade. Scientists who first mapped these connections nicknamed them the wood wide web, because a single fungal network can knit an entire stand of trees into something that behaves, at times, less like a crowd of individuals and more like one cooperating whole.`,
    questions: [
      {
        question: "What does the fungus get from the tree?",
        options: ["Sugars made in the leaves", "Water from the soil", "Scarce minerals", "Sunlight"],
        answer: "Sugars made in the leaves",
      },
      {
        question: "What can a dying tree do through the network?",
        options: [
          "Pass its remaining carbon to neighbors",
          "Absorb its neighbors' roots",
          "Block the fungus from spreading",
          "Draw sugar back from seedlings",
        ],
        answer: "Pass its remaining carbon to neighbors",
      },
      {
        question: "Why was it nicknamed the 'wood wide web'?",
        options: [
          "A network can knit a whole stand of trees together",
          "It was discovered using the internet",
          "The threads glow at night",
          "It only grows near rivers",
        ],
        answer: "A network can knit a whole stand of trees together",
      },
    ],
  },
];

export function passageById(id: string): Passage | undefined {
  return PASSAGES.find((p) => p.id === id);
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
