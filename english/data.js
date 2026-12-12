// 주제 + 지문 데이터. 지문 추가: PASSAGES 배열에 객체를 더하면 됩니다.
// vocab[].f 는 본문에 실제로 나오는 표현(대소문자 무시)이며, 첫 등장 위치가 자동으로 강조됩니다.
const TOPICS = [
  { id: "history",    ko: "역사",     en: "History",         icon: "🏛️", color: "#b45309" },
  { id: "philosophy", ko: "철학",     en: "Philosophy",      icon: "🦉", color: "#6d28d9" },
  { id: "literature", ko: "문학",     en: "Literature",      icon: "📖", color: "#be185d" },
  { id: "biotech",    ko: "생명공학", en: "Biotechnology",   icon: "🧬", color: "#047857" },
  { id: "physics",    ko: "물리학",   en: "Physics",         icon: "⚛️", color: "#1d4ed8" },
  { id: "mechanical", ko: "기계공학", en: "Mechanical Eng.", icon: "⚙️", color: "#475569" },
  { id: "medicine",   ko: "의학",     en: "Medicine",        icon: "🩺", color: "#b91c1c" },
  { id: "science",    ko: "자연과학", en: "Natural Science", icon: "🌏", color: "#0e7490" }
];

const PASSAGES = [
/* ───────── 역사 ───────── */
{
  id: "h1", topic: "history", level: 2,
  title: "The Printing Press and the Spread of Ideas",
  summary: "구텐베르크의 활판 인쇄술이 책을 싸고 흔하게 만들어 지식의 전파 방식을 영구히 바꾸었다.",
  paras: [
    "Before the mid-fifteenth century, books in Europe were copied by hand, usually by monks working in monasteries. A single Bible could take a scribe more than a year to finish, so books were rare and extremely expensive. Around 1450, Johannes Gutenberg, a goldsmith from Mainz, combined movable metal type with a screw press adapted from wine-making. The result was a method of producing identical pages quickly and cheaply.",
    "Within fifty years, presses had appeared in hundreds of towns, and millions of books were in circulation. Literacy gradually spread, scientists could share findings accurately, and reformers such as Martin Luther distributed their arguments far beyond what a preacher's voice could reach. Historians still debate how revolutionary the press really was, but few deny that it permanently altered how knowledge travels."
  ],
  vocab: [
    { f: "scribe", pos: "n.", ko: "필경사, 글을 베껴 쓰는 사람" },
    { f: "movable", pos: "adj.", ko: "움직일 수 있는, 이동식의" },
    { f: "in circulation", pos: "phr.", ko: "유통되고 있는" },
    { f: "Literacy", pos: "n.", ko: "읽고 쓰는 능력, 문해력" },
    { f: "reformers", pos: "n.", ko: "개혁가들" }
  ],
  quiz: [
    { q: "What is the main idea of the passage?", o: ["Monks were poorly paid for copying books.", "Gutenberg's press made books cheap and changed how knowledge spreads.", "Martin Luther invented the printing press.", "Wine-making was the most important industry in Mainz."], a: 1, e: "수작업 필사 → 활판 인쇄로 책이 흔해지고 지식 전파 방식이 바뀌었다는 것이 핵심입니다." },
    { q: "The screw press Gutenberg used was originally designed for …", o: ["making paper", "minting coins", "making wine", "binding books"], a: 2, e: "1문단: a screw press adapted from wine-making." },
    { q: "According to the passage, historians …", o: ["agree the press had no effect", "still debate how revolutionary it was", "believe it was invented in 1550", "think books became more expensive"], a: 1, e: "마지막 문장: Historians still debate how revolutionary the press really was." }
  ]
},
{
  id: "h2", topic: "history", level: 2,
  title: "The Silk Road: More Than Silk",
  summary: "실크로드는 하나의 길이 아니라 교역로의 그물망이었고, 가장 오래 남은 화물은 종교·기술·질병 같은 비물질적인 것이었다.",
  paras: [
    "The Silk Road was not a single road but a web of trade routes linking China with the Mediterranean world for roughly 1,500 years. Caravans of camels carried silk, spices, and porcelain westward, and returned with glass, gold, and horses. Few merchants traveled the whole distance; goods passed through many hands, gaining value at each stop.",
    "Yet the most lasting cargo was not material. Buddhism traveled from India into China along these routes, papermaking techniques moved west, and diseases spread as easily as ideas. The great oasis cities, such as Samarkand, flourished as meeting points where languages, religions, and customs mingled. When sea routes became cheaper and safer, the overland network gradually declined."
  ],
  vocab: [
    { f: "caravans", pos: "n.", ko: "대상(隊商), 낙타 행렬" },
    { f: "porcelain", pos: "n.", ko: "도자기, 자기" },
    { f: "oasis", pos: "n.", ko: "오아시스" },
    { f: "flourished", pos: "v.", ko: "번성했다" },
    { f: "mingled", pos: "v.", ko: "뒤섞였다" },
    { f: "declined", pos: "v.", ko: "쇠퇴했다" }
  ],
  quiz: [
    { q: "Why does the author say the Silk Road was 'not a single road'?", o: ["It was destroyed by wars.", "It was a network of many routes.", "It only existed in legends.", "It was a sea route."], a: 1, e: "a web of trade routes = 여러 교역로로 이루어진 그물망." },
    { q: "What was the 'most lasting cargo'?", o: ["Silk and spices", "Gold and horses", "Ideas, religions, and technologies", "Camels"], a: 2, e: "Yet the most lasting cargo was not material → 불교, 제지술 등 비물질적인 것." },
    { q: "Why did the overland network decline?", o: ["Sea routes became cheaper and safer.", "Samarkand was abandoned.", "Silk lost its value.", "Buddhism disappeared."], a: 0, e: "마지막 문장에 명시되어 있습니다." }
  ]
},
/* ───────── 철학 ───────── */
{
  id: "p1", topic: "philosophy", level: 3,
  title: "Plato's Allegory of the Cave",
  summary: "동굴 속 죄수들은 벽의 그림자를 현실로 믿는다. 플라톤은 대부분의 사람이 겉모습을 진리로 착각한다고 말한다.",
  paras: [
    "In his work The Republic, Plato asks us to imagine prisoners who have been chained since childhood inside a cave, facing a blank wall. Behind them a fire burns, and objects carried past it cast shadows on the wall. Because the prisoners have never seen anything else, they believe the shadows are reality and even compete to predict which will appear next.",
    "Suppose one prisoner is freed and dragged into sunlight. At first he is blinded and confused, and he longs to return to the familiar shadows. Only gradually does he grasp that what he took for reality was merely an imitation. Plato uses the story to argue that most people mistake appearances for truth, and that philosophers, who have seen beyond the cave, have a duty to return and enlighten others, even though those still in the cave may resent them."
  ],
  vocab: [
    { f: "chained", pos: "adj.", ko: "사슬에 묶인" },
    { f: "cast", pos: "v.", ko: "(그림자를) 드리우다" },
    { f: "grasp", pos: "v.", ko: "이해하다, 파악하다" },
    { f: "enlighten", pos: "v.", ko: "깨우쳐 주다, 계몽하다" },
    { f: "resent", pos: "v.", ko: "분개하다, 못마땅해하다" }
  ],
  quiz: [
    { q: "What do the prisoners believe the shadows are?", o: ["Reflections of the sun", "Reality", "Dreams", "Messages from the gods"], a: 1, e: "they believe the shadows are reality." },
    { q: "How does the freed prisoner first react to sunlight?", o: ["He is delighted at once.", "He is blinded and confused.", "He refuses to leave the cave.", "He immediately understands everything."], a: 1, e: "At first he is blinded and confused." },
    { q: "According to Plato, philosophers should …", o: ["stay away from ordinary people", "return and enlighten others", "destroy the cave", "ignore appearances entirely"], a: 1, e: "have a duty to return and enlighten others." }
  ]
},
{
  id: "p2", topic: "philosophy", level: 3,
  title: "Stoicism: Control What You Can",
  summary: "스토아 철학은 통제 가능한 것과 불가능한 것을 구분하라고 가르치며, 이는 수동성이 아니라 평정심에 이르는 길이다.",
  paras: [
    "Stoicism, founded in Athens around 300 BCE, teaches that the key to a calm life is distinguishing what is within our control from what is not. Our opinions, choices, and actions are up to us; the weather, other people's judgments, and even our health are not. The Stoics argued that suffering arises when we cling to outcomes we cannot command.",
    "This is not a recipe for passivity. The Roman emperor Marcus Aurelius, who ruled an empire plagued by war and disease, wrote in his private notebook that we should act with full effort while accepting the result with equanimity. Modern cognitive therapy borrows heavily from this idea: by examining the judgments we attach to events, we can often reduce distress without changing the events themselves."
  ],
  vocab: [
    { f: "distinguishing", pos: "v.", ko: "구별하는 것" },
    { f: "cling to", pos: "phr.", ko: "~에 매달리다, 집착하다" },
    { f: "passivity", pos: "n.", ko: "수동성, 소극성" },
    { f: "plagued by", pos: "phr.", ko: "~에 시달리는" },
    { f: "equanimity", pos: "n.", ko: "평정심" }
  ],
  quiz: [
    { q: "According to the Stoics, which is within our control?", o: ["The weather", "Other people's opinions", "Our own choices and actions", "Our health"], a: 2, e: "Our opinions, choices, and actions are up to us." },
    { q: "The phrase 'not a recipe for passivity' means Stoicism …", o: ["tells us to give up", "does not mean doing nothing", "is a cooking method", "rejects all effort"], a: 1, e: "Stoics는 최선을 다하되 결과는 담담히 받아들이라고 합니다." },
    { q: "How is modern cognitive therapy related to Stoicism?", o: ["It rejects it completely.", "It borrows the idea of examining our judgments.", "It was founded by Marcus Aurelius.", "It focuses only on changing events."], a: 1, e: "Modern cognitive therapy borrows heavily from this idea." }
  ]
},
/* ───────── 문학 ───────── */
{
  id: "l1", topic: "literature", level: 2,
  title: "Why Do We Read Fiction?",
  summary: "허구의 이야기는 사회생활의 '비행 시뮬레이터'일 수 있다. 공감 능력 향상 효과는 논쟁 중이지만 타인의 마음을 들여다보게 해 준다.",
  paras: [
    "Why do people spend hours absorbed in stories about events that never happened? Psychologists have proposed that fiction works as a kind of flight simulator for social life. When we follow a character through a dilemma, we practice interpreting motives, anticipating reactions, and feeling emotions in a safe setting.",
    "Some studies suggest that readers of literary fiction score slightly higher on tests of empathy, though other researchers have struggled to reproduce the effect, and the question remains contested. What seems less controversial is that stories give us access to minds unlike our own. A novel can place us inside the life of a person of a different century, class, or culture, and leave us, if only briefly, seeing the world through their eyes."
  ],
  vocab: [
    { f: "absorbed in", pos: "phr.", ko: "~에 몰두한" },
    { f: "dilemma", pos: "n.", ko: "딜레마, 진퇴양난" },
    { f: "empathy", pos: "n.", ko: "공감 능력" },
    { f: "reproduce", pos: "v.", ko: "재현하다" },
    { f: "contested", pos: "adj.", ko: "논쟁의 여지가 있는" }
  ],
  quiz: [
    { q: "What does 'a flight simulator for social life' suggest?", o: ["Fiction teaches us how to fly.", "Fiction lets us practice social situations safely.", "Fiction is dangerous.", "Fiction is about airplanes."], a: 1, e: "비행 시뮬레이터처럼 안전하게 사회적 상황을 연습한다는 비유입니다." },
    { q: "What is said about the link between fiction and empathy?", o: ["It is proven beyond doubt.", "It has been completely disproved.", "It is still contested.", "It only applies to children."], a: 2, e: "the question remains contested." },
    { q: "Which is described as 'less controversial'?", o: ["Novels raise test scores.", "Stories give us access to other minds.", "Fiction is better than non-fiction.", "Everyone reads for the same reason."], a: 1, e: "stories give us access to minds unlike our own." }
  ]
},
{
  id: "l2", topic: "literature", level: 3,
  title: "The Unreliable Narrator",
  summary: "신뢰할 수 없는 화자는 독자가 이야기를 의심하게 만들어 긴장·모호성·아이러니를 만들고 능동적인 읽기를 유도한다.",
  paras: [
    "A narrator is the voice that tells a story, and most readers assume that voice can be trusted. An unreliable narrator breaks that assumption. Whether through deliberate deceit, limited understanding, or simple self-delusion, such a narrator gives an account that the reader gradually learns to doubt.",
    "Writers use this technique to create tension and ambiguity. In Agatha Christie's The Murder of Roger Ackroyd, the shocking conclusion forces readers to reconsider every earlier page. In other works, the narrator is a child who cannot grasp what he witnesses, or a person whose pride blinds them to their own faults. The gap between what the narrator says and what the reader suspects produces irony, and it invites us to read actively, hunting for clues instead of accepting the story at face value."
  ],
  vocab: [
    { f: "deceit", pos: "n.", ko: "기만, 속임수" },
    { f: "self-delusion", pos: "n.", ko: "자기기만" },
    { f: "ambiguity", pos: "n.", ko: "모호성" },
    { f: "irony", pos: "n.", ko: "아이러니, 반어" },
    { f: "at face value", pos: "phr.", ko: "표면 그대로, 액면 그대로" }
  ],
  quiz: [
    { q: "Which is NOT given as a reason a narrator may be unreliable?", o: ["Deliberate deceit", "Limited understanding", "Self-delusion", "A translation error"], a: 3, e: "본문은 의도적 기만, 제한된 이해, 자기기만을 듭니다." },
    { q: "What effect does an unreliable narrator have on readers?", o: ["It makes them stop reading.", "It invites them to read actively.", "It makes the plot simpler.", "It removes all tension."], a: 1, e: "it invites us to read actively." },
    { q: "'At face value' most nearly means …", o: ["without questioning", "after careful analysis", "in a loud voice", "at a high price"], a: 0, e: "at face value = 겉으로 보이는 그대로(의심 없이)." }
  ]
},
/* ───────── 생명공학 ───────── */
{
  id: "b1", topic: "biotech", level: 3,
  title: "CRISPR: Editing the Code of Life",
  summary: "세균의 방어 체계에서 유래한 CRISPR-Cas9은 원하는 DNA를 정확히 자를 수 있어 유전병 치료의 길을 열었지만 윤리적 쟁점도 낳는다.",
  paras: [
    "CRISPR-Cas9 is a gene-editing tool adapted from a defense system used by bacteria. In nature, bacteria store fragments of viral DNA and use them to recognize and cut up invading viruses. In 2012, Jennifer Doudna and Emmanuelle Charpentier showed that this machinery could be reprogrammed: by supplying a short guide RNA, researchers can direct the Cas9 enzyme to cut almost any chosen sequence of DNA.",
    "Once the DNA is cut, the cell's repair mechanisms can disable a gene or, with a supplied template, insert a corrected version. This has opened the door to therapies for inherited disorders such as sickle cell disease, for which a CRISPR-based treatment has been approved. Yet the technology also raises ethical questions, especially about editing embryos, where changes would be passed to future generations."
  ],
  vocab: [
    { f: "sequence", pos: "n.", ko: "(염기) 서열" },
    { f: "enzyme", pos: "n.", ko: "효소" },
    { f: "template", pos: "n.", ko: "주형, 견본" },
    { f: "inherited", pos: "adj.", ko: "유전되는, 물려받은" },
    { f: "embryos", pos: "n.", ko: "배아" }
  ],
  quiz: [
    { q: "Where does the CRISPR technology originally come from?", o: ["A computer program", "A bacterial defense system", "A viral weapon", "Plant roots"], a: 1, e: "adapted from a defense system used by bacteria." },
    { q: "What does the guide RNA do?", o: ["It repairs the DNA.", "It directs Cas9 to a chosen DNA sequence.", "It kills the virus.", "It stores the template."], a: 1, e: "by supplying a short guide RNA, researchers can direct the Cas9 enzyme…" },
    { q: "Why is editing embryos ethically controversial?", o: ["It is too cheap.", "Changes would be passed to future generations.", "Embryos cannot be cut.", "It has been banned by bacteria."], a: 1, e: "where changes would be passed to future generations." }
  ]
},
{
  id: "b2", topic: "biotech", level: 3,
  title: "How mRNA Vaccines Work",
  summary: "mRNA 백신은 바이러스 단백질의 설계도를 전달해 우리 세포가 항원을 만들게 한다. 핵심 돌파구는 RNA 변형과 지질 나노입자였다.",
  paras: [
    "Traditional vaccines train the immune system by showing it a weakened or inactivated pathogen. mRNA vaccines take a different approach. Messenger RNA is the molecule cells naturally use to carry instructions from DNA to the protein-making machinery. An mRNA vaccine delivers a short strand encoding a single viral protein; our own cells then manufacture that protein, and the immune system learns to recognize it.",
    "The idea dates back decades, but early attempts failed because synthetic mRNA triggered harsh inflammation and broke down quickly. Katalin Karikó and Drew Weissman found that modifying one of the RNA's building blocks allowed it to slip past the body's alarms, work for which they were awarded the 2023 Nobel Prize. Packaging the fragile molecule in tiny fat bubbles called lipid nanoparticles completed the solution, enabling the rapid development of COVID-19 vaccines."
  ],
  vocab: [
    { f: "pathogen", pos: "n.", ko: "병원체" },
    { f: "encoding", pos: "v.", ko: "(정보를) 암호화한, 부호화하는" },
    { f: "inflammation", pos: "n.", ko: "염증" },
    { f: "fragile", pos: "adj.", ko: "깨지기 쉬운, 불안정한" },
    { f: "lipid", pos: "n.", ko: "지질" }
  ],
  quiz: [
    { q: "What does an mRNA vaccine deliver into cells?", o: ["A weakened virus", "Instructions to make a viral protein", "Antibodies", "A bacterial toxin"], a: 1, e: "a short strand encoding a single viral protein → 세포가 그 단백질을 직접 만듭니다." },
    { q: "Why did early mRNA attempts fail?", o: ["The molecule was too expensive.", "It caused harsh inflammation and broke down quickly.", "Scientists could not read DNA.", "Nobody funded the research."], a: 1, e: "synthetic mRNA triggered harsh inflammation and broke down quickly." },
    { q: "What is the role of lipid nanoparticles?", o: ["They package and protect the fragile mRNA.", "They kill the virus.", "They replace the immune system.", "They make the vaccine taste better."], a: 0, e: "Packaging the fragile molecule in tiny fat bubbles…" }
  ]
},
/* ───────── 물리학 ───────── */
{
  id: "ph1", topic: "physics", level: 3,
  title: "Einstein in Your Pocket: Relativity and GPS",
  summary: "GPS 위성의 시계는 속도 때문에 느려지고 약한 중력 때문에 빨라진다. 상대성이론 보정이 없으면 하루 약 10 km의 위치 오차가 생긴다.",
  paras: [
    "Einstein's theory of relativity predicts that time does not pass at the same rate for everyone. Clocks on fast-moving objects tick more slowly, and clocks in weaker gravity tick faster. These effects are minuscule in daily life, but they matter for the satellites of the Global Positioning System. Satellites orbit about 20,000 kilometers above Earth at high speed. Motion slows their clocks by roughly seven microseconds per day, while weaker gravity speeds them up by about forty-five.",
    "The net result is that satellite clocks run ahead by around thirty-eight microseconds daily. This sounds trivial, but since radio signals travel at the speed of light, such an error would translate into position mistakes of roughly ten kilometers per day. Engineers therefore adjust the clocks in advance. Every time a phone shows your location, it quietly relies on Einstein being right."
  ],
  vocab: [
    { f: "minuscule", pos: "adj.", ko: "아주 작은, 극미한" },
    { f: "orbit", pos: "v.", ko: "궤도를 돌다" },
    { f: "net", pos: "adj.", ko: "최종적인, 순(純)~" },
    { f: "trivial", pos: "adj.", ko: "사소한" },
    { f: "relies on", pos: "phr.", ko: "~에 의존하다" }
  ],
  quiz: [
    { q: "Which statement is consistent with the passage?", o: ["Moving clocks tick faster.", "Clocks in weaker gravity tick faster.", "Gravity has no effect on time.", "Relativity is irrelevant to GPS."], a: 1, e: "clocks in weaker gravity tick faster." },
    { q: "Why does a tiny clock error matter for GPS?", o: ["Radio signals travel at the speed of light, so small timing errors become large distance errors.", "Satellites would fall to Earth.", "Phones would overheat.", "Signals would turn into sound."], a: 0, e: "빛의 속도로 신호가 오가므로 마이크로초 오차가 수 km 위치 오차가 됩니다." },
    { q: "What do engineers do about the effect?", o: ["Ignore it", "Adjust the satellite clocks in advance", "Move satellites closer", "Replace GPS with maps"], a: 1, e: "Engineers therefore adjust the clocks in advance." }
  ]
},
{
  id: "ph2", topic: "physics", level: 2,
  title: "Why Is the Sky Blue?",
  summary: "레일리 산란 때문에 파장이 짧은 푸른빛이 더 많이 흩어진다. 노을이 붉은 것은 푸른빛이 긴 대기 경로에서 흩어져 사라지기 때문이다.",
  paras: [
    "Sunlight looks white, but it is a mixture of all the colors of the rainbow. As it enters the atmosphere, it collides with gas molecules, which scatter the light in different directions. The amount of scattering depends strongly on wavelength: shorter wavelengths, such as blue, scatter far more than longer ones, such as red. This is known as Rayleigh scattering.",
    "So why isn't the sky violet, since violet has an even shorter wavelength? Part of the answer is that the Sun emits less violet than blue, and part is that the upper atmosphere absorbs some of it. Our eyes are also less sensitive to violet. At sunset, light must travel through much more air to reach us; most blue is scattered away along the path, leaving the reds and oranges that color the horizon."
  ],
  vocab: [
    { f: "scatter", pos: "v.", ko: "흩뜨리다, 산란시키다" },
    { f: "wavelength", pos: "n.", ko: "파장" },
    { f: "emits", pos: "v.", ko: "방출하다" },
    { f: "absorbs", pos: "v.", ko: "흡수하다" },
    { f: "sensitive", pos: "adj.", ko: "민감한" }
  ],
  quiz: [
    { q: "Which color is scattered the most among those mentioned in the first paragraph?", o: ["Red", "Blue", "Orange", "Green"], a: 1, e: "첫 문단: blue가 red보다 훨씬 더 산란됩니다 (violet은 2문단에서 별도로 설명)." },
    { q: "Which is NOT a reason the sky isn't violet?", o: ["The Sun emits less violet than blue.", "The upper atmosphere absorbs some violet.", "Our eyes are less sensitive to violet.", "Violet has a longer wavelength than blue."], a: 3, e: "보라색은 파장이 더 짧습니다. 보기 중 틀린 진술이 정답입니다." },
    { q: "Why are sunsets red and orange?", o: ["The Sun becomes hotter.", "Most blue light is scattered away on the long path through air.", "The atmosphere disappears.", "Clouds produce red light."], a: 1, e: "most blue is scattered away along the path." }
  ]
},
/* ───────── 기계공학 ───────── */
{
  id: "m1", topic: "mechanical", level: 3,
  title: "How a Jet Engine Works",
  summary: "터보팬 엔진은 공기를 압축·연소·팽창시켜 뒤로 내뿜고, 작용·반작용으로 추력을 얻는다. 터빈 블레이드 냉각은 공학적 묘기다.",
  paras: [
    "A jet engine works by pushing a large mass of air backward at high speed, and Newton's third law ensures the aircraft is pushed forward. In a typical turbofan, a large fan at the front draws in air. Most of it bypasses the core and generates thrust directly; the rest enters the core, where a compressor squeezes it to many times atmospheric pressure.",
    "In the combustion chamber, fuel is sprayed into the compressed air and ignited, producing a stream of hot, expanding gas. This gas spins a turbine, which in turn drives the compressor and the fan through a shaft, before exiting through the nozzle. Because the turbine blades sit in gas hotter than their own melting point, engineers cool them with air channeled through tiny internal passages, a feat of materials science as much as of mechanics."
  ],
  vocab: [
    { f: "thrust", pos: "n.", ko: "추력" },
    { f: "compressor", pos: "n.", ko: "압축기" },
    { f: "ignited", pos: "v.", ko: "점화되다" },
    { f: "turbine", pos: "n.", ko: "터빈" },
    { f: "nozzle", pos: "n.", ko: "노즐, 분사구" }
  ],
  quiz: [
    { q: "Which law explains how an engine pushes a plane forward?", o: ["Newton's first law", "Newton's second law", "Newton's third law", "Ohm's law"], a: 2, e: "Newton's third law (작용-반작용)." },
    { q: "What drives the compressor and fan?", o: ["A battery", "The turbine, through a shaft", "The pilot", "The nozzle"], a: 1, e: "This gas spins a turbine, which in turn drives the compressor and the fan through a shaft." },
    { q: "Why are turbine blades cooled with internal air passages?", o: ["The gas is hotter than the metal's melting point.", "They are made of ice.", "To make the engine quieter.", "To save fuel."], a: 0, e: "gas hotter than their own melting point." }
  ]
},
{
  id: "m2", topic: "mechanical", level: 2,
  title: "Regenerative Braking in Electric Cars",
  summary: "전기차는 감속 시 모터를 발전기로 사용해 운동에너지를 전기로 회수한다. 도심 주행에서 효과가 크지만 완전히 회수할 수는 없다.",
  paras: [
    "In a conventional car, braking converts the vehicle's kinetic energy into heat through friction between pads and discs. That energy is simply wasted. Electric and hybrid vehicles can recover part of it through regenerative braking. When the driver lifts off the accelerator or presses the brake, the electric motor operates in reverse, acting as a generator: the wheels turn the motor, which produces electricity to recharge the battery.",
    "Regeneration is most useful in stop-and-go city traffic, where a car repeatedly accelerates and slows, and it can extend driving range noticeably. It also reduces wear on the mechanical brakes. However, it cannot recover everything: some energy is lost as heat in the motor and battery, and at very low speeds the effect is too weak to bring the car to a complete stop, so friction brakes remain essential."
  ],
  vocab: [
    { f: "kinetic", pos: "adj.", ko: "운동의" },
    { f: "friction", pos: "n.", ko: "마찰" },
    { f: "generator", pos: "n.", ko: "발전기" },
    { f: "extend", pos: "v.", ko: "늘리다, 연장하다" },
    { f: "essential", pos: "adj.", ko: "필수적인" }
  ],
  quiz: [
    { q: "In regenerative braking, the electric motor …", o: ["stops working", "acts as a generator", "becomes a friction brake", "heats the battery"], a: 1, e: "the electric motor operates in reverse, acting as a generator." },
    { q: "Where is regenerative braking most useful?", o: ["On long, empty highways", "In stop-and-go city traffic", "On frozen lakes", "When parked"], a: 1, e: "most useful in stop-and-go city traffic." },
    { q: "Why are friction brakes still needed?", o: ["Regeneration is too weak at very low speeds to stop the car.", "Electric motors cannot move.", "Batteries explode otherwise.", "They are cheaper to use."], a: 0, e: "at very low speeds the effect is too weak to bring the car to a complete stop." }
  ]
},
/* ───────── 의학 ───────── */
{
  id: "md1", topic: "medicine", level: 3,
  title: "The Rise of Antibiotic Resistance",
  summary: "항생제 사용은 자연선택을 통해 내성균의 확산을 가속한다. 부적절한 처방과 신약 개발 부족이 위협을 키운다.",
  paras: [
    "Antibiotics transformed medicine in the twentieth century, turning once-deadly infections into treatable ones. But bacteria evolve quickly. In any large population, a few individuals carry random mutations that let them survive a drug. When the antibiotic kills their competitors, the resistant survivors multiply and take over, a textbook case of natural selection.",
    "Every use of an antibiotic, appropriate or not, speeds this process. Prescribing them for viral illnesses such as colds, which they cannot cure, and stopping a course early both help resistant strains to spread. Meanwhile, few new antibiotics are being developed, because they are less profitable than drugs taken for life. The World Health Organization calls resistance one of the greatest threats to global health, and warns that routine surgery and cancer treatment could become far riskier without effective antibiotics."
  ],
  vocab: [
    { f: "mutations", pos: "n.", ko: "돌연변이" },
    { f: "resistant", pos: "adj.", ko: "내성이 있는, 저항력 있는" },
    { f: "strains", pos: "n.", ko: "(세균의) 균주" },
    { f: "Prescribing", pos: "v.", ko: "처방하는 것" },
    { f: "profitable", pos: "adj.", ko: "수익성 있는" }
  ],
  quiz: [
    { q: "How does resistance develop, according to the passage?", o: ["Bacteria choose to become strong.", "Random mutations let some bacteria survive, and they multiply.", "Antibiotics change the patient's DNA.", "Viruses turn into bacteria."], a: 1, e: "돌연변이를 가진 소수가 살아남아 번식 = 자연선택." },
    { q: "Which behavior helps resistant strains spread?", o: ["Finishing the prescribed course", "Using antibiotics for colds", "Washing hands", "Vaccination"], a: 1, e: "Prescribing them for viral illnesses such as colds." },
    { q: "Why are few new antibiotics being developed?", o: ["They are less profitable than lifelong drugs.", "Bacteria have disappeared.", "They are illegal.", "Scientists lack interest in medicine."], a: 0, e: "less profitable than drugs taken for life." }
  ]
},
{
  id: "md2", topic: "medicine", level: 2,
  title: "The Placebo Effect",
  summary: "위약도 실제 증상을 완화할 수 있으며 뇌의 엔도르핀 분비와 관련된다. 그래서 신약 시험은 이중맹검 설계를 쓰지만 위약이 종양을 줄이지는 못한다.",
  paras: [
    "A placebo is a treatment with no active ingredient, such as a sugar pill. Remarkably, patients who receive one often report real improvement, especially in pain, nausea, and fatigue. This placebo effect is not simply imagination: brain imaging shows that expecting relief can trigger the release of natural painkillers called endorphins.",
    "The effect is why reliable trials compare a new drug against a placebo, ideally in a double-blind design in which neither patients nor doctors know who received which. Without such controls, a drug might appear effective merely because patients expected it to work or because their symptoms improved naturally over time. Interestingly, the ritual of care also matters: a warm, attentive doctor can strengthen the response. The placebo effect has limits, however; it eases symptoms but does not shrink tumors or cure infections."
  ],
  vocab: [
    { f: "ingredient", pos: "n.", ko: "성분, 재료" },
    { f: "nausea", pos: "n.", ko: "메스꺼움" },
    { f: "trigger", pos: "v.", ko: "유발하다" },
    { f: "double-blind", pos: "adj.", ko: "이중맹검의" },
    { f: "symptoms", pos: "n.", ko: "증상" }
  ],
  quiz: [
    { q: "What does brain imaging show about the placebo effect?", o: ["It is purely imaginary.", "Expectation can trigger the release of endorphins.", "It only works on doctors.", "It damages the brain."], a: 1, e: "expecting relief can trigger the release of … endorphins." },
    { q: "In a double-blind trial …", o: ["only patients know who gets the drug", "only doctors know who gets the drug", "neither patients nor doctors know who gets the drug", "everyone gets the same pill"], a: 2, e: "neither patients nor doctors know who received which." },
    { q: "Which can a placebo NOT do?", o: ["Ease pain", "Reduce nausea", "Shrink tumors", "Reduce fatigue"], a: 2, e: "it eases symptoms but does not shrink tumors or cure infections." }
  ]
},
/* ───────── 자연과학 ───────── */
{
  id: "s1", topic: "science", level: 3,
  title: "The Carbon Cycle and a Warming Planet",
  summary: "탄소는 대기·바다·생물 사이를 순환한다. 인간은 수억 년간 저장된 탄소를 수백 년 만에 방출해 온실효과를 강화하고 있다.",
  paras: [
    "Carbon is the backbone of all living things, and it constantly moves between the atmosphere, oceans, soil, and organisms in what is called the carbon cycle. Plants draw carbon dioxide from the air and, using sunlight, convert it into sugars through photosynthesis. Animals eat plants, and both plants and animals release carbon dioxide back through respiration and decay.",
    "Over millions of years, some organic matter was buried before it could decay, and slowly transformed into coal, oil, and natural gas. By burning these fossil fuels, humans are releasing in a few centuries carbon that took hundreds of millions of years to store. The oceans and forests absorb roughly half of our emissions, but they cannot keep pace. As a result, atmospheric carbon dioxide has risen by about fifty percent since the Industrial Revolution, strengthening the greenhouse effect that warms the planet."
  ],
  vocab: [
    { f: "respiration", pos: "n.", ko: "호흡" },
    { f: "decay", pos: "n.", ko: "부패, 분해" },
    { f: "fossil fuels", pos: "n.", ko: "화석 연료" },
    { f: "emissions", pos: "n.", ko: "배출(량)" },
    { f: "keep pace", pos: "phr.", ko: "보조를 맞추다" }
  ],
  quiz: [
    { q: "How do plants take part in the carbon cycle?", o: ["They release oxygen only.", "They convert CO₂ into sugars using sunlight.", "They produce coal instantly.", "They absorb oil."], a: 1, e: "Plants draw carbon dioxide … convert it into sugars through photosynthesis." },
    { q: "What is the main problem with burning fossil fuels?", o: ["It releases in centuries what took millions of years to store.", "It cools the planet.", "It removes oceans.", "It destroys sunlight."], a: 0, e: "releasing in a few centuries carbon that took hundreds of millions of years to store." },
    { q: "'They cannot keep pace' means oceans and forests …", o: ["cannot absorb all our emissions", "are too slow to grow", "have stopped absorbing carbon", "run faster than humans"], a: 0, e: "keep pace = 속도를 따라가다. 배출 속도를 감당하지 못한다는 뜻." }
  ]
},
{
  id: "s2", topic: "science", level: 3,
  title: "Plate Tectonics: A Restless Earth",
  summary: "지구의 껍질은 맨틀 위를 천천히 움직이는 판들로 나뉘어 있다. 베게너의 대륙이동설은 1950~60년대 해저 확장 증거로 인정받았다.",
  paras: [
    "Earth's outer shell is not a single piece but is broken into about a dozen large plates that drift slowly atop the hotter, softer mantle beneath. They move at roughly the speed at which fingernails grow, a few centimeters per year. Where plates collide, one may dive beneath the other, or both may crumple upward to form mountains; the Himalayas are rising because India is still pressing into Asia.",
    "The idea of drifting continents was first proposed by Alfred Wegener in 1912, but he could not explain what force moved them, and most geologists rejected it. Evidence accumulated in the 1950s and 1960s: the seafloor was found to be spreading from mid-ocean ridges, and its magnetic patterns recorded the process. Plate tectonics now explains earthquakes, volcanoes, and the shape of the continents in a single coherent framework."
  ],
  vocab: [
    { f: "mantle", pos: "n.", ko: "(지구의) 맨틀" },
    { f: "crumple", pos: "v.", ko: "구겨지다, 찌그러지다" },
    { f: "geologists", pos: "n.", ko: "지질학자들" },
    { f: "accumulated", pos: "v.", ko: "쌓였다, 축적되었다" },
    { f: "coherent", pos: "adj.", ko: "일관된, 조리 있는" }
  ],
  quiz: [
    { q: "How fast do the plates move?", o: ["A few meters per day", "About as fast as fingernails grow", "As fast as cars", "They do not move"], a: 1, e: "roughly the speed at which fingernails grow." },
    { q: "Why did most geologists reject Wegener's idea at first?", o: ["He was too young.", "He could not explain what force moved the continents.", "He denied the existence of mountains.", "He lived in the wrong century."], a: 1, e: "he could not explain what force moved them." },
    { q: "What evidence supported the theory in the 1950s–60s?", o: ["Seafloor spreading and magnetic patterns", "Ancient maps", "Satellite photos of cities", "Weather reports"], a: 0, e: "the seafloor was found to be spreading … its magnetic patterns recorded the process." }
  ]
}
];
