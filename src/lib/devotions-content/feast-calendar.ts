// =============================================================================
// FEAST DAY & PATRON SAINT CALENDAR
// =============================================================================
// A curated calendar of major solemnities, well-known saints, and popular
// patronages, keyed by MM-DD. This is NOT the complete 365-day General Roman
// Calendar (that runs to thousands of local/historical entries) — it's a
// deliberately curated set of ~150 feasts people actually look up: major
// solemnities, well-loved saints, and the patronages people search for
// ("patron of travelers," "patron of students," etc). Extend it as you go.
// =============================================================================

export type FeastRank = "solemnity" | "feast" | "memorial" | "optional memorial" | "devotion";

export interface FeastEntry {
  date: string; // MM-DD
  name: string;
  rank: FeastRank;
  years?: string; // lived dates, if a person
  blurb: string;
  patronOf: string[];
  novenaId?: string; // cross-link to NOVENAS if one exists
}

export const FEAST_CALENDAR: FeastEntry[] = [
  // ---- January ----
  { date: "01-01", name: "Mary, Mother of God", rank: "solemnity", blurb: "The octave day of Christmas, honoring Mary's divine motherhood — the oldest Marian feast on the calendar.", patronOf: ["mothers", "the new year"] },
  { date: "01-04", name: "St. Elizabeth Ann Seton", rank: "memorial", years: "1774–1821", blurb: "First American-born saint; founded the first American congregation of religious sisters and the US Catholic parochial school system.", patronOf: ["Catholic schools", "widows", "converts"] },
  { date: "01-17", name: "St. Anthony of the Desert (Anthony the Abbot)", rank: "memorial", years: "c. 251–356", blurb: "Father of Christian monasticism; withdrew into the Egyptian desert to battle temptation directly.", patronOf: ["animals", "basket makers", "gravediggers"] },
  { date: "01-20", name: "St. Sebastian", rank: "optional memorial", years: "d. c. 288", blurb: "Roman soldier-martyr, shot with arrows and left for dead, then martyred a second time.", patronOf: ["athletes", "soldiers", "plague victims"] },
  { date: "01-21", name: "St. Agnes", rank: "memorial", years: "c. 291–304", blurb: "Martyred as a young girl for refusing marriage in favor of consecrated virginity.", patronOf: ["young girls", "chastity", "engaged couples"] },
  { date: "01-24", name: "St. Francis de Sales", rank: "memorial", years: "1567–1622", blurb: "Bishop of Geneva and Doctor of the Church; wrote 'Introduction to the Devout Life,' teaching holiness is for everyone, not only monks.", patronOf: ["writers", "journalists", "the deaf"] },
  { date: "01-28", name: "St. Thomas Aquinas", rank: "memorial", years: "1225–1274", blurb: "The Angelic Doctor; author of the Summa Theologica, patron of Catholic schools and theologians.", patronOf: ["students", "theologians", "Catholic schools"] },
  { date: "01-31", name: "St. John Bosco", rank: "memorial", years: "1815–1888", blurb: "Priest devoted to poor and at-risk youth in industrializing Turin; founded the Salesians.", patronOf: ["youth", "editors", "apprentices"] },

  // ---- February ----
  { date: "02-02", name: "The Presentation of the Lord (Candlemas)", rank: "feast", blurb: "Mary and Joseph present the infant Jesus in the Temple, where Simeon proclaims Him 'a light for revelation to the Gentiles.'", patronOf: [] },
  { date: "02-03", name: "St. Blaise", rank: "optional memorial", years: "d. c. 316", blurb: "Bishop-martyr invoked for throat ailments; throats are traditionally blessed on his feast.", patronOf: ["throat ailments", "wool traders"] },
  { date: "02-05", name: "St. Agatha", rank: "memorial", years: "d. c. 251", blurb: "Virgin-martyr tortured for refusing a Roman official's advances; patroness invoked against fire.", patronOf: ["rape survivors", "nurses", "fire and earthquake protection"] },
  { date: "02-06", name: "St. Paul Miki and Companions", rank: "memorial", years: "d. 1597", blurb: "Japanese martyrs crucified for the faith at Nagasaki.", patronOf: ["Japan"] },
  { date: "02-10", name: "St. Scholastica", rank: "memorial", years: "c. 480–543", blurb: "Twin sister of St. Benedict and foundress of Benedictine women's monasticism.", patronOf: ["nuns", "convulsive children"] },
  { date: "02-11", name: "Our Lady of Lourdes", rank: "memorial", blurb: "Commemorates Mary's 1858 apparitions to St. Bernadette Soubirous at a grotto in Lourdes, France, now a major site of healing pilgrimage.", patronOf: ["the sick"] },
  { date: "02-14", name: "Sts. Cyril and Methodius", rank: "memorial", years: "9th c.", blurb: "Brother-missionaries to the Slavic peoples; devised the Glagolitic alphabet, ancestor of Cyrillic.", patronOf: ["Europe", "ecumenism"] },
  { date: "02-22", name: "The Chair of St. Peter", rank: "feast", blurb: "Celebrates the Petrine office and the unity of the Church under the Pope.", patronOf: [] },
  { date: "02-23", name: "St. Polycarp", rank: "memorial", years: "c. 69–155", blurb: "Bishop of Smyrna and disciple of St. John the Apostle; burned at the stake for refusing to curse Christ.", patronOf: ["against earache", "dysentery"] },

  // ---- March ----
  { date: "03-07", name: "Sts. Perpetua and Felicity", rank: "memorial", years: "d. 203", blurb: "Young North African martyrs, one a new mother, executed together in Carthage.", patronOf: ["mothers", "expectant mothers"] },
  { date: "03-08", name: "St. John of God", rank: "optional memorial", years: "1495–1550", blurb: "Former soldier who founded hospitals for the poor and mentally ill after a dramatic conversion.", patronOf: ["hospitals", "the sick", "firefighters", "printers"] },
  { date: "03-17", name: "St. Patrick", rank: "memorial", years: "c. 385–461", blurb: "Captured as a slave in Ireland, escaped, then returned as a missionary bishop who converted much of the island.", patronOf: ["Ireland", "engineers", "against snakes"] },
  { date: "03-19", name: "St. Joseph, Husband of Mary", rank: "solemnity", blurb: "Foster-father of Jesus and spouse of Mary; model of quiet, obedient fatherhood.", patronOf: ["fathers", "workers", "the universal Church", "a happy death", "home buyers"], novenaId: "st-joseph" },
  { date: "03-23", name: "St. Turibius of Mogrovejo", rank: "optional memorial", years: "1538–1606", blurb: "Archbishop of Lima who tirelessly evangelized colonial Peru, traveling thousands of miles on foot and mule.", patronOf: ["Peru", "bishops"] },
  { date: "03-25", name: "The Annunciation of the Lord", rank: "solemnity", blurb: "The angel Gabriel announces to Mary that she will conceive the Son of God, and she says yes.", patronOf: [] },

  // ---- April ----
  { date: "04-02", name: "St. Francis of Paola", rank: "optional memorial", years: "1416–1507", blurb: "Hermit-founder known for extreme austerity and miracles, including a famous crossing of the Strait of Messina on his cloak.", patronOf: ["sailors", "naval officers"] },
  { date: "04-05", name: "St. Vincent Ferrer", rank: "optional memorial", years: "1350–1419", blurb: "Dominican preacher whose sermons were said to reduce vast crowds to tears of repentance across Western Europe.", patronOf: ["builders", "plumbers"] },
  { date: "04-11", name: "St. Stanislaus", rank: "memorial", years: "1030–1079", blurb: "Bishop of Kraków martyred by the Polish king he had publicly rebuked for injustice.", patronOf: ["Poland", "moral courage"] },
  { date: "04-21", name: "St. Anselm of Canterbury", rank: "optional memorial", years: "1033–1109", blurb: "Father of Scholasticism; formulated the ontological argument for God's existence.", patronOf: [] },
  { date: "04-23", name: "St. George", rank: "optional memorial", years: "d. c. 303", blurb: "Roman soldier-martyr, subject of the famous (likely legendary) dragon-slaying story symbolizing the triumph of faith over evil.", patronOf: ["soldiers", "England", "scouts"] },
  { date: "04-25", name: "St. Mark the Evangelist", rank: "feast", blurb: "Author of the Gospel of Mark and founder of the Church of Alexandria.", patronOf: ["Venice", "notaries", "lions (symbolically)"] },
  { date: "04-29", name: "St. Catherine of Siena", rank: "memorial", years: "1347–1380", blurb: "Mystic and Doctor of the Church who boldly urged the Pope to return to Rome from Avignon.", patronOf: ["Italy", "nurses", "against fire"] },

  // ---- May ----
  { date: "05-01", name: "St. Joseph the Worker", rank: "optional memorial", blurb: "A second feast of St. Joseph, instituted to honor the dignity of labor on the historic May Day.", patronOf: ["workers", "laborers"], novenaId: "st-joseph" },
  { date: "05-13", name: "Our Lady of Fatima", rank: "optional memorial", blurb: "Commemorates Mary's 1917 apparitions to three shepherd children in Fatima, Portugal, with a call to prayer and penance.", patronOf: [] },
  { date: "05-14", name: "St. Matthias the Apostle", rank: "feast", blurb: "Chosen by lot to replace Judas among the Twelve after the Ascension.", patronOf: ["alcoholics", "carpenters", "tailors"] },
  { date: "05-15", name: "St. Isidore the Farmer", rank: "optional memorial", years: "1070–1130", blurb: "A humble farm laborer near Madrid famed for his charity to the poor and animals.", patronOf: ["farmers", "laborers"] },
  { date: "05-18", name: "St. John I", rank: "optional memorial", years: "d. 526", blurb: "Pope imprisoned and killed by the Arian king Theodoric for refusing to compromise Church teaching.", patronOf: [] },
  { date: "05-20", name: "St. Bernardine of Siena", rank: "optional memorial", years: "1380–1444", blurb: "Franciscan preacher famous for devotion to the Holy Name of Jesus.", patronOf: ["advertisers", "public relations"] },
  { date: "05-25", name: "St. Bede the Venerable", rank: "optional memorial", years: "c. 672–735", blurb: "Monk-historian whose 'Ecclesiastical History of the English People' is the primary source for early English Christianity.", patronOf: ["historians", "scholars"] },
  { date: "05-26", name: "St. Philip Neri", rank: "memorial", years: "1515–1595", blurb: "Called 'the Second Apostle of Rome' for his joyful, humor-filled holiness and work with Rome's youth.", patronOf: ["Rome", "comedians", "joy"] },
  { date: "05-30", name: "St. Joan of Arc", rank: "optional memorial", years: "1412–1431", blurb: "Peasant girl who led the French army on the strength of visions, was later condemned and burned, then canonized centuries later.", patronOf: ["France", "soldiers", "captives"] },
  { date: "05-31", name: "The Visitation of the Blessed Virgin Mary", rank: "feast", blurb: "Mary visits her cousin Elizabeth, who greets her as 'the mother of my Lord.'", patronOf: [] },

  // ---- June ----
  { date: "06-03", name: "St. Charles Lwanga and Companions", rank: "memorial", years: "d. 1886", blurb: "Ugandan martyrs killed for refusing to renounce their faith or submit to abuse by the king.", patronOf: ["Africa", "youth", "converts"] },
  { date: "06-05", name: "St. Boniface", rank: "memorial", years: "c. 675–754", blurb: "English missionary bishop known as the 'Apostle of the Germans,' martyred while evangelizing Frisia.", patronOf: ["Germany", "brewers"] },
  { date: "06-09", name: "St. Ephrem the Syrian", rank: "optional memorial", years: "c. 306–373", blurb: "Deacon-poet and Doctor of the Church, called the 'Harp of the Holy Spirit' for his hymn-based theology.", patronOf: ["spiritual directors"] },
  { date: "06-11", name: "St. Barnabas the Apostle", rank: "memorial", years: "1st c.", blurb: "Companion of St. Paul on his first missionary journey; his name means 'son of encouragement.'", patronOf: ["Cyprus", "peacemakers"] },
  { date: "06-13", name: "St. Anthony of Padua", rank: "memorial", years: "1195–1231", blurb: "Franciscan Doctor of the Church known popularly as the finder of lost things.", patronOf: ["lost items", "lost causes", "travelers", "the poor"], novenaId: "st-anthony" },
  { date: "06-19", name: "St. Romuald", rank: "optional memorial", years: "c. 951–1027", blurb: "Founded the Camaldolese order, blending hermit and communal monastic life.", patronOf: ["hermits"] },
  { date: "06-21", name: "St. Aloysius Gonzaga", rank: "memorial", years: "1568–1591", blurb: "Young Jesuit nobleman who gave up his inheritance to serve the poor; died young nursing plague victims.", patronOf: ["youth", "Christian students"] },
  { date: "06-22", name: "St. Thomas More", rank: "memorial", years: "1478–1535", blurb: "Lord Chancellor of England, beheaded by Henry VIII for refusing to deny papal authority — 'the King's good servant, but God's first.'", patronOf: ["lawyers", "politicians", "statesmen"] },
  { date: "06-24", name: "The Nativity of St. John the Baptist", rank: "solemnity", blurb: "Celebrates the birth of the forerunner of Christ, 'a voice crying out in the wilderness.'", patronOf: ["baptism", "converts"] },
  { date: "06-27", name: "St. Cyril of Alexandria", rank: "optional memorial", years: "c. 376–444", blurb: "Doctor of the Incarnation; led the Council of Ephesus that defined Mary as Theotokos.", patronOf: [] },
  { date: "06-28", name: "St. Irenaeus of Lyons", rank: "memorial", years: "c. 130–202", blurb: "Disciple of St. Polycarp and great early defender against Gnosticism; first to call Mary the 'New Eve.'", patronOf: [] },
  { date: "06-29", name: "Sts. Peter and Paul, Apostles", rank: "solemnity", blurb: "The two great pillars of the Roman Church, both martyred in Rome under Nero.", patronOf: ["Rome", "fishermen (Peter)", "missionaries (Paul)"] },

  // ---- July ----
  { date: "07-01", name: "St. Junípero Serra", rank: "optional memorial", years: "1713–1784", blurb: "Franciscan missionary who founded nine of California's original 21 missions.", patronOf: ["California", "Hispanic Americans"] },
  { date: "07-03", name: "St. Thomas the Apostle", rank: "feast", blurb: "'Doubting Thomas,' who demanded to see the Risen Christ's wounds, then confessed 'My Lord and my God' — tradition holds he carried the Gospel to India.", patronOf: ["India", "architects", "doubters seeking faith"] },
  { date: "07-04", name: "St. Elizabeth of Portugal", rank: "optional memorial", years: "1271–1336", blurb: "Queen renowned as a peacemaker between warring kings, including her own husband and son.", patronOf: ["peacemakers", "victims of jealousy"] },
  { date: "07-11", name: "St. Benedict of Nursia", rank: "memorial", years: "c. 480–547", blurb: "Father of Western monasticism; his Rule ('pray and work') shaped a thousand years of religious life.", patronOf: ["Europe", "monks", "students"] },
  { date: "07-14", name: "St. Kateri Tekakwitha", rank: "memorial", years: "1656–1680", blurb: "First Native American saint, the 'Lily of the Mohawks,' known for radical charity despite severe illness.", patronOf: ["Native Americans", "ecology", "the environment"] },
  { date: "07-15", name: "St. Bonaventure", rank: "memorial", years: "1221–1274", blurb: "Franciscan Doctor of the Church and contemporary of Aquinas; developed a more mystical, affective theology.", patronOf: [] },
  { date: "07-16", name: "Our Lady of Mount Carmel", rank: "optional memorial", blurb: "Honors Mary under the title associated with the Carmelite order and the brown scapular devotion.", patronOf: ["Carmelites", "sailors"] },
  { date: "07-20", name: "St. Apollinaris", rank: "optional memorial", years: "1st c.", blurb: "First bishop of Ravenna, martyred for the faith; invoked against gout and epilepsy.", patronOf: ["gout sufferers"] },
  { date: "07-22", name: "St. Mary Magdalene", rank: "memorial", blurb: "First witness of the Risen Christ, called by the Church the 'Apostle to the Apostles.'", patronOf: ["penitents", "contemplatives", "perfumers"] },
  { date: "07-23", name: "St. Bridget of Sweden", rank: "optional memorial", years: "1303–1373", blurb: "Mystic, mother of eight, and foundress of the Bridgettine order; widely known for her private revelations on Christ's Passion.", patronOf: ["Sweden", "Europe", "widows"] },
  { date: "07-25", name: "St. James the Greater, Apostle", rank: "feast", blurb: "One of the inner circle at the Transfiguration; tradition holds his remains rest at Santiago de Compostela, Spain's great pilgrimage site.", patronOf: ["Spain", "pilgrims", "laborers"] },
  { date: "07-26", name: "Sts. Joachim and Anne", rank: "memorial", blurb: "Parents of the Blessed Virgin Mary and grandparents of Jesus.", patronOf: ["grandparents", "mothers", "infertility", "homemakers"], novenaId: "st-anne" },
  { date: "07-29", name: "Sts. Martha, Mary, and Lazarus", rank: "memorial", blurb: "The siblings of Bethany who hosted Jesus; Martha served, Mary sat at His feet, and Lazarus was raised from the dead.", patronOf: ["cooks", "servants", "hospitality"] },
  { date: "07-31", name: "St. Ignatius of Loyola", rank: "memorial", years: "1491–1556", blurb: "Former soldier who founded the Jesuits after a battlefield injury led to a profound conversion; authored the Spiritual Exercises.", patronOf: ["soldiers", "retreats", "spiritual direction"] },

  // ---- August ----
  { date: "08-01", name: "St. Alphonsus Liguori", rank: "memorial", years: "1696–1787", blurb: "Moral theologian and Doctor of the Church; founded the Redemptorists.", patronOf: ["confessors", "moral theologians"] },
  { date: "08-04", name: "St. John Vianney", rank: "memorial", years: "1786–1859", blurb: "The Curé of Ars, who spent up to 16 hours a day hearing confessions and transformed an entire parish through personal holiness.", patronOf: ["priests", "confessors"] },
  { date: "08-06", name: "The Transfiguration of the Lord", rank: "feast", blurb: "Jesus is revealed in glory on the mountain before Peter, James, and John, flanked by Moses and Elijah.", patronOf: [] },
  { date: "08-08", name: "St. Dominic", rank: "memorial", years: "1170–1221", blurb: "Founded the Order of Preachers (Dominicans) to combat heresy through rigorous study and preaching; closely tied to the Rosary's development.", patronOf: ["astronomers", "the Dominican Republic"] },
  { date: "08-10", name: "St. Lawrence", rank: "feast", years: "d. 258", blurb: "Deacon-martyr said to have joked with his executioners while being roasted alive: 'Turn me over — I'm done on this side.'", patronOf: ["cooks", "comedians", "the poor"] },
  { date: "08-11", name: "St. Clare of Assisi", rank: "memorial", years: "1194–1253", blurb: "Co-founder with St. Francis of the Poor Clares, living radical poverty and contemplative prayer.", patronOf: ["television", "eye ailments"] },
  { date: "08-14", name: "St. Maximilian Kolbe", rank: "memorial", years: "1894–1941", blurb: "Franciscan priest who volunteered to die in place of a stranger at Auschwitz.", patronOf: ["prisoners", "families", "journalists"] },
  { date: "08-15", name: "The Assumption of the Blessed Virgin Mary", rank: "solemnity", blurb: "Mary, body and soul, is taken up into heavenly glory at the end of her earthly life.", patronOf: [] },
  { date: "08-20", name: "St. Bernard of Clairvaux", rank: "memorial", years: "1090–1153", blurb: "Cistercian abbot and Doctor of the Church, called 'the Honey-Tongued Doctor' for his eloquence on the love of God and devotion to Mary.", patronOf: ["beekeepers", "candle makers"] },
  { date: "08-23", name: "St. Rose of Lima", rank: "optional memorial", years: "1586–1617", blurb: "First canonized saint of the New World; lived extreme penance and cared for the poor and sick of Lima.", patronOf: ["Peru", "Latin America", "embroiderers"] },
  { date: "08-25", name: "St. Louis IX of France", rank: "optional memorial", years: "1214–1270", blurb: "King renowned for personal holiness, justice to the poor, and leading two Crusades.", patronOf: ["France", "the Third Order of Franciscans"] },
  { date: "08-27", name: "St. Monica", rank: "memorial", years: "331–387", blurb: "Mother of St. Augustine, who prayed and wept for her son's conversion for nearly two decades before seeing it happen.", patronOf: ["mothers", "wives", "conversion of difficult family members"] },
  { date: "08-28", name: "St. Augustine of Hippo", rank: "memorial", years: "354–430", blurb: "Doctor of Grace, author of the Confessions and City of God, most cited Father after Scripture in the Summa.", patronOf: ["theologians", "printers", "brewers"] },
  { date: "08-29", name: "The Passion (Beheading) of St. John the Baptist", rank: "memorial", blurb: "Commemorates John's martyrdom at the hands of Herod for denouncing his unlawful marriage.", patronOf: [] },

  // ---- September ----
  { date: "09-03", name: "St. Gregory the Great", rank: "memorial", years: "c. 540–604", blurb: "Pope and Doctor of the Church who reformed the liturgy, sent missionaries to England, and systematized pastoral theology.", patronOf: ["musicians", "singers", "students"] },
  { date: "09-08", name: "The Nativity of the Blessed Virgin Mary", rank: "feast", blurb: "Celebrates Mary's birth, the dawn of the world's redemption.", patronOf: [] },
  { date: "09-09", name: "St. Peter Claver", rank: "memorial", years: "1581–1654", blurb: "Jesuit who dedicated his life to serving enslaved Africans arriving in Cartagena, Colombia, calling himself 'the slave of the slaves forever.'", patronOf: ["enslaved and trafficked people", "missionaries to Africa"] },
  { date: "09-13", name: "St. John Chrysostom", rank: "memorial", years: "c. 349–407", blurb: "The 'Golden Mouth,' greatest preacher of the early Church, exiled for denouncing imperial corruption.", patronOf: ["preachers", "orators", "lecturers"] },
  { date: "09-14", name: "The Exaltation of the Holy Cross", rank: "feast", blurb: "Celebrates the Cross as the instrument of salvation, tied to its recovery by St. Helena in the 4th century.", patronOf: [] },
  { date: "09-15", name: "Our Lady of Sorrows", rank: "memorial", blurb: "Honors Mary's suffering, especially at the foot of the Cross, under the traditional Seven Sorrows.", patronOf: ["the grieving"] },
  { date: "09-16", name: "Sts. Cornelius and Cyprian", rank: "memorial", years: "3rd c.", blurb: "Pope and bishop, both martyrs, who together defended Church unity against schism during Roman persecution.", patronOf: [] },
  { date: "09-17", name: "St. Robert Bellarmine", rank: "optional memorial", years: "1542–1621", blurb: "Jesuit cardinal and Doctor of the Church, a leading defender of the faith during the Counter-Reformation.", patronOf: ["canon lawyers", "catechists"] },
  { date: "09-21", name: "St. Matthew, Apostle and Evangelist", rank: "feast", blurb: "A tax collector called directly from his booth by Christ; author of the first Gospel.", patronOf: ["accountants", "bankers", "tax collectors"] },
  { date: "09-23", name: "St. Pio of Pietrelcina (Padre Pio)", rank: "memorial", years: "1887–1968", blurb: "Stigmatist and confessor who spent up to 19 hours a day hearing confessions, reading souls with startling accuracy.", patronOf: ["confessors", "adolescents", "civil defense volunteers"] },
  { date: "09-27", name: "St. Vincent de Paul", rank: "memorial", years: "1581–1660", blurb: "Founded the Vincentians and, with St. Louise de Marillac, the Daughters of Charity, organizing systematic care for the poor.", patronOf: ["charitable societies", "hospital workers", "prisoners"] },
  { date: "09-29", name: "Sts. Michael, Gabriel, and Raphael, Archangels", rank: "feast", blurb: "Michael the warrior-protector, Gabriel the messenger of the Annunciation, Raphael the healer who guided Tobias.", patronOf: ["protection (Michael)", "communications (Gabriel)", "healing and travelers (Raphael)"] },
  { date: "09-30", name: "St. Jerome", rank: "memorial", years: "c. 347–420", blurb: "Translated the Bible into Latin (the Vulgate); Doctor of the Church and father of biblical scholarship.", patronOf: ["translators", "librarians", "biblical scholars"] },

  // ---- October ----
  { date: "10-01", name: "St. Thérèse of Lisieux", rank: "memorial", years: "1873–1897", blurb: "Carmelite nun and Doctor of the Church who taught the 'Little Way' — holiness through small, hidden acts of love.", patronOf: ["missionaries", "florists", "AIDS patients"] },
  { date: "10-02", name: "The Holy Guardian Angels", rank: "memorial", blurb: "Celebrates the angels God assigns to guard and guide every human person.", patronOf: [] },
  { date: "10-04", name: "St. Francis of Assisi", rank: "memorial", years: "1181–1226", blurb: "Gave up wealth for radical poverty and love of creation; founded the Franciscans and received the stigmata.", patronOf: ["animals", "ecology", "Italy", "merchants"] },
  { date: "10-06", name: "St. Bruno", rank: "optional memorial", years: "1030–1101", blurb: "Founded the Carthusians, the strictest contemplative order, devoted to silence and solitude.", patronOf: ["against demonic possession"] },
  { date: "10-07", name: "Our Lady of the Rosary", rank: "memorial", blurb: "Commemorates the 1571 naval victory at Lepanto, attributed to the Rosary prayed throughout Christendom.", patronOf: [], novenaId: "54-day-rosary" },
  { date: "10-15", name: "St. Teresa of Ávila", rank: "memorial", years: "1515–1582", blurb: "Doctor of Prayer and first woman Doctor of the Church; reformed the Carmelites and mapped the soul's journey to God.", patronOf: ["Spain", "those in religious life", "the sick"] },
  { date: "10-17", name: "St. Ignatius of Antioch", rank: "memorial", years: "d. c. 107", blurb: "Bishop martyred in Rome who wrote seven letters en route to his execution, among the earliest witnesses to the Eucharist and the episcopacy.", patronOf: [] },
  { date: "10-18", name: "St. Luke, Evangelist", rank: "feast", blurb: "Physician and companion of St. Paul; author of the Gospel of Luke and the Acts of the Apostles.", patronOf: ["physicians", "artists", "surgeons"] },
  { date: "10-22", name: "St. John Paul II", rank: "optional memorial", years: "1920–2005", blurb: "Polish pope who survived both Nazi occupation and Communist rule to become one of history's most traveled popes, pivotal in the fall of Soviet communism.", patronOf: ["World Youth Day", "families"] },
  { date: "10-28", name: "Sts. Simon and Jude, Apostles", rank: "feast", blurb: "Two of the lesser-known Twelve; Jude's association with hopeless causes made him among the most popularly invoked saints.", patronOf: ["hopeless and desperate causes (Jude)"], novenaId: "st-jude" },

  // ---- November ----
  { date: "11-01", name: "All Saints", rank: "solemnity", blurb: "Honors every soul in heaven, known and unknown, canonized and uncanonized.", patronOf: [] },
  { date: "11-02", name: "All Souls Day", rank: "feast", blurb: "The Church prays for all the faithful departed, especially souls being purified in purgatory.", patronOf: [] },
  { date: "11-03", name: "St. Martin de Porres", rank: "optional memorial", years: "1579–1639", blurb: "Peruvian lay Dominican of mixed race who faced discrimination yet became famous for miraculous charity to the poor, sick, and even animals.", patronOf: ["racial harmony", "the poor", "barbers", "public health workers"] },
  { date: "11-09", name: "The Dedication of the Lateran Basilica", rank: "feast", blurb: "Honors the pope's own cathedral church in Rome, 'mother and head of all churches.'", patronOf: [] },
  { date: "11-11", name: "St. Martin of Tours", rank: "memorial", years: "316–397", blurb: "Roman soldier who famously cut his cloak in half to clothe a beggar, later becoming a bishop and great missionary.", patronOf: ["soldiers", "the poor", "France"] },
  { date: "11-13", name: "St. Frances Xavier Cabrini", rank: "memorial", years: "1850–1917", blurb: "First American citizen canonized a saint; founded schools, hospitals, and orphanages for Italian immigrants across the Americas.", patronOf: ["immigrants"] },
  { date: "11-15", name: "St. Albert the Great", rank: "optional memorial", years: "c. 1200–1280", blurb: "Doctor Universalis and teacher of St. Thomas Aquinas; pioneered the integration of Aristotle with Christian theology.", patronOf: ["scientists", "philosophers"] },
  { date: "11-16", name: "St. Gertrude the Great", rank: "optional memorial", years: "1256–1302", blurb: "Benedictine mystic known for intimate visions of the Sacred Heart of Jesus.", patronOf: ["the West Indies"] },
  { date: "11-17", name: "St. Elizabeth of Hungary", rank: "memorial", years: "1207–1231", blurb: "Royal widow who gave away her wealth to build hospitals and care personally for the sick and poor.", patronOf: ["the homeless", "widows", "charitable societies"] },
  { date: "11-22", name: "St. Cecilia", rank: "memorial", years: "2nd–3rd c.", blurb: "Roman martyr said to have sung to God even as she was being executed; patroness of musicians for centuries.", patronOf: ["musicians", "singers", "composers"] },
  { date: "11-24", name: "St. Andrew Dũng-Lạc and Companions", rank: "memorial", blurb: "Vietnamese martyrs representing the tens of thousands killed for the faith in Vietnam over three centuries.", patronOf: ["Vietnam"] },
  { date: "11-25", name: "St. Catherine of Alexandria", rank: "optional memorial", years: "d. c. 305", blurb: "Legendary virgin-martyr and philosopher said to have debated and defeated pagan scholars before her execution.", patronOf: ["philosophers", "students", "libraries"] },
  { date: "11-27", name: "Our Lady of the Miraculous Medal", rank: "devotion", blurb: "Commemorates Mary's 1830 apparitions to St. Catherine Labouré in Paris, giving the design for the Miraculous Medal.", patronOf: ["the sick", "the poor", "those seeking conversion"], novenaId: "miraculous-medal" },
  { date: "11-30", name: "St. Andrew the Apostle", rank: "feast", blurb: "Brother of Peter and first-called of the Apostles; traditionally martyred on an X-shaped cross.", patronOf: ["Scotland", "fishermen", "Russia"] },

  // ---- December ----
  { date: "12-03", name: "St. Francis Xavier", rank: "memorial", years: "1506–1552", blurb: "Jesuit missionary who evangelized India, Southeast Asia, and Japan, baptizing by some accounts tens of thousands.", patronOf: ["missionaries", "foreign missions"] },
  { date: "12-04", name: "St. John Damascene", rank: "optional memorial", years: "c. 675–749", blurb: "Last of the great Eastern Fathers, defender of icons, and author of the first systematic Eastern theology.", patronOf: ["icon painters", "pharmacists"] },
  { date: "12-06", name: "St. Nicholas of Myra", rank: "optional memorial", years: "c. 270–343", blurb: "Bishop famous for secret gifts to the poor, including a dowry for three sisters that gave rise to the Santa Claus legend.", patronOf: ["children", "sailors", "pawnbrokers", "the falsely accused"] },
  { date: "12-07", name: "St. Ambrose of Milan", rank: "memorial", years: "c. 340–397", blurb: "Bishop who resisted imperial overreach and mentored St. Augustine's conversion; Doctor of the Church.", patronOf: ["beekeepers", "learning"] },
  { date: "12-08", name: "The Immaculate Conception", rank: "solemnity", blurb: "Mary was preserved free from original sin from the first moment of her existence, in anticipation of Christ's redemption.", patronOf: ["the United States", "the unborn", "purity"], novenaId: "immaculate-conception" },
  { date: "12-12", name: "Our Lady of Guadalupe", rank: "feast", blurb: "Mary's 1531 appearance to St. Juan Diego in Mexico, image miraculously imprinted on his tilma.", patronOf: ["the Americas", "the unborn", "indigenous peoples"], novenaId: "guadalupe" },
  { date: "12-13", name: "St. Lucy", rank: "memorial", years: "d. 304", blurb: "Virgin-martyr invoked for eye ailments; her name means 'light,' fittingly near the darkest days of the year.", patronOf: ["the blind", "eye ailments"] },
  { date: "12-14", name: "St. John of the Cross", rank: "memorial", years: "1542–1591", blurb: "Mystical Doctor and co-founder of the Discalced Carmelites; wrote 'The Dark Night of the Soul.'", patronOf: ["mystics", "contemplatives"] },
  { date: "12-25", name: "The Nativity of the Lord (Christmas)", rank: "solemnity", blurb: "The eternal Word of God is born of the Virgin Mary in Bethlehem.", patronOf: [], novenaId: "christmas-novena" },
  { date: "12-26", name: "St. Stephen, First Martyr", rank: "feast", blurb: "First deacon and first martyr of the Church, stoned for his witness to Christ.", patronOf: ["deacons", "stonemasons"] },
  { date: "12-27", name: "St. John the Apostle and Evangelist", rank: "feast", blurb: "The 'beloved disciple' who stood at the foot of the Cross and later wrote the Fourth Gospel and Revelation.", patronOf: ["writers", "theologians", "friendship"] },
  { date: "12-28", name: "The Holy Innocents", rank: "feast", blurb: "The infant boys of Bethlehem massacred by Herod in his attempt to kill the Christ Child.", patronOf: ["the unborn", "abandoned children"] },
];

export function getFeastsForDate(mmdd: string): FeastEntry[] {
  return FEAST_CALENDAR.filter((f) => f.date === mmdd);
}

export function getFeastsForMonth(mm: string): FeastEntry[] {
  return FEAST_CALENDAR.filter((f) => f.date.startsWith(mm))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function searchFeastsByPatronage(query: string): FeastEntry[] {
  const q = query.toLowerCase();
  return FEAST_CALENDAR.filter(
    (f) =>
      f.patronOf.some((p) => p.toLowerCase().includes(q)) ||
      f.name.toLowerCase().includes(q) ||
      f.blurb.toLowerCase().includes(q)
  );
}
