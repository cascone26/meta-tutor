export interface GcuConcept {
  id: string;
  term: string;
  definition: string;
  whyItMatters: string;
  example: string;
}

export interface GcuTopic {
  id: string;
  area: string;
  title: string;
  concepts: GcuConcept[];
}

export interface GcuQuizQuestion {
  id: string;
  area: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export const GCU_AREAS = [
  "Learning Theory & Development",
  "Instructional Planning & Strategies",
  "Assessment",
  "Classroom Management",
  "Literacy & Reading Instruction",
  "Math Pedagogy",
  "Diverse Learners & Special Education",
  "Professional Practice & Ethics",
] as const;

export const GCU_TOPICS: GcuTopic[] = [
  {
    id: "learning-theory-development",
    area: "Learning Theory & Development",
    title: "Child Development and Learning Theories",
    concepts: [
      {
        id: "zone-of-proximal-development",
        term: "Zone of Proximal Development (ZPD)",
        definition:
          "The range between what a child can do independently and what they can do with adult support or guidance. This gap is where optimal learning occurs—the learner is challenged but not overwhelmed.",
        whyItMatters:
          "ZPD guides teachers to pitch instruction at the right level and use scaffolding. It's foundational to constructivist pedagogy and appears on licensure exams as a core framework for understanding readiness.",
        example:
          "A 2nd grader can read simple sentences alone but struggles with multi-syllable words. With teacher modeling and support (breaking words into syllables, blending practice), they can read more complex text. Instruction at this level, in the ZPD, builds both skill and confidence.",
      },
      {
        id: "piagets-cognitive-stages",
        term: "Piaget's Stages of Cognitive Development",
        definition:
          "Four sequential stages (Sensorimotor, Preoperational, Concrete Operational, Formal Operational) through which children progress. Each stage has distinct cognitive abilities and limitations; not all children in a classroom are in the same stage.",
        whyItMatters:
          "Understanding where students fall developmentally explains why they struggle with certain concepts (e.g., abstract algebra before concrete operations). Aligns teaching to cognitive maturity rather than age alone.",
        example:
          "Third graders in the Concrete Operational stage understand multiplication through physical or pictorial representation (arrays, skip-counting) but may struggle with abstract symbolic explanation. A concrete-first approach (the CRA model) honors their developmental level.",
      },
      {
        id: "metacognition",
        term: "Metacognition",
        definition:
          "The awareness and regulation of one's own thinking processes—literally, thinking about thinking. It includes knowing what strategies to use, monitoring whether they're working, and adjusting if needed.",
        whyItMatters:
          "Teaching students to be metacognitive creates independent, self-directed learners. Research shows metacognitive instruction raises achievement across subjects. Licensure exams test whether teachers can design lessons that make thinking visible.",
        example:
          "During reading, a student notices they don't understand a paragraph. With metacognitive awareness, they might re-read, check context clues, or ask for help—rather than just continuing confused. Teachers build this by explicitly modeling think-alouds: 'I didn't understand that; let me re-read and think about what I know.'",
      },
      {
        id: "social-emotional-learning",
        term: "Social-Emotional Learning (SEL)",
        definition:
          "The process of developing self-awareness, social awareness, relationship skills, responsible decision-making, and self-management. SEL is woven throughout the school day and explicitly taught.",
        whyItMatters:
          "SEL improves academic performance, reduces behavioral issues, and builds resilience. Elementary teachers are expected to integrate SEL into their classrooms. It's part of modern state standards and licensure requirements.",
        example:
          "During a conflict between two students, the teacher doesn't just separate them. Instead, they guide each child to name the emotion they felt, understand the other's perspective, and brainstorm solutions together—building empathy and conflict resolution skills.",
      },
    ],
  },
  {
    id: "instructional-planning-strategies",
    area: "Instructional Planning & Strategies",
    title: "Planning, Designing, and Delivering Instruction",
    concepts: [
      {
        id: "blooms-taxonomy",
        term: "Bloom's Taxonomy (Revised)",
        definition:
          "A framework of six cognitive levels, from lower to higher order: Remember, Understand, Apply, Analyze, Evaluate, Create. Revised version emphasizes active cognition and aligns learning objectives with assessments and instructional activities.",
        whyItMatters:
          "Teachers use Bloom's to write clear learning objectives and design assessments that require thinking at multiple levels. It ensures lessons aren't just recall-based; they build deeper reasoning and creativity. Core on licensure exams.",
        example:
          "Instead of 'Students will know the water cycle' (Remember), a Bloom's-aligned objective might be 'Students will evaluate the impact of deforestation on the water cycle' (Evaluate). This objective shapes both instruction and assessment.",
      },
      {
        id: "differentiation",
        term: "Differentiation",
        definition:
          "Tailoring instruction, content, process, or product to meet the diverse readiness levels, interests, and learning profiles of students. It's about giving all students access to the same rigorous standards, not the same lesson.",
        whyItMatters:
          "Classrooms have learners at many levels. Differentiation ensures that advanced students stay engaged (while learning isn't too easy) and struggling students get appropriate support. It's legally required for students with IEPs and expected for all students.",
        example:
          "During a unit on fractions, the teacher might assign different numerator/denominator ranges to different students (e.g., one group works with halves and thirds, another with fifths and eighths), different representations (concrete models vs. symbolic notation), or different problem-solving contexts—all addressing the same standard but at appropriate levels.",
      },
      {
        id: "universal-design-for-learning",
        term: "Universal Design for Learning (UDL)",
        definition:
          "A proactive framework that provides multiple means of representation (how information is presented), action/expression (how students demonstrate learning), and engagement (why students want to learn) to remove barriers and serve all learners from the start.",
        whyItMatters:
          "UDL prevents the need for retrofitting accommodations; it builds them in from the beginning. It reduces behavioral issues, increases engagement, and benefits all learners—not just those with disabilities. Core to modern inclusive teaching and state standards.",
        example:
          "Instead of assigning only written essays, a teacher offers multiple ways to demonstrate understanding: written essay, recorded podcast, animated slide show, or poster with verbal explanation. All paths address the same standard but allow students to work with their strengths.",
      },
      {
        id: "scaffolding",
        term: "Scaffolding",
        definition:
          "Temporary supports (modeling, questioning, breaking tasks into steps, providing tools or graphic organizers) that help a student accomplish something just beyond their current independent level, then gradually removed as competence grows. Directly implements ZPD.",
        whyItMatters:
          "Scaffolding is the practical tool for moving students from dependence to independence. When done well, it prevents frustration and failure; students feel supported but also challenged. When done poorly (scaffolds not faded), students become dependent.",
        example:
          "Teaching a 1st grader to write a sentence: start with the teacher writing together (shared writing), then the teacher guiding with sentence frames ('The ___ is ___'), then independent attempts with a checklist, then independent writing without supports. Each step fades the scaffold as the child gains skill.",
      },
    ],
  },
  {
    id: "assessment",
    area: "Assessment",
    title: "Assessing Student Learning",
    concepts: [
      {
        id: "formative-summative-assessment",
        term: "Formative vs. Summative Assessment",
        definition:
          "Formative assessment (ongoing, low-stakes) gathers evidence of learning during instruction to adjust teaching in real-time. Summative assessment (end-of-unit, high-stakes) measures final achievement. Both are essential and serve different purposes.",
        whyItMatters:
          "Formative assessment drives daily instruction; it tells teachers what to re-teach, whom to accelerate, and what small groups to form. Summative assessment measures outcome and informs grades. Teachers must balance both and use formative data to improve learning.",
        example:
          "Formative: Exit ticket showing 7 of 10 students didn't understand remainders in division; teacher re-teaches tomorrow. Summative: Chapter test at the end of the division unit determines the grade and whether to move on. Good practice uses formative data to shape what that summative assessment reveals.",
      },
      {
        id: "performance-based-assessment",
        term: "Performance-Based Assessment",
        definition:
          "Students demonstrate learning by actually doing the skill in context (writing a research paper, giving a presentation, designing an experiment, solving a novel problem)—not just answering multiple-choice questions about it.",
        whyItMatters:
          "Performance tasks show transfer and real-world application. They're more motivating, more authentic, and better predictors of success outside school. Licensure exams expect teachers to design and use performance assessments alongside traditional tests.",
        example:
          "Instead of a test on fractions, students design a fair game that uses fractions (spinner with sections, probability predictions), play it, and explain the math. This reveals whether they can apply fraction knowledge, not just define terms.",
      },
      {
        id: "rubrics-and-scoring",
        term: "Rubrics and Performance Criteria",
        definition:
          "Clear, standards-aligned descriptions of what different levels of performance look like (e.g., Novice, Proficient, Advanced). Rubrics reduce grading bias, guide student effort, and make expectations transparent.",
        whyItMatters:
          "Rubrics make grading consistent and fair. When students see a rubric before starting a task, they know what success looks like and work more purposefully. Rubrics are required for performance assessments and best practice for any complex assignment.",
        example:
          "A writing rubric describes what Proficient looks like (clear topic sentence, 2-3 supporting details, correct punctuation) vs. Advanced (compelling hook, varied sentence structure, sophisticated vocabulary) vs. Developing (vague topic, 1 detail, errors). Student effort aligns to these descriptions.",
      },
      {
        id: "diagnostic-assessment",
        term: "Diagnostic Assessment",
        definition:
          "Pre-assessment or early-year screening to understand what students already know, their learning profile (strengths, challenges), and any learning differences before or early in instruction. Used to inform initial grouping and differentiation.",
        whyItMatters:
          "Diagnostic assessment prevents waste of instructional time on skills students already have and identifies where to start for struggling learners. Early identification of learning disabilities or gaps enables timely intervention (RTI). Core to data-driven instruction.",
        example:
          "Beginning reading level assessment in September identifies which students need phonemic awareness vs. phonics vs. fluency support. The teacher forms small groups based on this data and provides targeted instruction—avoiding one-size-fits-all reading instruction.",
      },
    ],
  },
  {
    id: "classroom-management",
    area: "Classroom Management",
    title: "Creating Positive, Safe Learning Environments",
    concepts: [
      {
        id: "pbis-positive-behavior",
        term: "Positive Behavior Interventions and Supports (PBIS)",
        definition:
          "A proactive, data-driven framework that teaches and reinforces expected behaviors school-wide and in classrooms. Clear expectations, consistent reinforcement of positive behavior, and tiered responses to misbehavior replace punishment-focused approaches.",
        whyItMatters:
          "PBIS reduces behavior referrals, suspensions, and lost instructional time while improving climate. It's adopted by thousands of schools and embedded in state standards. Teachers trained in PBIS are more effective and experience less stress.",
        example:
          "Expectations: 'Be Respectful, Responsible, and Safe.' The teacher explicitly teaches what this looks like in line, during group work, in the bathroom, etc. Positive behavior is noticed and reinforced ('I noticed you helped your partner—that's respectful!'). Misbehavior is addressed calmly with a brief, logical consequence. The teacher collects behavior data weekly.",
      },
      {
        id: "classroom-expectations",
        term: "Clear Expectations and Routines",
        definition:
          "Explicitly taught, practiced, and consistently enforced rules and procedures for classroom activities (transitions, cleanup, raising hand, group work). Reduces confusion, maximizes instructional time, and creates predictability for students.",
        whyItMatters:
          "Ambiguous or uneven enforcement breeds misbehavior. Clear routines free cognitive space for learning instead of figuring out what to do. Especially important for primary grades and students from chaotic backgrounds.",
        example:
          "Instead of assuming 1st graders know how to line up, the teacher explicitly teaches: stand in a line, hands to yourself, quiet voices, eyes on the door. The teacher practices this for 3 days, reinforces it daily for weeks. By October, lining up takes 10 seconds instead of 5 minutes.",
      },
      {
        id: "restorative-practices",
        term: "Restorative Practices",
        definition:
          "An approach that builds relationships and community, and addresses harm by bringing together those involved (the person harmed, the person who caused harm, and sometimes community members) to restore relationships and repair damage—not just punish.",
        whyItMatters:
          "Restorative approaches reduce recidivism (repeated harm) better than punishment, build genuine community, and teach conflict resolution and empathy. They're increasingly part of school discipline policies and teacher training.",
        example:
          "After one student takes another's pencil without asking, the teacher doesn't just punish. Instead, all three—the student who took it, the student harmed, and sometimes another friend—sit together. The teacher asks: What happened? Who was affected? What can we do to make it right? The students agree that the pencil-taker will apologize and lend a pencil back. They return to class as peers, not as 'bad' and 'victim.'",
      },
      {
        id: "classroom-climate",
        term: "Positive Classroom Climate and Relationships",
        definition:
          "The overall emotional and social tone of a classroom. High-climate classrooms have warm, respectful relationships; students feel safe and valued; mistakes are seen as learning opportunities; there's a sense of belonging and purpose.",
        whyItMatters:
          "A positive climate is the foundation for all learning. When students trust the teacher and feel they belong, they engage more, take intellectual risks, and persist through difficulty. Climate directly predicts behavior and academic outcomes.",
        example:
          "The teacher greets each student by name in the morning, remembers personal details ('Did your soccer game go well?'), asks what interests them, celebrates growth publicly, and admits her own mistakes ('I made a mistake in my math—let me fix it'). Students feel genuinely seen and respected; they believe the teacher cares.",
      },
    ],
  },
  {
    id: "literacy-reading",
    area: "Literacy & Reading Instruction",
    title: "Teaching Reading and Language Arts",
    concepts: [
      {
        id: "science-of-reading",
        term: "Science of Reading",
        definition:
          "Research-based understanding of how the brain learns to read. Reading is not a natural, innate process; it requires explicit instruction in phonemic awareness, phonics, fluency, vocabulary, and comprehension (the 'Big Five').",
        whyItMatters:
          "For decades, some schools relied on 'balanced literacy' or guessing-from-context. The science of reading shows that most struggling readers need explicit, systematic phonics. It's now embedded in state reading standards, teacher preparation programs, and licensure exams.",
        example:
          "A kindergarten class doesn't just read stories and hope kids absorb letters. Instead, they explicitly learn that letters represent sounds (phonemic awareness: 'What sounds do you hear in cat?' /c/ /a/ /t/), that letters spell sounds (phonics: 'c says /c/'), and they blend and practice daily. First graders continue with more complex phonics patterns. By grade 2, they read decodable text fluently.",
      },
      {
        id: "phonemic-awareness",
        term: "Phonemic Awareness",
        definition:
          "The ability to hear, identify, and manipulate individual sounds (phonemes) in spoken words. It's about sound, not letters. Phonemic awareness is the strongest predictor of reading success and must be taught explicitly, especially in kindergarten and 1st grade.",
        whyItMatters:
          "Without phonemic awareness, students struggle to understand the alphabetic principle (letters represent sounds). It's not absorbed through read-alouds alone; it requires targeted, playful instruction. It's essential for learners with dyslexia or language delays.",
        example:
          "Phonemic awareness activities: 'Say cat without the /c/' (answer: at). 'What word do you get if you change the /c/ in cat to /b/?'' (bat). 'Tell me the sounds in sit' (/s/ /i/ /t/). These are oral; no reading is required, and they're highly predictive of later reading success.",
      },
      {
        id: "phonics",
        term: "Phonics",
        definition:
          "Explicit, systematic instruction in how letters (graphemes) represent sounds (phonemes). Phonics is taught in a logical sequence (simple to complex: short vowels, then blends, digraphs, long vowels, etc.) and is applied to reading and spelling.",
        whyItMatters:
          "Explicit phonics instruction is the most evidence-based method for teaching reading, especially for struggling readers and students with dyslexia. Without it, many children guess at words and never develop fluency. It's the foundation of decoding and independent reading.",
        example:
          "Month 1: short /a/ sound (mat, cat, sat). Month 2: short /i/ sound and CVC words (sit, big, dig). Month 3: consonant blends (st, bl, etc.) and words like stop, black. Decodable books are used for practice and fluency building at each level.",
      },
      {
        id: "reading-fluency-comprehension",
        term: "Reading Fluency and Comprehension",
        definition:
          "Fluency is reading accurately, automatically, and with appropriate expression (usually measured as words correct per minute). Comprehension is understanding and thinking about text. Both develop with practice reading actual texts and explicit comprehension strategies.",
        whyItMatters:
          "Early fluency frees cognitive resources for comprehension. Without fluency, students use energy decoding and have little left for meaning. Without comprehension strategy instruction, students read words but don't understand. Both are essential components of reading development.",
        example:
          "After mastering phonics in 1st grade, 2nd graders read fluency passages repeatedly to build automaticity. The teacher also teaches comprehension strategies: before reading, preview and predict; during, ask questions and visualize; after, summarize and connect to prior knowledge. These strategies are taught explicitly and modeled aloud.",
      },
    ],
  },
  {
    id: "math-pedagogy",
    area: "Math Pedagogy",
    title: "Teaching Mathematics Conceptually",
    concepts: [
      {
        id: "cra-model",
        term: "Concrete-Representational-Abstract (CRA) Model",
        definition:
          "A progression from concrete manipulatives (physical objects students can touch), to representational (pictures, drawings, diagrams), to abstract (numbers, symbols, algorithms). This sequence builds conceptual understanding, not just procedural skill.",
        whyItMatters:
          "Students who leap to abstract symbols often memorize without understanding. CRA ensures deep understanding, reduces math anxiety, and helps students with learning disabilities access math. It's standard in modern elementary math pedagogy.",
        example:
          "Teaching addition: Concrete: use counters (5 counters + 3 counters = 8). Representational: draw the counters (5 dots + 3 dots = 8). Abstract: write the equation (5 + 3 = 8). Students move through these at their own pace; never rush to abstract without understanding.",
      },
      {
        id: "number-sense",
        term: "Number Sense",
        definition:
          "Intuitive understanding of quantity, relationships, and patterns. Students with strong number sense flexibly represent numbers, compare quantities, estimate, and understand part-whole relationships without always relying on counting.",
        whyItMatters:
          "Number sense is the foundation for all higher math. Students without strong number sense struggle with multi-digit computation, fractions, ratios, and algebra. Research shows number sense can be taught and directly predicts math achievement.",
        example:
          "Instead of just counting by ones, kindergarteners subitize (recognize quantity at a glance): seeing 5 dots on a card and knowing 5 without counting. Early counting by twos, fives, and tens builds number relationships. First graders understand 7 = 5 + 2 or 3 + 4 without having to recount.",
      },
      {
        id: "math-problem-solving",
        term: "Mathematical Problem-Solving and Reasoning",
        definition:
          "Students learn to solve novel, non-routine problems using multiple strategies, justify their reasoning, and check if answers make sense. Thinking mathematically, not just executing procedures.",
        whyItMatters:
          "Procedural fluency alone doesn't prepare students for real math. Problem-solving develops mathematical thinking, perseverance, and transfer. State standards emphasize reasoning and sense-making. It's what employers and colleges expect.",
        example:
          "Instead of only solving 3 + 4 = ___, students solve: 'You have 3 red apples and 4 green apples. How many apples do you have?' They might solve using counters, drawing, fingers, or counting. They explain: 'I counted all and got 7.' They check: 'That makes sense because 3 and 4 is close to 7.'",
      },
      {
        id: "math-discourse",
        term: "Mathematical Discourse and Talk",
        definition:
          "Classroom conversations where students explain their thinking, ask questions, listen to peers, and critique ideas mathematically. Talk makes thinking visible and reveals misunderstandings.",
        whyItMatters:
          "Math talk deepens understanding and builds confidence. When students explain, they consolidate their own thinking; when they listen to peers' strategies, they expand their toolkit. It's a core component of formative assessment.",
        example:
          "After solving 7 + 5 different ways, the teacher asks: 'Who solved it differently?' Student A: 'I counted all—7, 8, 9, 10, 11, 12.' Student B: 'I started at 7 and counted up 5: 8, 9, 10, 11, 12.' Teacher: 'Which strategy do you prefer? Why?' Students discuss, compare efficiency, and practice the new strategy.",
      },
    ],
  },
  {
    id: "diverse-learners",
    area: "Diverse Learners & Special Education",
    title: "Supporting All Learners",
    concepts: [
      {
        id: "iep-basics",
        term: "Individualized Education Plan (IEP)",
        definition:
          "A legal document required for students ages 3-21 receiving special education services. It specifies the student's strengths, needs, annual goals, accommodations, modifications, and the services they'll receive. Parents and educators develop it collaboratively.",
        whyItMatters:
          "An IEP is a legal obligation. Teachers must implement it accurately, monitor progress toward goals, and advocate for the student. Understanding IEPs is essential for general-education teachers working with students with disabilities (which includes nearly every elementary classroom).",
        example:
          "An IEP for a 3rd grader with dyslexia might specify: goal to decode words at 1st-grade level by end of year; accommodations (extra time, text-to-speech, phonics intervention 30 min/day); modifications (read-aloud for content tests, different spelling word list). The teacher uses these in daily instruction and grading.",
      },
      {
        id: "rti-response-to-intervention",
        term: "Response to Intervention (RTI)",
        definition:
          "A three-tier framework for identifying and supporting struggling learners. Tier 1: quality core instruction for all; Tier 2: targeted small-group intervention for students not responding; Tier 3: intensive, specialized intervention (may lead to special education referral if Tier 2 insufficient).",
        whyItMatters:
          "RTI provides early intervention before formal special education referral, reduces over-identification of minorities in special ed, and ensures struggling learners get help immediately. Schools use RTI data to guide instruction and referral decisions.",
        example:
          "Beginning of year: all students receive high-quality reading instruction (Tier 1). Progress-monitored monthly; if a student falls behind, they receive 20 min of small-group phonics intervention daily (Tier 2) for 6-8 weeks. If still not progressing, more intensive intervention and special ed evaluation (Tier 3).",
      },
      {
        id: "culturally-responsive-teaching",
        term: "Culturally Responsive Teaching",
        definition:
          "Instruction that acknowledges, values, and incorporates students' cultural backgrounds, identities, and ways of knowing into the curriculum. It's not about adding a few multicultural books; it's about shifting power and perspectives.",
        whyItMatters:
          "Students thrive when their identities are affirmed and their cultures represented. Culturally responsive teaching increases engagement, achievement, and school belonging—especially for students of color and other marginalized groups. It's part of equitable, quality teaching.",
        example:
          "During a unit on community helpers, the teacher includes diverse professions and cultures (not just white firefighters). Books feature protagonists from various backgrounds. The teacher learns a few words of students' home languages. Historical lessons include perspectives of indigenous peoples and people of color, not just the dominant narrative.",
      },
      {
        id: "english-language-learners",
        term: "Supporting English Language Learners (ELLs)",
        definition:
          "Explicit strategies for students who are still learning English: pre-teaching vocabulary, using visuals and gestures, simplified language, peer support, and native-language support when possible. Recognizes that academic English takes 5-7 years to develop.",
        whyItMatters:
          "ELL students need language development alongside content learning. Without intentional support, they fall behind academically even if they seem fluent in social English. Specialized instruction is both required and beneficial.",
        example:
          "Before a science lesson on the water cycle, the teacher pre-teaches vocabulary (evaporation, precipitation, condensation) with pictures, videos, and gestures. During the lesson, the teacher repeats key terms, allows think-pair-share in native language, and uses a graphic organizer with visuals to organize concepts.",
      },
    ],
  },
  {
    id: "professional-practice",
    area: "Professional Practice & Ethics",
    title: "Professional Responsibilities and Ethics",
    concepts: [
      {
        id: "professional-standards",
        term: "Professional Standards and Practice",
        definition:
          "Teachers are guided by standards like the Interstate Teacher Assessment and Support Consortium (InTASC) standards and state-specific frameworks. These outline what effective teachers know and do across domains (content, pedagogy, assessment, learning environment, professionalism).",
        whyItMatters:
          "Professional standards set expectations for teacher quality and growth. They guide teacher preparation, licensure, evaluation, and professional development. Understanding and internalizing these standards is part of becoming a professional educator.",
        example:
          "InTASC Standard 3 (Learning Environments) specifies that teachers create inclusive, safe environments where students feel respected and belong. This isn't just one lesson; it guides how the teacher organizes the room, talks to students, and responds to conflict daily.",
      },
      {
        id: "ethical-responsibility",
        term: "Ethical Responsibility and Conduct",
        definition:
          "Teachers maintain professional ethics: confidentiality of student information, appropriate boundaries with students and families, avoiding conflicts of interest, reporting suspected abuse, and advocating for students' best interests.",
        whyItMatters:
          "Ethics is a legal and moral foundation. Teachers have power over students; ethical conduct protects students and maintains trust. Violations (abuse of power, boundary violations, sharing private information) damage students and end careers.",
        example:
          "A parent asks the teacher to share another child's grades and behavior. The teacher declines (confidentiality). A student discloses a family issue; the teacher listens supportively but doesn't become a counselor—instead refers to the school counselor or social worker. These are daily ethical decisions.",
      },
      {
        id: "family-engagement",
        term: "Family Engagement and Communication",
        definition:
          "Regular, respectful communication with families about their child's learning and behavior. Engagement includes valuing families' knowledge, involving them in decisions, and communicating in accessible ways (home language, plain language, multiple formats).",
        whyItMatters:
          "Families are partners in education. Engagement increases attendance, behavior compliance, and academic achievement—especially for historically underserved students. Many students struggle because school and home are disconnected.",
        example:
          "Instead of only calling with bad news, the teacher sends weekly positive messages (text, email, weekly notes). Progress reports are explained in family conferences, not just numbers. The teacher asks families about their child's strengths and interests, not just problems. For non-English-speaking families, communication is in their home language when possible.",
      },
      {
        id: "continuous-learning",
        term: "Continuous Professional Learning and Reflection",
        definition:
          "Teachers regularly reflect on their practice (what worked, what didn't, why), seek professional development, stay current with research, collaborate with colleagues, and iterate to improve. Teaching is a lifelong learning process.",
        whyItMatters:
          "Teaching is complex; no one is perfect from day one. Professional learning ensures teachers improve, adapt to new research and contexts, and avoid stagnation. It's a requirement of modern teacher evaluation and licensure.",
        example:
          "After data shows students struggled with multi-digit addition, the teacher reflects: 'Did I spend enough time on place value? Did I use manipulatives?' She attends a professional development workshop on the CRA model, watches colleagues teaching addition, tries new strategies, monitors progress, and adjusts. Each year, she refines her practice.",
      },
    ],
  },
];

export const GCU_QUIZ: GcuQuizQuestion[] = [
  {
    id: "q1-zpd",
    area: "Learning Theory & Development",
    question:
      "A kindergarten student can sort shapes independently but struggles to sort by multiple attributes (size AND color). With teacher guidance using questioning and visual cues, the student successfully sorts by both. This best exemplifies which concept?",
    options: [
      "Zone of Proximal Development",
      "Concrete Operational Stage",
      "Metacognition",
      "Social-Emotional Learning",
    ],
    answer: "Zone of Proximal Development",
    explanation:
      "ZPD describes the gap between what a child can do alone and what they can do with support. Sorting by multiple attributes is in this student's ZPD—too hard alone, but achievable with guidance. This is exactly when learning is optimal.",
  },
  {
    id: "q2-piaget",
    area: "Learning Theory & Development",
    question:
      "Why do most children in the Preoperational stage (ages 2-7) find it difficult to understand that the same amount of water in a tall, thin cup is equivalent to the same water in a short, wide cup?",
    options: [
      "They lack conservation—the understanding that quantity doesn't change with appearance",
      "They have not yet learned to count accurately",
      "They are not receiving quality instruction on measurement",
      "They are exhibiting metacognitive awareness",
    ],
    answer:
      "They lack conservation—the understanding that quantity doesn't change with appearance",
    explanation:
      "Conservation is a key cognitive ability that develops in the Concrete Operational stage. Preoperational children are centered—focused on one perceptual feature (height of the cup) and unable to reverse their thinking to understand that volume is conserved despite visual changes.",
  },
  {
    id: "q3-metacognition",
    area: "Learning Theory & Development",
    question:
      "A 4th-grade student is reading a passage and realizes they don't understand a word. They stop, look it up in a glossary, re-read the sentence, and continue. This student is demonstrating:",
    options: [
      "Metacognition",
      "Schema building",
      "Phonemic awareness",
      "Rote memorization",
    ],
    answer: "Metacognition",
    explanation:
      "The student is monitoring their own understanding (metacognitive awareness) and self-correcting with a strategy (looking up the word). This is conscious, deliberate thinking about one's own thinking process.",
  },
  {
    id: "q4-sel",
    area: "Learning Theory & Development",
    question:
      "Which of the following best demonstrates a teacher integrating Social-Emotional Learning (SEL) into daily instruction?",
    options: [
      "The teacher assigns a worksheet on emotions vocabulary",
      "During a conflict, the teacher guides students to name their feelings, understand each other's perspective, and brainstorm solutions together",
      "The teacher displays a poster with emotions faces in the classroom",
      "The teacher completes a 20-minute SEL lesson once per week",
    ],
    answer:
      "During a conflict, the teacher guides students to name their feelings, understand each other's perspective, and brainstorm solutions together",
    explanation:
      "True SEL is embedded throughout the day, not in a worksheet or poster. This example shows the teacher actively teaching self-awareness, social awareness, and responsible decision-making in a real context—which is integrated SEL.",
  },
  {
    id: "q5-blooms",
    area: "Instructional Planning & Strategies",
    question:
      "A teacher writes the following learning objective: 'Students will evaluate the effectiveness of different methods used by ancient Egyptians to build the pyramids.' What is the highest cognitive level in Bloom's Taxonomy reflected in this objective?",
    options: ["Remember", "Analyze", "Evaluate", "Create"],
    answer: "Evaluate",
    explanation:
      "The word 'evaluate' directly maps to the Evaluate level in Bloom's Revised Taxonomy. The student must judge the effectiveness of methods, requiring them to make judgments based on criteria—the highest level of the six cognitive levels.",
  },
  {
    id: "q6-differentiation",
    area: "Instructional Planning & Strategies",
    question:
      "A 2nd-grade teacher groups students at three different reading levels. Which statement best describes appropriate differentiation?",
    options: [
      "Each group reads the same book but students in the struggling group only answer literal comprehension questions",
      "Each group reads a different book matched to their level, but all address the same reading standard and skill (e.g., inferencing)",
      "Advanced readers read while other groups complete worksheets",
      "Each group reads a different story and works on different standards",
    ],
    answer:
      "Each group reads a different book matched to their level, but all address the same reading standard and skill (e.g., inferencing)",
    explanation:
      "True differentiation means all students work on the same rigorous standards, but via different texts or complexity levels suited to their readiness. All groups should be developing the same skill or understanding, not different ones.",
  },
  {
    id: "q7-udl",
    area: "Instructional Planning & Strategies",
    question:
      "A teacher wants to implement Universal Design for Learning (UDL) for a unit on 'Life Cycles.' Which approach best reflects UDL principles?",
    options: [
      "All students watch a video about butterflies and answer the same worksheet",
      "Students can demonstrate learning through a written report, poster, podcast, or interactive presentation; all address the same standard",
      "Students with learning disabilities receive modified assignments while others do grade-level work",
      "The teacher provides one engaging video to hook all learners into the topic",
    ],
    answer:
      "Students can demonstrate learning through a written report, poster, podcast, or interactive presentation; all address the same standard",
    explanation:
      "UDL provides multiple means of representation (how information is presented), action/expression (how students show learning), and engagement from the start. Offering multiple formats for demonstration is a core UDL principle; it's not modifying for some students, but designing for all.",
  },
  {
    id: "q8-scaffolding",
    area: "Instructional Planning & Strategies",
    question:
      "A kindergarten teacher is teaching students to write their names. Which sequence best represents effective scaffolding?",
    options: [
      "Teacher writes the name on paper; student copies it. Repeat daily until they can write independently",
      "Teacher traces the name in sand, then gives the student dotted letters to trace, then blank paper to write on with a visual reference nearby",
      "Teacher immediately asks student to write their name on blank paper; if they can't, they practice more",
      "Teacher writes the name and tells the student to remember it for next time",
    ],
    answer:
      "Teacher traces the name in sand, then gives the student dotted letters to trace, then blank paper to write on with a visual reference nearby",
    explanation:
      "This sequence gradually fades supports (sand -> dotted -> blank, with model available). It moves from teacher-heavy to student-independent, implementing ZPD effectively. True scaffolding is responsive and gradually removed as competence grows.",
  },
  {
    id: "q9-formative",
    area: "Assessment",
    question:
      "During a math lesson on regrouping in subtraction, the teacher asks students to solve a problem and show their thinking. Several students use incorrect regrouping. What is the best next step?",
    options: [
      "Move on to the next lesson; they'll learn it eventually",
      "Give the students a worksheet to practice at home",
      "Re-teach regrouping using a different strategy or manipulative, since the formative assessment shows they don't understand",
      "Call on the students who got it right to explain the answer",
    ],
    answer:
      "Re-teach regrouping using a different strategy or manipulative, since the formative assessment shows they don't understand",
    explanation:
      "This is exactly what formative assessment is for: gathering evidence during instruction to adjust teaching in real-time. The teacher identifies a misunderstanding and immediately addresses it rather than moving on and hoping students 'get it.'",
  },
  {
    id: "q10-performance",
    area: "Assessment",
    question:
      "Which of the following is an example of a performance-based assessment?",
    options: [
      "A multiple-choice test on the parts of a cell",
      "A fill-in-the-blank quiz on vocabulary",
      "Students design a balanced meal for a family, calculate costs, and explain nutritional choices using their knowledge of food groups and budgeting",
      "A matching activity pairing ecosystems with their characteristics",
    ],
    answer:
      "Students design a balanced meal for a family, calculate costs, and explain nutritional choices using their knowledge of food groups and budgeting",
    explanation:
      "Performance-based assessments have students do or create something that demonstrates real-world application. They can't just recall facts; they must apply their understanding in an authentic context. This example is a rich performance task.",
  },
  {
    id: "q11-rubric",
    area: "Assessment",
    question:
      "A teacher is grading 25 student presentations on 'My Community Hero.' The teacher has a detailed rubric with descriptors for each criterion (Content, Delivery, Visual Aids) at Developing, Proficient, and Advanced levels. What is the main advantage of using a rubric?",
    options: [
      "It saves time, so grading is faster",
      "It ensures consistent, fair grading and makes expectations transparent to students",
      "It eliminates the need for student self-assessment",
      "It allows the teacher to grade without looking at the presentations",
    ],
    answer:
      "It ensures consistent, fair grading and makes expectations transparent to students",
    explanation:
      "Rubrics reduce bias, ensure consistency, and when shared before the task, help students understand what success looks like. They make the grading criteria explicit and defensible.",
  },
  {
    id: "q12-diagnostic",
    area: "Assessment",
    question:
      "At the beginning of the school year, a teacher administers a reading assessment and finds that half the class reads at mid-1st-grade level while the other half reads at beginning 2nd-grade level. How should the teacher use this diagnostic information?",
    options: [
      "Assume the class will all reach grade level by year-end, so no differentiation is needed",
      "Form small reading groups at appropriate levels and differentiate instruction and practice materials to match each group's needs",
      "Move all students to grade-level material immediately so they learn faster",
      "Focus intensive instruction on the struggling half and let advanced readers work independently",
    ],
    answer:
      "Form small reading groups at appropriate levels and differentiate instruction and practice materials to match each group's needs",
    explanation:
      "Diagnostic assessment reveals where students are and informs initial grouping and differentiation. The teacher uses this data to pitch instruction appropriately for each group, not to assume all will reach level or leave advanced students unchallenged.",
  },
  {
    id: "q13-pbis",
    area: "Classroom Management",
    question:
      "A school implements Positive Behavior Interventions and Supports (PBIS). What is the first step?",
    options: [
      "Develop harsh consequences for rule-breaking",
      "Clearly define school-wide expectations and explicitly teach them to all students",
      "Increase supervision and monitoring of students",
      "Reward only the top-performing students",
    ],
    answer:
      "Clearly define school-wide expectations and explicitly teach them to all students",
    explanation:
      "PBIS is proactive and preventive. It starts with clear, positively framed expectations (e.g., Be Respectful, Responsible, Safe) that are explicitly taught to all students. Reinforcement of positive behavior and consistent consequences follow. It's not punishment-first.",
  },
  {
    id: "q14-expectations",
    area: "Classroom Management",
    question:
      "Why is it important for a teacher to explicitly teach classroom routines (e.g., how to line up, how to work in a small group) rather than assume students know them?",
    options: [
      "It wastes instructional time better spent on academics",
      "Many students haven't experienced consistent routines; explicit teaching prevents confusion, reduces behavior issues, and maximizes instructional time",
      "Only students with behavioral problems need this",
      "Routines will naturally emerge as the year progresses",
    ],
    answer:
      "Many students haven't experienced consistent routines; explicit teaching prevents confusion, reduces behavior issues, and maximizes instructional time",
    explanation:
      "Clear routines are foundational for a functioning classroom. They're not wasted time; they're an investment that pays off in orderliness, efficiency, and reduced misbehavior. Especially important for young students and those from chaotic backgrounds.",
  },
  {
    id: "q15-restorative",
    area: "Classroom Management",
    question:
      "Two 3rd graders get into a conflict at recess. Using restorative practices, what should the teacher do?",
    options: [
      "Immediately separate them and issue consequences",
      "Bring them together (sometimes with peers) to discuss what happened, who was affected, and how to repair the relationship, with a goal of reconciliation and learning",
      "Ignore it and let them work it out",
      "Call the parents to report the conflict",
    ],
    answer:
      "Bring them together (sometimes with peers) to discuss what happened, who was affected, and how to repair the relationship, with a goal of reconciliation and learning",
    explanation:
      "Restorative approaches address the harm, build relationships, and teach conflict resolution—not just punish. They're more effective at preventing future harm and building genuine community.",
  },
  {
    id: "q16-climate",
    area: "Classroom Management",
    question:
      "Research shows that positive classroom climate predicts student achievement and behavior. Which teacher behavior MOST directly builds a positive climate?",
    options: [
      "Posting grade rosters publicly so students know their standing",
      "Greeting each student by name, remembering personal details, and showing genuine care for their wellbeing",
      "Maintaining strict quiet and control at all times",
      "Focusing primarily on academic standards without 'wasting time' on relationships",
    ],
    answer:
      "Greeting each student by name, remembering personal details, and showing genuine care for their wellbeing",
    explanation:
      "Climate is fundamentally about relationships and belonging. When students feel genuinely cared for and seen, they're more engaged, more likely to persist through difficulty, and more compliant. Warm, respectful relationships are the foundation.",
  },
  {
    id: "q17-science-of-reading",
    area: "Literacy & Reading Instruction",
    question:
      "What does the 'Science of Reading' emphasize as essential for teaching reading to children?",
    options: [
      "Immersing children in books and hoping they absorb reading naturally",
      "Explicit, systematic instruction in phonemic awareness, phonics, fluency, vocabulary, and comprehension",
      "Using only high-interest texts and avoiding skill-based instruction",
      "Waiting until children are developmentally ready, usually around age 7",
    ],
    answer:
      "Explicit, systematic instruction in phonemic awareness, phonics, fluency, vocabulary, and comprehension",
    explanation:
      "The Science of Reading is backed by decades of research and shows that most children need explicit, systematic instruction in these five components. Reading is not a natural process; it requires deliberate teaching.",
  },
  {
    id: "q18-phonemic-awareness",
    area: "Literacy & Reading Instruction",
    question:
      "Which of these is an example of a phonemic awareness activity (not phonics)?",
    options: [
      "Students identify the letter 'b' on a chart",
      "Students sound out the word 'cat' using letter sounds: /c/ /a/ /t/",
      "Students say the word 'cat' and tell what sound they hear at the beginning (/c/)",
      "Students write the word 'cat' using correct letters",
    ],
    answer:
      "Students say the word 'cat' and tell what sound they hear at the beginning (/c/)",
    explanation:
      "Phonemic awareness is about SOUNDS, not letters. The student hears spoken words and manipulates sounds orally (no reading required). Phonics adds letters. This example is pure phonemic awareness.",
  },
  {
    id: "q19-phonics",
    area: "Literacy & Reading Instruction",
    question:
      "A 1st-grade teacher wants to teach phonics systematically. What is the logical sequence for teaching consonant-vowel-consonant (CVC) words?",
    options: [
      "Start with any random CVC words like 'dog,' 'nest,' 'pig'",
      "Introduce the short /a/ sound first, have students practice CVC words with /a/ (cat, mat, sat), then move to other short vowels in sequence",
      "Introduce all vowels at once so students learn faster",
      "Skip phonics and move straight to sight words",
    ],
    answer:
      "Introduce the short /a/ sound first, have students practice CVC words with /a/ (cat, mat, sat), then move to other short vowels in sequence",
    explanation:
      "Systematic phonics is taught in a logical sequence from simple to complex. Short vowels are foundational; teaching one at a time allows mastery before moving on. Random or simultaneous introduction creates confusion.",
  },
  {
    id: "q20-fluency-comprehension",
    area: "Literacy & Reading Instruction",
    question:
      "A 2nd-grade student reads words accurately but very slowly (1 word per 2-3 seconds), and when asked about the passage, doesn't remember it. What is the most likely issue?",
    options: [
      "The student's decoding skills are strong; keep going",
      "The student lacks reading fluency, which uses cognitive resources needed for comprehension",
      "The student is not interested in the topic",
      "The student has a comprehension disability unrelated to fluency",
    ],
    answer:
      "The student lacks reading fluency, which uses cognitive resources needed for comprehension",
    explanation:
      "When students haven't developed automaticity, most of their cognitive load goes to decoding. There's little left for understanding. Fluency practice (repeated reading of decodable texts) is the next step, then comprehension will improve.",
  },
  {
    id: "q21-cra-model",
    area: "Math Pedagogy",
    question:
      "A kindergarten class is learning to combine groups. Using the Concrete-Representational-Abstract (CRA) model, what is the correct sequence?",
    options: [
      "Show equation (5+3=8), then draw it, then use objects",
      "Use objects/manipulatives (5 counters + 3 counters = 8), then draw pictures, then write equation (5+3=8)",
      "Skip concrete and go straight to equations; children learn faster this way",
      "Skip representation and alternate between concrete and abstract",
    ],
    answer:
      "Use objects/manipulatives (5 counters + 3 counters = 8), then draw pictures, then write equation (5+3=8)",
    explanation:
      "CRA is a progression: Concrete (physical manipulation), then Representational (pictures), then Abstract (symbols). This order builds conceptual understanding. Skipping or reversing steps leads to rote memorization without deep understanding.",
  },
  {
    id: "q22-number-sense",
    area: "Math Pedagogy",
    question:
      "A kindergartener sees a card with 4 dots and immediately says 'four' without counting. This demonstrates:",
    options: ["Rote counting", "Subitizing (number sense)", "Computation skill", "Memorization of facts"],
    answer: "Subitizing (number sense)",
    explanation:
      "Subitizing is recognizing quantity at a glance without counting. It's a hallmark of strong number sense and predicts later math achievement. This is built through practice with dot cards, dice, and ten-frames.",
  },
  {
    id: "q23-problem-solving",
    area: "Math Pedagogy",
    question:
      "A 1st-grade teacher gives students this problem: 'You have 7 apples. Your friend gives you 5 more. Then you eat 3. How many do you have left?' What type of thinking does this task promote?",
    options: [
      "Rote memorization of facts",
      "Mathematical reasoning and problem-solving (not just procedures)",
      "Frustration because it's too hard",
      "Single-step computation only",
    ],
    answer:
      "Mathematical reasoning and problem-solving (not just procedures)",
    explanation:
      "This multi-step problem requires students to plan, possibly try different strategies, explain their reasoning, and check if the answer makes sense. It's authentic problem-solving, not just procedures.",
  },
  {
    id: "q24-math-discourse",
    area: "Math Pedagogy",
    question:
      "During math instruction, a 2nd-grade student solves 8 - 3 = 5 by counting backward (8, 7, 6, 5). Another student solved it by thinking 'I know 3 + 5 = 8, so 8 - 3 = 5.' The teacher asks both to share their strategies. Why is this mathematical discourse important?",
    options: [
      "It's a waste of time; the answer is the same either way",
      "It makes thinking visible, allows students to hear multiple strategies, and builds flexibility and depth",
      "It confuses students to hear different ways",
      "Only the second strategy (using related addition facts) should be taught",
    ],
    answer:
      "It makes thinking visible, allows students to hear multiple strategies, and builds flexibility and depth",
    explanation:
      "Math discourse deepens understanding, normalizes different approaches, and helps students expand their own problem-solving toolkit. When students explain and listen to peers, they consolidate and broaden their thinking.",
  },
  {
    id: "q25-iep",
    area: "Diverse Learners & Special Education",
    question:
      "A 4th grader with dyslexia has an IEP specifying that she receives daily phonics intervention, is provided extra time on tests, and has access to text-to-speech for reading assignments. What is the teacher's responsibility?",
    options: [
      "Ignore the IEP because she's in the general classroom",
      "Follow the IEP precisely: provide the interventions, accommodations, and monitor progress toward goals",
      "Modify the curriculum extensively instead of providing accommodations",
      "Only follow the IEP suggestions that are convenient",
    ],
    answer:
      "Follow the IEP precisely: provide the interventions, accommodations, and monitor progress toward goals",
    explanation:
      "The IEP is a legal document. Teachers MUST implement it. This includes delivering specified services, providing accommodations, monitoring progress on IEP goals, and attending to the student's needs as outlined.",
  },
  {
    id: "q26-rti",
    area: "Diverse Learners & Special Education",
    question:
      "At the beginning of 1st grade, a teacher notices one student struggles significantly with phonemic awareness while peers are progressing. Under an RTI framework, what should happen?",
    options: [
      "Refer immediately to special education; there's clearly a disability",
      "Provide immediate, intensive small-group intervention (Tier 2) and progress-monitor frequently to see if the student responds",
      "Wait until 3rd grade to intervene; reading disabilities aren't diagnosed until then",
      "Give the student a worksheet to practice at home",
    ],
    answer:
      "Provide immediate, intensive small-group intervention (Tier 2) and progress-monitor frequently to see if the student responds",
    explanation:
      "RTI is designed for early identification and intervention. Tier 2 (targeted small-group support) is provided first. If the student doesn't respond after 6-8 weeks, more intensive intervention and special ed evaluation (Tier 3) follows. Early intervention prevents failure and over-referral.",
  },
  {
    id: "q27-culturally-responsive",
    area: "Diverse Learners & Special Education",
    question:
      "A classroom includes students from 5 different cultural and linguistic backgrounds. Which of the following best exemplifies culturally responsive teaching?",
    options: [
      "The teacher treats all students the same way regardless of background",
      "In November, the teacher briefly includes a few books by or about people of color",
      "The teacher proactively incorporates students' cultures and perspectives into the daily curriculum; learns key words in home languages; teaches history from multiple perspectives; and affirms diverse identities as strengths",
      "The teacher focuses exclusively on academic standards and doesn't 'waste time' on culture",
    ],
    answer:
      "The teacher proactively incorporates students' cultures and perspectives into the daily curriculum; learns key words in home languages; teaches history from multiple perspectives; and affirms diverse identities as strengths",
    explanation:
      "Culturally responsive teaching is proactive, ongoing, and integral—not an add-on. It affirms students' identities, includes diverse perspectives in content, and builds genuine belonging. Research shows it increases engagement and achievement.",
  },
  {
    id: "q28-ell",
    area: "Diverse Learners & Special Education",
    question:
      "An English Language Learner (ELL) in 2nd grade seems to understand social conversations but struggles with academic content in English. What is the most accurate understanding of this situation?",
    options: [
      "The student has learned English and no longer needs support",
      "The student has social fluency but not yet academic English, which takes 5-7 years to develop. Continued language support is needed",
      "The student is not trying hard enough",
      "The student should focus only on English and not use the home language",
    ],
    answer:
      "The student has social fluency but not yet academic English, which takes 5-7 years to develop. Continued language support is needed",
    explanation:
      "Research shows that academic English proficiency takes 5-7 years, while social English fluency can develop in 2-3 years. Teachers sometimes mistakenly think a student 'has' English. Supporting academic English through pre-teaching, visuals, and language-rich instruction is essential.",
  },
  {
    id: "q29-standards",
    area: "Professional Practice & Ethics",
    question:
      "What is the primary purpose of professional teaching standards (e.g., InTASC standards)?",
    options: [
      "To make teaching more difficult and complicated",
      "To specify what effective teachers know and do across domains (content, pedagogy, assessment, learning environment, professionalism)",
      "To ensure that only wealthy students receive good education",
      "To reduce teacher autonomy and innovation",
    ],
    answer:
      "To specify what effective teachers know and do across domains (content, pedagogy, assessment, learning environment, professionalism)",
    explanation:
      "Professional standards set clear expectations for teacher quality and guide preparation, licensure, evaluation, and growth. They articulate what effective teaching looks like, not to restrict but to guide continuous improvement.",
  },
  {
    id: "q30-ethics",
    area: "Professional Practice & Ethics",
    question:
      "A parent asks a teacher to share another child's reading level and behavior grades. What is the teacher's ethical responsibility?",
    options: [
      "Share the information because parents have a right to know everything",
      "Share information in general terms (e.g., 'Everyone is making progress') but maintain the other child's privacy",
      "Share information only about their own child; maintain confidentiality about other students",
      "Post all grades publicly so everyone knows",
    ],
    answer:
      "Share information only about their own child; maintain confidentiality about other students",
    explanation:
      "Confidentiality is a core ethical and legal responsibility. Teachers cannot share student information (grades, behavior, family circumstances) about anyone except the parent's own child. FERPA (Family Educational Rights and Privacy Act) legally protects this.",
  },
  {
    id: "q31-family-engagement",
    area: "Professional Practice & Ethics",
    question:
      "Research shows that family engagement increases student attendance, behavior, and achievement. How can a teacher build genuine engagement with families?",
    options: [
      "Only call parents when there's a problem",
      "Send brief positive messages regularly; hold conferences that are collaborative, not one-way; communicate in home language when possible; ask families about their child's strengths",
      "Assume families don't care because they're not at school events",
      "Focus only on academics and avoid discussing family circumstances",
    ],
    answer:
      "Send brief positive messages regularly; hold conferences that are collaborative, not one-way; communicate in home language when possible; ask families about their child's strengths",
    explanation:
      "Genuine engagement is built on respect, regular positive communication, two-way collaboration, and valuing what families know about their child. It's proactive, not just problem-focused.",
  },
  {
    id: "q32-continuous-learning",
    area: "Professional Practice & Ethics",
    question:
      "A teacher has been using the same math curriculum and methods for 20 years without changes. After observing peer colleagues use the CRA model and seeing their students' improved conceptual understanding, the teacher attends professional development on the model and tries it. What does this exemplify?",
    options: [
      "Wasting time on unnecessary change",
      "Continuous professional learning and reflection based on evidence",
      "Admitting that years of practice were wrong",
      "Letting others dictate how to teach",
    ],
    answer:
      "Continuous professional learning and reflection based on evidence",
    explanation:
      "Teachers improve by reflecting on practice, learning from peers and research, trying new strategies, and assessing results. This is not admission of past failure but professional growth—the standard expectation in modern teaching.",
  },
  {
    id: "q33-mixed-zpd-pbis",
    area: "Learning Theory & Development",
    question:
      "A 1st grader can write 2-3 letters independently but struggles with longer word writing. During small-group instruction, the teacher uses finger-spacing, say-the-word-slowly, and writing frames to support him. By Friday, the student writes 4-letter words with the frame. What two key concepts are at work?",
    options: [
      "Metacognition and social-emotional learning only",
      "Zone of Proximal Development and scaffolding",
      "Piaget's concrete operations and assessment",
      "Rote memorization and phonics",
    ],
    answer: "Zone of Proximal Development and scaffolding",
    explanation:
      "The teacher identified what the student can do alone (2-3 letters) and what he can do with support (4-letter words with scaffolds)—the ZPD. The temporary supports (frames, modeling, say-slowly) are the scaffolds that allow this progress. As the student becomes confident, scaffolds fade.",
  },
  {
    id: "q34-mixed-assessment-standards",
    area: "Assessment",
    question:
      "A school wants to ensure all students meet state standards for 3rd-grade math. Which assessment approach best supports this goal?",
    options: [
      "One summative test at the end of the year",
      "Frequent formative checks throughout the year to identify gaps, differentiated instruction to address them, and a summative assessment to measure final achievement",
      "Pop quizzes to keep students anxious and focused",
      "Focusing on grades rather than learning",
    ],
    answer:
      "Frequent formative checks throughout the year to identify gaps, differentiated instruction to address them, and a summative assessment to measure final achievement",
    explanation:
      "Standards are met through continuous feedback and responsive teaching, not one final test. Formative assessment identifies gaps; differentiated instruction closes them; summative assessment measures outcome. This cycle ensures all students can reach standards.",
  },
  {
    id: "q35-mixed-literacy-esl",
    area: "Literacy & Reading Instruction",
    question:
      "A 2nd-grade ELL student is learning to read English while still developing oral English proficiency. What is the most effective approach?",
    options: [
      "Teach only after the student has perfect English spoken ability",
      "Pre-teach vocabulary with visuals, teach phonics explicitly, use decodable texts, allow peer support, and assess comprehension with pictures/acting rather than oral responses",
      "Skip phonics instruction for ELLs and use only sight words",
      "Expect the same pace as native English speakers without language support",
    ],
    answer:
      "Pre-teach vocabulary with visuals, teach phonics explicitly, use decodable texts, allow peer support, and assess comprehension with pictures/acting rather than oral responses",
    explanation:
      "ELLs need intentional language support alongside reading instruction. Pre-teaching vocabulary, explicit phonics, visual supports, and peer collaboration all reduce barriers. Assessment should not require perfect English production—a picture or gesture can demonstrate comprehension.",
  },
  {
    id: "q36-mixed-math-classroom-management",
    area: "Math Pedagogy",
    question:
      "During math exploration time, a 1st-grade teacher sets up stations with different manipulatives and tasks (CRA progression). How should the teacher structure this to maintain a positive classroom climate?",
    options: [
      "Let students freely choose stations and activities with no structure; they'll learn best",
      "Explicitly teach how to use materials, work in stations, and transition; rotate students through stations systematically; reinforce positive behaviors",
      "Have the most advanced students always at the challenging station; struggling students at easy stations",
      "Avoid math stations because they create too much chaos",
    ],
    answer:
      "Explicitly teach how to use materials, work in stations, and transition; rotate students through stations systematically; reinforce positive behaviors",
    explanation:
      "Stations and exploration are powerful for learning BUT require clear routines and expectations. Teachers explicitly teach how to use materials, rotate on a schedule (so all access all levels, promoting growth mindsets), and reinforce engagement and care with materials.",
  },
  {
    id: "q37-mixed-diverse-learners-ethics",
    area: "Diverse Learners & Special Education",
    question:
      "A school serves many students from low-income families and students of color. The principal says, 'We'll identify twice as many for special education in these groups as we do for other groups.' How should a teacher respond?",
    options: [
      "Accept this plan as the principal's decision",
      "Silently comply even if it feels wrong",
      "Advocate that this is unethical over-identification and can be illegal under federal law; push for earlier intervention (RTI) and culturally responsive practice",
      "Transfer to another school rather than address it",
    ],
    answer:
      "Advocate that this is unethical over-identification and can be illegal under federal law; push for earlier intervention (RTI) and culturally responsive practice",
    explanation:
      "Over-identification of minorities in special education is a persistent civil rights issue. Teachers have an ethical responsibility to advocate for equitable, appropriate identification. RTI, culturally responsive instruction, and proper assessment (not over-referral) are the solutions.",
  },
  {
    id: "q38-mixed-udl-ell",
    area: "Instructional Planning & Strategies",
    question:
      "A classroom has mixed abilities, including ELLs and students with IEPs. Using UDL, which practice supports all learners?",
    options: [
      "One teaching style for everyone; students adapt",
      "Multiple ways to access information (visual, auditory, hands-on), show learning (written, oral, visual), and engage (choice, relevance, challenge)",
      "Separate instruction for different groups so as not to 'slow down' advanced students",
      "Extensive accommodations only for students with IEPs",
    ],
    answer:
      "Multiple ways to access information (visual, auditory, hands-on), show learning (written, oral, visual), and engage (choice, relevance, challenge)",
    explanation:
      "UDL, by design, provides multiple pathways for all learners. This benefits ELLs (visuals, peer support), students with IEPs (varied ways to show learning), advanced learners (choice and challenge), and everyone. It's not modifying for some; it's designing for all.",
  },
  {
    id: "q39-mixed-formative-differentiation",
    area: "Assessment",
    question:
      "A formative reading assessment shows that 7 of 24 students haven't grasped the decoding pattern taught (silent e words). What should the teacher do?",
    options: [
      "Move on; the pattern will be re-taught in a later grade",
      "Have those 7 students re-take the same assessment",
      "Form a small group for re-teaching using different strategies or manipulatives; continue core instruction with other students who are ready to advance",
      "Tell the 7 students they're not 'getting it' and shame them into trying harder",
    ],
    answer:
      "Form a small group for re-teaching using different strategies or manipulatives; continue core instruction with other students who are ready to advance",
    explanation:
      "Formative data drives differentiation. Students not ready get targeted re-teaching (scaffolding, different strategies). Students who understood move to the next level. This is the essence of data-driven, responsive instruction.",
  },
  {
    id: "q40-mixed-professional-culture",
    area: "Professional Practice & Ethics",
    question:
      "A teacher notices that in her school, students of color are more likely to be referred to the principal's office and suspended than white students for the same behaviors. As a professional committed to equity, what is the teacher's responsibility?",
    options: [
      "Stay silent; it's not her problem",
      "Only focus on her own classroom",
      "Advocate for data review, implicit bias training, and equitable discipline policies; support professional learning on culturally responsive practices and restorative justice",
      "Assume the students of color must be misbehaving more",
    ],
    answer:
      "Advocate for data review, implicit bias training, and equitable discipline policies; support professional learning on culturally responsive practices and restorative justice",
    explanation:
      "Teachers are professionals and advocates. Inequitable discipline is a documented civil rights issue rooted in implicit bias, not actual behavior differences. Teachers should advocate for data transparency, professional learning, and systemic change—not complicity.",
  },
];
