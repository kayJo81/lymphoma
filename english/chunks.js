// 직독직해 데이터. 문장 하나 = "영어 덩어리 / 영어 덩어리 | 한국어 / 한국어" (덩어리 수가 같아야 함)
const CHUNKS = {
h1: [
"Before the mid-fifteenth century, / books in Europe / were copied by hand, / usually by monks / working in monasteries. | 15세기 중반 이전에는 / 유럽의 책들은 / 손으로 필사되었다 / 대개 수도사들에 의해 / 수도원에서 일하는",
"A single Bible / could take a scribe / more than a year / to finish, / so books were rare / and extremely expensive. | 성경 한 권은 / 필경사에게 걸릴 수 있었다 / 1년 넘게 / 완성하는 데 / 그래서 책은 드물었고 / 극도로 비쌌다",
"Around 1450, / Johannes Gutenberg, / a goldsmith from Mainz, / combined movable metal type / with a screw press / adapted from wine-making. | 1450년경 / 요하네스 구텐베르크는 / 마인츠 출신의 금세공인인 / 이동식 금속 활자를 결합했다 / 나사식 압착기와 / 포도주 제조에서 응용된",
"The result was a method / of producing identical pages / quickly and cheaply. | 그 결과는 하나의 방법이었다 / 똑같은 페이지를 만드는 / 빠르고 싸게",
"Within fifty years, / presses had appeared / in hundreds of towns, / and millions of books / were in circulation. | 50년 안에 / 인쇄기가 등장했고 / 수백 개 도시에 / 수백만 권의 책이 / 유통되고 있었다",
"Literacy gradually spread, / scientists could share findings accurately, / and reformers such as Martin Luther / distributed their arguments / far beyond / what a preacher's voice could reach. | 문해력이 점차 퍼졌고 / 과학자들은 연구 결과를 정확히 공유할 수 있었으며 / 마르틴 루터 같은 개혁가들은 / 자신의 주장을 배포했다 / 훨씬 넘어서 / 설교자의 목소리가 닿는 범위를",
"Historians still debate / how revolutionary the press really was, / but few deny / that it permanently altered / how knowledge travels. | 역사가들은 여전히 논쟁하지만 / 인쇄기가 실제로 얼마나 혁명적이었는지 / 부정하는 사람은 거의 없다 / 그것이 영구히 바꿔 놓았다는 것을 / 지식이 전해지는 방식을"
],
h2: [
"The Silk Road was not a single road / but a web of trade routes / linking China with the Mediterranean world / for roughly 1,500 years. | 실크로드는 하나의 길이 아니라 / 교역로의 그물망이었다 / 중국과 지중해 세계를 잇는 / 약 1,500년 동안",
"Caravans of camels / carried silk, spices, and porcelain / westward, / and returned with / glass, gold, and horses. | 낙타 대상들은 / 비단, 향신료, 도자기를 날랐고 / 서쪽으로 / 돌아올 때는 가져왔다 / 유리, 금, 말을",
"Few merchants / traveled the whole distance; / goods passed through many hands, / gaining value / at each stop. | 상인은 거의 없었다 / 전 구간을 다닌 / 물건은 여러 손을 거쳤고 / 가치가 올라갔다 / 정차지마다",
"Yet the most lasting cargo / was not material. | 하지만 가장 오래 남은 화물은 / 물질적인 것이 아니었다",
"Buddhism traveled / from India into China / along these routes, / papermaking techniques moved west, / and diseases spread / as easily as ideas. | 불교는 이동했고 / 인도에서 중국으로 / 이 길을 따라 / 제지 기술은 서쪽으로 건너갔으며 / 질병은 퍼졌다 / 사상만큼 쉽게",
"The great oasis cities, / such as Samarkand, / flourished / as meeting points / where languages, religions, and customs mingled. | 큰 오아시스 도시들은 / 사마르칸트 같은 / 번성했다 / 만남의 장소로서 / 언어, 종교, 관습이 뒤섞이는",
"When sea routes became cheaper and safer, / the overland network / gradually declined. | 해로가 더 싸고 안전해지자 / 육상 교역망은 / 점차 쇠퇴했다"
],
p1: [
"In his work The Republic, / Plato asks us to imagine / prisoners / who have been chained since childhood / inside a cave, / facing a blank wall. | 저서 『국가』에서 / 플라톤은 우리에게 상상해 보라고 한다 / 죄수들을 / 어린 시절부터 묶여 있던 / 동굴 안에서 / 빈 벽을 마주한 채",
"Behind them / a fire burns, / and objects carried past it / cast shadows / on the wall. | 그들 뒤에는 / 불이 타고 있고 / 그 앞을 지나 옮겨지는 물건들이 / 그림자를 드리운다 / 벽에",
"Because the prisoners have never seen anything else, / they believe / the shadows are reality / and even compete / to predict / which will appear next. | 죄수들은 다른 것을 본 적이 없기 때문에 / 그들은 믿는다 / 그림자가 현실이라고 / 심지어 경쟁까지 한다 / 예측하려고 / 다음에 무엇이 나타날지",
"Suppose one prisoner is freed / and dragged into sunlight. | 한 죄수가 풀려난다고 가정해 보자 / 그리고 햇빛 속으로 끌려 나간다고",
"At first / he is blinded and confused, / and he longs to return / to the familiar shadows. | 처음에는 / 그는 눈이 부시고 혼란스러워하며 / 돌아가기를 갈망한다 / 익숙한 그림자로",
"Only gradually / does he grasp / that what he took for reality / was merely an imitation. | 서서히 비로소 / 그는 이해한다 / 자신이 현실로 여겼던 것이 / 단지 모방에 불과했음을",
"Plato uses the story / to argue / that most people mistake appearances for truth, / and that philosophers, / who have seen beyond the cave, / have a duty / to return and enlighten others, / even though those still in the cave / may resent them. | 플라톤은 이 이야기를 사용한다 / 주장하기 위해 / 대부분의 사람이 겉모습을 진리로 착각한다고 / 그리고 철학자들은 / 동굴 너머를 본 / 의무가 있다고 / 돌아가 다른 이들을 깨우칠 / 비록 아직 동굴 안에 있는 사람들이 / 그들을 못마땅해할지라도"
],
p2: [
"Stoicism, / founded in Athens around 300 BCE, / teaches that / the key to a calm life / is distinguishing / what is within our control / from what is not. | 스토아 철학은 / 기원전 300년경 아테네에서 창시된 / 가르친다 / 평온한 삶의 열쇠는 / 구별하는 것이라고 / 우리의 통제 안에 있는 것을 / 그렇지 않은 것과",
"Our opinions, choices, and actions / are up to us; / the weather, other people's judgments, / and even our health / are not. | 우리의 의견, 선택, 행동은 / 우리에게 달려 있다 / 날씨와 타인의 평가는 / 심지어 우리의 건강조차 / 그렇지 않다",
"The Stoics argued / that suffering arises / when we cling to outcomes / we cannot command. | 스토아학파는 주장했다 / 고통은 생긴다고 / 우리가 결과에 집착할 때 / 우리가 지배할 수 없는",
"This is not / a recipe for passivity. | 이것은 아니다 / 수동성의 처방이",
"The Roman emperor Marcus Aurelius, / who ruled an empire / plagued by war and disease, / wrote in his private notebook / that we should act with full effort / while accepting the result / with equanimity. | 로마 황제 마르쿠스 아우렐리우스는 / 제국을 통치했는데 / 전쟁과 질병에 시달리던 / 개인 노트에 썼다 / 우리는 온 힘을 다해 행동해야 한다고 / 결과를 받아들이면서 / 평정심으로",
"Modern cognitive therapy / borrows heavily / from this idea: / by examining the judgments / we attach to events, / we can often reduce distress / without changing the events themselves. | 현대 인지 치료는 / 많이 빌려 온다 / 이 생각에서 / 판단을 살펴봄으로써 / 우리가 사건에 붙이는 / 괴로움을 자주 줄일 수 있다 / 사건 자체를 바꾸지 않고도"
],
l1: [
"Why do people spend hours / absorbed in stories / about events / that never happened? | 사람들은 왜 몇 시간을 보낼까 / 이야기에 몰두하며 / 사건에 관한 / 결코 일어난 적 없는",
"Psychologists have proposed / that fiction works / as a kind of flight simulator / for social life. | 심리학자들은 제안해 왔다 / 소설이 작동한다고 / 일종의 비행 시뮬레이터로 / 사회생활을 위한",
"When we follow a character / through a dilemma, / we practice / interpreting motives, / anticipating reactions, / and feeling emotions / in a safe setting. | 인물을 따라갈 때 / 딜레마를 통과하는 / 우리는 연습한다 / 동기를 해석하고 / 반응을 예상하고 / 감정을 느끼는 것을 / 안전한 환경에서",
"Some studies suggest / that readers of literary fiction / score slightly higher / on tests of empathy, / though other researchers / have struggled to reproduce the effect, / and the question remains contested. | 일부 연구는 시사한다 / 문학 소설 독자가 / 약간 더 높은 점수를 받는다고 / 공감 능력 검사에서 / 하지만 다른 연구자들은 / 그 효과를 재현하려 애써 왔고 / 이 문제는 여전히 논쟁 중이다",
"What seems less controversial / is that stories give us access / to minds / unlike our own. | 덜 논란이 되어 보이는 것은 / 이야기가 우리에게 접근권을 준다는 점이다 / 마음들에 대한 / 우리와 다른",
"A novel can place us / inside the life of a person / of a different century, class, or culture, / and leave us, / if only briefly, / seeing the world / through their eyes. | 소설은 우리를 놓을 수 있다 / 한 사람의 삶 속에 / 다른 시대, 계층, 문화의 / 그리고 우리를 남겨 둘 수 있다 / 잠시일지라도 / 세상을 보는 상태로 / 그들의 눈으로"
],
l2: [
"A narrator is the voice / that tells a story, / and most readers assume / that voice can be trusted. | 화자는 목소리이다 / 이야기를 들려주는 / 그리고 대부분의 독자는 가정한다 / 그 목소리를 믿을 수 있다고",
"An unreliable narrator / breaks that assumption. | 신뢰할 수 없는 화자는 / 그 가정을 깨뜨린다",
"Whether through deliberate deceit, / limited understanding, / or simple self-delusion, / such a narrator gives an account / that the reader / gradually learns to doubt. | 의도적인 기만이든 / 제한된 이해든 / 단순한 자기기만이든 / 그런 화자는 이야기를 들려준다 / 독자가 / 점차 의심하게 되는",
"Writers use this technique / to create tension and ambiguity. | 작가들은 이 기법을 쓴다 / 긴장과 모호함을 만들기 위해",
"In Agatha Christie's The Murder of Roger Ackroyd, / the shocking conclusion / forces readers / to reconsider / every earlier page. | 애거사 크리스티의 『로저 애크로이드 살인 사건』에서 / 충격적인 결말은 / 독자들이 ~하게 만든다 / 다시 생각하게 / 앞선 모든 페이지를",
"In other works, / the narrator is a child / who cannot grasp / what he witnesses, / or a person / whose pride blinds them / to their own faults. | 다른 작품에서는 / 화자가 아이이다 / 이해하지 못하는 / 자신이 목격하는 것을 / 또는 사람이다 / 자존심 때문에 눈이 먼 / 자신의 결점을 보지 못할 만큼",
"The gap / between what the narrator says / and what the reader suspects / produces irony, / and it invites us / to read actively, / hunting for clues / instead of accepting the story / at face value. | 간극은 / 화자가 말하는 것과 / 독자가 의심하는 것 사이의 / 아이러니를 낳고 / 우리를 이끈다 / 능동적으로 읽도록 / 단서를 찾으며 / 이야기를 받아들이는 대신 / 액면 그대로"
],
b1: [
"CRISPR-Cas9 is a gene-editing tool / adapted from a defense system / used by bacteria. | CRISPR-Cas9은 유전자 편집 도구이다 / 방어 체계에서 응용된 / 세균이 사용하는",
"In nature, / bacteria store fragments of viral DNA / and use them / to recognize and cut up / invading viruses. | 자연에서 / 세균은 바이러스 DNA 조각을 저장하고 / 그것을 사용한다 / 알아보고 잘라 내는 데 / 침입하는 바이러스를",
"In 2012, / Jennifer Doudna and Emmanuelle Charpentier showed / that this machinery could be reprogrammed: / by supplying a short guide RNA, / researchers can direct the Cas9 enzyme / to cut / almost any chosen sequence of DNA. | 2012년 / 다우드나와 샤르팡티에는 보였다 / 이 장치를 재프로그래밍할 수 있음을 / 짧은 가이드 RNA를 공급함으로써 / 연구자들은 Cas9 효소를 유도할 수 있다 / 자르도록 / 선택한 거의 모든 DNA 서열을",
"Once the DNA is cut, / the cell's repair mechanisms / can disable a gene / or, with a supplied template, / insert a corrected version. | DNA가 잘리면 / 세포의 복구 기전은 / 유전자를 무력화하거나 / 또는 제공된 주형으로 / 교정된 버전을 끼워 넣을 수 있다",
"This has opened the door / to therapies / for inherited disorders / such as sickle cell disease, / for which a CRISPR-based treatment / has been approved. | 이것은 문을 열었다 / 치료법의 / 유전 질환에 대한 / 낫형 적혈구병 같은 / 이를 위한 CRISPR 기반 치료제가 / 승인되었다",
"Yet the technology also raises ethical questions, / especially about editing embryos, / where changes / would be passed / to future generations. | 하지만 이 기술은 윤리적 질문도 제기한다 / 특히 배아 편집에 대해 / 거기서는 변화가 / 전달될 것이다 / 미래 세대에게"
],
b2: [
"Traditional vaccines / train the immune system / by showing it / a weakened or inactivated pathogen. | 전통적인 백신은 / 면역계를 훈련시킨다 / 보여 줌으로써 / 약화되거나 비활성화된 병원체를",
"mRNA vaccines / take a different approach. | mRNA 백신은 / 다른 접근법을 취한다",
"Messenger RNA is the molecule / cells naturally use / to carry instructions / from DNA / to the protein-making machinery. | 메신저 RNA는 분자이다 / 세포가 자연스럽게 사용하는 / 지시를 전달하기 위해 / DNA에서 / 단백질 합성 장치로",
"An mRNA vaccine delivers a short strand / encoding a single viral protein; / our own cells then manufacture that protein, / and the immune system / learns to recognize it. | mRNA 백신은 짧은 가닥을 전달한다 / 바이러스 단백질 하나를 암호화한 / 그러면 우리 세포가 그 단백질을 만들고 / 면역계는 / 그것을 알아보게 된다",
"The idea dates back decades, / but early attempts failed / because synthetic mRNA / triggered harsh inflammation / and broke down quickly. | 이 아이디어는 수십 년 전으로 거슬러 가지만 / 초기 시도는 실패했다 / 합성 mRNA가 / 심한 염증을 일으키고 / 빠르게 분해되었기 때문에",
"Katalin Karikó and Drew Weissman found / that modifying one of the RNA's building blocks / allowed it to slip past / the body's alarms, / work for which / they were awarded the 2023 Nobel Prize. | 카리코와 와이스먼은 발견했다 / RNA의 구성 요소 하나를 변형하면 / 빠져나갈 수 있게 된다는 것을 / 몸의 경보망을 / 그 업적으로 / 그들은 2023년 노벨상을 받았다",
"Packaging the fragile molecule / in tiny fat bubbles / called lipid nanoparticles / completed the solution, / enabling the rapid development / of COVID-19 vaccines. | 불안정한 분자를 포장하는 것이 / 작은 지방 방울에 / 지질 나노입자라 불리는 / 해법을 완성했고 / 빠른 개발을 가능하게 했다 / 코로나19 백신의"
],
ph1: [
"Einstein's theory of relativity predicts / that time does not pass / at the same rate / for everyone. | 아인슈타인의 상대성이론은 예측한다 / 시간이 흐르지 않는다고 / 같은 속도로 / 모두에게",
"Clocks on fast-moving objects / tick more slowly, / and clocks in weaker gravity / tick faster. | 빠르게 움직이는 물체의 시계는 / 더 느리게 가고 / 약한 중력에 있는 시계는 / 더 빠르게 간다",
"These effects are minuscule / in daily life, / but they matter / for the satellites / of the Global Positioning System. | 이 효과는 극히 작지만 / 일상에서는 / 중요하다 / 위성에는 / GPS의",
"Satellites orbit / about 20,000 kilometers above Earth / at high speed. | 위성은 궤도를 돈다 / 지상 약 2만 km 위에서 / 빠른 속도로",
"Motion slows their clocks / by roughly seven microseconds per day, / while weaker gravity / speeds them up / by about forty-five. | 운동은 시계를 늦춘다 / 하루 약 7마이크로초만큼 / 반면 약한 중력은 / 시계를 빠르게 한다 / 약 45마이크로초만큼",
"The net result is / that satellite clocks run ahead / by around thirty-eight microseconds / daily. | 최종 결과는 ~이다 / 위성 시계가 앞서 간다는 것 / 약 38마이크로초씩 / 매일",
"This sounds trivial, / but since radio signals travel / at the speed of light, / such an error would translate into / position mistakes / of roughly ten kilometers per day. | 사소하게 들리지만 / 전파 신호가 이동하므로 / 빛의 속도로 / 그런 오차는 ~로 이어질 것이다 / 위치 오류 / 하루 약 10 km의",
"Engineers therefore adjust the clocks / in advance. | 그래서 기술자들은 시계를 조정한다 / 미리",
"Every time a phone shows your location, / it quietly relies on / Einstein being right. | 휴대폰이 위치를 보여 줄 때마다 / 그것은 조용히 의존한다 / 아인슈타인이 옳다는 것에"
],
ph2: [
"Sunlight looks white, / but it is a mixture / of all the colors of the rainbow. | 햇빛은 흰색으로 보이지만 / 혼합물이다 / 무지개의 모든 색의",
"As it enters the atmosphere, / it collides with gas molecules, / which scatter the light / in different directions. | 대기로 들어오면서 / 기체 분자와 충돌하고 / 이 분자들이 빛을 흩뜨린다 / 여러 방향으로",
"The amount of scattering / depends strongly on wavelength: / shorter wavelengths, such as blue, / scatter far more / than longer ones, such as red. | 산란의 양은 / 파장에 크게 좌우된다 / 파란색 같은 짧은 파장은 / 훨씬 더 많이 산란된다 / 빨간색 같은 긴 파장보다",
"This is known / as Rayleigh scattering. | 이것은 알려져 있다 / 레일리 산란으로",
"So why isn't the sky violet, / since violet has / an even shorter wavelength? | 그럼 하늘은 왜 보라색이 아닐까 / 보라색은 가지고 있는데 / 훨씬 더 짧은 파장을",
"Part of the answer is / that the Sun emits less violet than blue, / and part is / that the upper atmosphere / absorbs some of it. | 답의 일부는 ~이다 / 태양이 파랑보다 보라를 덜 내뿜는다는 것 / 또 다른 일부는 ~이다 / 상층 대기가 / 그중 일부를 흡수한다는 것",
"Our eyes are also / less sensitive / to violet. | 우리 눈도 / 덜 민감하다 / 보라색에",
"At sunset, / light must travel through much more air / to reach us; / most blue is scattered away / along the path, / leaving the reds and oranges / that color the horizon. | 해 질 녘에는 / 빛이 훨씬 더 많은 공기를 지나야 한다 / 우리에게 닿으려면 / 푸른빛 대부분은 흩어져 사라지고 / 경로를 따라 / 붉은색과 주황색이 남는다 / 지평선을 물들이는"
],
m1: [
"A jet engine works / by pushing a large mass of air / backward at high speed, / and Newton's third law ensures / the aircraft is pushed forward. | 제트 엔진은 작동한다 / 많은 양의 공기를 밀어내어 / 빠른 속도로 뒤로 / 뉴턴의 제3법칙은 보장한다 / 항공기가 앞으로 밀리도록",
"In a typical turbofan, / a large fan at the front / draws in air. | 전형적인 터보팬에서는 / 앞쪽의 큰 팬이 / 공기를 빨아들인다",
"Most of it bypasses the core / and generates thrust directly; / the rest enters the core, / where a compressor squeezes it / to many times atmospheric pressure. | 대부분은 핵심부를 우회해 / 직접 추력을 만들고 / 나머지는 핵심부로 들어가 / 거기서 압축기가 압축한다 / 대기압의 수 배로",
"In the combustion chamber, / fuel is sprayed into the compressed air / and ignited, / producing a stream / of hot, expanding gas. | 연소실에서 / 연료가 압축 공기에 분사되어 / 점화되고 / 흐름을 만든다 / 뜨겁게 팽창하는 기체의",
"This gas spins a turbine, / which in turn drives / the compressor and the fan / through a shaft, / before exiting / through the nozzle. | 이 기체는 터빈을 돌리고 / 터빈은 다시 구동한다 / 압축기와 팬을 / 축을 통해 / 빠져나가기 전에 / 노즐을 통해",
"Because the turbine blades sit / in gas hotter than their own melting point, / engineers cool them / with air channeled / through tiny internal passages, / a feat of materials science / as much as of mechanics. | 터빈 블레이드는 놓여 있기 때문에 / 자신의 녹는점보다 뜨거운 기체 속에 / 기술자들은 그것을 냉각한다 / 보내진 공기로 / 아주 작은 내부 통로를 통해 / 재료과학의 위업이다 / 기계공학만큼이나"
],
m2: [
"In a conventional car, / braking converts / the vehicle's kinetic energy / into heat / through friction / between pads and discs. | 기존 자동차에서는 / 제동은 바꾼다 / 차량의 운동에너지를 / 열로 / 마찰을 통해 / 패드와 디스크 사이의",
"That energy / is simply wasted. | 그 에너지는 / 그냥 버려진다",
"Electric and hybrid vehicles / can recover part of it / through regenerative braking. | 전기차와 하이브리드차는 / 그중 일부를 회수할 수 있다 / 회생제동으로",
"When the driver lifts off the accelerator / or presses the brake, / the electric motor operates in reverse, / acting as a generator: / the wheels turn the motor, / which produces electricity / to recharge the battery. | 운전자가 가속 페달에서 발을 떼거나 / 브레이크를 밟으면 / 전기 모터는 거꾸로 작동하여 / 발전기 역할을 한다 / 바퀴가 모터를 돌리고 / 모터는 전기를 만든다 / 배터리를 재충전할",
"Regeneration is most useful / in stop-and-go city traffic, / where a car repeatedly accelerates and slows, / and it can extend driving range / noticeably. | 회생은 가장 유용하다 / 가다 서다 하는 도심 교통에서 / 차가 반복해서 가속과 감속을 하는 / 그리고 주행 거리를 늘릴 수 있다 / 눈에 띄게",
"It also reduces wear / on the mechanical brakes. | 또한 마모를 줄인다 / 기계식 브레이크의",
"However, it cannot recover everything: / some energy is lost as heat / in the motor and battery, / and at very low speeds / the effect is too weak / to bring the car to a complete stop, / so friction brakes remain essential. | 하지만 모든 것을 회수하지는 못한다 / 일부 에너지는 열로 손실된다 / 모터와 배터리에서 / 그리고 매우 낮은 속도에서는 / 효과가 너무 약해서 / 차를 완전히 세우기에는 / 마찰 브레이크는 여전히 필수이다"
],
md1: [
"Antibiotics transformed medicine / in the twentieth century, / turning once-deadly infections / into treatable ones. | 항생제는 의학을 바꿨다 / 20세기에 / 한때 치명적이던 감염을 / 치료 가능한 것으로 바꾸며",
"But bacteria / evolve quickly. | 하지만 세균은 / 빠르게 진화한다",
"In any large population, / a few individuals / carry random mutations / that let them survive a drug. | 어떤 큰 집단에서든 / 몇몇 개체는 / 무작위 돌연변이를 지니고 있다 / 약에서 살아남게 해 주는",
"When the antibiotic kills their competitors, / the resistant survivors / multiply and take over, / a textbook case / of natural selection. | 항생제가 경쟁자들을 죽이면 / 내성이 있는 생존자들이 / 번식해 장악한다 / 교과서적인 사례이다 / 자연선택의",
"Every use of an antibiotic, / appropriate or not, / speeds this process. | 항생제를 쓸 때마다 / 적절하든 아니든 / 이 과정을 빠르게 한다",
"Prescribing them / for viral illnesses such as colds, / which they cannot cure, / and stopping a course early / both help / resistant strains to spread. | 처방하는 것과 / 감기 같은 바이러스성 질환에 / 항생제가 치료할 수 없는 / 투약 과정을 일찍 멈추는 것은 / 둘 다 돕는다 / 내성균이 퍼지는 것을",
"Meanwhile, / few new antibiotics are being developed, / because they are less profitable / than drugs taken for life. | 한편 / 새 항생제는 거의 개발되지 않는다 / 수익성이 더 낮기 때문에 / 평생 복용하는 약보다",
"The World Health Organization calls resistance / one of the greatest threats / to global health, / and warns that / routine surgery and cancer treatment / could become far riskier / without effective antibiotics. | 세계보건기구는 내성을 ~라 부른다 / 가장 큰 위협 중 하나 / 세계 보건에 대한 / 그리고 경고한다 / 일상적인 수술과 암 치료가 / 훨씬 위험해질 수 있다고 / 효과적인 항생제 없이는"
],
md2: [
"A placebo is a treatment / with no active ingredient, / such as a sugar pill. | 위약은 치료이다 / 활성 성분이 없는 / 설탕 알약 같은",
"Remarkably, / patients who receive one / often report real improvement, / especially in pain, nausea, and fatigue. | 놀랍게도 / 위약을 받은 환자들이 / 흔히 실제 호전을 보고한다 / 특히 통증, 메스꺼움, 피로에서",
"This placebo effect is not simply imagination: / brain imaging shows / that expecting relief / can trigger the release / of natural painkillers / called endorphins. | 이 위약 효과는 단순한 상상이 아니다 / 뇌 영상은 보여 준다 / 호전을 기대하는 것이 / 분비를 일으킬 수 있음을 / 천연 진통제의 / 엔도르핀이라 불리는",
"The effect is why / reliable trials compare a new drug / against a placebo, / ideally in a double-blind design / in which neither patients nor doctors / know who received which. | 이 효과가 ~한 이유이다 / 신뢰할 만한 시험이 신약을 비교하는 / 위약과 / 이상적으로는 이중맹검 설계로 / 환자도 의사도 ~않는 / 누가 무엇을 받았는지 모르는",
"Without such controls, / a drug might appear effective / merely because patients expected it to work / or because their symptoms / improved naturally / over time. | 이런 통제 없이는 / 약이 효과 있어 보일 수 있다 / 단지 환자가 효과를 기대했기 때문에 / 또는 증상이 / 자연스럽게 나아졌기 때문에 / 시간이 지나면서",
"Interestingly, / the ritual of care also matters: / a warm, attentive doctor / can strengthen the response. | 흥미롭게도 / 돌봄의 의례도 중요하다 / 따뜻하고 세심한 의사는 / 반응을 강화할 수 있다",
"The placebo effect has limits, however; / it eases symptoms / but does not shrink tumors / or cure infections. | 하지만 위약 효과에는 한계가 있다 / 증상은 완화하지만 / 종양을 줄이지는 못하며 / 감염을 치료하지도 못한다"
],
s1: [
"Carbon is the backbone of all living things, / and it constantly moves / between the atmosphere, oceans, soil, and organisms / in what is called the carbon cycle. | 탄소는 모든 생명체의 뼈대이며 / 끊임없이 이동한다 / 대기, 바다, 토양, 생물 사이를 / 탄소 순환이라 불리는 과정에서",
"Plants draw carbon dioxide from the air / and, using sunlight, / convert it into sugars / through photosynthesis. | 식물은 공기에서 이산화탄소를 끌어들여 / 햇빛을 이용해 / 당으로 바꾼다 / 광합성을 통해",
"Animals eat plants, / and both plants and animals / release carbon dioxide back / through respiration and decay. | 동물은 식물을 먹고 / 식물과 동물 모두 / 이산화탄소를 다시 내보낸다 / 호흡과 분해를 통해",
"Over millions of years, / some organic matter was buried / before it could decay, / and slowly transformed / into coal, oil, and natural gas. | 수백만 년에 걸쳐 / 일부 유기물이 묻혔고 / 분해되기 전에 / 서서히 변했다 / 석탄, 석유, 천연가스로",
"By burning these fossil fuels, / humans are releasing / in a few centuries / carbon / that took hundreds of millions of years to store. | 이 화석 연료를 태움으로써 / 인간은 방출하고 있다 / 몇 세기 만에 / 탄소를 / 저장되는 데 수억 년이 걸린",
"The oceans and forests absorb / roughly half of our emissions, / but they cannot keep pace. | 바다와 숲은 흡수하지만 / 우리 배출량의 약 절반을 / 속도를 따라가지 못한다",
"As a result, / atmospheric carbon dioxide has risen / by about fifty percent / since the Industrial Revolution, / strengthening the greenhouse effect / that warms the planet. | 그 결과 / 대기 중 이산화탄소가 늘었다 / 약 50퍼센트 / 산업혁명 이후 / 온실효과를 강화하며 / 지구를 데우는"
],
s2: [
"Earth's outer shell is not a single piece / but is broken into about a dozen large plates / that drift slowly / atop the hotter, softer mantle / beneath. | 지구의 바깥 껍질은 하나의 덩어리가 아니라 / 약 12개의 큰 판으로 나뉘어 있다 / 천천히 떠다니는 / 더 뜨겁고 무른 맨틀 위를 / 그 아래의",
"They move / at roughly the speed / at which fingernails grow, / a few centimeters per year. | 판은 움직인다 / 대략 속도로 / 손톱이 자라는 / 1년에 몇 센티미터",
"Where plates collide, / one may dive beneath the other, / or both may crumple upward / to form mountains; / the Himalayas are rising / because India is still pressing into Asia. | 판이 충돌하는 곳에서는 / 한쪽이 다른 쪽 밑으로 파고들거나 / 둘 다 위로 구겨져 / 산을 이루기도 한다 / 히말라야는 솟고 있다 / 인도가 여전히 아시아를 밀고 있기 때문에",
"The idea of drifting continents / was first proposed / by Alfred Wegener in 1912, / but he could not explain / what force moved them, / and most geologists rejected it. | 대륙이 이동한다는 생각은 / 처음 제안되었다 / 1912년 알프레트 베게너에 의해 / 하지만 그는 설명하지 못했고 / 어떤 힘이 대륙을 움직이는지 / 대부분의 지질학자는 거부했다",
"Evidence accumulated / in the 1950s and 1960s: / the seafloor was found to be spreading / from mid-ocean ridges, / and its magnetic patterns / recorded the process. | 증거가 쌓였다 / 1950~60년대에 / 해저가 확장되고 있음이 밝혀졌고 / 중앙 해령에서 / 그 자기 패턴이 / 그 과정을 기록하고 있었다",
"Plate tectonics now explains / earthquakes, volcanoes, / and the shape of the continents / in a single coherent framework. | 판구조론은 이제 설명한다 / 지진과 화산 / 그리고 대륙의 모양을 / 하나의 일관된 틀 안에서"
]
};
