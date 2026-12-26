export interface FunFact {
  id: string;        // kebab-case, unique
  category: string;  // one of the category labels below
  fact: string;      // the punchy one-sentence hook (the "whoa" line)
  detail: string;    // 2-4 sentences expanding on it — the actual learning
}

export const FUN_FACT_CATEGORIES = [
  "Science",
  "History",
  "Space",
  "Nature",
  "The Human Body",
  "Geography",
  "Language & Words",
  "Mythology",
  "Math & Numbers",
  "Music & Art",
] as const;

export const FUN_FACTS: FunFact[] = [
  // Science (10)
  {
    id: "honey-never-spoils",
    category: "Science",
    fact: "Honey is the only food that never spoils.",
    detail:
      "Archaeologists have found 3,000-year-old honey in Egyptian tombs that is still edible. Honey's acidity (pH 3.9), low moisture content, and antimicrobial properties create an environment where bacteria cannot grow, making it essentially immortal as long as it's sealed.",
  },
  {
    id: "mercury-closest-average",
    category: "Science",
    fact: "Mercury is actually the closest planet to the Sun on average, not Venus.",
    detail:
      "While Venus gets closer to Earth than Mercury, when you calculate each planet's average distance from the Sun over their full orbits, Mercury is always closest. Venus's orbit is more circular, while Mercury's is more elliptical, but Mercury's ellipse is tighter overall.",
  },
  {
    id: "water-density-peak",
    category: "Science",
    fact: "Water is densest at 4°C, not at freezing point.",
    detail:
      "Most liquids become denser as they cool, but water is anomalous—it's most dense at 4°C and then becomes less dense as it freezes. This is why ice floats and why aquatic life survives frozen winters; the denser water sinks to the bottom, leaving insulating ice on top.",
  },
  {
    id: "octopuses-three-hearts",
    category: "Science",
    fact: "Octopuses have three hearts and blue blood.",
    detail:
      "Two branchial hearts pump blood through the gills, while one systemic heart pumps it to the body. Their blood is blue because it uses copper-based hemocyanin to carry oxygen instead of iron-based hemoglobin. This system is less efficient, which is why the extra hearts are necessary.",
  },
  {
    id: "tardigrades-extreme",
    category: "Science",
    fact: "Tardigrades (water bears) can survive almost anything the universe throws at them.",
    detail:
      "These microscopic animals can survive absolute zero, the vacuum of space, intense radiation, and pressures six times deeper than the ocean floor. They achieve this by entering a state called cryptobiosis, where their metabolism nearly stops completely.",
  },
  {
    id: "lightning-hotter-sun",
    category: "Science",
    fact: "Lightning is about five times hotter than the surface of the Sun.",
    detail:
      "A typical lightning bolt reaches roughly 30,000 Kelvin (53,500°F), while the Sun's surface is only about 5,500 Kelvin. This extreme heat is why lightning can melt sand into glass and vaporize water instantly.",
  },
  {
    id: "neutron-star-density",
    category: "Science",
    fact: "A teaspoon of neutron star would weigh as much as all humans on Earth combined.",
    detail:
      "Neutron stars are so dense that a teaspoon of their material would weigh about 6 billion tons. These stellar remnants are formed when massive stars collapse, crushing all their material into an incredibly compact form just a few kilometers across.",
  },
  {
    id: "glass-technically-liquid",
    category: "Science",
    fact: "Glass is technically a liquid, not a solid.",
    detail:
      "Glass is an amorphous solid—it has the properties and appearance of a solid but lacks a crystalline structure. It flows extremely slowly at room temperature, which is why old windows are sometimes slightly thicker at the bottom. However, most scientists now classify it as a solid due to its behavior.",
  },
  {
    id: "diamond-rain-jupiter",
    category: "Science",
    fact: "It literally rains diamonds on Jupiter and Saturn.",
    detail:
      "In the extreme pressures and temperatures deep within these gas giants, carbon atoms are compressed into diamonds. These diamonds sink toward the core and may form a layer of solid diamond beneath the gas layer.",
  },
  {
    id: "stomach-acid-dissolves",
    category: "Science",
    fact: "Your stomach acid is strong enough to dissolve metal.",
    detail:
      "Gastric acid has a pH of 1.5-3.5, making it comparable to battery acid. It can corrode metal, though it normally doesn't damage your stomach because of a protective mucus lining that regenerates constantly.",
  },

  // History (10)
  {
    id: "oxford-older-aztec",
    category: "History",
    fact: "Oxford University is older than the Aztec Empire.",
    detail:
      "Oxford was founded in 1096, while the Aztec Empire rose to prominence around 1345 and fell in 1521. When the Aztecs were at their peak in Mesoamerica, Oxford had already been teaching for over 250 years.",
  },
  {
    id: "cleopatra-moon-landing",
    category: "History",
    fact: "Cleopatra lived closer in time to the Moon landing than to the construction of the Great Pyramid.",
    detail:
      "The Great Pyramid was completed around 2560 BCE, while Cleopatra lived from 69-30 BCE—a gap of 2,491 years. The Moon landing happened in 1969 CE, only 1,999 years after Cleopatra's death. The pyramids were already 2,500 years old when she ruled.",
  },
  {
    id: "great-wall-space-myth",
    category: "History",
    fact: "You cannot see the Great Wall of China from space with the naked eye.",
    detail:
      "Despite popular belief and a myth dating back to 1754, the Great Wall is too narrow (20-30 feet on average) to be visible from orbit without magnification. Astronauts from Apollo to the ISS have confirmed this. While it can be photographed from space, it's invisible to the human eye.",
  },
  {
    id: "napoleon-not-short",
    category: "History",
    fact: "Napoleon was not particularly short for his time.",
    detail:
      "He was about 5'7\", which was actually the average male height in France during his era. The myth arose partly from propaganda by British enemies and from the fact that he surrounded himself with taller Imperial Guards, making him look smaller in comparison.",
  },
  {
    id: "byzantine-empire-long",
    category: "History",
    fact: "The Byzantine Empire lasted longer than the Roman Empire.",
    detail:
      "While the Western Roman Empire fell in 476 CE, the Byzantine Empire continued for another thousand years until 1453 CE. It was actually the continuation of the Roman Empire in the east, making it one of history's longest-lasting civilizations.",
  },
  {
    id: "shortest-war-history",
    category: "History",
    fact: "The shortest war in history lasted only 38-45 minutes.",
    detail:
      "In 1896, the Anglo-Zanzibar War between Britain and the Sultan of Zanzibar lasted from 9:02 AM to 9:40 AM. The Sultan's forces were vastly outnumbered, and after a brief bombardment, he fled and the British took control. It remains the shortest war ever recorded.",
  },
  {
    id: "vikings-extensive-trade",
    category: "History",
    fact: "Vikings traded as far as Baghdad and established settlements in North America.",
    detail:
      "While Vikings are known for raiding, they were also sophisticated traders who traveled down Russian rivers to reach Constantinople and Baghdad, trading furs and amber. They also reached Vinland (North America) around 1000 CE, 500 years before Columbus.",
  },
  {
    id: "samurai-cowboys-overlap",
    category: "History",
    fact: "Samurai and cowboys existed at the same time.",
    detail:
      "The samurai era ended in 1868 with the Meiji Restoration, while the American Old West lasted from roughly 1865-1900. For about 3 years, samurai warriors and cowboys were both active in their respective parts of the world.",
  },
  {
    id: "egypt-building-pyramids-cleopatra",
    category: "History",
    fact: "Egypt was still a major civilization when Cleopatra ruled, 2,500 years after the Great Pyramids were built.",
    detail:
      "The Great Pyramid was built around 2560 BCE, while Cleopatra died in 30 BCE. When she ruled, the pyramids were already ancient monuments, as old to her as Rome is to us today. Egyptian civilization spanned an incredibly long period.",
  },
  {
    id: "library-alexandria-fire",
    category: "History",
    fact: "The Library of Alexandria wasn't destroyed by a single catastrophic fire.",
    detail:
      "Contrary to popular belief, the library likely declined gradually over centuries through multiple events—fire, conquest, earthquakes, and shifting intellectual interests—rather than one dramatic destruction. Many of its scrolls were probably relocated before any major incident.",
  },

  // Space (10)
  {
    id: "venus-rotates-backwards",
    category: "Space",
    fact: "Venus rotates backwards compared to most planets.",
    detail:
      "Venus rotates retrograde—clockwise when viewed from above the North Pole, opposite to its orbit. This unusual rotation, combined with its very slow spin (243 Earth days per rotation), means a Venusian day is longer than a Venusian year.",
  },
  {
    id: "venus-day-longer-year",
    category: "Space",
    fact: "A day on Venus is longer than its year.",
    detail:
      "Venus takes 243 Earth days to rotate once on its axis, but only 225 Earth days to orbit the Sun. This means it takes longer for the Sun to rise and set on Venus than it does to complete a full orbit around the Sun.",
  },
  {
    id: "saturn-rings-young",
    category: "Space",
    fact: "Saturn's magnificent rings are only about 100-200 million years old.",
    detail:
      "Given that Saturn is 4.5 billion years old, its iconic rings are relatively recent additions. Scientists believe they formed from a moon that was destroyed by an impact or tidal forces, or possibly from material captured from a passing comet.",
  },
  {
    id: "europa-subsurface-ocean",
    category: "Space",
    fact: "Europa, one of Jupiter's moons, likely has more water than all of Earth's oceans.",
    detail:
      "Beneath Europa's icy crust lies a subsurface ocean containing an estimated 100 km of liquid water. Scientists believe this ocean could potentially harbor extraterrestrial life, making Europa a prime target in the search for life beyond Earth.",
  },
  {
    id: "mars-red-iron-oxide",
    category: "Space",
    fact: "Mars is red because it's essentially a giant ball of rust.",
    detail:
      "Mars's rusty appearance comes from iron oxide (rust) in its soil and rocks. The planet's thin atmosphere allows radiation to break down rocks, releasing iron that oxidizes in the presence of water and oxygen.",
  },
  {
    id: "sun-mass-solar-system",
    category: "Space",
    fact: "The Sun accounts for 99.86% of all mass in the entire solar system.",
    detail:
      "Despite having eight planets, countless moons, and millions of asteroids, nothing else comes close to the Sun's mass. Jupiter, the largest planet, is still only about 1,000 times smaller than the Sun by mass.",
  },
  {
    id: "neutron-star-spin",
    category: "Space",
    fact: "Some neutron stars spin 716 times per second.",
    detail:
      "Millisecond pulsars rotate incredibly fast—so fast that their equator moves at about 25% the speed of light. Despite their tiny size (roughly 20 km diameter), they can spin faster than any object in the known universe.",
  },
  {
    id: "black-hole-time",
    category: "Space",
    fact: "Time literally slows down near a black hole.",
    detail:
      "According to Einstein's theory of general relativity, gravity warps space and time. Near a black hole's event horizon, time moves so slowly relative to the outside universe that an observer on the edge would experience billions of years pass elsewhere in just moments.",
  },
  {
    id: "asteroids-have-moons",
    category: "Space",
    fact: "Some asteroids have their own moons.",
    detail:
      "Approximately 15% of asteroids are binary or multiple systems, orbiting a common center of mass. The asteroid Ida, for example, has a small moon called Dactyl. This discovery challenged assumptions about the simplicity of asteroid systems.",
  },
  {
    id: "sun-halfway-life",
    category: "Space",
    fact: "The Sun is roughly halfway through its life.",
    detail:
      "The Sun formed about 4.6 billion years ago and will continue fusing hydrogen for about another 5 billion years before expanding into a red giant. It's currently in its stable main-sequence phase, gradually growing hotter and brighter over time.",
  },

  // Nature (10)
  {
    id: "butterflies-taste-feet",
    category: "Nature",
    fact: "Butterflies taste with their feet.",
    detail:
      "Butterflies have chemoreceptors on their legs that allow them to taste what they're standing on. This helps them identify whether a plant is suitable for laying eggs or if it's food they want to eat.",
  },
  {
    id: "hummingbirds-backwards",
    category: "Nature",
    fact: "Hummingbirds are the only birds that can fly backwards.",
    detail:
      "Their wings rotate at the shoulder joint, allowing them to move forward and backward with equal agility. This ability helps them escape danger quickly and maneuver around flowers while feeding on nectar.",
  },
  {
    id: "owls-head-rotation",
    category: "Nature",
    fact: "Owls can rotate their heads 270 degrees.",
    detail:
      "Owls have 14 neck vertebrae (compared to humans' 7), allowing for extreme head rotation. They accomplish this partly by rotating their entire body, but their specialized neck anatomy lets them turn their head almost completely around without moving their body.",
  },
  {
    id: "mantis-shrimp-colors",
    category: "Nature",
    fact: "Mantis shrimp can see more colors than any other animal.",
    detail:
      "Humans see three color channels; mantis shrimp see up to 16. They perceive ultraviolet, visible, and polarized light, giving them a visual experience completely different from ours. They can likely see colors we have no names for.",
  },
  {
    id: "dolphins-names",
    category: "Nature",
    fact: "Dolphins have names for each other.",
    detail:
      "Research has shown that dolphins use unique whistle patterns to identify and call to specific individuals. These signature whistles function similarly to names, and dolphins will respond to their own whistle even without other dolphins present.",
  },
  {
    id: "frogs-freeze-solid",
    category: "Nature",
    fact: "Some frogs can freeze solid in winter and survive.",
    detail:
      "Wood frogs and some other species produce glucose and glycerol as antifreeze, allowing 70% of their body water to freeze while maintaining survival. When spring arrives, they thaw and resume normal activity as if nothing happened.",
  },
  {
    id: "crows-recognize-faces",
    category: "Nature",
    fact: "Crows can recognize individual human faces and remember them for years.",
    detail:
      "Studies have shown that crows can distinguish between people who treat them well and those who threaten them, and they communicate this information to other crows. They can hold grudges and show favoritism for extended periods.",
  },
  {
    id: "porcupine-shoot-quills",
    category: "Nature",
    fact: "Porcupines cannot shoot their quills—that's a myth.",
    detail:
      "Despite popular belief, porcupines' quills are not launched at threats. They're loosely attached and detach easily on contact, which is why they seem to come off so readily. The quills have backward-facing barbs that make them difficult and painful to remove.",
  },
  {
    id: "sharks-older-dinosaurs",
    category: "Nature",
    fact: "Sharks have been around longer than dinosaurs.",
    detail:
      "Sharks first appeared about 450 million years ago, while dinosaurs didn't evolve until about 230 million years ago. Sharks have survived multiple mass extinction events that wiped out the dinosaurs, making them one of Earth's most successful animal groups.",
  },
  {
    id: "anglerfish-male-fusion",
    category: "Nature",
    fact: "Male anglerfish fuse to females and become permanent fixtures.",
    detail:
      "In some deep-sea anglerfish species, the tiny male bites onto a female and their tissues grow together. The male loses his eyes and becomes completely dependent on the female for nutrients. It's one of nature's strangest relationships.",
  },

  // The Human Body (10)
  {
    id: "bacteria-cells-ratio",
    category: "The Human Body",
    fact: "Your body contains roughly the same number of bacteria as human cells.",
    detail:
      "Recent estimates suggest you have about 38 trillion bacterial cells and 37 trillion human cells in your body. These bacteria are mostly harmless or beneficial, helping with digestion and immune function.",
  },
  {
    id: "nose-scent-memory",
    category: "The Human Body",
    fact: "Your nose can remember up to 1 trillion different scents.",
    detail:
      "The human olfactory system is incredibly sensitive and can distinguish between incredibly subtle odor differences. This is why certain smells can trigger vivid memories from years ago—the olfactory bulb has direct connections to memory centers in the brain.",
  },
  {
    id: "babies-bones-adults",
    category: "The Human Body",
    fact: "Adults have fewer bones than babies.",
    detail:
      "Babies are born with about 300 bones, many made of cartilage. As they grow, some bones fuse together, leaving adults with only 206 bones. This process continues throughout childhood as the skeleton develops and strengthens.",
  },
  {
    id: "fingerprints-twins",
    category: "The Human Body",
    fact: "Even identical twins have different fingerprints.",
    detail:
      "Fingerprints form in the womb and are determined by amniotic fluid flow patterns, not genetics. Even though identical twins share the same DNA, their unique positioning in the womb creates different pressure patterns, resulting in unique fingerprints.",
  },
  {
    id: "earwax-antibacterial",
    category: "The Human Body",
    fact: "Earwax has antibacterial and antifungal properties.",
    detail:
      "Despite being unpleasant, earwax serves an important purpose: it protects the ear canal from infection and water damage. Its acidic pH and lipid content create an environment hostile to pathogens while protecting sensitive ear skin.",
  },
  {
    id: "body-cells-replacement",
    category: "The Human Body",
    fact: "Your body replaces most of its cells gradually, though not at the '7-year' rate.",
    detail:
      "The rate of cell replacement varies dramatically by cell type. Red blood cells last about 120 days, skin cells about 2-4 weeks, while some nerve cells never get replaced. The '7-year' claim is a myth, but cell turnover is constant.",
  },
  {
    id: "humans-dna-bananas",
    category: "The Human Body",
    fact: "Humans share approximately 60% of their DNA with bananas.",
    detail:
      "Despite seeming completely different, many basic cellular functions are conserved across all life. We share even more DNA with other mammals (98% with chimpanzees), which suggests how deep evolutionary relationships run.",
  },
  {
    id: "sleep-clears-toxins",
    category: "The Human Body",
    fact: "Sleep allows your brain to flush out toxic proteins and metabolic waste.",
    detail:
      "During sleep, the glymphatic system activates, increasing the space between brain cells and allowing cerebrospinal fluid to wash through and remove waste products like beta-amyloid. This cleaning process is one reason sleep is so crucial for brain health.",
  },
  {
    id: "left-handed-brain",
    category: "The Human Body",
    fact: "Left-handed people have different brain wiring than right-handed people.",
    detail:
      "In most left-handed people, language centers are located in both hemispheres instead of primarily in the left. This can give some left-handed individuals advantages in spatial reasoning and creativity, though research on this continues.",
  },
  {
    id: "tongue-taste-distribution",
    category: "The Human Body",
    fact: "You don't taste different flavors on different parts of your tongue.",
    detail:
      "The 'taste map' showing different tastes on different tongue regions is a myth. All taste receptors are distributed across your tongue, and you can taste sweet, salty, sour, bitter, and umami everywhere. This misconception originated from a misinterpretation of a 1942 psychology paper.",
  },

  // Geography (10)
  {
    id: "vatican-country",
    category: "Geography",
    fact: "Vatican City is the smallest country in the world.",
    detail:
      "With an area of just 0.17 square miles (0.44 square kilometers) and a population of around 800, Vatican City is both the smallest country by area and population. It's an independent city-state surrounded entirely by Rome, Italy.",
  },
  {
    id: "russia-time-zones",
    category: "Geography",
    fact: "Russia spans 11 time zones, more than any other country.",
    detail:
      "Despite being massive in area, Russia is actually the second-largest country. It stretches from Eastern Europe to the Pacific Ocean, spanning about 10,500 kilometers east to west. France technically has more time zones if you count overseas territories.",
  },
  {
    id: "dead-sea-lowest-point",
    category: "Geography",
    fact: "The Dead Sea is the lowest point on Earth's land surface.",
    detail:
      "The Dead Sea shore sits at approximately 1,410 feet (430 meters) below sea level. It's called the 'Dead' Sea because its extreme salinity (about 34% salt) makes it inhospitable to most aquatic life.",
  },
  {
    id: "sahara-wet-past",
    category: "Geography",
    fact: "The Sahara Desert used to be a lush, green savanna.",
    detail:
      "Only 6,000 years ago, the Sahara had substantial rainfall and supported vegetation, wildlife, and human settlements. Climate shifts caused the monsoon patterns to move, gradually turning the region into the desert we know today.",
  },
  {
    id: "atacama-no-rain",
    category: "Geography",
    fact: "Parts of the Atacama Desert haven't seen rain in over 400 years.",
    detail:
      "The Atacama in Chile is the driest place on Earth outside of Antarctica. Some weather stations in the region have never recorded rainfall, and certain areas may not have experienced precipitation for thousands of years.",
  },
  {
    id: "africa-mercator-projection",
    category: "Geography",
    fact: "Africa is much larger than it appears on a standard Mercator map.",
    detail:
      "The Mercator projection distorts sizes based on latitude, making areas near the poles appear much larger than they are. Africa is actually about 11.7 million square miles, roughly three times the size of the United States, though maps often make it look smaller.",
  },
  {
    id: "new-zealand-maps",
    category: "Geography",
    fact: "New Zealand is frequently omitted from maps and even some TV shows.",
    detail:
      "New Zealand is so often missing from world maps that there's a subreddit dedicated to tracking these omissions. Interestingly, it was cartographically 'lost' for years—not appearing on maps until European exploration in the 17th century.",
  },
  {
    id: "greenland-map-distortion",
    category: "Geography",
    fact: "Greenland looks huge on maps but is actually smaller than Africa.",
    detail:
      "On a Mercator projection, Greenland appears to be as large as Africa, but Africa is actually about 14 times larger. Greenland's actual area is 2.17 million square kilometers compared to Africa's 30.37 million.",
  },
  {
    id: "lesotho-surrounded",
    category: "Geography",
    fact: "Lesotho is completely surrounded by South Africa.",
    detail:
      "Lesotho is one of only two countries completely surrounded by another country (the other being Vatican City within Italy). Despite this isolation, Lesotho is an independent nation with its own government and culture.",
  },
  {
    id: "australia-size-perception",
    category: "Geography",
    fact: "Australia is smaller than Russia but often looks similar in size on maps.",
    detail:
      "Australia is about 7.7 million square kilometers while Russia is about 17 million. The map projection differences make them appear more similar in size than they actually are. Australia is roughly 45% the size of Russia.",
  },

  // Language & Words (10)
  {
    id: "english-most-words",
    category: "Language & Words",
    fact: "English has more words than any other language.",
    detail:
      "The Oxford English Dictionary contains over 170,000 words in current use, with another 47,000 obsolete words. This is partly because English borrows vocabulary from many other languages and has multiple words for similar concepts.",
  },
  {
    id: "languages-no-blue",
    category: "Language & Words",
    fact: "Some languages don't have a word for the color blue.",
    detail:
      "In ancient Greek texts, the sea is described as 'wine-dark' rather than blue, and Homer never uses the word blue. This suggests the concept of blue as a color category is culturally constructed—people literally see and categorize colors differently based on their language.",
  },
  {
    id: "dyslexia-not-intelligence",
    category: "Language & Words",
    fact: "Dyslexia has nothing to do with intelligence.",
    detail:
      "Dyslexia is a neurological difference in how the brain processes written language, not a measure of intelligence. Many highly intelligent people are dyslexic, and with proper support, dyslexic individuals often excel academically and professionally.",
  },
  {
    id: "dr-seuss-coined-nerd",
    category: "Language & Words",
    fact: "Dr. Seuss coined the word 'nerd' in 1950.",
    detail:
      "The word first appeared in his book 'If I Ran the Zoo.' Before that, 'nerd' had no recorded usage in English. The word didn't become a common insult until the 1960s and has since been reclaimed as a term of pride.",
  },
  {
    id: "emoji-created-japan",
    category: "Language & Words",
    fact: "Emoji were created in Japan in 1999.",
    detail:
      "Shigetaka Kurita, working for a Japanese mobile company, created 144 emoji for a data transmission protocol. The word 'emoji' comes from Japanese: 'e' (picture) + 'moji' (character). What started as a niche feature has become a universal language.",
  },
  {
    id: "bookkeeper-double-letters",
    category: "Language & Words",
    fact: "Bookkeeper has three consecutive double letters (oo, kk, ee).",
    detail:
      "Bookkeeper is one of the few English words with this unusual property. This quirk makes it a memorable word for demonstrating English orthography, and it's often used in spelling bees and word games.",
  },
  {
    id: "languages-right-left",
    category: "Language & Words",
    fact: "Some languages are written from right to left instead of left to right.",
    detail:
      "Arabic, Hebrew, Urdu, and Persian are written and read from right to left. This affects everything from book binding to website design. The direction a language is written can influence cognitive processing and even reading speed.",
  },
  {
    id: "english-spelling-designed",
    category: "Language & Words",
    fact: "English spelling is inconsistent by historical accident, not design.",
    detail:
      "English underwent significant phonetic changes (the Great Vowel Shift) after its spelling was standardized through printing. This created mismatches between pronunciation and spelling. English spelling is now a historical record of how the language sounded 400+ years ago.",
  },
  {
    id: "word-set-definitions",
    category: "Language & Words",
    fact: "The word 'set' has over 400 different definitions.",
    detail:
      "According to the Oxford English Dictionary, 'set' is one of the most polysemous English words, with hundreds of meanings as a verb, noun, and adjective. This makes it one of the most ambiguous words in the language.",
  },
  {
    id: "language-time-perception",
    category: "Language & Words",
    fact: "Your language shapes how you perceive time and space.",
    detail:
      "Research shows that speakers of languages with strong future tense systems tend to save more money, while speakers of languages treating past and future similarly are less prudent savers. Language influences thought in measurable, psychological ways.",
  },

  // Mythology (10)
  {
    id: "flood-myths-cultures",
    category: "Mythology",
    fact: "Flood myths appear in unrelated cultures across the world.",
    detail:
      "Stories of a great flood appear in Mesopotamian, Hebrew, Greek, Native American, and Hindu traditions. These likely arose from real historical flooding events that left lasting impressions on human memory and storytelling.",
  },
  {
    id: "hero-journey-universal",
    category: "Mythology",
    fact: "The 'hero's journey' pattern appears across unrelated mythological traditions.",
    detail:
      "Joseph Campbell identified the monomyth pattern—a hero receives a call to adventure, faces trials, and returns transformed—in myths from cultures worldwide. This suggests a universal human need to structure stories in this particular way.",
  },
  {
    id: "medusa-not-always-monster",
    category: "Mythology",
    fact: "Medusa wasn't always portrayed as a monster in mythology.",
    detail:
      "In older traditions, Medusa was described differently. Later Roman writers transformed her into the snake-haired monster we know today. Modern interpretations often see Medusa as a victim rather than a villain, challenging the original narrative.",
  },
  {
    id: "dragons-unrelated-cultures",
    category: "Mythology",
    fact: "Dragon-like creatures appear in unrelated cultures with similar characteristics.",
    detail:
      "Chinese, European, Mesoamerican, and other cultures developed dragon myths independently. These creatures often represent power, danger, and wisdom. The convergence suggests either universal human archetypes or similar interpretations of large reptiles.",
  },
  {
    id: "underworlds-similar-structure",
    category: "Mythology",
    fact: "Underworlds across different mythologies share surprisingly similar structures.",
    detail:
      "Greek Hades, Hindu Naraka, Norse Niflheim, and Mesoamerican Xibalba all feature underworlds with rulers, gates, and moral judgment. This pattern may reflect universal human concerns about death and the afterlife.",
  },
  {
    id: "gods-winter-solstice",
    category: "Mythology",
    fact: "Many cultures have gods or heroes born around the winter solstice.",
    detail:
      "Jesus, Horus, Mithras, and other figures are associated with December 25 or the winter solstice period. This likely reflects the religious significance of the winter solstice as a moment of death and rebirth in solar symbolism.",
  },
  {
    id: "prometheus-fire-versions",
    category: "Mythology",
    fact: "Different cultures have different versions of who brought fire to humanity.",
    detail:
      "While Prometheus is the Greek fire-giver, Native Americans, Hindus, Aboriginals, and other cultures have their own fire-theft myths. These variations on a theme suggest a universal human fascination with fire as a transformative technology.",
  },
  {
    id: "mermaids-sirens-confusion",
    category: "Mythology",
    fact: "Mermaids and sirens got confused over time and are now often treated as synonymous.",
    detail:
      "In classical mythology, sirens were bird-women who lured sailors to their deaths with song. Mermaids were fish-tailed sea creatures. Medieval artists combined these traits, creating the mermaid-siren hybrid we recognize today.",
  },
  {
    id: "creation-myths-similar",
    category: "Mythology",
    fact: "Many creation myths share similar elements despite arising independently.",
    detail:
      "Stories of creation from chaos, emergence from water, and the separation of earth from sky appear in Egyptian, Mesopotamian, Hindu, and other traditions. This suggests universal patterns in how humans conceptualize existence.",
  },
  {
    id: "trickster-universal-archetype",
    category: "Mythology",
    fact: "The trickster archetype appears universally across human cultures.",
    detail:
      "Trickster figures like Coyote (Native American), Anansi (African), Loki (Norse), and Bes (Egyptian) appear worldwide, often serving as culture heroes and teachers. They represent chaos, boundary-crossing, and the unpredictability of existence.",
  },

  // Math & Numbers (10)
  {
    id: "zero-invented-recently",
    category: "Math & Numbers",
    fact: "The concept of zero was invented relatively recently in human history.",
    detail:
      "While ancient cultures used placeholder symbols, the concept of zero as both a number and placeholder wasn't fully developed until around 650 CE in India. This innovation was crucial to the development of modern mathematics.",
  },
  {
    id: "primes-less-dense",
    category: "Math & Numbers",
    fact: "Prime numbers become progressively rarer as numbers get larger.",
    detail:
      "While there are infinitely many primes, the density of primes decreases as you move up the number line. Among the first 100 numbers, 25 are prime. Among the first 1,000, only 168 are prime. This pattern continues indefinitely.",
  },
  {
    id: "fibonacci-nature",
    category: "Math & Numbers",
    fact: "The Fibonacci sequence appears frequently in nature.",
    detail:
      "Spiral shells, flower petals, seed arrangements, and tree branching patterns often follow Fibonacci numbers. This mathematical pattern emerges from natural growth processes, where each step builds on previous ones in simple, optimal ways.",
  },
  {
    id: "chess-games-atoms",
    category: "Math & Numbers",
    fact: "There are more possible chess games than atoms in the universe.",
    detail:
      "The Shannon number estimates roughly 10^120 possible chess games. This vastly exceeds the estimated 10^80 atoms in the observable universe. This enormous possibility space is why chess remains unsolved despite centuries of study.",
  },
  {
    id: "infinities-different-sizes",
    category: "Math & Numbers",
    fact: "Some infinities are mathematically larger than others.",
    detail:
      "Using set theory, mathematicians proved that the infinity of real numbers is larger than the infinity of natural numbers. This counterintuitive concept revolutionized mathematics and challenged our understanding of infinity.",
  },
  {
    id: "pi-infinite-nonrepeating",
    category: "Math & Numbers",
    fact: "Pi is infinite and its digits never repeat in a pattern.",
    detail:
      "Pi (π) is an irrational number, meaning it cannot be expressed as a ratio of integers and its decimal expansion never terminates or repeats. Computers have calculated trillions of digits of pi, and no repeating pattern has emerged.",
  },
  {
    id: "eulers-identity",
    category: "Math & Numbers",
    fact: "Euler's identity is considered the most beautiful equation in mathematics.",
    detail:
      "The equation e^(iπ) + 1 = 0 connects five fundamental mathematical constants: e, i, π, 1, and 0. It's elegant because it relates seemingly unrelated areas of mathematics in a simple, profound statement.",
  },
  {
    id: "mathematical-constants-nature",
    category: "Math & Numbers",
    fact: "Mathematical constants appear unexpectedly in natural phenomena.",
    detail:
      "Pi appears in circles and waves; phi (the golden ratio) appears in spiral galaxies and flowers; e appears in population growth and radioactive decay. Nature seems to 'know' and use these mathematical relationships.",
  },
  {
    id: "fermats-last-theorem",
    category: "Math & Numbers",
    fact: "Fermat's Last Theorem took 358 years to prove.",
    detail:
      "In 1637, Pierre de Fermat claimed he had proved that x^n + y^n = z^n has no positive integer solutions for n > 2, but his proof was lost. Andrew Wiles finally proved it in 1995 using modern mathematics that didn't exist in Fermat's time.",
  },
  {
    id: "grahams-number-incomprehensible",
    category: "Math & Numbers",
    fact: "Graham's number is so large that even writing it requires special notation.",
    detail:
      "Graham's number, defined in 1977, is so incomprehensibly large that standard scientific notation cannot express it. Even if you wrote one digit per Planck volume (the smallest measurable space), you couldn't record all its digits in the observable universe.",
  },

  // Music & Art (10)
  {
    id: "beethoven-deaf-symphonies",
    category: "Music & Art",
    fact: "Beethoven was completely deaf when he composed his greatest symphonies.",
    detail:
      "Beethoven lost his hearing gradually starting in 1798 and was almost completely deaf by 1814. Despite this, he composed Symphony No. 9, often considered his masterpiece, while profoundly deaf. He composed through internal imagination and mathematical precision.",
  },
  {
    id: "blue-expensive-art",
    category: "Music & Art",
    fact: "The color blue was extremely expensive in historical art.",
    detail:
      "Lapis lazuli, the source of deep blue pigment, came only from Afghanistan and was more valuable than gold. Artists were often restricted in how much blue they could use. This is why blue appears so rarely in medieval paintings compared to other colors.",
  },
  {
    id: "synesthesia-sees-music",
    category: "Music & Art",
    fact: "Some people with synesthesia literally see colors when they hear music.",
    detail:
      "Synesthesia is a neurological condition where stimulation of one sense triggers experiences in another. Musicians like Liszt and Scriabin reported seeing colors with music. Brain imaging shows that synesthetes' brains are genuinely activating color-processing regions during sound.",
  },
  {
    id: "da-vinci-mirror-script",
    category: "Music & Art",
    fact: "Leonardo da Vinci wrote in mirror script—backwards and reversed.",
    detail:
      "Leonardo wrote his notes in reverse, so they could only be easily read in a mirror. While he may have been partially trying to protect his ideas, it was also natural for him as a left-handed writer. His notebooks remain fascinating and difficult to study today.",
  },
  {
    id: "monet-haystacks",
    category: "Music & Art",
    fact: "Claude Monet painted the same haystacks 30+ times.",
    detail:
      "Monet created a famous series painting haystacks at different times of day and seasons, capturing how light changed his perception of the subject. This series demonstrates his obsession with color and light rather than the subject matter itself.",
  },
  {
    id: "sheet-music-notation-centuries",
    category: "Music & Art",
    fact: "Modern sheet music notation took centuries to develop.",
    detail:
      "Early musical notation was vague and contextual. The modern system with staffs, clefs, and precise note values evolved gradually from about the 10th century onward. This standardization was crucial to the development of complex polyphonic music.",
  },
  {
    id: "mozart-not-metronome",
    category: "Music & Art",
    fact: "Mozart did not invent the metronome.",
    detail:
      "Despite popular belief, Mozart lived long before the mechanical metronome's invention. The modern metronome was patented by Johann Maelzel in 1815, long after Mozart's death in 1791. Early timekeeping devices for music existed, but not the metronome.",
  },
  {
    id: "stradivarius-unreproducible",
    category: "Music & Art",
    fact: "Stradivarius violins have never been successfully replicated despite centuries of attempts.",
    detail:
      "Antonio Stradivari created about 500-600 violins in the 17th-18th centuries. Modern analysis can't fully explain their superior sound quality. While the varnish and wood density matter, the exact secret of their quality remains mysterious.",
  },
  {
    id: "van-gogh-ear-debated",
    category: "Music & Art",
    fact: "What actually happened to Van Gogh's ear remains debated.",
    detail:
      "The common story says Van Gogh cut off his own ear in 1888, but recent scholarship suggests Paul Gauguin may have done it. Letters are ambiguous, witnesses contradicted each other, and some suggest Van Gogh only cut part of his ear, not the whole thing.",
  },
  {
    id: "oldest-instrument",
    category: "Music & Art",
    fact: "The oldest known musical instrument is a 40,000-year-old bone flute.",
    detail:
      "Discovered in caves in Germany, this flute was carved from mammoth ivory or bird bone and has finger holes for playing notes. Its existence suggests that music-making is as old as human civilization itself.",
  },
];
