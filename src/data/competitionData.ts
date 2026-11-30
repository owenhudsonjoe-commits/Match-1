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
    | 'grandfinal';
  label: string;
  bracketSubtitle: string;
  user: string;
  opponent: string;
  opponentArticleTitle: string;
  userScore: number;
  opponentScore: number;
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
export const GRAND_FINAL_USER_SCORE = 99;
export const GRAND_FINAL_OPPONENT_SCORE = 97;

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

export const GRAND_FINAL_CONFIG: MatchConfig = {
  id: 'grandfinal',
  label: 'Grand Final 2026',
  bracketSubtitle: '1-Round Championship Finale · 2026 Title',
  user: COMPETITOR_USER,
  opponent: GRAND_FINAL_OPPONENT,
  opponentArticleTitle: 'Civic Legibility and the Architecture of Public Trust',
  userScore: GRAND_FINAL_USER_SCORE,
  opponentScore: GRAND_FINAL_OPPONENT_SCORE,
  outcomeType: 'win',
  sampleTitle: '2026 Grand Final: Precision Craft and the Voice of Enduring Truth',
  sampleBody: `At the pinnacle of the 2026 Google Article Writing Competition, championship journalism proves that intellectual rigor and human warmth belong together. In an era overflowing with fleeting commentary, readers seek prose anchored in verified reasoning, disciplined structure, and unmistakable clarity.

Commanding wording gives every paragraph natural momentum. Active verbs, balanced sentence cadence, and seamless transitions guide the audience smoothly from foundational evidence toward deeper civic understanding—without a single wasted phrase.

Equally decisive in the Grand Final is extraordinary lexical precision. Impressive keywords—such as epistemic integrity, luminous clarity, civic synthesis, semantic precision, and enduring accountability—anchor central claims in memorable language while keeping every line effortless to read.

With a championship 99% performance against fierce 97% opposition, this Grand Final article defines the gold standard of 2026 editorial craft—securing the title with timeless clarity and authority.`,
  criteria: [
    {
      id: 'wording',
      title: 'Good Wording & Diction',
      score: 99,
      maxScore: 100,
      label: 'Championship Phrasing',
      summary:
        'Luminous editorial prose with commanding active verbs, exact word choice, and effortless transitions from lead to conclusion.',
      highlights: [
        'Publication-grade phrasing across every paragraph',
        'Zero filler clauses; crisp, memorable sentence cadence',
        'Seamless transitions uniting evidence and thesis',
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
        'High-impact domain vocabulary is woven organically into key arguments, achieving extraordinary semantic depth and recall.',
      highlights: [
        'Distinctive analytical terminology anchored in clear context',
        'Rich lexical diversity across every body section',
        'Memorable phrasing setting the 2026 championship benchmark',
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
        'Masterful three-act essay architecture linking an arresting opening hook, tightly reasoned middle paragraphs, and a decisive final synthesis.',
      highlights: [
        'Immediate thesis clarity established in the opening lines',
        'Balanced, disciplined paragraph pacing and flow',
        'Resonant closing takeaway worthy of the 2026 Grand Final',
      ],
      accentColor: '#FBBC05',
    },
    {
      id: 'engagement',
      title: 'Reader Clarity & Impact',
      score: 99,
      maxScore: 100,
      label: '2026 Champion Standard',
      summary:
        'Captivates both general audiences and competition judges with crystal-clear reasoning, emotional resonance, and championship poise.',
      highlights: [
        'Sustained intellectual momentum from opening line to finish',
        'Highest Grand Final clarity rating at 99% overall',
        'Secures the 2026 Google Article Competition Championship',
      ],
      accentColor: '#EA4335',
    },
  ],
  curatedKeywords: [
    'Epistemic integrity',
    'Luminous clarity',
    'Civic synthesis',
    'Semantic precision',
    'Enduring accountability',
    '2026 Championship craft',
  ],
};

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
    match: 'Grand Final 2026',
    articleTitle: 'Grand Final 2026 Championship Submission',
    score: `${GRAND_FINAL_USER_SCORE}%`,
    status: '2026 Champion · Pakistani Title Winner',
    isGrandFinalUser: true,
  },
  {
    rank: 2,
    competitor: MATCH_5_OPPONENT,
    match: 'Match 5',
    articleTitle: MATCH_5_CONFIG.opponentArticleTitle,
    score: `${MATCH_5_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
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
    competitor: GRAND_FINAL_OPPONENT,
    match: 'Grand Final 2026',
    articleTitle: GRAND_FINAL_CONFIG.opponentArticleTitle,
    score: `${GRAND_FINAL_OPPONENT_SCORE}%`,
    status: 'Runner-Up · Grand Final 2026',
    isGrandFinalOpponent: true,
  },
  {
    rank: 5,
    competitor: COMPETITOR_USER,
    match: 'Match 5',
    articleTitle: MATCH_5_CONFIG.sampleTitle,
    score: `${MATCH_5_USER_SCORE}%`,
    status: 'Winner · Match 5',
    isMatch5User: true,
  },
  {
    rank: 6,
    competitor: COMPETITOR_USER,
    match: 'Match 3',
    articleTitle: MATCH_3_CONFIG.sampleTitle,
    score: `${MATCH_3_USER_SCORE}%`,
    status: 'Winner · Match 3',
    isMatch3User: true,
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
    competitor: MATCH_3_OPPONENT,
    match: 'Match 3',
    articleTitle: MATCH_3_CONFIG.opponentArticleTitle,
    score: `${MATCH_3_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
  },
  {
    rank: 9,
    competitor: COMPETITOR_USER,
    match: 'Match 6 (QF)',
    articleTitle: MATCH_6_CONFIG.sampleTitle,
    score: `${MATCH_6_USER_SCORE}%`,
    status: 'Winner · Match 6',
    isMatch6User: true,
  },
  {
    rank: 10,
    competitor: MATCH_8_OPPONENT_2,
    match: 'Round of Favour',
    articleTitle: ROUND_OF_FAVOUR_CONFIG.secondOpponent?.articleTitle || '',
    score: `${MATCH_8_OPPONENT_2_SCORE}%`,
    status: '3rd · Triple Threat',
    isMatch8Opponent2: true,
  },
  {
    rank: 11,
    competitor: COMPETITOR_USER,
    match: 'Match 4',
    articleTitle: MATCH_4_CONFIG.sampleTitle,
    score: `${MATCH_4_USER_SCORE}%`,
    status: 'Winner · Match 4',
    isMatch4User: true,
  },
  {
    rank: 12,
    competitor: COMPETITOR_USER,
    match: 'Match 7 (SF)',
    articleTitle: MATCH_7_CONFIG.sampleTitle,
    score: `${MATCH_7_USER_SCORE}%`,
    status: 'Winner · Match 7',
    isMatch7User: true,
  },
  {
    rank: 13,
    competitor: COMPETITOR_USER,
    match: 'Match 1',
    articleTitle: MATCH_1_CONFIG.sampleTitle,
    score: `${MATCH_1_USER_SCORE}%`,
    status: 'Winner · Match 1',
    isMatch1User: true,
  },
  {
    rank: 14,
    competitor: COMPETITOR_USER,
    match: 'Match 2',
    articleTitle: MATCH_2_CONFIG.sampleTitle,
    score: `${MATCH_2_USER_SCORE}%`,
    status: 'Winner · Match 2',
    isMatch2User: true,
  },
  {
    rank: 15,
    competitor: MATCH_6_OPPONENT,
    match: 'Match 6 (QF)',
    articleTitle: MATCH_6_CONFIG.opponentArticleTitle,
    score: `${MATCH_6_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
    isMatch6Opponent: true,
  },
  {
    rank: 16,
    competitor: MATCH_7_OPPONENT,
    match: 'Match 7 (SF)',
    articleTitle: MATCH_7_CONFIG.opponentArticleTitle,
    score: `${MATCH_7_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
    isMatch7Opponent: true,
  },
  {
    rank: 17,
    competitor: MATCH_2_OPPONENT,
    match: 'Match 2',
    articleTitle: MATCH_2_CONFIG.opponentArticleTitle,
    score: `${MATCH_2_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
  },
  {
    rank: 18,
    competitor: MATCH_4_OPPONENT,
    match: 'Match 4',
    articleTitle: MATCH_4_CONFIG.opponentArticleTitle,
    score: `${MATCH_4_OPPONENT_SCORE}%`,
    status: 'Completed Entry',
  },
  {
    rank: 19,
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
