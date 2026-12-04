// =============================================================================
// NOVENAS & PRAYER PLANS
// =============================================================================
// Traditional Catholic novenas and extended prayer plans (9, 33, 54 days).
// Each has day-by-day content so a plan can be "run" like the Reading Plans
// in plans.ts, but for devotion rather than study.
//
// anchor:
//   "feast"      -> countdown ends the day BEFORE a fixed feast date (MM-DD),
//                   i.e. day N (last day) of the novena lands on feastDate - 1.
//   "anytime"    -> no calendar anchor; starts whenever the user starts it.
//   "liturgical" -> tied to a moveable feast (Pentecost, Divine Mercy Sunday,
//                   etc.); not auto-computed from a fixed date, shown with a
//                   note instead of a hard countdown.
// =============================================================================

export interface NovenaDay {
  day: number;
  title: string;
  reflection: string;
  prayer: string;
}

export interface Novena {
  id: string;
  title: string;
  subtitle: string;
  lengthDays: number;
  anchor: "feast" | "anytime" | "liturgical";
  feastDate?: string; // MM-DD, only when anchor === "feast"
  feastName?: string;
  liturgicalNote?: string; // only when anchor === "liturgical"
  patronOf: string[];
  intentionTags: string[];
  openingPrayer: string;
  days: NovenaDay[];
  closingPrayer: string;
}

export const NOVENAS: Novena[] = [
  {
    id: "immaculate-conception",
    title: "Novena to the Immaculate Conception",
    subtitle: "Nine days honoring Mary's sinlessness from the first moment of her existence",
    lengthDays: 9,
    anchor: "feast",
    feastDate: "12-08",
    feastName: "The Immaculate Conception",
    patronOf: ["the United States", "the unborn", "purity", "sinners seeking grace"],
    intentionTags: ["purity", "protection from sin", "the unborn", "new beginnings"],
    openingPrayer:
      "O God, who by the Immaculate Conception of the Blessed Virgin prepared a worthy dwelling for Your Son, grant that as You preserved her from every stain by virtue of the death of Christ foreseen, so too You would permit me, purified through her intercession, to come to You. Through the same Christ our Lord. Amen.",
    days: [
      { day: 1, title: "Conceived Without Sin", reflection: "From the first instant of her existence, Mary was preserved from original sin — a singular grace given in anticipation of her Son's redemption. Ask her today for the grace to hate sin as she hates it.", prayer: "O Immaculate Mary, conceived without sin, obtain for me a true horror of sin and a love of purity of heart. You who were never stained, wash what is stained in me." },
      { day: 2, title: "The Woman Promised in Genesis", reflection: "“I will put enmity between you and the woman” (Gen 3:15). Mary is the New Eve, whose heel crushes the serpent's head through her Son. Bring to her today whatever in your life feels like a losing battle.", prayer: "O Mary, New Eve, crush beneath your heel whatever in me still serves the enemy of my soul. Undo in me what the old Eve began." },
      { day: 3, title: "Full of Grace", reflection: "“Hail, full of grace” — not partially, not eventually, but full, from the beginning. Grace was not something Mary earned; it was something she received completely and never resisted. Ask for that same undivided yes.", prayer: "Mary, full of grace, obtain for me an undivided heart, one that does not ration its yes to God." },
      { day: 4, title: "The Ark of the New Covenant", reflection: "Just as the Ark of the Covenant was built of incorruptible wood and carried the Law, the Bread, and the Priesthood, Mary's body was made a worthy vessel to carry God Himself. Ask her to help you treat your own body and soul as something set apart.", prayer: "O living Ark, you who carried God without being overwhelmed, help me carry the weight of my own vocation without losing myself." },
      { day: 5, title: "Preserved for a Mission", reflection: "Mary was not preserved from sin for her own comfort, but so she could say yes without hesitation at the Annunciation. Consider: what might God be preparing you for right now, even in hardship?", prayer: "Immaculate Mother, you were readied in silence for a mission you could not yet see. Help me trust the slow work being done in me." },
      { day: 6, title: "Patroness of the Unborn", reflection: "The Immaculate Conception is a feast of beginnings — the truth that a person is fully a person from the very first moment. Pray today for mothers in crisis pregnancies and for the protection of the unborn.", prayer: "O Mary, conceived immaculate in your mother's womb, intercede for every child yet unborn, and for every mother afraid to hope." },
      { day: 7, title: "Our Tainted Nature's Solitary Boast", reflection: "Wordsworth called her “our tainted nature's solitary boast.” In a fallen world, Mary stands as proof that grace can triumph completely in a single human life. Let that be your hope for your own conversion.", prayer: "Mary, proof that grace can win completely, intercede that grace would win completely in me, however long it takes." },
      { day: 8, title: "Patroness of the United States", reflection: "Under this title, Mary is patroness of the United States. Pray today for the nation — for its moral renewal, for its leaders, for its vulnerable.", prayer: "Our Lady of the Immaculate Conception, patroness of this nation, obtain for it the grace to choose life, truth, and justice." },
      { day: 9, title: "Eve of the Feast", reflection: "Tomorrow the Church celebrates the day grace entered the world ahead of time, in one small, hidden conception. Ask Mary for whatever grace you most need, trusting the one who was prepared from the first moment to say yes.", prayer: "O Mary, conceived without sin, pray for me, and obtain for me the grace I have asked throughout this novena, according to the will of your Son. Amen." },
    ],
    closingPrayer:
      "O most holy Virgin, who was pleasing to the Lord and became His Mother, immaculate in body and spirit, in faith and in love, look down with maternal love upon me as I strive to imitate you. Obtain for me, Mother most pure, a pure heart, and the grace to live as a true child of the Immaculate Conception. Amen.",
  },
  {
    id: "miraculous-medal",
    title: "Novena to Our Lady of the Miraculous Medal",
    subtitle: "Nine days with Mary under the title revealed to St. Catherine Labouré",
    lengthDays: 9,
    anchor: "anytime",
    patronOf: ["the sick", "the poor", "those seeking conversion"],
    intentionTags: ["conversions", "financial need", "healing", "protection"],
    openingPrayer:
      "O Virgin Mother of God, Mary Immaculate, we dedicate and consecrate ourselves to you under your title of Our Lady of the Miraculous Medal. May this medal be for each of us a sure sign of your affection for us and a constant reminder of our duties toward you. Amen.",
    days: [
      { day: 1, title: "O Mary, Conceived Without Sin", reflection: "Catherine Labouré saw words circling Mary's image: “O Mary, conceived without sin, pray for us who have recourse to thee.” Say that line slowly today and mean it as a real petition, not a formula.", prayer: "O Mary, conceived without sin, pray for us who have recourse to thee." },
      { day: 2, title: "Rays From Her Hands", reflection: "In the vision, rays of light streamed from Mary's hands — graces she said she was ready to bestow on anyone who asked. Name, specifically, the grace you are asking for today.", prayer: "Immaculate Heart of Mary, Queen of Heaven and earth, help those who have recourse to you in this time of need." },
      { day: 3, title: "Some Rays Did Not Shine", reflection: "Catherine noticed some jewels on Mary's hands gave off no light. Mary explained these were graces people forgot to request. What are you forgetting to ask for?", prayer: "Mary, Mother of Grace, do not let me forget to ask for the graces I truly need." },
      { day: 4, title: "A Medal for the World", reflection: "Mary asked that a medal be struck of this image, promising great graces to those who wear it with confidence. The medal is a sign, not a charm — it points to the reality of her intercession.", prayer: "Our Lady of the Miraculous Medal, increase my faith, strengthen my hope, perfect my charity." },
      { day: 5, title: "For the Sick", reflection: "This medal has long been associated with relief in sickness. Bring before Mary today anyone you know who is suffering in body.", prayer: "O Mary, Health of the Sick, obtain healing and comfort for all who suffer, according to God's will." },
      { day: 6, title: "For the Poor", reflection: "Catherine Labouré spent her religious life quietly serving the elderly poor. Ask Mary today for the grace to see and serve the poor without needing to be noticed for it.", prayer: "Our Lady of the Miraculous Medal, make me generous to the poor as you were generous to me." },
      { day: 7, title: "For Conversions", reflection: "Many conversions have been attributed to this devotion, especially of those far from the faith. Name someone who has drifted from God, and ask Mary to go after them.", prayer: "O Mary, Refuge of Sinners, draw back to your Son all who have wandered far from Him." },
      { day: 8, title: "Immaculate Heart", reflection: "The medal's reverse shows Mary's heart pierced with a sword, beside the cross and the letter M. Her heart suffered with her Son's; ask her to teach you how to suffer well.", prayer: "Immaculate Heart of Mary, pierced for love of us, teach me to unite my sufferings to yours." },
      { day: 9, title: "Recourse", reflection: "The medal's core promise is simple: those who have recourse to Mary are not abandoned. On this final day, entrust your whole petition — and your whole life — into her hands.", prayer: "O Mary, conceived without sin, pray for us who have recourse to thee, now and at the hour of our death. Amen." },
    ],
    closingPrayer:
      "Immaculate Virgin Mary, Mother of our Savior, you were so full of grace that God chose you from among all women to be the Mother of His Son. Through your intercession may we receive from your Son the graces we need for soul and body. This we ask with full confidence in your power to help us. Amen.",
  },
  {
    id: "st-jude",
    title: "Novena to St. Jude Thaddeus",
    subtitle: "Patron of desperate and hopeless causes",
    lengthDays: 9,
    anchor: "anytime",
    patronOf: ["desperate situations", "hopeless causes", "the forgotten"],
    intentionTags: ["desperate causes", "finances", "employment", "lost hope", "family crisis"],
    openingPrayer:
      "St. Jude, glorious apostle, faithful servant and friend of Jesus, the Church honors and invokes you universally as the patron of hopeless cases, of things almost despaired of. Pray for me, who am so in need. Make use, I beg you, of that particular privilege given to you, to bring visible and speedy help where help is almost despaired of. Come to my assistance in this great need, that I may receive the consolation and help of Heaven in all my necessities, tribulations, and sufferings.",
    days: [
      { day: 1, title: "Kinsman of the Lord", reflection: "St. Jude was a relative of Jesus and one of the Twelve, long confused with the traitor Judas and so left unprayed-to for centuries — part of why he became patron of overlooked, last-resort causes. Name your situation plainly today, however small or embarrassing it feels.", prayer: "St. Jude, apostle and martyr, great in virtue and rich in miracles, in union with all who invoke your aid, I thank God for all the graces you have obtained for those in trouble. I come to you in this, my present necessity." },
      { day: 2, title: "The Patron of the Forgotten", reflection: "Because people avoided his name, Jude became the saint of last resort — the one you turn to when every other door has closed. There is no shame in a desperate prayer.", prayer: "St. Jude, help of the hopeless, intercede for me that I may bear my present trial with patience and hope." },
      { day: 3, title: "Author of the Letter of Jude", reflection: "In his short New Testament letter, Jude urges the faithful to “keep yourselves in the love of God... waiting for the mercy of our Lord Jesus Christ” (Jude 21). Let that be your posture today — not passive, but waiting in active hope.", prayer: "St. Jude, you who wrote to keep the faithful from despair, keep me from despair now." },
      { day: 4, title: "A Martyr's Confidence", reflection: "Jude gave his life for the faith, having staked everything on the Resurrection. Ask him for a share of that confidence — the kind that does not need to see the outcome to trust the Author of it.", prayer: "St. Jude, who gave your life rather than deny the Lord, strengthen my trust when I cannot see the way forward." },
      { day: 5, title: "Naming the Need", reflection: "Today, state your petition to St. Jude as specifically as you can — not just “help me” but the actual situation, the actual fear, the actual name or number involved.", prayer: "St. Jude, I place this specific need before you. Intercede for me before the throne of God, that it may be resolved according to His will." },
      { day: 6, title: "Patience in Delay", reflection: "Hopeless causes rarely resolve on the day we'd like them to. Ask for the grace to keep praying even when today brings no visible change.", prayer: "St. Jude, teach me to keep asking without growing bitter, and to keep hoping without growing careless." },
      { day: 7, title: "A Public Cult of Devotion", reflection: "St. Jude's popularity exploded in the 20th century, largely through people publishing thanksgivings for favors received — a quiet chain of testimony stretching back decades. Consider: who taught you to pray to him, and who might you tell if this prayer is answered?", prayer: "St. Jude, as others have made known the favors you obtained for them, let me be ready to do the same, so your name keeps bringing hope to the hopeless." },
      { day: 8, title: "Patron of Hospitals and the Sick", reflection: "St. Jude is also widely invoked for the seriously ill, including by name in children's hospitals founded in his honor. Pray today for anyone facing a diagnosis that feels like a hopeless cause.", prayer: "St. Jude, patron of the sick and suffering, intercede for all who are fighting for their health right now." },
      { day: 9, title: "Final Petition", reflection: "On this ninth day, bring your whole novena to a close by stating your request one final time, and resolve to make it known if it is granted — the traditional promise behind this devotion.", prayer: "St. Jude, apostle and martyr, I have made this novena trusting in your power with God. If my request is granted, I will make your name known and cause you to be invoked. Amen." },
    ],
    closingPrayer:
      "May the Sacred Heart of Jesus be adored, glorified, loved, and preserved throughout the world, now and forever. St. Jude, pray for us and all who honor you and invoke your aid. Amen.",
  },
  {
    id: "divine-mercy",
    title: "Divine Mercy Novena",
    subtitle: "The nine intentions given by Our Lord to St. Faustina, Good Friday through Divine Mercy Sunday",
    lengthDays: 9,
    anchor: "liturgical",
    liturgicalNote: "Traditionally prayed Good Friday through the Saturday before Divine Mercy Sunday (the Second Sunday of Easter) — a moveable date each year. You can also pray it any time you need to dwell deeply on God's mercy.",
    patronOf: ["sinners seeking mercy", "the dying", "souls in purgatory"],
    intentionTags: ["mercy", "conversion", "the dying", "trust in God", "healing"],
    openingPrayer:
      "You expired, Jesus, but the source of life gushed forth for souls, and an ocean of mercy opened up for the whole world. O Fount of Life, unfathomable Divine Mercy, envelop the whole world and empty Yourself out upon us. O Blood and Water, which gushed forth from the Heart of Jesus as a fount of mercy for us, I trust in You.",
    days: [
      { day: 1, title: "All Mankind, Especially Sinners", reflection: "On the first day, bring to Jesus all of mankind, but especially sinners — not as an abstraction, but the specific people you know who are far from grace, including, if it's honest, yourself.", prayer: "Today bring to Me all mankind, especially all sinners, and immerse them in the ocean of My mercy. Eternal Father, have mercy on us and on the whole world." },
      { day: 2, title: "The Souls of Priests and Religious", reflection: "Today's intention is for priests and religious — those whose vocation is to dispense mercy through the sacraments. Pray for priests you know by name, including any who have hurt or disappointed you.", prayer: "Today bring to Me the souls of priests and religious, and immerse them in My unfathomable mercy. Eternal Father, have mercy on us and on the whole world." },
      { day: 3, title: "All Devout and Faithful Souls", reflection: "Today's intention is for the faithful who already love God — a reminder that even the devout need mercy daily, not just the obviously lost.", prayer: "Today bring to Me all devout and faithful souls, and immerse them in the ocean of My mercy. Eternal Father, have mercy on us and on the whole world." },
      { day: 4, title: "Those Who Do Not Believe and Those Who Do Not Yet Know Jesus", reflection: "Today pray for unbelievers and those who have never truly encountered Christ. Picture someone specific in this category and ask mercy on their behalf.", prayer: "Today bring to Me those who do not believe in God and those who do not yet know Me, and immerse them in the ocean of My mercy. Eternal Father, have mercy on us and on the whole world." },
      { day: 5, title: "The Souls of Separated Brethren", reflection: "Today's intention is for Christians separated from full communion with the Church. Pray for unity, without triumphalism, remembering what still unites rather than only what divides.", prayer: "Today bring to Me the souls of separated brethren, and immerse them in the ocean of My mercy. Eternal Father, have mercy on us and on the whole world." },
      { day: 6, title: "The Meek and Humble Souls and the Souls of Little Children", reflection: "Today Jesus asks for prayer for the meek, the humble, and children — those who most resemble Him in littleness. Consider where you need to grow smaller rather than stronger.", prayer: "Today bring to Me the meek and humble souls and the souls of little children, and immerse them in My mercy. Eternal Father, have mercy on us and on the whole world." },
      { day: 7, title: "Those Who Especially Venerate and Glorify Mercy", reflection: "Today is for those who already trust in God's mercy and try to be merciful to others. Ask for the grace to become one of them more fully.", prayer: "Today bring to Me the souls who especially venerate and glorify My mercy, and immerse them in My mercy. Eternal Father, have mercy on us and on the whole world." },
      { day: 8, title: "The Souls Who Are Detained in Purgatory", reflection: "Today's intention is for the souls in purgatory. Offer this day especially for someone you have lost.", prayer: "Today bring to Me the souls who are detained in purgatory, and immerse them in the abyss of My mercy. Eternal Father, have mercy on us and on the whole world." },
      { day: 9, title: "The Souls Who Have Become Lukewarm", reflection: "On the final day, Jesus asks prayer for the lukewarm — those neither hot nor cold, the hardest souls to reach because they feel no urgency. Consider whether any part of your own faith has gone lukewarm, and ask to be set on fire again.", prayer: "Today bring to Me the souls who have become lukewarm, and immerse them in the abyss of My mercy. O most compassionate Jesus, You who are Compassion Itself, I bring these souls to the abode of Your Most Compassionate Heart. Eternal Father, have mercy on us and on the whole world." },
    ],
    closingPrayer:
      "Eternal God, in whom mercy is endless and the treasury of compassion inexhaustible, look kindly upon us and increase Your mercy in us, that in difficult moments we might not despair nor become despondent, but with great confidence submit ourselves to Your holy will, which is Love and Mercy itself. Jesus, I trust in You.",
  },
  {
    id: "sacred-heart",
    title: "Novena to the Sacred Heart of Jesus",
    subtitle: "Nine days honoring Christ's Heart, burning with love for mankind",
    lengthDays: 9,
    anchor: "anytime",
    patronOf: ["the sick", "those seeking conversion", "families"],
    intentionTags: ["family", "healing", "conversion", "trust", "reparation"],
    openingPrayer:
      "O Sacred Heart of Jesus, I place all my trust in You. In all my needs I will come to You with humble confidence, saying: Heart of Jesus, help me.",
    days: [
      { day: 1, title: "A Heart Pierced With Love", reflection: "Christ's Heart was pierced after death to show, physically, what it had been doing all along — pouring itself out for love of us. Bring your first petition to that pierced, open Heart today.", prayer: "Heart of Jesus, burning with love for us, inflame our hearts with love for You." },
      { day: 2, title: "Meek and Humble of Heart", reflection: "“Learn of Me, for I am meek and humble of heart” (Mt 11:29). Ask today for whatever situation in your life most needs meekness rather than force.", prayer: "Heart of Jesus, meek and humble, make my heart like unto Thine." },
      { day: 3, title: "Heart of Infinite Patience", reflection: "Consider how patiently Christ has dealt with your own repeated failures. Extend that same patience to someone who has tested yours recently.", prayer: "Heart of Jesus, patient and most merciful, have mercy on us." },
      { day: 4, title: "Heart, Source of All Consolation", reflection: "Bring Him today whatever is heaviest on you right now — not the tidy version, the actual weight.", prayer: "Heart of Jesus, dwelling-place of justice and love, have mercy on us." },
      { day: 5, title: "Heart, Victim for Our Sins", reflection: "The Sacred Heart devotion is, at its root, about reparation — responding to Christ's suffering with love rather than indifference. Make a small, concrete act of love today in reparation for your own sins.", prayer: "Heart of Jesus, loaded down with insults, have mercy on us." },
      { day: 6, title: "Heart, Our Peace and Reconciliation", reflection: "If there is a relationship in your life that needs reconciling, ask the Sacred Heart for the grace to make the first move.", prayer: "Heart of Jesus, our peace and our reconciliation, have mercy on us." },
      { day: 7, title: "Heart, Desire of the Everlasting Hills", reflection: "Ask today for a deeper longing for Heaven — not escapism, but the right perspective that makes today's troubles bearable.", prayer: "Heart of Jesus, in Whom are all treasures of wisdom and knowledge, have mercy on us." },
      { day: 8, title: "Heart, King and Center of All Hearts", reflection: "Consider whether Christ's Heart is actually at the center of your decisions this week, or has been crowded out by something smaller.", prayer: "Heart of Jesus, King and center of all hearts, have mercy on us." },
      { day: 9, title: "Trust Without Limit", reflection: "On this final day, make your petition one last time and resolve to keep trusting even after the novena ends — the devotion's great promise is to those who trust without limit.", prayer: "O Sacred Heart of Jesus, I place all my trust in You. Let me never be confounded. Amen." },
    ],
    closingPrayer:
      "Sacred Heart of Jesus, I believe in Thy love for me. Sacred Heart of Jesus, Thy kingdom come. I place my trust in Thee forever. Amen.",
  },
  {
    id: "st-anthony",
    title: "Novena to St. Anthony of Padua",
    subtitle: "Patron of lost things, lost causes, and the poor",
    lengthDays: 9,
    anchor: "anytime",
    patronOf: ["lost items", "lost causes", "travelers", "the poor"],
    intentionTags: ["lost items", "finding something", "finances", "travel"],
    openingPrayer:
      "St. Anthony, perfect imitator of Jesus, who received from God the special power of restoring lost things, grant that I may find what I have lost, or, if it is not to be found, something better in its place.",
    days: [
      { day: 1, title: "A Franciscan of Great Learning", reflection: "Anthony was one of the most learned preachers of his age, called the “Hammer of Heretics,” yet remembered popularly as the finder of lost socks and keys — a reminder that sanctity touches both the grand and the ordinary.", prayer: "St. Anthony, wonder-worker, help me find what is lost — materially and spiritually." },
      { day: 2, title: "Preacher to the Fish", reflection: "Legend says Anthony preached to indifferent crowds, and when they would not listen, the fish gathered at the shore to hear him instead. Pray today for someone who will not listen to reason or faith.", prayer: "St. Anthony, who reached even the fish, reach the hardened heart I bring to you today." },
      { day: 3, title: "Protector of the Poor", reflection: "Anthony insisted that Franciscan bread be set aside for the poor — “St. Anthony's Bread” is still given to charity in his honor. Consider a concrete act of charity today.", prayer: "St. Anthony, friend of the poor, make me generous as you were generous." },
      { day: 4, title: "What Is Truly Lost", reflection: "Beyond car keys, ask Anthony today to help you find something you've lost that matters more — a relationship, a habit of prayer, your peace of mind.", prayer: "St. Anthony, help me find not only what I have misplaced, but what I have let slip away." },
      { day: 5, title: "The Infant Jesus in His Arms", reflection: "Anthony is often depicted holding the Christ Child, who is said to have appeared to him in prayer. Ask for the same closeness to Jesus that Anthony enjoyed.", prayer: "St. Anthony, who held the Infant Jesus in your arms, draw me closer to Him." },
      { day: 6, title: "A Patron for Travelers", reflection: "Pray today for safe travel for yourself or someone you love, and for all who are far from home.", prayer: "St. Anthony, guide of travelers, watch over all who are far from home today." },
      { day: 7, title: "Known for Speedy Help", reflection: "Anthony is famous for quick answers to prayer — much of the folk devotion to him comes from how often requests are granted swiftly. Don't be afraid to ask plainly for speed, while trusting God's timing.", prayer: "St. Anthony, swift helper, hasten to my aid in this need." },
      { day: 8, title: "Doctor of the Church", reflection: "Pope Pius XII declared Anthony a Doctor of the Church — the “Evangelical Doctor” — for the soundness of his preaching. Ask for clarity in your own thinking about whatever decision you're facing.", prayer: "St. Anthony, Evangelical Doctor, obtain for me clarity and sound judgment." },
      { day: 9, title: "Final Petition", reflection: "On this ninth day, state plainly what you are asking St. Anthony to find or restore for you, trusting that if it is not granted exactly as asked, something better awaits.", prayer: "St. Anthony, most gentle saint, I thank you in advance for your intercession. Help me find what I seek, or something better in God's plan. Amen." },
    ],
    closingPrayer:
      "O holy St. Anthony, gentlest of saints, your love for God and charity for His creatures made you worthy, when on earth, to possess miraculous powers. Encouraged by this thought, I implore you to obtain for me this request. Amen.",
  },
  {
    id: "guadalupe",
    title: "Novena to Our Lady of Guadalupe",
    subtitle: "Nine days with the Mother of the Americas, December 3rd through 11th",
    lengthDays: 9,
    anchor: "feast",
    feastDate: "12-12",
    feastName: "Our Lady of Guadalupe",
    patronOf: ["the Americas", "the unborn", "indigenous peoples", "immigrants"],
    intentionTags: ["family", "immigrants", "the unborn", "evangelization"],
    openingPrayer:
      "Our Lady of Guadalupe, Mystical Rose, make intercession for your Church, protect the Holy Father, help all who invoke you in their necessities, and since you are the ever Virgin Mary and Mother of the true God, obtain for us from your most holy Son an increase of faith and love.",
    days: [
      { day: 1, title: "Am I Not Here, Who Am Your Mother?", reflection: "To Juan Diego, a poor man the world had no use for, Mary said: “Am I not here, who am your Mother? Are you not under my shadow and protection?” Receive those words as spoken to you today.", prayer: "Our Lady of Guadalupe, remind me today that I am under your shadow and protection." },
      { day: 2, title: "She Chose the Poor and the Overlooked", reflection: "Mary did not appear to a bishop or a noble, but to Juan Diego, an indigenous peasant. Consider how God so often works through the people the world considers unimportant — including, perhaps, you.", prayer: "Our Lady of Guadalupe, you who chose the lowly, do not pass me by in my own smallness." },
      { day: 3, title: "A Sign in the Flowers", reflection: "Mary provided roses out of season as proof to a skeptical bishop. Ask her today for a sign of hope in whatever situation feels frozen or impossible.", prayer: "Our Lady of Guadalupe, you who bring flowers from barren ground, bring hope into my barren places." },
      { day: 4, title: "Clothed With the Sun", reflection: "On Juan Diego's tilma, Mary appears pregnant, clothed with the stars and standing on the moon — the woman of Revelation 12. She carries Christ into a new world. Ask her to help you carry Christ into whatever “new world” you are facing.", prayer: "Our Lady of Guadalupe, bearer of Christ, help me carry Him into every part of my life." },
      { day: 5, title: "Mother of the Americas", reflection: "Pray today for the nations of the Americas, north and south, and for an end to the violence and injustice that mark so much of this hemisphere's history.", prayer: "Mother of the Americas, watch over this hemisphere; obtain peace and justice for its peoples." },
      { day: 6, title: "Patroness of the Unborn", reflection: "Her image, showing her visibly pregnant with Christ, has made her a particular patroness of unborn children. Pray today for mothers and children in crisis.", prayer: "Our Lady of Guadalupe, you who carried life within you, protect every child yet unborn." },
      { day: 7, title: "An Instant, Mass Conversion", reflection: "In the years following the apparition, millions converted to the Catholic faith — one of the largest mass conversions in history. Ask for that same fire for someone far from the Church today.", prayer: "Our Lady of Guadalupe, you who converted a nation almost overnight, convert the hard heart I bring to you now." },
      { day: 8, title: "The Tilma That Would Not Fade", reflection: "The image on Juan Diego's tilma, made of ordinary cactus fiber that should have decayed within decades, remains vivid after nearly five centuries. Let that durability be a sign to you that Mary's protection does not fade either.", prayer: "Our Lady of Guadalupe, as your image has endured, let your protection over me endure." },
      { day: 9, title: "Eve of the Feast", reflection: "Tomorrow the Church celebrates the day Mary revealed herself as Mother to an entire continent. Bring your whole petition to her one final time.", prayer: "Our Lady of Guadalupe, Mother of the Americas, I entrust my petition to you. Amen." },
    ],
    closingPrayer:
      "Immaculate Virgin of Guadalupe, Mother of the true God and Mother of the Church, you who from this place reveal your clemency and your pity to all those who ask for your protection, hear the prayer that we address to you with all confidence, and grant us what we ask. Amen.",
  },
  {
    id: "christmas-novena",
    title: "Christmas Novena",
    subtitle: "Nine days of preparation for the Nativity, December 16th through 24th",
    lengthDays: 9,
    anchor: "feast",
    feastDate: "12-25",
    feastName: "The Nativity of the Lord",
    patronOf: [],
    intentionTags: ["preparation for Christmas", "family", "peace", "hope"],
    openingPrayer:
      "Hail and blessed be the hour and moment in which the Son of God was born of the most pure Virgin Mary, at midnight, in Bethlehem, in the piercing cold. In that hour vouchsafe, I beseech Thee, O my God, to hear my prayer and grant my desires, through the merits of our Savior Jesus Christ, and of His blessed Mother. Amen.",
    days: [
      { day: 1, title: "O Wisdom", reflection: "“O Wisdom, coming forth from the mouth of the Most High... come and teach us the way of prudence.” The Child coming is Wisdom itself, small enough to be held. Ask for wisdom in whatever decision is weighing on you this Advent.", prayer: "O Wisdom, come and teach me the way of prudence and knowledge." },
      { day: 2, title: "O Lord", reflection: "“O Lord and Ruler of the house of Israel... come and redeem us with outstretched arm.” The God who gave the Law at Sinai will arrive as a baby who cannot yet lift His own head. Sit with that contrast today.", prayer: "O Lord of might, come and redeem me with your outstretched arm." },
      { day: 3, title: "O Root of Jesse", reflection: "“O Root of Jesse, standing as a sign among the peoples... come, let nothing delay you.” Ask that nothing — not busyness, not distraction — delay your own preparation for Him this week.", prayer: "O Root of Jesse, come quickly, and let nothing delay You." },
      { day: 4, title: "O Key of David", reflection: "“O Key of David... come and lead the captive free from prison.” Name whatever has you imprisoned this year — a habit, a grudge, a fear — and ask Christ to unlock it.", prayer: "O Key of David, come and free me from whatever holds me captive." },
      { day: 5, title: "O Rising Sun", reflection: "“O Rising Sun... come and enlighten those who sit in darkness and the shadow of death.” Bring to mind anyone you know who is in a genuinely dark season, and ask the Sun of Justice to reach them.", prayer: "O Rising Sun, come and shine on all who sit in darkness." },
      { day: 6, title: "O King of the Nations", reflection: "“O King of the nations... come and save man, whom you formed from the dust.” Pray today for peace among nations and for just leaders everywhere.", prayer: "O King of all nations, come and save us, whom You formed from the dust." },
      { day: 7, title: "O Emmanuel", reflection: "“O Emmanuel, our King and lawgiver... come and save us, O Lord our God.” “God with us” is the whole promise of Christmas. Ask for a felt sense of His nearness today.", prayer: "O Emmanuel, God with us, come and save me." },
      { day: 8, title: "The Shepherds and the Angels", reflection: "The first to hear the good news were shepherds — working people, up at odd hours, not expecting anything. Consider how God so often arrives in the middle of an ordinary task.", prayer: "Lord, as You came first to the shepherds, come to me in the middle of my ordinary work." },
      { day: 9, title: "Christmas Eve", reflection: "Tonight the long wait ends. Spend a few minutes imagining the stable: the cold, the straw, the quiet, the first cry of the newborn King. Ask for whatever grace you have carried through this whole novena.", prayer: "Infant Jesus, born tonight in Bethlehem, I welcome You into my heart and into this coming year. Amen." },
    ],
    closingPrayer:
      "O Holy Child of Bethlehem, descend upon my heart, and fill it with Your love, Your humility, and Your peace. Make this coming year one lived closer to You than the last. Amen.",
  },
  {
    id: "st-joseph",
    title: "Novena to St. Joseph",
    subtitle: "Patron of fathers, workers, and the universal Church",
    lengthDays: 9,
    anchor: "anytime",
    patronOf: ["fathers", "workers", "the universal Church", "a happy death", "home buyers"],
    intentionTags: ["work", "fatherhood", "family", "home", "a peaceful death", "providers"],
    openingPrayer:
      "O St. Joseph, whose protection is so great, so strong, so prompt before the throne of God, I place in you all my interests and desires. O St. Joseph, assist me by your powerful intercession, and obtain for me from your Divine Son all spiritual blessings, through Jesus Christ, Our Lord.",
    days: [
      { day: 1, title: "The Just Man", reflection: "Scripture calls Joseph simply “a just man” (Mt 1:19) — not a wonder-worker, not a prophet, just quietly righteous. Ask for that same unflashy integrity in your own daily life.", prayer: "St. Joseph, just man, make me faithful in the small, hidden duties of my day." },
      { day: 2, title: "He Did Not Understand, But Obeyed", reflection: "Joseph was told in a dream to take Mary as his wife, without a full explanation. He obeyed anyway. Ask for the grace to obey God even when the reasons aren't clear yet.", prayer: "St. Joseph, man of obedient faith, help me trust God's plan before I understand it." },
      { day: 3, title: "Protector of the Holy Family", reflection: "Joseph fled with Mary and the Child to Egypt in the middle of the night to protect them from Herod. Pray today for fathers protecting their families under real threat.", prayer: "St. Joseph, protector of the Holy Family, protect my own family from every danger, seen and unseen." },
      { day: 4, title: "The Worker", reflection: "Joseph supported his family through the quiet, repetitive labor of a carpenter. Offer up your own work today, however unremarkable it feels, as something that can be made holy.", prayer: "St. Joseph the Worker, sanctify my labor and the labor of all who work for their families." },
      { day: 5, title: "Patron of a Happy Death", reflection: "Tradition holds that Joseph died in the arms of Jesus and Mary — the model of a peaceful death. Pray today for anyone you know who is near death, and for your own final hour, whenever it comes.", prayer: "St. Joseph, patron of a happy death, obtain for me and for those I love the grace of a peaceful death in the arms of Jesus and Mary." },
      { day: 6, title: "Patron of the Universal Church", reflection: "Pope Pius IX declared Joseph patron of the whole Church. Pray today for the Church's leaders and for its unity.", prayer: "St. Joseph, patron of the universal Church, protect her in this age as you once protected the Holy Family." },
      { day: 7, title: "Silent Strength", reflection: "Not a single word of Joseph's is recorded in Scripture. His strength is shown entirely in action. Consider where your own life would benefit from fewer words and more faithful action.", prayer: "St. Joseph, man of silence and action, teach me to let my deeds speak louder than my words." },
      { day: 8, title: "Terror of Demons", reflection: "A traditional litany title for Joseph is “Terror of Demons,” owing to his closeness to Christ and his total purity of life. Ask for his protection against whatever temptation troubles you most right now.", prayer: "St. Joseph, Terror of Demons, defend me against every temptation that assails me." },
      { day: 9, title: "Final Petition", reflection: "State your petition to St. Joseph plainly on this final day, trusting in his power as the foster-father of Christ and spouse of the Immaculate Virgin.", prayer: "St. Joseph, I entrust to you my request, confident that what you ask of your foster-Son will not be refused. Amen." },
    ],
    closingPrayer:
      "Glorious St. Joseph, model of all who are devoted to labor, obtain for me the grace to work in the spirit of penance, conscientiously, for love rather than fear, and with a constant union with Mary and Jesus. Amen.",
  },
  {
    id: "holy-spirit",
    title: "Novena to the Holy Spirit",
    subtitle: "Nine days between Ascension and Pentecost, as the Apostles once waited",
    lengthDays: 9,
    anchor: "liturgical",
    liturgicalNote: "Traditionally prayed the nine days between the Feast of the Ascension and Pentecost Sunday — a moveable date each year. Can also be prayed any time you are discerning or need the Spirit's gifts.",
    patronOf: [],
    intentionTags: ["discernment", "gifts of the Spirit", "courage", "wisdom", "decision-making"],
    openingPrayer:
      "Come, Holy Spirit, fill the hearts of Your faithful and kindle in them the fire of Your love. Send forth Your Spirit and they shall be created, and You shall renew the face of the earth.",
    days: [
      { day: 1, title: "Wisdom", reflection: "Ask today for the gift of Wisdom — the ability to see your life and decisions from God's perspective rather than merely your own.", prayer: "Come, Holy Spirit, grant me the gift of Wisdom, that I may see all things as God sees them." },
      { day: 2, title: "Understanding", reflection: "Ask for Understanding — a deeper grasp of the truths of the faith you already hold, not just rote knowledge but real comprehension.", prayer: "Come, Holy Spirit, grant me the gift of Understanding, that the truths of faith may penetrate my heart, not just my mind." },
      { day: 3, title: "Counsel", reflection: "Ask for Counsel — the ability to apply moral truth rightly to the actual, specific decisions in front of you.", prayer: "Come, Holy Spirit, grant me the gift of Counsel, that I may choose rightly in the decisions before me." },
      { day: 4, title: "Fortitude", reflection: "Ask for Fortitude — the courage to do the right thing even when it costs you something real.", prayer: "Come, Holy Spirit, grant me the gift of Fortitude, that I may act with courage regardless of the cost." },
      { day: 5, title: "Knowledge", reflection: "Ask for Knowledge — the ability to see created things, including your own circumstances, in right relation to God rather than as ends in themselves.", prayer: "Come, Holy Spirit, grant me the gift of Knowledge, that I may see all things in their right relation to You." },
      { day: 6, title: "Piety", reflection: "Ask for Piety — genuine filial affection for God, not dutiful obligation but real love, the way a child trusts a good parent.", prayer: "Come, Holy Spirit, grant me the gift of Piety, that I may love God as a child loves a father." },
      { day: 7, title: "Fear of the Lord", reflection: "Ask for Fear of the Lord — not terror, but a healthy, awe-filled reverence that keeps you from treating sin lightly.", prayer: "Come, Holy Spirit, grant me the gift of Fear of the Lord, that I may never take His love for granted or sin lightly." },
      { day: 8, title: "The Fruits of the Spirit", reflection: "Review the fruits of the Spirit — love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control (Gal 5:22-23). Which is weakest in you right now? Ask specifically for that one.", prayer: "Come, Holy Spirit, perfect in me whichever of your fruits is weakest, that my life may bear better witness to You." },
      { day: 9, title: "Eve of Pentecost", reflection: "Tomorrow the Church remembers the Spirit descending on the Apostles like fire, turning frightened men into fearless preachers. Ask for that same fire, however it needs to come, in your own life.", prayer: "Come, Holy Spirit, as You came upon the Apostles, come upon me, and renew in me whatever has grown cold. Amen." },
    ],
    closingPrayer:
      "O Lord, who taught the hearts of Your faithful by the light of the Holy Spirit, grant that by the same Spirit we may be truly wise and ever rejoice in His consolation. Through Christ our Lord. Amen.",
  },
  {
    id: "undoer-of-knots",
    title: "Novena to Mary, Undoer of Knots",
    subtitle: "Nine days asking Mary to untangle the knots of a difficult situation",
    lengthDays: 9,
    anchor: "anytime",
    patronOf: ["difficult marriages", "tangled relationships", "impossible situations"],
    intentionTags: ["relationships", "confusion", "difficult decisions", "family conflict"],
    openingPrayer:
      "Virgin Mary, Mother of beautiful love, Mother who never abandons any child who seeks your help, Mother whose hands move ceaselessly to serve your beloved children because they are moved by the divine love and immense mercy that exists in your heart, cast your compassionate eyes upon me and see the snarled knots that mar my life. You know very well how desperate I am, my pain, and how I am bound by these knots. Mary, Mother to whom God entrusted the undoing of the knots in the lives of His children, I entrust into your hands the ribbon of my life.",
    days: [
      { day: 1, title: "The Knot That Mary Unties", reflection: "This title traces back to St. Irenaeus's image of Mary undoing the knot of disobedience that Eve first tied. Name, as specifically as you can, the knot in your own life right now.", prayer: "Mary, Undoer of Knots, I bring you the specific knot in my life today and ask you to begin untying it." },
      { day: 2, title: "No Knot Too Tangled", reflection: "A knot pulled tighter by panic only gets harder to undo. Ask Mary for the patience to stop yanking at your situation and instead let grace work it loose slowly.", prayer: "Mary, Undoer of Knots, calm my hands and my heart so that grace, not panic, can do its work." },
      { day: 3, title: "A Relationship Needing Repair", reflection: "Many who pray this novena bring a specific relationship — a marriage, a friendship, a family rift. If that's your intention, name the person today.", prayer: "Mary, Undoer of Knots, untangle what has gone wrong between me and [name the person], according to God's will." },
      { day: 4, title: "What You Cannot See", reflection: "A knot is often impossible to undo by looking only at the part you can see; it requires finding the hidden end. Ask Mary to show you the part of the problem you haven't noticed yet.", prayer: "Mary, Undoer of Knots, show me what I cannot see about this situation." },
      { day: 5, title: "Trust While It's Still Tangled", reflection: "Pray today even though nothing has visibly changed. Trust is tested most in the middle of a novena, not the end.", prayer: "Mary, Undoer of Knots, I trust you even now, while the knot still looks as tight as ever." },
      { day: 6, title: "Your Own Part in the Knot", reflection: "Sometimes we help tie the knots we're praying to have undone. Examine honestly whether any part of this situation needs your own repentance or change, not just the other person's.", prayer: "Mary, Undoer of Knots, show me plainly whatever part I have played in tying this knot, and give me the courage to change it." },
      { day: 7, title: "Patience for God's Timing", reflection: "Ask for peace with however long this takes — days, months, longer — rather than demanding an answer on your own schedule.", prayer: "Mary, Undoer of Knots, give me patience for God's timing, not mine." },
      { day: 8, title: "Gratitude in Advance", reflection: "Thank Mary today as though the knot is already loosening, even if you can't yet see it — an act of faith rather than sight.", prayer: "Mary, Undoer of Knots, I thank you in advance for the work you are already doing, even where I cannot yet see it." },
      { day: 9, title: "Final Entrustment", reflection: "On this last day, hand the whole tangled situation over to Mary one final time, and resolve to stop trying to control the outcome yourself.", prayer: "Holy Mary, Mother of God and our Mother, you who untie with motherly heart the knots of our life, I pray to you to receive into your hands this knot, and to free me from its bondage once and for all, for the glory of God, forever. Amen." },
    ],
    closingPrayer:
      "Holy Mary, Mother of God and our Mother, you who untie with motherly heart the knots of our life, keep in your own hands our sinful and burdened hands and free us from every entanglement of confusion, difficulty, and sin. Amen.",
  },
  {
    id: "st-rita",
    title: "Novena to St. Rita of Cascia",
    subtitle: "Patron of impossible causes, abuse survivors, and difficult marriages",
    lengthDays: 9,
    anchor: "anytime",
    patronOf: ["impossible causes", "abused wives", "difficult marriages", "widows"],
    intentionTags: ["impossible causes", "abusive situations", "marriage", "grief"],
    openingPrayer:
      "O glorious St. Rita, you were given by Holy Mother Church the beautiful title: 'Saint of the Impossible,' because of the numerous seemingly impossible cases you have interceded for. I have recourse to you in my present difficulty.",
    days: [
      { day: 1, title: "A Difficult Marriage, Endured With Patience", reflection: "Rita was given in marriage to a violent, unfaithful man, and endured years of abuse before her patient prayer and example finally softened his heart. If you or someone you love is in a genuinely difficult or abusive situation, know that Rita understands it from the inside, and that her endurance was not passive resignation but active, prayerful hope for conversion and, where necessary, safety.", prayer: "St. Rita, who suffered in a difficult marriage, intercede for all who suffer in relationships marked by cruelty, and obtain for them both safety and healing." },
      { day: 2, title: "Widowed, Then Betrayed Again", reflection: "After her husband's conversion and violent death, Rita's own sons sought revenge and she had to pray fervently that God would take their lives rather than let them become murderers — which He did, and they died reconciled. Consider what you are willing to surrender for someone else's soul.", prayer: "St. Rita, who chose your sons' salvation over their lives, teach me to want souls more than outcomes." },
      { day: 3, title: "Rejected Three Times by the Convent", reflection: "Having lost her whole family, Rita sought to enter the Augustinian convent at Cascia and was turned away three times for not being a virgin (a requirement then). She did not give up. If you have been told no more than once about something you believe God is calling you to, ask for her persistence.", prayer: "St. Rita, who was refused again and again, give me the persistence to keep asking when a door seems closed." },
      { day: 4, title: "A Door Opened Miraculously", reflection: "Tradition holds Rita was finally admitted to the convent through miraculous intervention — her patron saints are said to have escorted her through locked doors at night. Ask for the specific “impossible” thing you need opened.", prayer: "St. Rita, for whom locked doors opened, open the door I cannot open myself." },
      { day: 5, title: "The Thorn in Her Forehead", reflection: "Praying before a crucifix, Rita asked to share in Christ's suffering and received a wound on her forehead as if from a thorn of the crown of thorns, which she bore for the rest of her life. Ask for the grace to accept some suffering in your own life as a share in Christ's, rather than only as a burden.", prayer: "St. Rita, who bore the thorn of Christ's crown, help me carry whatever thorn I bear with the same love." },
      { day: 6, title: "Roses in Winter", reflection: "As she was dying in a cold January, Rita asked for a rose from her family's garden; her cousin found one blooming despite the season — the origin of the tradition of blessing roses on her feast day. Ask for a sign of hope in your own “winter” season.", prayer: "St. Rita, who received roses out of season, send me some small sign of hope in this hard season." },
      { day: 7, title: "Patron of the Impossible", reflection: "By the time of her death, Rita had already become known locally for interceding in situations everyone else had given up on. Name your “impossible” request plainly today — don't soften it to sound more reasonable.", prayer: "St. Rita, Saint of the Impossible, I bring you this request which seems impossible to me: [name it]. Nothing is impossible with God." },
      { day: 8, title: "Incorrupt to This Day", reflection: "Rita's body remains remarkably preserved in Cascia centuries after her death, long regarded as a sign of her holiness. Ask for the grace to let your own life be preserved from corruption, in a spiritual sense, by staying close to grace.", prayer: "St. Rita, preserved in body as a sign of grace, keep my soul preserved from the corruption of sin." },
      { day: 9, title: "Final Petition", reflection: "On this ninth day, bring your whole impossible situation to St. Rita one last time, trusting her particular closeness to causes everyone else has written off.", prayer: "O St. Rita, I come to you trusting that nothing is impossible to one who prays with faith. Obtain for me the grace I have asked for throughout this novena. Amen." },
    ],
    closingPrayer:
      "St. Rita, advocate of the impossible, obtain for me the courage to endure what cannot yet be changed, the wisdom to change what can be changed, and the grace to tell the two apart. Amen.",
  },
  {
    id: "st-anne",
    title: "Novena to St. Anne",
    subtitle: "Mother of the Virgin Mary; patron of grandparents, mothers, and those longing for a child",
    lengthDays: 9,
    anchor: "feast",
    feastDate: "07-26",
    feastName: "Sts. Joachim and Anne",
    patronOf: ["grandparents", "mothers", "infertility", "homemakers", "miners"],
    intentionTags: ["infertility", "grandparents", "motherhood", "family"],
    openingPrayer:
      "Good St. Anne, you were especially favored by God to be the mother of the most holy Mother of our Savior. Obtain for me a lively faith, confidence, and resignation to the will of God. Help me imitate your virtues, so that one day I may meet you in Heaven.",
    days: [
      { day: 1, title: "A Long-Awaited Child", reflection: "Tradition holds that Anne and her husband Joachim were childless for many years before Mary was conceived in their old age — a long, humiliating wait in a culture that saw barrenness as a curse. If you are waiting for a child, Anne understands that wait intimately.", prayer: "St. Anne, who waited so long for a child, intercede for all who long for a child of their own." },
      { day: 2, title: "She Did Not Stop Asking", reflection: "Anne's prayers for a child did not waver even after years of disappointment. Ask for the grace to keep praying for your own long-held petition without growing bitter.", prayer: "St. Anne, who never stopped asking, keep me from growing bitter in my own long wait." },
      { day: 3, title: "Grandmother of God", reflection: "As Mary's mother, Anne holds the singular title Grandmother of God. Pray today for grandparents you know, for the wisdom and patience they offer families.", prayer: "St. Anne, Grandmother of God, bless the grandparents in my life and in my family." },
      { day: 4, title: "Teacher of Mary", reflection: "Anne would have been Mary's first teacher in faith, forming the child who would become the Mother of God. Pray today for parents and grandparents raising children in the faith right now.", prayer: "St. Anne, first teacher of Mary, help all parents and grandparents form the next generation in faith." },
      { day: 5, title: "Patron of Homemakers", reflection: "Anne's holiness was lived out almost entirely within an ordinary household. Ask for the grace to find holiness in your own domestic, daily routines.", prayer: "St. Anne, patron of homemakers, sanctify the ordinary work of my household." },
      { day: 6, title: "Patron of Those Struggling With Infertility", reflection: "Bring before Anne today, by name if you can, anyone you know who is struggling with infertility or pregnancy loss.", prayer: "St. Anne, who knew the pain of a childless womb, console and strengthen all who carry that same sorrow now." },
      { day: 7, title: "Quiet Faithfulness", reflection: "Almost nothing of Anne's own words survives; she is remembered entirely for her quiet faithfulness across a long, difficult wait. Ask for the grace to be faithful even when no one is watching or praising you for it.", prayer: "St. Anne, quietly faithful, help me be faithful in what no one sees." },
      { day: 8, title: "Patron of Miners and Laborers", reflection: "Anne is also patron of miners and manual laborers. Pray today for anyone whose work is physically dangerous or unglamorous.", prayer: "St. Anne, patron of laborers, protect all who do dangerous or thankless work to provide for their families." },
      { day: 9, title: "Final Petition", reflection: "On this ninth day, bring your full petition to St. Anne, trusting the intercession of the woman whose long-delayed prayer gave the world the Mother of God.", prayer: "Good St. Anne, you who waited so long and were answered beyond anything you could have imagined, intercede for me now. Amen." },
    ],
    closingPrayer:
      "Good St. Anne, you were blessed with the privilege of giving to the world the Immaculate Mother of God. By this special privilege which you obtained from God, I beg you to intercede for me in my present need. Amen.",
  },
  {
    id: "54-day-rosary",
    title: "The 54-Day Rosary Novena",
    subtitle: "Two 27-day halves: 27 days of petition, 27 days of thanksgiving",
    lengthDays: 54,
    anchor: "anytime",
    patronOf: [],
    intentionTags: ["major petitions", "long-term intentions", "the Rosary"],
    openingPrayer:
      "This novena traces to a 17th-century account of Our Lady of Pompeii appearing to a dying woman, promising help to those who prayed 27 days of petition followed by 27 days of thanksgiving, praying a full Rosary (all mysteries in rotation, or your chosen set) each day. Begin by stating your intention clearly and committing to all 54 days before you start.",
    days: [
      { day: 1, title: "Days 1–27: Petition", reflection: "For the first 27 days, pray a full Rosary daily asking Mary for your specific intention. Pray with the confidence of someone asking a mother who wants to say yes, not a reluctant judge who needs to be convinced.", prayer: "Our Lady of Pompeii, I begin this novena asking you to obtain from your Son the grace of [state your intention]. I will persevere in petition for 27 days, and then in thanksgiving for 27 more, regardless of when the answer comes." },
      { day: 28, title: "Days 28–54: Thanksgiving", reflection: "Beginning today, shift from asking to thanking — pray the remaining 27 days as if the grace has already been granted, even if you cannot yet see evidence of it. This is the heart of the devotion: gratitude offered on faith, not on sight.", prayer: "Our Lady of Pompeii, I thank you now, in faith, for the grace I have asked, trusting that it is granted according to God's will and timing." },
      { day: 54, title: "Completion", reflection: "You have now prayed 54 full Rosaries for one intention — petition and thanksgiving both. Whether or not you can see the answer yet, resolve to keep trusting, and if the grace is granted, make it known as an act of gratitude.", prayer: "Queen of the Holy Rosary, I have completed this novena. Whatever Your will for my petition, I thank You, and I entrust the outcome fully into Your hands. Amen." },
    ],
    closingPrayer:
      "Queen of the Holy Rosary, help of Christians, refuge of the human race, victorious in all God's battles, we humbly prostrate ourselves before your throne, confident that we shall obtain mercy and grace and timely aid in the present calamity, trusting not in our own merits but solely in the great goodness of your maternal heart. Amen.",
  },
];
