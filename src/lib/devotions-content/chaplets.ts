// =============================================================================
// CHAPLETS, LITANIES & DAILY PRAYERS
// =============================================================================
// Short, no-deadline devotions — the "pray this when you have nothing else to
// pray" category, distinct from novenas (which have a start/end and a
// specific intention). Full traditional texts, not summaries.
// =============================================================================

export interface PrayerSection {
  heading: string;
  text: string;
}

export type DevotionCategory = "chaplet" | "litany" | "daily-prayer";

export interface Devotion {
  id: string;
  title: string;
  subtitle: string;
  category: DevotionCategory;
  whenToPray?: string;
  sections: PrayerSection[];
}

export const DEVOTIONS: Devotion[] = [
  {
    id: "divine-mercy-chaplet",
    title: "The Chaplet of Divine Mercy",
    subtitle: "Given to St. Faustina — pleading Christ's mercy on a Rosary",
    category: "chaplet",
    whenToPray: "Any time, especially 3:00 PM (the Hour of Mercy) and during the Octave of Easter",
    sections: [
      { heading: "Opening", text: "In the Name of the Father, and of the Son, and of the Holy Spirit. Amen.\n\nOur Father, who art in heaven...\nHail Mary, full of grace...\nI believe in God, the Father Almighty... (Apostles' Creed)" },
      { heading: "On the Our Father Beads (1 per decade)", text: "Eternal Father, I offer You the Body and Blood, Soul and Divinity, of Your dearly beloved Son, Our Lord Jesus Christ, in atonement for our sins and those of the whole world." },
      { heading: "On the 10 Hail Mary Beads (each decade)", text: "For the sake of His sorrowful Passion, have mercy on us and on the whole world.\n\n(Repeat this line 10 times per decade, then the Eternal Father offering again on the next large bead, for a total of 5 decades.)" },
      { heading: "Concluding (3 times)", text: "Holy God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world." },
      { heading: "Closing Prayer", text: "Eternal God, in whom mercy is endless and the treasury of compassion inexhaustible, look kindly upon us and increase Your mercy in us, that in difficult moments we might not despair nor become despondent, but with great confidence submit ourselves to Your holy will, which is Love and Mercy itself. Amen." },
    ],
  },
  {
    id: "litany-sacred-heart",
    title: "Litany of the Sacred Heart of Jesus",
    subtitle: "Thirty-three invocations honoring the Heart of Christ",
    category: "litany",
    sections: [
      { heading: "Opening", text: "Lord, have mercy on us.\nChrist, have mercy on us.\nLord, have mercy on us.\nChrist, hear us.\nChrist, graciously hear us.\n\nGod the Father of Heaven, — have mercy on us.\nGod the Son, Redeemer of the world, — have mercy on us.\nGod the Holy Spirit, — have mercy on us.\nHoly Trinity, One God, — have mercy on us." },
      { heading: "Invocations (each followed by 'have mercy on us')", text: "Heart of Jesus, Son of the Eternal Father,\nHeart of Jesus, formed by the Holy Spirit in the womb of the Virgin Mother,\nHeart of Jesus, substantially united to the Word of God,\nHeart of Jesus, of infinite majesty,\nHeart of Jesus, sacred temple of God,\nHeart of Jesus, tabernacle of the Most High,\nHeart of Jesus, house of God and gate of heaven,\nHeart of Jesus, burning furnace of charity,\nHeart of Jesus, abode of justice and love,\nHeart of Jesus, full of goodness and love,\nHeart of Jesus, abyss of all virtues,\nHeart of Jesus, most worthy of all praise,\nHeart of Jesus, king and center of all hearts,\nHeart of Jesus, in whom are all the treasures of wisdom and knowledge,\nHeart of Jesus, in whom dwells all the fullness of divinity,\nHeart of Jesus, in whom the Father was well pleased,\nHeart of Jesus, of whose fullness we have all received,\nHeart of Jesus, desire of the everlasting hills,\nHeart of Jesus, patient and most merciful,\nHeart of Jesus, enriching all who invoke Thee,\nHeart of Jesus, fountain of life and holiness,\nHeart of Jesus, propitiation for our sins,\nHeart of Jesus, loaded down with reproaches,\nHeart of Jesus, bruised for our offenses,\nHeart of Jesus, obedient to death,\nHeart of Jesus, pierced with a lance,\nHeart of Jesus, source of all consolation,\nHeart of Jesus, our life and resurrection,\nHeart of Jesus, our peace and reconciliation,\nHeart of Jesus, victim for our sins,\nHeart of Jesus, salvation of those who trust in Thee,\nHeart of Jesus, hope of those who die in Thee,\nHeart of Jesus, delight of all the saints," },
      { heading: "Closing", text: "Lamb of God, who takes away the sins of the world, — spare us, O Lord.\nLamb of God, who takes away the sins of the world, — graciously hear us, O Lord.\nLamb of God, who takes away the sins of the world, — have mercy on us, O Lord.\n\nV. Jesus, meek and humble of heart.\nR. Make our hearts like unto Thine.\n\nLet us pray: Almighty and eternal God, look upon the Heart of Thy well-beloved Son and upon the praises and satisfaction which He offers Thee in the name of sinners; and to those who implore Thy mercy, grant forgiveness in the name of the same Jesus Christ, Thy Son, who lives and reigns with Thee forever. Amen." },
    ],
  },
  {
    id: "litany-loreto",
    title: "Litany of the Blessed Virgin Mary (Litany of Loreto)",
    subtitle: "The classic Marian litany, prayed at Loreto for centuries",
    category: "litany",
    sections: [
      { heading: "Opening", text: "Lord, have mercy on us.\nChrist, have mercy on us.\nLord, have mercy on us.\nChrist, hear us.\nChrist, graciously hear us.\n\nGod the Father of Heaven, — have mercy on us.\nGod the Son, Redeemer of the world, — have mercy on us.\nGod the Holy Spirit, — have mercy on us.\nHoly Trinity, One God, — have mercy on us." },
      { heading: "Invocations (each followed by 'pray for us')", text: "Holy Mary,\nHoly Mother of God,\nHoly Virgin of virgins,\nMother of Christ,\nMother of the Church,\nMother of divine grace,\nMother most pure,\nMother most chaste,\nMother inviolate,\nMother undefiled,\nMother most amiable,\nMother most admirable,\nMother of good counsel,\nMother of our Creator,\nMother of our Savior,\nVirgin most prudent,\nVirgin most venerable,\nVirgin most renowned,\nVirgin most powerful,\nVirgin most merciful,\nVirgin most faithful,\nMirror of justice,\nSeat of wisdom,\nCause of our joy,\nSpiritual vessel,\nVessel of honor,\nSingular vessel of devotion,\nMystical rose,\nTower of David,\nTower of ivory,\nHouse of gold,\nArk of the covenant,\nGate of heaven,\nMorning star,\nHealth of the sick,\nRefuge of sinners,\nComforter of the afflicted,\nHelp of Christians,\nQueen of Angels,\nQueen of Patriarchs,\nQueen of Prophets,\nQueen of Apostles,\nQueen of Martyrs,\nQueen of Confessors,\nQueen of Virgins,\nQueen of all Saints,\nQueen conceived without original sin,\nQueen assumed into Heaven,\nQueen of the most holy Rosary,\nQueen of families,\nQueen of peace," },
      { heading: "Closing", text: "Lamb of God, who takes away the sins of the world, — spare us, O Lord.\nLamb of God, who takes away the sins of the world, — graciously hear us, O Lord.\nLamb of God, who takes away the sins of the world, — have mercy on us, O Lord.\n\nV. Pray for us, O holy Mother of God.\nR. That we may be made worthy of the promises of Christ.\n\nLet us pray: Grant, we beseech Thee, O Lord God, that we Thy servants may enjoy perpetual health of mind and body, and by the glorious intercession of the Blessed Mary, ever Virgin, be delivered from present sorrow and enter into the joy of eternal happiness. Through Christ our Lord. Amen." },
    ],
  },
  {
    id: "litany-st-joseph",
    title: "Litany of St. Joseph",
    subtitle: "Honoring the foster-father of Jesus and patron of the universal Church",
    category: "litany",
    sections: [
      { heading: "Opening", text: "Lord, have mercy on us.\nChrist, have mercy on us.\nLord, have mercy on us.\nChrist, hear us.\nChrist, graciously hear us.\n\nGod the Father of Heaven, — have mercy on us.\nGod the Son, Redeemer of the world, — have mercy on us.\nGod the Holy Spirit, — have mercy on us.\nHoly Trinity, One God, — have mercy on us.\n\nHoly Mary, — pray for us." },
      { heading: "Invocations (each followed by 'pray for us')", text: "St. Joseph,\nRenowned offspring of David,\nLight of Patriarchs,\nSpouse of the Mother of God,\nChaste guardian of the Virgin,\nFoster father of the Son of God,\nDiligent protector of Christ,\nHead of the Holy Family,\nJoseph most just,\nJoseph most chaste,\nJoseph most prudent,\nJoseph most strong,\nJoseph most obedient,\nJoseph most faithful,\nMirror of patience,\nLover of poverty,\nModel of workmen,\nGlory of home life,\nGuardian of virgins,\nPillar of families,\nSolace of the afflicted,\nHope of the sick,\nPatron of the dying,\nTerror of demons,\nProtector of Holy Church," },
      { heading: "Closing", text: "Lamb of God, who takes away the sins of the world, — spare us, O Lord.\nLamb of God, who takes away the sins of the world, — graciously hear us, O Lord.\nLamb of God, who takes away the sins of the world, — have mercy on us, O Lord.\n\nV. He made him lord of his household.\nR. And prince over all his possessions.\n\nLet us pray: O God, who in Your ineffable providence did choose blessed Joseph to be the spouse of Your own most holy Mother, grant, we beseech You, that we may deserve to have him for our intercessor in heaven whom we venerate as our protector on earth. Who lives and reigns forever and ever. Amen." },
    ],
  },
  {
    id: "litany-of-saints",
    title: "Litany of the Saints (Short Form)",
    subtitle: "A procession of intercessors, prayed at major liturgies and in times of great need",
    category: "litany",
    sections: [
      { heading: "Opening", text: "Lord, have mercy. — Lord, have mercy.\nChrist, have mercy. — Christ, have mercy.\nLord, have mercy. — Lord, have mercy.\n\nHoly Mary, Mother of God, — pray for us." },
      { heading: "Invocations (each followed by 'pray for us')", text: "St. Michael,\nHoly Angels of God,\nSt. John the Baptist,\nSt. Joseph,\nSts. Peter and Paul,\nSt. Andrew,\nSt. John,\nSt. Mary Magdalene,\nSt. Stephen,\nSt. Ignatius of Antioch,\nSt. Lawrence,\nSts. Perpetua and Felicity,\nSt. Agnes,\nSt. Gregory,\nSt. Augustine,\nSt. Athanasius,\nSt. Basil,\nSt. Martin,\nSt. Benedict,\nSts. Francis and Dominic,\nSt. Francis Xavier,\nSt. John Vianney,\nSt. Catherine of Siena,\nSt. Teresa of Jesus," },
      { heading: "Closing", text: "All holy men and women, Saints of God, — pray for us.\n\nLord, be merciful — Lord, save your people.\nFrom all evil — Lord, save your people.\nFrom every sin — Lord, save your people.\nBy your Death and Resurrection — Lord, save your people.\n\nChrist, hear us. — Christ, hear us.\nLord Jesus, hear our prayer. — Lord Jesus, hear our prayer." },
    ],
  },
  {
    id: "litany-humility",
    title: "Litany of Humility",
    subtitle: "Rafael Cardinal Merry del Val — a hard, honest prayer against the desire for recognition",
    category: "litany",
    sections: [
      { heading: "Addressed to Jesus", text: "O Jesus, meek and humble of heart, hear me." },
      { heading: "From these desires, deliver me, Jesus", text: "From the desire of being esteemed,\nFrom the desire of being loved,\nFrom the desire of being extolled,\nFrom the desire of being honored,\nFrom the desire of being praised,\nFrom the desire of being preferred to others,\nFrom the desire of being consulted,\nFrom the desire of being approved,\nFrom the fear of being humiliated,\nFrom the fear of being despised,\nFrom the fear of suffering rebukes,\nFrom the fear of being calumniated,\nFrom the fear of being forgotten,\nFrom the fear of being ridiculed,\nFrom the fear of being wronged,\nFrom the fear of being suspected," },
      { heading: "Grant me the grace to desire it, Jesus", text: "That others may be loved more than I,\nThat others may be esteemed more than I,\nThat, in the opinion of the world, others may increase and I may decrease,\nThat others may be chosen and I set aside,\nThat others may be praised and I unnoticed,\nThat others may be preferred to me in everything,\nThat others may become holier than I, provided that I become as holy as I should." },
    ],
  },
  {
    id: "angelus",
    title: "The Angelus",
    subtitle: "Traditionally prayed morning, noon, and evening, recalling the Annunciation",
    category: "daily-prayer",
    whenToPray: "Traditionally 6 AM, Noon, and 6 PM — replaced by the Regina Caeli during the Easter season",
    sections: [
      { heading: "The Angelus", text: "V. The Angel of the Lord declared unto Mary.\nR. And she conceived of the Holy Spirit.\nHail Mary, full of grace...\n\nV. Behold the handmaid of the Lord.\nR. Be it done unto me according to thy word.\nHail Mary, full of grace...\n\nV. And the Word was made flesh.\nR. And dwelt among us.\nHail Mary, full of grace...\n\nV. Pray for us, O holy Mother of God.\nR. That we may be made worthy of the promises of Christ." },
      { heading: "Let us pray", text: "Pour forth, we beseech Thee, O Lord, Thy grace into our hearts, that we, to whom the Incarnation of Christ, Thy Son, was made known by the message of an angel, may by His Passion and Cross be brought to the glory of His Resurrection. Through the same Christ our Lord. Amen." },
    ],
  },
  {
    id: "regina-caeli",
    title: "Regina Caeli",
    subtitle: "The Easter-season replacement for the Angelus — 'Queen of Heaven, rejoice'",
    category: "daily-prayer",
    whenToPray: "During the Easter season (Easter Sunday through Pentecost), in place of the Angelus",
    sections: [
      { heading: "Regina Caeli", text: "Queen of Heaven, rejoice, alleluia.\nFor He whom you merited to bear, alleluia,\nHas risen as He said, alleluia.\nPray to God for us, alleluia.\n\nV. Rejoice and be glad, O Virgin Mary, alleluia.\nR. For the Lord has truly risen, alleluia." },
      { heading: "Let us pray", text: "O God, who through the resurrection of Your Son, our Lord Jesus Christ, did vouchsafe to give joy to the world, grant, we beseech You, that through His Mother, the Virgin Mary, we may obtain the joys of everlasting life. Through the same Christ our Lord. Amen." },
    ],
  },
  {
    id: "memorare",
    title: "The Memorare",
    subtitle: "A short, trusting plea to Mary — pray it any time you need her help quickly",
    category: "daily-prayer",
    sections: [
      { heading: "The Memorare", text: "Remember, O most gracious Virgin Mary, that never was it known that anyone who fled to thy protection, implored thy help, or sought thy intercession, was left unaided. Inspired by this confidence, I fly unto thee, O Virgin of virgins, my Mother. To thee do I come, before thee I stand, sinful and sorrowful. O Mother of the Word Incarnate, despise not my petitions, but in thy mercy hear and answer me. Amen." },
    ],
  },
  {
    id: "anima-christi",
    title: "Anima Christi",
    subtitle: "'Soul of Christ' — a classic prayer after receiving Holy Communion",
    category: "daily-prayer",
    whenToPray: "After receiving the Eucharist, or any time you want closeness to Christ",
    sections: [
      { heading: "Anima Christi", text: "Soul of Christ, sanctify me.\nBody of Christ, save me.\nBlood of Christ, inebriate me.\nWater from the side of Christ, wash me.\nPassion of Christ, strengthen me.\nO good Jesus, hear me.\nWithin Thy wounds, hide me.\nPermit me not to be separated from Thee.\nFrom the wicked foe, defend me.\nAt the hour of my death, call me,\nAnd bid me come to Thee,\nThat with Thy saints I may praise Thee\nFor ever and ever. Amen." },
    ],
  },
];

export function getDevotionsByCategory(category: DevotionCategory): Devotion[] {
  return DEVOTIONS.filter((d) => d.category === category);
}

export function getDevotionById(id: string): Devotion | undefined {
  return DEVOTIONS.find((d) => d.id === id);
}

// ---- Rosary mystery of the day ----

export interface MysterySet {
  name: "Joyful" | "Sorrowful" | "Glorious" | "Luminous";
  mysteries: string[];
}

export const MYSTERY_SETS: Record<MysterySet["name"], string[]> = {
  Joyful: ["The Annunciation", "The Visitation", "The Nativity", "The Presentation in the Temple", "The Finding of the Child Jesus in the Temple"],
  Sorrowful: ["The Agony in the Garden", "The Scourging at the Pillar", "The Crowning with Thorns", "The Carrying of the Cross", "The Crucifixion and Death"],
  Glorious: ["The Resurrection", "The Ascension", "The Descent of the Holy Spirit", "The Assumption of Mary", "The Coronation of Mary"],
  Luminous: ["The Baptism in the Jordan", "The Wedding at Cana", "The Proclamation of the Kingdom", "The Transfiguration", "The Institution of the Eucharist"],
};

// Standard weekday assignment (Sundays follow the liturgical season: Advent/Christmas =
// Joyful, Lent = Sorrowful, Ordinary Time/Easter = Glorious — the simple weekday default
// below is Ordinary Time's Sunday; season-aware override lives in novena-logic.ts).
const WEEKDAY_MYSTERY: MysterySet["name"][] = [
  "Glorious", // Sunday
  "Joyful", // Monday
  "Sorrowful", // Tuesday
  "Glorious", // Wednesday
  "Luminous", // Thursday
  "Sorrowful", // Friday
  "Joyful", // Saturday
];

export function getMysteryForWeekday(dayOfWeek: number): MysterySet {
  const name = WEEKDAY_MYSTERY[dayOfWeek] ?? "Joyful";
  return { name, mysteries: MYSTERY_SETS[name] };
}
