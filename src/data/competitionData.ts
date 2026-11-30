export interface RubricCriterion {
  id: string;
  title: string;
  score: number;
  maxScore: number;
  label: string;
  summary: string;
  highlights: string[];
  accentColor: string;
}

export interface ArticleStats {
  words: number;
  characters: number;
  sentences: number;
  paragraphs: number;
  readingMinutes: number;
  extractedKeywords: string[];
}

export interface MatchOpponent {
  name: string;
  score: number;
  articleTitle: string;
}

export interface MatchConfig {
  id:
    | 'match1'
    | 'match2'
    | 'match3'
    | 'match4'
    | 'match5'
    | 'match6'
    | 'match7'
    | 'match8'
    | 'grandfinal_r1'
    | 'grandfinal_r2'
    | 'grandfinal_r3';
  label: string;
  bracketSubtitle: string;
  user: string;
  opponent: string;
  opponentArticleTitle: string;
  userScore: number;
  opponentScore: number;
  roundNumber?: 1 | 2 | 3;
  outcomeType?: 'win' | 'loss' | 'draw';
  secondOpponent?: MatchOpponent;
  sampleTitle: string;
  sampleBody: string;
  criteria: RubricCriterion[];
  curatedKeywords: string[];
}

export interface CompetitorStanding {
  rank: number;
  competitor: string;
  match: string;
  articleTitle: string;
  score: string;
  status: string;
  isMatch1User?: boolean;
  isMatch2User?: boolean;
  isMatch3User?: boolean;
  isMatch4User?: boolean;
  isMatch5User?: boolean;
  isMatch6User?: boolean;
  isMatch6Opponent?: boolean;
  isMatch7User?: boolean;
  isMatch7Opponent?: boolean;
  isMatch8User?: boolean;
  isMatch8Opponent1?: boolean;
  isMatch8Opponent2?: boolean;
  grandFinalRound?: 1 | 2 | 3;
  isGrandFinalUser?: boolean;
  isGrandFinalOpponent?: boolean;
}

export const COMPETITOR_USER = 'Ayesha Khan';

export const MATCH_1_OPPONENT = 'Grey Bill Greeth';
export const MATCH_1_USER_SCORE = 92;
export const MATCH_1_OPPONENT_SCORE = 86;

export const MATCH_2_OPPONENT = 'Cheu Mingi';
export const MATCH_2_USER_SCORE = 91;
export const MATCH_2_OPPONENT_SCORE = 90;

export const MATCH_3_OPPONENT = 'Adelle Charles';
export const MATCH_3_USER_SCORE = 97;
export const MATCH_3_OPPONENT_SCORE = 96;

export const MATCH_4_OPPONENT = 'John Pedro';
export const MATCH_4_USER_SCORE = 94;
export const MATCH_4_OPPONENT_SCORE = 89;

export const MATCH_5_OPPONENT = 'Sofia Ports';
export const MATCH_5_USER_SCORE = 99;
export const MATCH_5_OPPONENT_SCORE = 94;

export const MATCH_6_OPPONENT = 'William Swiffer';
export const MATCH_6_USER_SCORE = 95;
export const MATCH_6_OPPONENT_SCORE = 91;

export const MATCH_7_OPPONENT = 'Kevin Foster';
export const MATCH_7_USER_SCORE = 92;
export const MATCH_7_OPPONENT_SCORE = 90;

export const MATCH_8_OPPONENT_1 = 'Peter Bind';
export const MATCH_8_OPPONENT_1_SCORE = 96;
export const MATCH_8_OPPONENT_2 = 'David Lobster';
export const MATCH_8_OPPONENT_2_SCORE = 94;
export const MATCH_8_USER_SCORE = 98;

export const GRAND_FINAL_OPPONENT = 'Sara Sharma';
export const GRAND_FINAL_R1_USER_SCORE = 97;
export const GRAND_FINAL_R1_OPPONENT_SCORE = 98;
export const GRAND_FINAL_R2_USER_SCORE = 99;
export const GRAND_FINAL_R2_OPPONENT_SCORE = 92;
export const GRAND_FINAL_R3_USER_SCORE = 95;
export const GRAND_FINAL_R3_OPPONENT_SCORE = 95;

export const MATCH_1_CONFIG: MatchConfig = {
  id: 'match1',
  label: 'Match 1',
  bracketSubtitle: 'Round of 16 · Completed',
  user: COMPETITOR_USER,
  opponent: MATCH_1_OPPONENT,
  opponentArticleTitle: 'Search Patterns & Public Knowledge',
  userScore: MATCH_1_USER_SCORE,
  opponentScore: MATCH_1_OPPONENT_SCORE,
  sampleTitle: 'The Architecture of Trust in Modern Digital Journalism',
  sampleBody: `In an era defined by instantaneous information streams, the credibility of digital journalism depends on disciplined clarity, verifiable sourcing, and thoughtful language. Readers no longer merely scan headlines for breaking developments; they look for analytical depth that transforms fragmented facts into coherent understanding.

Strong article writing begins with intentional wording. Rather than burying insights beneath ornate phrasing, effective writers pair precise verbs with concrete evidence. Transitions bridge complex ideas seamlessly, guiding the audience from foundational context toward forward-looking synthesis without sacrificing nuance or intellectual rigor.

Equally essential is strategic vocabulary. Impressive keywords—such as algorithmic transparency, editorial accountability, cognitive synthesis, and civic resilience—anchor an argument within contemporary discourse. When integrated naturally, these terms elevate readability, strengthen search discoverability, and signal genuine subject-matter mastery.

Ultimately, enduring articles balance analytical authority with human resonance. By pairing structured reasoning with memorable phrasing, a writer earns the rarest asset in modern publishing: sustained reader trust.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 94,
      maxScore: 100,
      label: 'Strong Phrasing',
      summary:
        'Consistent active voice, natural rhythmic transitions, and clear sentence variety keep the prose crisp and authoritative from opening to conclusion.',
      highlights: [
        'Balanced sentence cadence with zero filler phrases',
        'Precise verbs and clear editorial tone throughout',
        'Smooth paragraph transitions connecting thesis points',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 91,
      maxScore: 100,
      label: 'Rich Terminology',
      summary:
        'High-value domain vocabulary is woven organically into key arguments, elevating semantic depth and topical authority without feeling forced.',
      highlights: [
        'Natural integration of high-impact analytical terms',
        'Distinctive lexical variety across body paragraphs',
        'Strong topical relevance and memorable phrasing',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 92,
      maxScore: 100,
      label: 'Well-Organized',
      summary:
        'The article follows a clear three-part editorial arc: an engaging framing hook, evidence-backed middle sections, and a decisive concluding insight.',
      highlights: [
        'Immediate thesis clarity in the opening paragraph',
        'Logical progression across supporting paragraphs',
        'Concluding synthesis ties back to central claim',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 91,
      maxScore: 100,
      label: 'Engaging Read',
      summary:
        'Accessible readability paired with persuasive reasoning ensures both general readers and competition judges remain engaged end-to-end.',
      highlights: [
        'High clarity index across multi-clause sentences',
        'Compelling opening and memorable closing takeaway',
        'Consistent audience focus suitable for publication',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Analytical depth',
    'Intentional wording',
    'Editorial authority',
    'Coherent synthesis',
    'Semantic precision',
    'Reader trust',
  ],
};

export const MATCH_2_CONFIG: MatchConfig = {
  id: 'match2',
  label: 'Match 2',
  bracketSubtitle: 'Round of 16 · Completed',
  user: COMPETITOR_USER,
  opponent: MATCH_2_OPPONENT,
  opponentArticleTitle: 'Civic Protocols for Open Knowledge',
  userScore: MATCH_2_USER_SCORE,
  opponentScore: MATCH_2_OPPONENT_SCORE,
  sampleTitle: 'Designing Humane Intelligence for Everyday Civic Systems',
  sampleBody: `As automated tools become woven into public infrastructure, the measure of technological progress is shifting from raw speed to human legibility. Communities thrive when digital systems explain their reasoning clearly, respect local context, and empower citizens rather than obscuring decisions behind opaque interfaces.

Compelling editorial writing captures this transformation through measured wording. Every sentence should carry deliberate weight—replacing vague abstractions with concrete civic outcomes, balanced evidence, and disciplined transitions that invite critical reflection.

Thoughtful terminology further sharpens an article's persuasive reach. Impressive keywords—such as civic resilience, algorithmic clarity, institutional accountability, and participatory design—ground complex policy debates in clear language readers immediately recognize and remember.

When writers unite clear structure with principled language, they illuminate how innovation serves everyday people. That synthesis of precision and empathy defines enduring modern journalism.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 92,
      maxScore: 100,
      label: 'Strong Phrasing',
      summary:
        'Poised editorial phrasing, active verbs, and clean sentence pacing establish clear authority while maintaining natural readability.',
      highlights: [
        'Crisp, purposeful phrasing with zero redundant clauses',
        'Consistent tone balanced between analysis and accessibility',
        'Measured transitions linking thesis claims smoothly',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 91,
      maxScore: 100,
      label: 'Rich Terminology',
      summary:
        'Well-chosen topical keywords reinforce thematic depth and conceptual clarity without interrupting the natural flow of the prose.',
      highlights: [
        'High-precision domain vocabulary anchored in context',
        'Strong lexical diversity across supporting arguments',
        'Memorable conceptual terms that strengthen recall',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 90,
      maxScore: 100,
      label: 'Well-Organized',
      summary:
        'Clean paragraph architecture leads readers smoothly from opening framing through analytical proof to a resonant final conclusion.',
      highlights: [
        'Clear thesis anchor established in the lead paragraph',
        'Cohesive progression across body paragraphs',
        'Decisive closing synthesis reinforcing the central argument',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 91,
      maxScore: 100,
      label: 'Engaging Read',
      summary:
        'Persuasive clarity and vivid real-world framing sustain reader attention and satisfy competition rubric standards.',
      highlights: [
        'Immediate readability across complex ideas',
        'Thoughtful hook and memorable concluding statement',
        'Publication-ready polish and clear audience focus',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Civic resilience',
    'Algorithmic clarity',
    'Empathetic design',
    'Structured reasoning',
    'Public accountability',
    'Lasting impact',
  ],
};

export const MATCH_3_CONFIG: MatchConfig = {
  id: 'match3',
  label: 'Match 3',
  bracketSubtitle: 'Round of 16 · Completed',
  user: COMPETITOR_USER,
  opponent: MATCH_3_OPPONENT,
  opponentArticleTitle: 'Precision Editorial Craft in the Age of Discovery',
  userScore: MATCH_3_USER_SCORE,
  opponentScore: MATCH_3_OPPONENT_SCORE,
  sampleTitle: 'Why Intentional Language Shapes the Future of Open Discovery',
  sampleBody: `Great writing has always served as civilization's clearest lens—turning sprawling complexity into shared understanding. As knowledge platforms scale across languages and disciplines, the enduring hallmark of exceptional journalism remains human precision: choosing the exact word, testing every premise, and honoring the reader's intelligence.

Commanding wording elevates an argument from informative to unforgettable. Rather than padding paragraphs with predictable clichés, master essayists weave rhythmic syntax with concrete illustration. Every transition earns its place, advancing a cohesive narrative arc where evidence and insight reinforce one another seamlessly.

Equally decisive is lexical sophistication. Impressive keywords—such as epistemic clarity, deliberative synthesis, cultural stewardship, and intellectual rigor—anchor abstract concepts in vivid, memorable phrasing. Used judiciously, specialized vocabulary sharpens search relevance while preserving effortless readability.

When clarity, cadence, and substance converge, an article transcends fleeting commentary. It becomes a durable reference point—proof that disciplined writing remains the cornerstone of meaningful discovery.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 98,
      maxScore: 100,
      label: 'Exemplary Phrasing',
      summary:
        'Commanding editorial voice with effortless cadence, vivid active verbs, and crystal-clear transitions from opening thesis to closing synthesis.',
      highlights: [
        'Distinctive, publication-grade phrasing throughout every paragraph',
        'Zero filler clauses; high rhetorical precision and rhythm',
        'Seamless transitions connecting evidence to thesis conclusions',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 97,
      maxScore: 100,
      label: 'Exceptional Lexicon',
      summary:
        'High-impact topical vocabulary is integrated seamlessly into arguments, achieving rare semantic precision and memorable conceptual depth.',
      highlights: [
        'Standout conceptual terminology anchored in clear context',
        'Rich lexical diversity across every supporting section',
        'Strong search discoverability paired with natural readability',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 97,
      maxScore: 100,
      label: 'Masterful Arc',
      summary:
        'Architecturally sound essay progression with an arresting lead, tightly reasoned body paragraphs, and a resonant, decisive conclusion.',
      highlights: [
        'Compelling opening framing that establishes immediate stakes',
        'Balanced, disciplined paragraph proportions and flow',
        'Closing synthesis ties thematic threads cleanly together',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 96,
      maxScore: 100,
      label: 'Outstanding Impact',
      summary:
        'Balances intellectual depth with effortless accessibility, leaving a lasting impression worthy of the competition semifinal.',
      highlights: [
        'Sustained reader momentum from first sentence to last',
        'Memorable central takeaway with real editorial authority',
        'Meets highest Google Article Competition distinction standards',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Epistemic clarity',
    'Deliberative synthesis',
    'Intellectual rigor',
    'Cultural stewardship',
    'Rhetorical precision',
    'Durable insight',
  ],
};

export const MATCH_4_CONFIG: MatchConfig = {
  id: 'match4',
  label: 'Match 4',
  bracketSubtitle: 'Round of 16 · Completed',
  user: COMPETITOR_USER,
  opponent: MATCH_4_OPPONENT,
  opponentArticleTitle: 'Global Information Commons and Editorial Stewardship',
  userScore: MATCH_4_USER_SCORE,
  opponentScore: MATCH_4_OPPONENT_SCORE,
  sampleTitle: 'The Craft of Clarity: Writing for an Interconnected World',
  sampleBody: `Every enduring piece of journalism rests on a quiet contract between writer and reader: clarity of thought matched by honesty of expression. Across digital platforms overflowing with rapid commentary, articles that stand apart do so through disciplined structure, verified perspective, and purposeful language.

Effective wording turns abstract themes into vivid human insight. By favoring strong active verbs, balanced sentence rhythms, and deliberate transitions, a writer leads readers smoothly from initial curiosity toward deeper comprehension without unnecessary ornament.

Equally vital is strategic keyword craftsmanship. Impressive terms—such as informational integrity, collaborative literacy, contextual synthesis, and resilient discourse—anchor the piece within meaningful contemporary dialogue while remaining natural and accessible.

Ultimately, great competition writing proves that rigor and warmth belong together. When clear reasoning meets memorable prose, an article informs the mind and earns lasting trust.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 95,
      maxScore: 100,
      label: 'Strong Phrasing',
      summary:
        'Refined editorial cadence, purposeful active verbs, and crisp sentence transitions elevate readability across the entire essay.',
      highlights: [
        'Clear, confident voice sustained from lead to conclusion',
        'Well-paced sentence rhythm with zero awkward phrasing',
        'Smooth transitions connecting arguments logically',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 94,
      maxScore: 100,
      label: 'Rich Terminology',
      summary:
        'High-value conceptual keywords are integrated organically into the prose, strengthening topical authority and search relevance.',
      highlights: [
        'Natural placement of distinctive analytical keywords',
        'Strong lexical variety across every supporting paragraph',
        'Memorable terminology aligned with modern discourse',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 94,
      maxScore: 100,
      label: 'Cohesive Flow',
      summary:
        'Clear opening premise, tightly structured body arguments, and a decisive final synthesis give the article strong narrative unity.',
      highlights: [
        'Immediate thesis clarity in the introductory paragraph',
        'Logical sequencing of evidence and editorial examples',
        'Resonant closing takeaway reinforcing the core thesis',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 93,
      maxScore: 100,
      label: 'Compelling Read',
      summary:
        'Accessible style combined with thoughtful analytical depth holds reader attention and satisfies championship judging standards.',
      highlights: [
        'High readability across complex conceptual passages',
        'Engaging opening hook and memorable final sentence',
        'Publication-ready editorial polish throughout',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Informational integrity',
    'Contextual synthesis',
    'Collaborative literacy',
    'Resilient discourse',
    'Purposeful wording',
    'Lasting trust',
  ],
};

export const MATCH_5_CONFIG: MatchConfig = {
  id: 'match5',
  label: 'Match 5',
  bracketSubtitle: 'Round of 16 Finale · Completed',
  user: COMPETITOR_USER,
  opponent: MATCH_5_OPPONENT,
  opponentArticleTitle: 'Public Reason and the Future of Searchable Knowledge',
  userScore: MATCH_5_USER_SCORE,
  opponentScore: MATCH_5_OPPONENT_SCORE,
  sampleTitle: 'The Living Ledger: How Precision Prose Elevates Public Knowledge',
  sampleBody: `In the concluding test of editorial mastery, great journalism demonstrates that clarity and depth are never opposites. When information travels instantly across continents, readers rely on writers who distill complexity without flattening truth—transforming raw observation into enduring civic understanding.

Masterful wording gives an argument unmistakable momentum. Every verb carries precision, every clause serves a structural purpose, and every transition guides the reader effortlessly from foundational evidence to broader human meaning. Nothing feels hurried; nothing feels ornamental.

Equally decisive is extraordinary lexical craft. Impressive keywords—such as epistemic stewardship, luminous clarity, civic synthesis, semantic precision, and enduring accountability—elevate the essay into an authoritative benchmark of modern writing while keeping every sentence effortlessly readable.

As the Round of 16 draws to a close, this standard defines championship writing: prose that commands respect on first reading and continues illuminating ideas long after the final line.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 99,
      maxScore: 100,
      label: 'Masterful Phrasing',
      summary:
        'Near-flawless editorial prose with luminous cadence, commanding active verbs, and effortless transitions from first sentence to closing synthesis.',
      highlights: [
        'Exceptional sentence rhythm and razor-sharp lexical precision',
        'Zero filler; every phrase advances the central argument',
        'Publication-grade editorial authority throughout',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 99,
      maxScore: 100,
      label: 'Benchmark Lexicon',
      summary:
        'Distinguished domain vocabulary is woven organically into key claims, delivering remarkable semantic richness and lasting conceptual impact.',
      highlights: [
        'High-value analytical keywords embedded with natural grace',
        'Rich, varied vocabulary across every supporting paragraph',
        'Rare balance of conceptual depth and effortless clarity',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 99,
      maxScore: 100,
      label: 'Architectural Unity',
      summary:
        'Seamless three-act essay architecture linking a memorable opening hook, rigorously ordered body insights, and a resonant concluding synthesis.',
      highlights: [
        'Immediate, unmistakable thesis framing in the lead',
        'Tightly disciplined paragraph progression and pacing',
        'Memorable closing synthesis worthy of Round of 16 finale',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 99,
      maxScore: 100,
      label: 'Championship Standard',
      summary:
        'Captivates both general audiences and competition judges with crystal-clear reasoning, memorable phrasing, and unmistakable authority.',
      highlights: [
        'Sustained intellectual momentum across every paragraph',
        'Highly memorable opening and closing takeaways',
        'Sets the top Round of 16 benchmark score of 99%',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Epistemic stewardship',
    'Luminous clarity',
    'Civic synthesis',
    'Semantic precision',
    'Enduring accountability',
    'Championship craft',
  ],
};

export const MATCH_6_CONFIG: MatchConfig = {
  id: 'match6',
  label: 'Match 6',
  bracketSubtitle: 'Quarterfinal · Completed',
  user: COMPETITOR_USER,
  opponent: MATCH_6_OPPONENT,
  opponentArticleTitle: 'Algorithmic Commons and Narrative Authority',
  userScore: MATCH_6_USER_SCORE,
  opponentScore: MATCH_6_OPPONENT_SCORE,
  sampleTitle: 'Quarterfinal Perspectives: Building Shared Meaning in Digital Media',
  sampleBody: `As competition advances into the Quarterfinals, great article writing demands more than technical polish—it requires a clear moral and analytical compass. Readers turn to thoughtful journalism not simply to stay informed, but to see how disparate technological shifts connect to everyday human agency.

Intentional wording gives complex arguments unmistakable clarity. By pairing concrete evidence with crisp active verbs and measured transitions, a writer transforms dense policy or technical subjects into prose that moves effortlessly from premise to proof.

Equally essential is strategic keyword precision. Impressive terms—such as narrative stewardship, verifiable transparency, institutional trust, cognitive clarity, and civic synthesis—anchor the essay within contemporary dialogue while keeping every paragraph accessible and engaging.

In the Quarterfinal stage, enduring articles prove that depth and readability strengthen one another. When disciplined structure meets memorable phrasing, writing earns both critical distinction and lasting reader confidence.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 96,
      maxScore: 100,
      label: 'Strong Phrasing',
      summary:
        'Crisp editorial cadence, confident active verbs, and seamless sentence transitions give the Quarterfinal entry authoritative polish.',
      highlights: [
        'Purposeful phrasing with zero redundant filler',
        'Balanced, persuasive tone across every section',
        'Natural transitions bridging analytical claims cleanly',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 95,
      maxScore: 100,
      label: 'Rich Terminology',
      summary:
        'Distinctive domain vocabulary is integrated organically throughout the argument, elevating semantic authority and conceptual clarity.',
      highlights: [
        'High-impact topical keywords anchored in real context',
        'Strong lexical variety across supporting paragraphs',
        'Memorable phrasing aligned with Quarterfinal standards',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 95,
      maxScore: 100,
      label: 'Cohesive Arc',
      summary:
        'Well-paced three-part structure leads readers smoothly from an arresting opening thesis through evidence-backed body sections to a resonant close.',
      highlights: [
        'Immediate thesis clarity established in the lead',
        'Disciplined paragraph sequencing and logical flow',
        'Decisive concluding synthesis tying back to central claim',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 94,
      maxScore: 100,
      label: 'Engaging Read',
      summary:
        'Accessible clarity paired with analytical depth keeps both general readers and Quarterfinal judges engaged from start to finish.',
      highlights: [
        'High readability across nuanced conceptual passages',
        'Compelling opening and memorable closing takeaway',
        'Publication-ready Quarterfinal editorial polish',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Narrative stewardship',
    'Verifiable transparency',
    'Institutional trust',
    'Cognitive clarity',
    'Civic synthesis',
    'Quarterfinal distinction',
  ],
};

export const MATCH_7_CONFIG: MatchConfig = {
  id: 'match7',
  label: 'Match 7',
  bracketSubtitle: 'Semifinal · Completed',
  user: COMPETITOR_USER,
  opponent: MATCH_7_OPPONENT,
  opponentArticleTitle: 'Civic Imagination and the Architecture of Public Trust',
  userScore: MATCH_7_USER_SCORE,
  opponentScore: MATCH_7_OPPONENT_SCORE,
  sampleTitle: 'Semifinal Perspectives: Precision Language in an Age of Noise',
  sampleBody: `Reaching the Semifinal stage tests whether a writer can sustain clarity under pressure. In a media landscape flooded with hurried takes, readers gravitate toward prose that respects both evidence and human nuance—replacing sensationalism with disciplined, verifiable reasoning.

Strong editorial wording turns complex ideas into lucid storytelling. Every active verb and measured transition carries intention, moving the audience smoothly from foundational context toward deeper analytical synthesis without losing momentum or warmth.

Equally decisive is thoughtful keyword selection. Impressive terms—such as public accountability, semantic clarity, civic resilience, deliberative dialogue, and enduring trust—anchor the article within high-level discourse while keeping every sentence immediately accessible.

At the Semifinal threshold, great articles demonstrate that rigor and readability belong together. When clear structure unites with memorable phrasing, writing earns lasting reader confidence and advances with authority.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 93,
      maxScore: 100,
      label: 'Strong Phrasing',
      summary:
        'Crisp, confident wording with balanced sentence pacing and clean editorial transitions keeps the Semifinal entry clear and persuasive.',
      highlights: [
        'Active, purposeful verbs with zero filler phrasing',
        'Measured sentence cadence suited for Semifinal scrutiny',
        'Smooth transitions linking core thesis claims cleanly',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 92,
      maxScore: 100,
      label: 'Rich Terminology',
      summary:
        'Well-chosen analytical keywords are woven naturally into supporting paragraphs, reinforcing topical depth and lexical precision.',
      highlights: [
        'Organic integration of high-value conceptual terms',
        'Strong vocabulary range across every body section',
        'Memorable phrasing aligned with Semifinal rubric standards',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 92,
      maxScore: 100,
      label: 'Well-Organized',
      summary:
        'A cohesive three-part editorial arc guides readers smoothly from an engaging opening claim through structured evidence to a decisive finish.',
      highlights: [
        'Clear thesis framing established in the opening paragraph',
        'Logical progression across supporting paragraphs',
        'Focused concluding synthesis reinforcing central takeaway',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 91,
      maxScore: 100,
      label: 'Engaging Read',
      summary:
        'High readability paired with grounded analysis holds reader attention end-to-end and outperforms a competitive Semifinal field.',
      highlights: [
        'Accessible clarity across multi-clause arguments',
        'Compelling opening hook and memorable closing line',
        'Publication-ready editorial polish for the Semifinal',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Public accountability',
    'Semantic clarity',
    'Civic resilience',
    'Deliberative dialogue',
    'Enduring trust',
    'Semifinal poise',
  ],
};

export const ROUND_OF_FAVOUR_CONFIG: MatchConfig = {
  id: 'match8',
  label: 'Round of Favour',
  bracketSubtitle: 'Triple Threat Match · Completed',
  user: COMPETITOR_USER,
  opponent: MATCH_8_OPPONENT_1,
  opponentArticleTitle: 'Civic Stewardship in the Era of Algorithmic Publishing',
  userScore: MATCH_8_USER_SCORE,
  opponentScore: MATCH_8_OPPONENT_1_SCORE,
  secondOpponent: {
    name: MATCH_8_OPPONENT_2,
    score: MATCH_8_OPPONENT_2_SCORE,
    articleTitle: 'Open Discourse and the Architecture of Digital Credibility',
  },
  sampleTitle: 'Round of Favour: Precision Prose in a Three-Way Editorial Showcase',
  sampleBody: `When three finalists share a single Triple Threat stage, distinction belongs to the writer who pairs intellectual clarity with unmistakable human voice. Readers today navigate endless feeds of hurried commentary; what endures is journalism anchored in verified reasoning, crisp structure, and deliberate craft.

Commanding wording elevates complex ideas into effortless understanding. By choosing active verbs, balanced clauses, and seamless paragraph transitions, a writer transforms demanding civic and technological topics into prose that carries authority without ever sacrificing warmth or accessibility.

Equally decisive in the Round of Favour is strategic lexical richness. Impressive keywords—such as epistemic integrity, deliberative clarity, civic synthesis, verifiable trust, and editorial poise—anchor central claims in memorable language while keeping every sentence lucid and natural.

Against strong Triple Threat opposition, great writing proves that precision and resonance reinforce one another. When disciplined architecture meets memorable phrasing, an article earns both top critical distinction and lasting reader confidence.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 99,
      maxScore: 100,
      label: 'Exemplary Phrasing',
      summary:
        'Commanding editorial voice with luminous cadence, crisp active verbs, and seamless transitions across all sections.',
      highlights: [
        'Publication-grade phrasing with zero filler clauses',
        'Rhythmic sentence variety tuned for a Triple Threat showcase',
        'Effortless transitions linking thesis claims and evidence',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 98,
      maxScore: 100,
      label: 'Exceptional Lexicon',
      summary:
        'High-impact domain vocabulary is woven organically into key arguments, achieving rare semantic depth and recall.',
      highlights: [
        'Distinctive analytical keywords anchored in clear context',
        'Rich lexical diversity across every supporting paragraph',
        'Memorable conceptual terms that outperform Triple Threat rivals',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 98,
      maxScore: 100,
      label: 'Masterful Arc',
      summary:
        'Disciplined three-act structure moves smoothly from a compelling opening premise through structured proof to a decisive synthesis.',
      highlights: [
        'Immediate thesis clarity in the opening paragraph',
        'Balanced, purposeful paragraph progression',
        'Resonant conclusion tying every thematic thread together',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 97,
      maxScore: 100,
      label: 'Outstanding Impact',
      summary:
        'Unites analytical authority with effortless readability, securing first place in the three-way Round of Favour matchup.',
      highlights: [
        'Sustained reader momentum from opening line to finish',
        'Clear, memorable central takeaway with strong editorial poise',
        'Highest Triple Threat clarity rating at 98% overall',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Epistemic integrity',
    'Deliberative clarity',
    'Civic synthesis',
    'Verifiable trust',
    'Editorial poise',
    'Triple Threat distinction',
  ],
};

export const GRAND_FINAL_ROUND_1_CONFIG: MatchConfig = {
  id: 'grandfinal_r1',
  label: 'Grand Final · Round 1',
  bracketSubtitle: 'Round 1 of 3 · Championship Series',
  user: COMPETITOR_USER,
  opponent: GRAND_FINAL_OPPONENT,
  opponentArticleTitle: 'Civic Legibility and the Architecture of Public Trust',
  userScore: GRAND_FINAL_R1_USER_SCORE,
  opponentScore: GRAND_FINAL_R1_OPPONENT_SCORE,
  roundNumber: 1,
  outcomeType: 'loss',
  sampleTitle: 'Grand Final Round 1: Clarity as the Cornerstone of Digital Publishing',
  sampleBody: `Opening the Grand Final requires discipline from the very first sentence. In a digital ecosystem saturated with rapid commentary, enduring journalism distinguishes itself through verifiable insight, balanced phrasing, and respectful clarity toward the reader.

Intentional wording gives complex arguments natural momentum. By pairing active verbs with grounded evidence and crisp transitions, a writer bridges abstract themes and practical human impact without unnecessary clutter.

Strategic vocabulary strengthens both readability and depth. Impressive terms—such as informational stewardship, civic synthesis, semantic precision, and public accountability—anchor key arguments in memorable language while keeping every paragraph accessible.

Even against fierce Grand Final competition, strong writing sets an immediate standard of quality and prepares the stage for the decisive rounds ahead.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 98,
      maxScore: 100,
      label: 'Exemplary Phrasing',
      summary:
        'Crisp editorial cadence, confident active verbs, and smooth transitions give the Round 1 entry strong authority.',
      highlights: [
        'Clean sentence rhythm with zero filler',
        'Measured, persuasive editorial voice',
        'Cohesive transitions across opening and middle paragraphs',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 97,
      maxScore: 100,
      label: 'Rich Terminology',
      summary:
        'High-impact domain vocabulary is woven naturally into central claims, elevating conceptual clarity.',
      highlights: [
        'Strong integration of analytical terminology',
        'Distinctive lexical variety across paragraphs',
        'Memorable topical terms aligned with Grand Final criteria',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 97,
      maxScore: 100,
      label: 'Cohesive Arc',
      summary:
        'Tight three-part organization carries the thesis cleanly from framing hook through proof to conclusion.',
      highlights: [
        'Immediate thesis clarity in the lead paragraph',
        'Logical paragraph ordering and pacing',
        'Focused concluding insight',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 96,
      maxScore: 100,
      label: 'Compelling Read',
      summary:
        'Highly readable prose with analytical substance keeps judges engaged throughout Round 1.',
      highlights: [
        'High clarity across nuanced arguments',
        'Strong opening hook and clean closing line',
        'Distinction-tier Round 1 execution at 97%',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Informational stewardship',
    'Civic synthesis',
    'Semantic precision',
    'Public accountability',
    'Editorial poise',
    'Verifiable insight',
  ],
};

export const GRAND_FINAL_ROUND_2_CONFIG: MatchConfig = {
  id: 'grandfinal_r2',
  label: 'Grand Final · Round 2',
  bracketSubtitle: 'Round 2 of 3 · Championship Series',
  user: COMPETITOR_USER,
  opponent: GRAND_FINAL_OPPONENT,
  opponentArticleTitle: 'Algorithmic Fluency and Modern Editorial Voice',
  userScore: GRAND_FINAL_R2_USER_SCORE,
  opponentScore: GRAND_FINAL_R2_OPPONENT_SCORE,
  roundNumber: 2,
  outcomeType: 'win',
  sampleTitle: 'Grand Final Round 2: Precision Craft and the Power of Measured Prose',
  sampleBody: `Responding in Round 2 of the Grand Final demands extraordinary precision. Great journalism refuses both empty spectacle and dry abstraction; instead, it distills complex realities into prose that illuminates, persuades, and respects the reader's intelligence.

Commanding wording gives every paragraph unmistakable momentum. Active verbs, finely tuned clauses, and effortless transitions ensure that every idea builds purposefully on the one before it—creating a seamless narrative arc from opening premise to final synthesis.

Equally decisive is benchmark lexical mastery. Impressive keywords—such as epistemic clarity, deliberative integrity, luminous synthesis, cultural stewardship, and enduring accountability—elevate the essay to championship caliber without ever feeling forced.

In Round 2, disciplined craft and human resonance converge completely—delivering a near-perfect 99% performance that evens the Grand Final series.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 99,
      maxScore: 100,
      label: 'Masterful Phrasing',
      summary:
        'Near-flawless editorial prose with luminous rhythm, exact word choice, and effortless transitions.',
      highlights: [
        'Every clause advances the argument cleanly',
        'Commanding, publication-ready voice throughout',
        'Seamless transitions from premise to proof',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 99,
      maxScore: 100,
      label: 'Benchmark Lexicon',
      summary:
        'Distinguished conceptual vocabulary is embedded organically, creating extraordinary semantic depth.',
      highlights: [
        'Standout analytical terminology with natural flow',
        'Exceptional lexical variety across every section',
        'Memorable phrasing defining Round 2 excellence',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 99,
      maxScore: 100,
      label: 'Architectural Unity',
      summary:
        'Masterful three-act essay structure tying lead, supporting evidence, and closing synthesis seamlessly together.',
      highlights: [
        'Arresting opening thesis with clear stakes',
        'Balanced, tightly reasoned middle paragraphs',
        'Resonant conclusion worthy of 99% distinction',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 99,
      maxScore: 100,
      label: 'Championship Standard',
      summary:
        'Captivates judges and general readers alike, earning the highest score of the Grand Final at 99%.',
      highlights: [
        'Sustained intellectual momentum start to finish',
        'Crystal-clear readability paired with depth',
        'Decisive 7-point Round 2 victory',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Epistemic clarity',
    'Deliberative integrity',
    'Luminous synthesis',
    'Cultural stewardship',
    'Enduring accountability',
    'Championship craft',
  ],
};

export const GRAND_FINAL_ROUND_3_CONFIG: MatchConfig = {
  id: 'grandfinal_r3',
  label: 'Grand Final · Round 3',
  bracketSubtitle: 'Round 3 of 3 · Decider',
  user: COMPETITOR_USER,
  opponent: GRAND_FINAL_OPPONENT,
  opponentArticleTitle: 'Shared Horizons in Global Public Knowledge',
  userScore: GRAND_FINAL_R3_USER_SCORE,
  opponentScore: GRAND_FINAL_R3_OPPONENT_SCORE,
  roundNumber: 3,
  outcomeType: 'draw',
  sampleTitle: 'Grand Final Round 3: Enduring Meaning Beyond the Final Line',
  sampleBody: `In the concluding round of the Grand Final, great writing steps beyond competition metrics to focus on what lasts: honesty of perspective, clarity of language, and genuine service to the reader.

Thoughtful wording gives the final essay calm authority. Rather than straining for effect, balanced sentences and deliberate transitions guide the audience smoothly through nuanced analysis toward shared understanding.

Carefully chosen keywords—such as intellectual integrity, narrative clarity, civic trust, verifiable context, and lasting resonance—ground the closing argument in durable editorial values.

At the close of Round 3, both finalists deliver evenly matched distinction—culminating in a 95%–95% draw that leaves the championship to be confirmed via official mail updates.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 96,
      maxScore: 100,
      label: 'Strong Phrasing',
      summary:
        'Calm, authoritative prose with clean active verbs and smooth paragraph transitions.',
      highlights: [
        'Balanced sentence cadence throughout Round 3',
        'Clear, dignified editorial tone',
        'No filler; steady analytical flow',
      ],
      accentColor: '#1A73E8',
    },
    {
      id: 'keywords',
      title: 'Impressive Keywords & Vocabulary',
      score: 95,
      maxScore: 100,
      label: 'Rich Terminology',
      summary:
        'Well-placed domain terms reinforce conceptual weight without interrupting readability.',
      highlights: [
        'Natural integration of core editorial keywords',
        'Consistent lexical precision across paragraphs',
        'Memorable closing terminology',
      ],
      accentColor: '#34A853',
    },
    {
      id: 'structure',
      title: 'Structure & Coherence',
      score: 95,
      maxScore: 100,
      label: 'Cohesive Arc',
      summary:
        'Well-organized progression from clear opening framing through supporting insight to a measured close.',
      highlights: [
        'Clear central thesis in the opening paragraph',
        'Logical flow between supporting points',
        'Thoughtful closing synthesis',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 94,
      maxScore: 100,
      label: 'Engaging Read',
      summary:
        'Accessible style and steady persuasive clarity match Sara Sharma evenly at 95% in the final round.',
      highlights: [
        'Strong reader clarity from start to finish',
        'Memorable concluding reflection',
        'Evenly matched 95%–95% Round 3 draw',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Intellectual integrity',
    'Narrative clarity',
    'Civic trust',
    'Verifiable context',
    'Lasting resonance',
    'Shared understanding',
  ],
};

export const GRAND_FINAL_ROUNDS: MatchConfig[] = [
  GRAND_FINAL_ROUND_1_CONFIG,
  GRAND_FINAL_ROUND_2_CONFIG,
  GRAND_FINAL_ROUND_3_CONFIG,
];

export const RUBRIC_BANDS = [
  {
    band: '90% – 100%',
    rating: 'Good Article — Distinction Tier',
    description:
      'Demonstrates exceptional wording, impressive keyword mastery, cohesive structure, and publication-ready clarity.',
  },
  {
    band: '80% – 89%',
    rating: 'Proficient Entry',
    description:
      'Well-structured writing with solid vocabulary and clear arguments, though minor transitions or phrasing can be sharpened.',
  },
  {
    band: '70% – 79%',
    rating: 'Developing Draft',
    description:
      'Conveys the main idea effectively but relies on repetitive phrasing or uneven paragraph pacing.',
  },
];

export const MATCH_STANDINGS: CompetitorStanding[] = [
  {
    rank: 1,
    competitor: COMPETITOR_USER,
    match: 'Grand Final · R2',
    articleTitle: 'Grand Final Round 2 Submission',
    score: `${GRAND_FINAL_R2_USER_SCORE}%`,
    status: 'Winner · GF R2',
    grandFinalRound: 2,
    isGrandFinalUser: true,
  },
  {
    rank: 2,
    competitor: GRAND_FINAL_OPPONENT,
    match: 'Grand Final · R1',
    articleTitle: GRAND_FINAL_ROUND_1_CONFIG.opponentArticleTitle,
    score: `${GRAND_FINAL_R1_OPPONENT_SCORE}%`,
    status: 'Winner · GF R1',
    grandFinalRound: 1,
    isGrandFinalOpponent: true,
  },
  {
    rank: 3,
    competitor: COMPETITOR_USER,
    match: 'Round of Favour',
    articleTitle: ROUND_OF_FAVOUR_CONFIG.sampleTitle,
    score: `${MATCH_8_USER_SCORE}%`,
    status: 'Winner · Round of Favour',
    isMatch8User: true,
  },
  {
    rank: 4,
    competitor: COMPETITOR_USER,
    match: 'Grand Final · R1',
    articleTitle: 'Grand Final Round 1 Submission',
    score: `${GRAND_FINAL_R1_USER_SCORE}%`,
    status: 'Completed · GF R1',
    grandFinalRound: 1,
    isGrandFinalUser: true,
  },
  {
    rank: 5,
    competitor: COMPETITOR_USER,
    match: 'Grand Final · R3',
    articleTitle: 'Grand Final Round 3 Submission',
    score: `${GRAND_FINAL_R3_USER_SCORE}%`,
    status: 'Draw · GF R3',
    grandFinalRound: 3,
    isGrandFinalUser: true,
  },
  {
    rank: 6,
    competitor: GRAND_FINAL_OPPONENT,
    match: 'Grand Final · R3',
    articleTitle: GRAND_FINAL_ROUND_3_CONFIG.opponentArticleTitle,
    score: `${GRAND_FINAL_R3_OPPONENT_SCORE}%`,
    status: 'Draw · GF R3',
    grandFinalRound: 3,
    isGrandFinalOpponent: true,
  },
  {
    rank: 7,
    competitor: MATCH_8_OPPONENT_1,
    match: 'Round of Favour',
    articleTitle: ROUND_OF_FAVOUR_CONFIG.opponentArticleTitle,
    score: `${MATCH_8_OPPONENT_1_SCORE}%`,
    status: '2nd · Triple Threat',
    isMatch8Opponent1: true,
  },
  {
    rank: 8,
    competitor: MATCH_8_OPPONENT_2,
    match: 'Round of Favour',
    articleTitle: ROUND_OF_FAVOUR_CONFIG.secondOpponent?.articleTitle || '',
    score: `${MATCH_8_OPPONENT_2_SCORE}%`,
    status: '3rd · Triple Threat',
    isMatch8Opponent2: true,
  },
  {
    rank: 9,
    competitor: COMPETITOR_USER,
    match: 'Match 5',
    articleTitle: MATCH_5_CONFIG.sampleTitle,
    score: `${MATCH_5_USER_SCORE}%`,
    status: 'Winner · Match 5',
    isMatch5User: true,
  },
  {
    rank: 10,
    competitor: COMPETITOR_USER,
    match: 'Match 3',
    articleTitle: MATCH_3_CONFIG.sampleTitle,
    score: `${MATCH_3_USER_SCORE}%`,
    status: 'Winner · Match 3',
    isMatch3User: true,
  },
  {
    rank: 11,
    competitor: MATCH_3_OPPONENT,
    match: 'Match 3',
    articleTitle: MATCH_3_CONFIG.opponentArticleTitle,
    score: `${MATCH_3_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
  },
  {
    rank: 12,
    competitor: COMPETITOR_USER,
    match: 'Match 6 (QF)',
    articleTitle: MATCH_6_CONFIG.sampleTitle,
    score: `${MATCH_6_USER_SCORE}%`,
    status: 'Winner · Match 6',
    isMatch6User: true,
  },
  {
    rank: 13,
    competitor: COMPETITOR_USER,
    match: 'Match 4',
    articleTitle: MATCH_4_CONFIG.sampleTitle,
    score: `${MATCH_4_USER_SCORE}%`,
    status: 'Winner · Match 4',
    isMatch4User: true,
  },
  {
    rank: 14,
    competitor: MATCH_5_OPPONENT,
    match: 'Match 5',
    articleTitle: MATCH_5_CONFIG.opponentArticleTitle,
    score: `${MATCH_5_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
  },
  {
    rank: 15,
    competitor: COMPETITOR_USER,
    match: 'Match 7 (SF)',
    articleTitle: MATCH_7_CONFIG.sampleTitle,
    score: `${MATCH_7_USER_SCORE}%`,
    status: 'Winner · Match 7',
    isMatch7User: true,
  },
  {
    rank: 16,
    competitor: GRAND_FINAL_OPPONENT,
    match: 'Grand Final · R2',
    articleTitle: GRAND_FINAL_ROUND_2_CONFIG.opponentArticleTitle,
    score: `${GRAND_FINAL_R2_OPPONENT_SCORE}%`,
    status: 'Completed · GF R2',
    grandFinalRound: 2,
    isGrandFinalOpponent: true,
  },
  {
    rank: 17,
    competitor: COMPETITOR_USER,
    match: 'Match 1',
    articleTitle: MATCH_1_CONFIG.sampleTitle,
    score: `${MATCH_1_USER_SCORE}%`,
    status: 'Winner · Match 1',
    isMatch1User: true,
  },
  {
    rank: 18,
    competitor: COMPETITOR_USER,
    match: 'Match 2',
    articleTitle: MATCH_2_CONFIG.sampleTitle,
    score: `${MATCH_2_USER_SCORE}%`,
    status: 'Winner · Match 2',
    isMatch2User: true,
  },
  {
    rank: 19,
    competitor: MATCH_6_OPPONENT,
    match: 'Match 6 (QF)',
    articleTitle: MATCH_6_CONFIG.opponentArticleTitle,
    score: `${MATCH_6_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
    isMatch6Opponent: true,
  },
  {
    rank: 20,
    competitor: MATCH_7_OPPONENT,
    match: 'Match 7 (SF)',
    articleTitle: MATCH_7_CONFIG.opponentArticleTitle,
    score: `${MATCH_7_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
    isMatch7Opponent: true,
  },
  {
    rank: 21,
    competitor: MATCH_2_OPPONENT,
    match: 'Match 2',
    articleTitle: MATCH_2_CONFIG.opponentArticleTitle,
    score: `${MATCH_2_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
  },
  {
    rank: 22,
    competitor: MATCH_4_OPPONENT,
    match: 'Match 4',
    articleTitle: MATCH_4_CONFIG.opponentArticleTitle,
    score: `${MATCH_4_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
  },
  {
    rank: 23,
    competitor: MATCH_1_OPPONENT,
    match: 'Match 1',
    articleTitle: MATCH_1_CONFIG.opponentArticleTitle,
    score: `${MATCH_1_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
  },
];

const STOP_WORDS = new Set([
  'about', 'above', 'after', 'again', 'against', 'all', 'also', 'although', 'always', 'among',
  'an', 'and', 'another', 'any', 'are', 'around', 'as', 'at', 'be', 'because', 'been', 'before',
  'being', 'below', 'between', 'both', 'but', 'by', 'can', 'could', 'did', 'do', 'does', 'doing',
  'down', 'during', 'each', 'either', 'else', 'enough', 'even', 'every', 'few', 'for', 'from',
  'further', 'had', 'has', 'have', 'having', 'he', 'her', 'here', 'hers', 'herself', 'him',
  'himself', 'his', 'how', 'however', 'if', 'in', 'into', 'is', 'it', 'its', 'itself', 'just',
  'keep', 'less', 'like', 'likely', 'made', 'make', 'many', 'may', 'me', 'might', 'more', 'most',
  'much', 'must', 'my', 'myself', 'near', 'never', 'new', 'next', 'no', 'nor', 'not', 'now', 'of',
  'off', 'often', 'on', 'once', 'one', 'only', 'or', 'other', 'our', 'ours', 'ourselves', 'out',
  'over', 'own', 'perhaps', 'rather', 'really', 'same', 'see', 'several', 'she', 'should', 'since',
  'so', 'some', 'such', 'than', 'that', 'the', 'their', 'theirs', 'them', 'themselves', 'then',
  'there', 'these', 'they', 'this', 'those', 'though', 'through', 'throughout', 'thus', 'to',
  'too', 'under', 'until', 'up', 'upon', 'us', 'use', 'used', 'using', 'very', 'was', 'way', 'we',
  'well', 'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'will', 'with',
  'within', 'without', 'would', 'yet', 'you', 'your', 'yours', 'yourself',
]);

export function analyzeArticleText(text: string): ArticleStats {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      words: 0,
      characters: 0,
      sentences: 0,
      paragraphs: 0,
      readingMinutes: 0,
      extractedKeywords: [],
    };
  }

  const wordMatches = trimmed.match(/[A-Za-z0-9'-]+/g) || [];
  const words = wordMatches.length;
  const characters = trimmed.length;
  const sentences = Math.max(
    1,
    trimmed.split(/[.!?]+/).filter((part) => part.trim().length > 0).length
  );
  const paragraphs = Math.max(
    1,
    trimmed.split(/\n\s*\n/).filter((part) => part.trim().length > 0).length
  );
  const readingMinutes = Math.max(1, Math.ceil(words / 200));

  const frequency = new Map<string, number>();
  for (const rawWord of wordMatches) {
    const clean = rawWord.toLowerCase().replace(/^['-]+|['-]+$/g, '');
    if (clean.length >= 6 && !STOP_WORDS.has(clean) && !/^\d+$/.test(clean)) {
      frequency.set(clean, (frequency.get(clean) || 0) + 1);
    }
  }

  const sorted = Array.from(frequency.entries())
    .sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return b[0].length - a[0].length;
    })
    .slice(0, 6)
    .map(([word]) => word.charAt(0).toUpperCase() + word.slice(1));

  return {
    words,
    characters,
    sentences,
    paragraphs,
    readingMinutes,
    extractedKeywords: sorted,
  };
}
