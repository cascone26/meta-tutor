// =============================================================================
// DAILY CONTEMPLATION — LECTIO DIVINA
// =============================================================================
// A rotating daily Gospel scene guided through the classical four movements of
// Lectio Divina: Lectio (read), Meditatio (reflect), Oratio (respond in
// prayer), Contemplatio (rest in God's presence).
//
// Deliberately does NOT embed a full verbatim Scripture quotation for every
// entry — misquoting Scripture from memory is a real accuracy risk, and the
// first step of real Lectio Divina is reading the actual text slowly anyway.
// Instead each entry names the reference and gives a brief, honestly-labeled
// scene summary to orient you, then directs you to open your own Bible (or
// the Veritas /bible reader) to the reference for the actual reading.
// =============================================================================

export interface LectioReading {
  id: string;
  reference: string;
  theme: string;
  sceneSummary: string; // an orienting paraphrase, NOT a verbatim quotation
  lectio: string; // guided prompt for the "read" step
  meditatio: string; // guided prompt for the "reflect" step
  oratio: string; // guided prompt for the "respond in prayer" step
  contemplatio: string; // guided prompt for the "rest in God's presence" step
}

export const LECTIO_READINGS: LectioReading[] = [
  {
    id: "beatitudes",
    reference: "Matthew 5:1-12",
    theme: "The Beatitudes",
    sceneSummary: "Jesus goes up a mountain and teaches the crowds who is truly blessed — not the powerful or comfortable, but the poor in spirit, the mourning, the meek, the merciful, the pure of heart, the peacemakers, and those persecuted for righteousness.",
    lectio: "Open your Bible to Matthew 5:1-12 and read it slowly, aloud if you can. Notice which beatitude catches your attention most strongly today.",
    meditatio: "Why did that particular beatitude catch you? Is it a condition you're currently in, or one you're resisting?",
    oratio: "Tell Jesus honestly how you feel about the beatitude that caught you — gratitude, resistance, confusion, longing.",
    contemplatio: "Sit quietly for a minute or two. Don't try to produce more thoughts. Just rest in the fact that Jesus called that condition 'blessed.'",
  },
  {
    id: "prodigal-son",
    reference: "Luke 15:11-32",
    theme: "The Prodigal Son",
    sceneSummary: "A younger son demands his inheritance early, squanders it, and returns home in disgrace expecting to be treated as a servant — but his father runs to meet him while he is still far off, before a single word of apology is spoken.",
    lectio: "Read Luke 15:11-32 slowly. Notice where you place yourself in the story today — the younger son, the older son, or the father.",
    meditatio: "What does it mean that the father was watching for him, and ran before any apology was made?",
    oratio: "Tell God about whatever in you feels like the younger son right now — distant, ashamed, unsure of welcome.",
    contemplatio: "Picture the father running toward you specifically. Let that image sit, without analyzing it further.",
  },
  {
    id: "good-samaritan",
    reference: "Luke 10:25-37",
    theme: "The Good Samaritan",
    sceneSummary: "A man is beaten and left for dead on the road; a priest and a Levite pass by without helping, but a despised Samaritan stops, tends his wounds, and pays for his care — redefining 'neighbor' as whoever shows mercy.",
    lectio: "Read Luke 10:25-37 slowly. Notice who you identify with most easily — the wounded man, the ones who passed by, or the Samaritan.",
    meditatio: "Is there someone in your life right now you have 'passed by' the way the priest and Levite did?",
    oratio: "Ask for the grace to actually stop for that person, rather than just feel bad about having passed them.",
    contemplatio: "Rest in the image of the Samaritan kneeling by the wounded man's side. Let that be the image of how God treats you.",
  },
  {
    id: "woman-at-the-well",
    reference: "John 4:4-42",
    theme: "The Woman at the Well",
    sceneSummary: "Jesus, tired from a journey, asks a Samaritan woman for water at a well at noon — an encounter that breaks several social taboos at once — and ends up revealing to her, a woman with a complicated past, that He is the Messiah before He reveals it to almost anyone else.",
    lectio: "Read John 4:4-42 slowly. Notice how directly Jesus speaks with her about her actual life, without either condemning or ignoring it.",
    meditatio: "What part of your own life would you be afraid for Jesus to name directly, the way He named hers?",
    oratio: "Let Him name it. Don't soften it — bring the actual thing to Him honestly.",
    contemplatio: "Rest in the fact that He stayed in conversation with her rather than walking away once her past was named.",
  },
  {
    id: "calming-the-storm",
    reference: "Mark 4:35-41",
    theme: "The Calming of the Storm",
    sceneSummary: "The disciples wake Jesus, who is asleep in the boat, terrified they are about to drown in a storm. He calms the wind and sea with a word, then asks them why they still have no faith.",
    lectio: "Read Mark 4:35-41 slowly. Notice the disciples' fear before Jesus wakes, and their fear afterward — fear of the storm, then a different kind of fear.",
    meditatio: "What 'storm' in your own life feels like it might capsize you right now?",
    oratio: "Wake Him up. Tell Him plainly: 'Do You not care that I am perishing?' — His own disciples' words.",
    contemplatio: "Picture the sea completely still. Let your own interior storm settle, even slightly, in that image.",
  },
  {
    id: "transfiguration",
    reference: "Matthew 17:1-8",
    theme: "The Transfiguration",
    sceneSummary: "Jesus takes Peter, James, and John up a mountain, where His face shines like the sun and His clothes become dazzling white; Moses and Elijah appear with Him, and the Father's voice declares Him His beloved Son.",
    lectio: "Read Matthew 17:1-8 slowly. Notice Peter's impulse to build something to hold onto the moment, and how Jesus responds.",
    meditatio: "When has God given you a glimpse of something beautiful that you wanted to hold onto permanently, but couldn't?",
    oratio: "Thank Him for whatever glimpses of His glory you've been given, even brief ones.",
    contemplatio: "Rest in the image of light — not blinding, but revealing. Let it simply be light, without needing to build anything around it.",
  },
  {
    id: "lazarus-raised",
    reference: "John 11:1-44",
    theme: "The Raising of Lazarus",
    sceneSummary: "Jesus arrives four days after His friend Lazarus has died, weeps at his tomb despite knowing what He is about to do, and then calls him back to life with a loud voice.",
    lectio: "Read John 11:1-44 slowly. Notice that Jesus wept even though He knew the outcome.",
    meditatio: "Why do you think Jesus wept, knowing He was about to raise Lazarus? What does that say about how He enters your own grief?",
    oratio: "Bring Him whatever feels 'dead' in your life right now — a relationship, a hope, a dream.",
    contemplatio: "Sit with the words 'Lazarus, come forth,' spoken as if to you. You don't need to understand how; just receive that He is calling you out.",
  },
  {
    id: "last-supper",
    reference: "John 13:1-17",
    theme: "The Washing of the Feet",
    sceneSummary: "At the Last Supper, Jesus — knowing He is about to be betrayed and that the Father has given everything into His hands — gets up from the table and washes His disciples' feet, including Judas's and Peter's.",
    lectio: "Read John 13:1-17 slowly. Notice Peter's initial refusal and Jesus's response.",
    meditatio: "What part of yourself do you resist letting God 'wash' — serve, cleanse, touch directly?",
    oratio: "Let Him wash that part. Say, as Peter eventually did, 'not my feet only.'",
    contemplatio: "Picture His hands, knowing what they will soon endure, washing your feet anyway. Rest there.",
  },
  {
    id: "agony-garden",
    reference: "Matthew 26:36-46",
    theme: "The Agony in the Garden",
    sceneSummary: "Jesus, deeply grieved and troubled, asks His closest friends to stay awake with Him while He prays, 'not as I will, but as You will,' and finds them asleep, not once but three times.",
    lectio: "Read Matthew 26:36-46 slowly. Notice both Jesus's honest distress and His surrender within it.",
    meditatio: "Where in your own life do you need to pray 'not my will but Yours,' even while honestly naming your distress first?",
    oratio: "Pray that same line today about something specific and real, not abstract.",
    contemplatio: "Stay awake with Him for one minute of silence, the way the disciples could not.",
  },
  {
    id: "emmaus",
    reference: "Luke 24:13-35",
    theme: "The Road to Emmaus",
    sceneSummary: "Two disciples walk away from Jerusalem in despair after the crucifixion, not recognizing the Risen Jesus who walks beside them and explains the Scriptures, until He is revealed to them 'in the breaking of the bread.'",
    lectio: "Read Luke 24:13-35 slowly. Notice how long Jesus walked with them before they recognized Him.",
    meditatio: "Where might the Risen Christ be walking alongside you right now, unrecognized, in a disappointment you're currently carrying?",
    oratio: "Ask Him to open your eyes, as He opened theirs, in whatever 'breaking of bread' moment is available to you — Mass, a conversation, a quiet prayer.",
    contemplatio: "Rest in the image of Him walking beside you on an ordinary road, present before you even notice.",
  },
  {
    id: "good-shepherd",
    reference: "John 10:1-18",
    theme: "The Good Shepherd",
    sceneSummary: "Jesus describes Himself as the Good Shepherd who knows His sheep by name, lays down His life for them willingly, and distinguishes Himself from a hired hand who flees when danger comes.",
    lectio: "Read John 10:1-18 slowly. Notice the specific claim that He knows His sheep, and they know His voice.",
    meditatio: "Can you distinguish His voice from the other voices competing for your attention and trust right now?",
    oratio: "Ask for clarity to recognize His voice specifically today, in a decision or a temptation you're facing.",
    contemplatio: "Rest in being known by name, rather than known only as part of a crowd.",
  },
  {
    id: "mustard-seed",
    reference: "Matthew 13:31-32",
    theme: "The Mustard Seed",
    sceneSummary: "Jesus compares the Kingdom of Heaven to a mustard seed — the smallest of seeds, which grows into a tree large enough for birds to nest in its branches.",
    lectio: "Read Matthew 13:31-32 slowly. Notice the contrast between the seed's smallness and the tree's size.",
    meditatio: "What small, seemingly insignificant act of faith in your own life might be a 'mustard seed' God intends to grow?",
    oratio: "Offer that small act to God today, trusting it is not too small to matter.",
    contemplatio: "Picture a full-grown tree, birds nesting in it, and trace it back to a single tiny seed. Rest in that patience.",
  },
  {
    id: "rich-young-man",
    reference: "Mark 10:17-22",
    theme: "The Rich Young Man",
    sceneSummary: "A man who has kept the commandments since his youth asks Jesus what more he must do; Jesus, looking at him with love, tells him to sell what he has and follow Him — and the man goes away sad, for he had great possessions.",
    lectio: "Read Mark 10:17-22 slowly. Notice that Scripture specifically says Jesus looked at him 'and loved him' before making the hard request.",
    meditatio: "What is your own version of 'great possessions' — not necessarily money, but whatever you'd walk away sad rather than surrender?",
    oratio: "Name it honestly to Jesus. You don't have to resolve it today — just name it truthfully.",
    contemplatio: "Rest in being looked at with love, even in the moment of a hard, unresolved request.",
  },
  {
    id: "zacchaeus",
    reference: "Luke 19:1-10",
    theme: "Zacchaeus the Tax Collector",
    sceneSummary: "A short, despised tax collector climbs a tree just to see Jesus pass by, and Jesus stops, looks up, and invites Himself to his house — leading to Zacchaeus's complete change of life.",
    lectio: "Read Luke 19:1-10 slowly. Notice that Jesus noticed him first, before Zacchaeus made any move toward conversion.",
    meditatio: "Where are you currently 'up a tree' — curious about God but keeping a safe, hidden distance?",
    oratio: "Invite Jesus to your own 'house' today — your actual circumstances, not a cleaned-up version of them.",
    contemplatio: "Rest in being seen and named, as Zacchaeus was called down by name.",
  },
  {
    id: "anxiety-lilies",
    reference: "Matthew 6:25-34",
    theme: "Do Not Worry",
    sceneSummary: "Jesus points to the birds of the air and the lilies of the field, neither of which toil or spin, yet are cared for and clothed by the Father, and asks why His listeners worry so much about tomorrow.",
    lectio: "Read Matthew 6:25-34 slowly. Notice the specific worries Jesus names — food, clothing, tomorrow.",
    meditatio: "Name your actual current worry as specifically as Jesus names food and clothing. Don't generalize it.",
    oratio: "Bring that specific worry to the Father, asking for the trust of the lilies rather than the anxiety of striving.",
    contemplatio: "Picture a field of wildflowers, uncultivated, simply blooming. Let your body relax as you picture it.",
  },
  {
    id: "great-commandment",
    reference: "Matthew 22:34-40",
    theme: "The Greatest Commandment",
    sceneSummary: "Asked which is the greatest commandment, Jesus answers: love the Lord your God with all your heart, soul, and mind, and love your neighbor as yourself — on these two, He says, hang all the Law and the Prophets.",
    lectio: "Read Matthew 22:34-40 slowly. Notice that loving God and loving neighbor are named as inseparable, not two separate tasks.",
    meditatio: "Where is there a gap right now between how you treat God and how you treat the people around you?",
    oratio: "Ask for the grace to close that gap in one specific relationship today.",
    contemplatio: "Rest in the simplicity of these two commands — not a long list of rules, but love, twice.",
  },
  {
    id: "doubting-thomas",
    reference: "John 20:24-29",
    theme: "Doubting Thomas",
    sceneSummary: "Thomas, absent at the Resurrection's first appearance, refuses to believe without seeing the wounds himself; a week later, Jesus appears again specifically for him, inviting him to touch the wounds directly.",
    lectio: "Read John 20:24-29 slowly. Notice that Jesus does not rebuke Thomas's doubt harshly, but meets it directly.",
    meditatio: "What doubt are you currently carrying that you've been afraid to bring honestly before God?",
    oratio: "Bring that actual doubt, not a softened version of it, and ask to be met in it the way Thomas was.",
    contemplatio: "Rest in the image of touching the wounds yourself. You don't have to resolve the doubt today — just stay in His presence with it.",
  },
  {
    id: "widows-mite",
    reference: "Mark 12:41-44",
    theme: "The Widow's Mite",
    sceneSummary: "Jesus watches wealthy people putting large sums into the Temple treasury, then a poor widow puts in two small coins — and declares that she has given more than all the others, because she gave out of her poverty, not her abundance.",
    lectio: "Read Mark 12:41-44 slowly. Notice that Jesus measures the gift by what it cost her, not by its size.",
    meditatio: "What could you give today that would genuinely cost you something, however small it looks from the outside?",
    oratio: "Offer that specific thing to God today, trusting its size is not what matters to Him.",
    contemplatio: "Rest in being seen the way the widow was seen — not for the size of the gift, but for the whole heart behind it.",
  },
  {
    id: "fig-tree-barren",
    reference: "Luke 13:6-9",
    theme: "The Barren Fig Tree",
    sceneSummary: "A man finds a fig tree in his vineyard that has borne no fruit for three years and orders it cut down, but the gardener asks for one more year to dig around it and fertilize it before giving up.",
    lectio: "Read Luke 13:6-9 slowly. Notice the gardener's patient intercession on the tree's behalf.",
    meditatio: "Where in your own life do you feel 'barren' right now, and does this parable change how urgently you judge yourself about it?",
    oratio: "Ask for the grace of one more season — patience with your own slow growth, rather than despair over it.",
    contemplatio: "Picture the gardener kneeling at the roots, working quietly, in no hurry to give up on the tree.",
  },
  {
    id: "peter-walks-water",
    reference: "Matthew 14:22-33",
    theme: "Peter Walks on Water",
    sceneSummary: "Seeing Jesus walking on the sea toward the storm-tossed boat, Peter asks to come to Him, steps out of the boat, walks briefly — then, noticing the wind, grows afraid and begins to sink, crying out for Jesus to save him.",
    lectio: "Read Matthew 14:22-33 slowly. Notice the exact moment Peter's attention shifts from Jesus to the wind.",
    meditatio: "What 'wind' currently distracts you from keeping your eyes on Christ in a step of faith you've taken?",
    oratio: "Cry out as Peter did — 'Lord, save me' — about the specific thing causing you to sink.",
    contemplatio: "Rest in the fact that Jesus immediately reached out His hand. The sinking was real, but so was the rescue.",
  },
  {
    id: "annunciation",
    reference: "Luke 1:26-38",
    theme: "The Annunciation",
    sceneSummary: "The angel Gabriel appears to Mary, greets her as full of grace, and announces she will conceive the Son of God; troubled at first, she asks how this can be, and upon hearing the angel's answer, gives her full consent.",
    lectio: "Read Luke 1:26-38 slowly. Notice Mary's honest question before her full yes — she did not pretend to understand before consenting.",
    meditatio: "Is there a 'yes' God is asking of you right now that you don't fully understand yet?",
    oratio: "Ask for Mary's kind of consent — honest questioning, followed by full trust.",
    contemplatio: "Rest in the words 'let it be done to me according to your word,' letting them be your own for a moment.",
  },
  {
    id: "wedding-at-cana",
    reference: "John 2:1-11",
    theme: "The Wedding at Cana",
    sceneSummary: "At a wedding feast, the wine runs out; Mary tells the servants simply, 'Do whatever He tells you,' and Jesus turns six stone jars of water into the finest wine — His first public sign.",
    lectio: "Read John 2:1-11 slowly. Notice that Mary brought the problem to Jesus before He had indicated He would act.",
    meditatio: "What 'wine running out' situation in your life have you not yet brought honestly to Jesus through Mary's intercession?",
    oratio: "Bring it to her today, trusting her simple instruction: 'Do whatever He tells you.'",
    contemplatio: "Picture plain water becoming the finest wine. Let that be a sign of what God can do with your own ordinary, depleted situation.",
  },
  {
    id: "sower",
    reference: "Matthew 13:1-23",
    theme: "The Parable of the Sower",
    sceneSummary: "A sower scatters seed on a path, on rocky ground, among thorns, and on good soil — only the last produces a harvest, and Jesus explains each type of soil represents how differently people receive the word of God.",
    lectio: "Read Matthew 13:1-23 slowly. Notice which soil most honestly describes your own heart's receptivity right now.",
    meditatio: "What specifically is choking the seed in your life right now, if you're honest — worry, distraction, lack of roots?",
    oratio: "Ask God to till that specific ground in you, rather than just planting more seed on the same hard soil.",
    contemplatio: "Picture good soil, dark and ready. Let that image simply be an invitation, not a judgment.",
  },
  {
    id: "lost-sheep",
    reference: "Luke 15:1-7",
    theme: "The Lost Sheep",
    sceneSummary: "Jesus describes a shepherd with a hundred sheep who leaves the ninety-nine to search for the one that is lost, and rejoices more over finding that one than over the ninety-nine who never strayed.",
    lectio: "Read Luke 15:1-7 slowly. Notice that the shepherd goes after the one sheep specifically, not just in general.",
    meditatio: "In what way do you currently feel like the one lost sheep rather than one of the ninety-nine?",
    oratio: "Let yourself be found today. Don't try to walk back on your own first — just stop and let Him come.",
    contemplatio: "Rest in being carried on His shoulders, rejoicing, rather than scolded for having wandered.",
  },
  {
    id: "centurions-faith",
    reference: "Matthew 8:5-13",
    theme: "The Centurion's Faith",
    sceneSummary: "A Roman centurion asks Jesus to heal his servant, but says Jesus need not even come to his house — only say the word, as the centurion himself understands authority; Jesus marvels, saying He has not found faith like this in Israel.",
    lectio: "Read Matthew 8:5-13 slowly. Notice the centurion's trust that a word alone was sufficient.",
    meditatio: "Do you trust God's word as sufficient, or do you feel you need more visible proof before believing He has acted?",
    oratio: "Pray the Mass's own echo of this line — 'only say the word and my soul shall be healed' — about something specific today.",
    contemplatio: "Rest in simply being spoken to, trusting the word itself carries real power, even unseen.",
  },
  {
    id: "pharisee-tax-collector",
    reference: "Luke 18:9-14",
    theme: "The Pharisee and the Tax Collector",
    sceneSummary: "Two men pray in the Temple — a Pharisee thanks God he is not like other sinners, listing his own virtues, while a tax collector stands at a distance, beats his breast, and simply asks for mercy. Jesus says the tax collector went home justified.",
    lectio: "Read Luke 18:9-14 slowly. Notice the difference between a prayer of comparison and a prayer of honest need.",
    meditatio: "Is your own prayer today closer to the Pharisee's list of merits or the tax collector's simple plea?",
    oratio: "Pray the tax collector's own words today, simply: 'God, be merciful to me, a sinner.'",
    contemplatio: "Rest at a distance, beating your breast if that's honest, asking for nothing but mercy.",
  },
  {
    id: "vine-and-branches",
    reference: "John 15:1-8",
    theme: "The Vine and the Branches",
    sceneSummary: "Jesus describes Himself as the true vine and His Father as the vinedresser, saying that apart from Him His followers — the branches — can do nothing, and that abiding in Him is what produces real fruit.",
    lectio: "Read John 15:1-8 slowly. Notice the repeated word 'abide' — not striving, but remaining connected.",
    meditatio: "Where in your life are you currently striving to produce fruit disconnected from the vine, trying to do it on your own strength?",
    oratio: "Ask for the grace simply to abide today — to stay connected — rather than to produce results through sheer effort.",
    contemplatio: "Picture a branch, simply attached, drawing life it did not generate itself. Rest in that dependence.",
  },
  {
    id: "the-great-commission",
    reference: "Matthew 28:16-20",
    theme: "The Great Commission",
    sceneSummary: "The Risen Jesus appears to the eleven disciples on a mountain in Galilee, tells them all authority has been given to Him, and commissions them to make disciples of all nations — promising to be with them always, to the end of the age.",
    lectio: "Read Matthew 28:16-20 slowly. Notice that the text says some still doubted, even in His visible presence — and He commissioned them anyway.",
    meditatio: "What mission or task do you feel unqualified for, the way the doubting disciples must have felt?",
    oratio: "Ask for the confidence that comes not from your own qualification, but from His promised presence 'always, to the end of the age.'",
    contemplatio: "Rest in that promise — 'I am with you always' — as spoken directly and specifically to you today.",
  },
  {
    id: "visitation",
    reference: "Luke 1:39-56",
    theme: "The Visitation",
    sceneSummary: "Mary, newly pregnant, hurries to visit her relative Elizabeth, who is also unexpectedly pregnant in her old age; at Mary's greeting, the child in Elizabeth's womb leaps for joy, and Mary sings the Magnificat.",
    lectio: "Read Luke 1:39-56 slowly. Notice that Mary went in haste to serve Elizabeth rather than stay home to process her own news.",
    meditatio: "Who in your life needs your presence right now, even while you are processing something significant of your own?",
    oratio: "Ask for the grace to go to that person in haste, as Mary did, rather than waiting until your own situation feels settled.",
    contemplatio: "Rest in the image of two women, both carrying something unexpected, rejoicing together rather than carrying it alone.",
  },
  {
    id: "the-paralytic",
    reference: "Mark 2:1-12",
    theme: "The Paralytic Let Down Through the Roof",
    sceneSummary: "Four friends, unable to get a paralyzed man through the crowd to Jesus, dig through the roof and lower him down on his mat; seeing their faith, Jesus forgives the man's sins before healing his body.",
    lectio: "Read Mark 2:1-12 slowly. Notice it was the friends' faith, not only the paralyzed man's, that moved Jesus to act.",
    meditatio: "Who has 'carried' you to Jesus through their own faith and persistence, when you couldn't get there yourself? Or who might you carry today?",
    oratio: "Thank God for whoever has carried you, and ask for the strength to carry someone else now.",
    contemplatio: "Rest in being lowered down, roof opened above you, directly into His presence — carried there by someone else's effort.",
  },
];

export function getLectioForToday(now: Date = new Date()): LectioReading {
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return LECTIO_READINGS[dayOfYear % LECTIO_READINGS.length];
}

export function getLectioById(id: string): LectioReading | undefined {
  return LECTIO_READINGS.find((r) => r.id === id);
}
