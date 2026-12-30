// Original JAMB-style practice material written for this app. None of it is a JAMB past question.
// In every question the FIRST option is the correct one; the app shuffles options when shown.
(function () {
  const TOPICS = {
    comprehension: { name: "Comprehension", section: "A" },
    cloze: { name: "Cloze passage", section: "A" },
    reading: { name: "Reading text (Wounds to Wings)", section: "A" },
    interpretation: { name: "Sentence interpretation", section: "B" },
    synonyms: { name: "Synonyms", section: "B" },
    antonyms: { name: "Antonyms", section: "B" },
    concord: { name: "Concord", section: "B" },
    tenses: { name: "Tenses", section: "B" },
    grammar: { name: "Other grammar", section: "B" },
    spelling: { name: "Spelling", section: "B" },
    vowels: { name: "Vowels", section: "C" },
    consonants: { name: "Consonants", section: "C" },
    rhymes: { name: "Rhymes", section: "C" },
    wordstress: { name: "Word stress", section: "C" },
    emphatic: { name: "Emphatic stress", section: "C" }
  };

  // Exam structure from the official IBASS Use of English syllabus.
  const BLUEPRINT = [
    { label: "Comprehension", topics: ["comprehension"], count: 5 },
    { label: "Cloze passage", topics: ["cloze"], count: 10 },
    { label: "Reading text", topics: ["reading"], count: 10 },
    { label: "Sentence interpretation", topics: ["interpretation"], count: 5 },
    { label: "Antonyms", topics: ["antonyms"], count: 5 },
    { label: "Synonyms", topics: ["synonyms"], count: 5 },
    { label: "Basic grammar", topics: ["concord", "tenses", "grammar", "spelling"], count: 10 },
    { label: "Vowels", topics: ["vowels"], count: 2 },
    { label: "Consonants", topics: ["consonants"], count: 2 },
    { label: "Rhymes", topics: ["rhymes"], count: 2 },
    { label: "Word stress", topics: ["wordstress"], count: 2 },
    { label: "Emphatic stress", topics: ["emphatic"], count: 2 }
  ];

  const QUESTIONS = [];
  const hash = s => { let h = 5381; for (const c of s) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  function add(topic, rows, passage) {
    for (const [q, options, explanation] of rows) {
      QUESTIONS.push({ id: topic + "-" + hash(q + options), topic, q, options: options.split("|"), explanation, passage, origin: "original" });
    }
  }

  add("concord", [
    ["Neither the teacher nor the students ___ present.", "were|was|is|has", "With neither...nor the verb agrees with the nearer subject, 'students' (plural)."],
    ["Either the boys or their father ___ to sign the form.", "has|have|are|were", "The nearer subject, 'their father', is singular."],
    ["The principal, together with the teachers, ___ attending the meeting.", "is|are|were|have been", "'Together with' does not join subjects. The subject is 'the principal'."],
    ["Each of the candidates ___ a photo card.", "has|have|are having|were having", "'Each' is singular."],
    ["A number of candidates ___ complained about the network.", "have|has|is|was", "'A number of' means 'several' and takes a plural verb."],
    ["The number of candidates ___ risen this year.", "has|have|are|were", "'The number of' refers to one figure, so it is singular."],
    ["Bread and butter ___ my usual breakfast.", "is|are|were|have been", "The pair names a single dish, so it is singular."],
    ["Ten thousand naira ___ too much for that book.", "is|are|were|have been", "A sum of money taken as one amount is singular."],
    ["One of the girls who ___ in the choir is my sister.", "sing|sings|is singing|has sung", "'Who' refers to 'the girls' (plural), so the clause takes 'sing'."],
    ["Neither of the answers ___ correct.", "is|be|were being|have been", "In formal English 'neither of' takes a singular verb."],
    ["The news from home ___ encouraging.", "is|are|were|have been", "'News' is uncountable and singular."],
    ["Not only the players but also the coach ___ happy.", "was|were|are|have been", "The verb agrees with the nearer subject, 'the coach'."],
    ["The police ___ investigating the matter.", "are|is|was|has been", "'Police' is a plural noun."],
    ["Everybody in the two classes ___ the rule.", "knows|know|are knowing|have known", "Indefinite pronouns such as 'everybody' are singular."]
  ]);

  add("tenses", [
    ["By the time we reached the park, the bus ___.", "had left|has left|was leaving since|have left", "The leaving happened before another past action, so use the past perfect."],
    ["She ___ her homework before her mother returned.", "had finished|has finished|finishes|will finish", "Earlier of two past actions: past perfect."],
    ["I ___ in Ibadan since 2019.", "have lived|am living|lived|was living", "'Since' with a period continuing to now takes the present perfect."],
    ["He ___ for three hours when the light went off.", "had been reading|has been reading|is reading|reads", "An action in progress up to a past moment: past perfect continuous."],
    ["If I ___ you, I would accept the offer.", "were|am|will be|have been", "Unreal condition about the present: 'If I were you'."],
    ["If they had studied, they ___ the test.", "would have passed|will pass|would pass have|had passed", "Unreal past condition: had + participle, would have + participle."],
    ["If it rains tomorrow, we ___ indoors.", "will stay|would have stayed|stayed|had stayed", "Real future condition: present in the if-clause, 'will' in the main clause."],
    ["By next June, I ___ secondary school for a year.", "will have left|will leave since|have left|had left", "Completed before a future point: future perfect."],
    ["Look! The children ___ across the road.", "are running|run|have run since|ran", "'Look!' shows the action is happening now."],
    ["Water ___ at 100 degrees Celsius at sea level.", "boils|is boiling|boiled|has been boiling", "A general truth takes the simple present."],
    ["When I arrived, they ___ dinner, so I joined them.", "were having|had had|have|will have", "The meal was in progress when the arrival happened."],
    ["He said that he ___ the film the week before.", "had seen|has seen|sees|will see", "In reported speech a past event moves back to the past perfect."]
  ]);

  add("grammar", [
    ["You haven't paid the fee, ___?", "have you|haven't you|did you|isn't it", "A negative statement takes a positive tag with the same auxiliary."],
    ["Let's start now, ___?", "shall we|will you|don't we|isn't it", "The tag after 'Let's' is 'shall we?'."],
    ["I am late, ___?", "aren't I|amn't I|isn't it|don't I", "Standard British English uses 'aren't I?'."],
    ["Nobody called, ___?", "did they|didn't they|did he not|isn't it", "'Nobody' is negative, so the tag is positive, with 'they'."],
    ["Of the two sisters, Ada is the ___.", "taller|tallest|more tall|most tall", "Comparing two takes the comparative."],
    ["This problem is ___ than the last one.", "much easier|more easier|much more easier|easiest", "Never double a comparative."],
    ["He is good ___ mathematics.", "at|on|to|of", "The fixed expression is 'good at'."],
    ["The committee insisted ___ seeing the receipt.", "on|at|for|to", "'Insist' takes 'on'."],
    ["Between you and ___, the plan will fail.", "me|I|myself|mine", "A preposition takes the object form."],
    ["The man ___ car was stolen has reported the matter.", "whose|who's|whom|which", "'Whose' shows possession."],
    ["Hardly had we sat down ___ the lights went out.", "when|than|that|then", "The pairing is 'hardly...when'; 'no sooner...than'."],
    ["She is looking forward to ___ from you.", "hearing|hear|heard|be heard", "'To' is a preposition here, so it takes the -ing form."]
  ]);

  add("spelling", [
    ["Choose the correctly spelt word.", "accommodation|accomodation|acommodation|accommadation", "Two c's and two m's: ac-com-mo-da-tion."],
    ["Choose the correctly spelt word.", "embarrassment|embarassment|embarrasment|embaressment", "Double r and double s."],
    ["Choose the correctly spelt word.", "occurrence|occurence|occurrance|ocurrence", "Double c, double r, ending -ence."],
    ["Choose the correctly spelt word.", "privilege|priviledge|privelege|privilage", "No 'd': pri-vi-lege."],
    ["Choose the correctly spelt word.", "separate|seperate|separete|seperete", "There is 'a rat' in sep-a-rat-e."],
    ["Choose the correctly spelt word.", "necessary|neccessary|necesary|neccesary", "One c, two s's."],
    ["Choose the correctly spelt word.", "maintenance|maintainance|maintenence|maintanance", "The verb is 'maintain' but the noun is 'maintenance'."],
    ["Choose the correctly spelt word.", "millennium|millenium|milennium|milenium", "Double l and double n."]
  ]);

  const SYN = "Choose the word nearest in meaning to the word in capitals: ";
  add("synonyms", [
    [SYN + "The bursar is very PRUDENT with money.", "careful|reckless|generous|hasty", "'Prudent' means acting with care and good judgement."],
    [SYN + "She keeps METICULOUS records.", "thorough|careless|brief|secret", "'Meticulous' means very careful about detail."],
    [SYN + "His explanation was LUCID.", "clear|lengthy|confusing|clever", "'Lucid' means easy to understand."],
    [SYN + "The two parties reached an AMICABLE settlement.", "friendly|quick|costly|hostile", "'Amicable' means without quarrel."],
    [SYN + "Fuel was SCARCE last week.", "in short supply|expensive|plentiful|impure", "'Scarce' means not enough to meet demand."],
    [SYN + "The chief is a BENEVOLENT man.", "kind|wealthy|proud|cruel", "'Benevolent' means well-meaning and kind."],
    [SYN + "The witness was RELUCTANT to speak.", "unwilling|eager|unable|afraid", "'Reluctant' means unwilling; fear may be the reason but is not the meaning."],
    [SYN + "Their efforts were FUTILE.", "useless|tiring|successful|brave", "'Futile' means producing no result."],
    [SYN + "The speaker's remarks were CANDID.", "frank|rude|sweet|vague", "'Candid' means open and honest."],
    [SYN + "The drought had an ADVERSE effect on the crops.", "harmful|sudden|mild|helpful", "'Adverse' means unfavourable."],
    [SYN + "He is DILIGENT in his duties.", "hardworking|clever|lazy|punctual", "'Diligent' means steady and careful in work."],
    [SYN + "The rules are AMBIGUOUS.", "open to more than one meaning|very strict|out of date|easy to follow", "'Ambiguous' means capable of two or more readings."]
  ]);

  const ANT = "Choose the word opposite in meaning to the word in capitals: ";
  add("antonyms", [
    [ANT + "The soil here is FERTILE.", "barren|rich|damp|sandy", "Fertile soil yields well; barren soil does not."],
    [ANT + "His ARROGANCE surprised everyone.", "humility|pride|anger|silence", "Arrogance is excessive pride."],
    [ANT + "Attendance at the lecture is COMPULSORY.", "optional|necessary|regular|free", "What is not compulsory is left to choice."],
    [ANT + "The manager gave a VAGUE answer.", "precise|short|polite|doubtful", "Vague means unclear; precise means exact."],
    [ANT + "They EXPANDED the business.", "contracted|enlarged|sold|managed", "To contract is to become smaller."],
    [ANT + "She is a NOVICE at chess.", "expert|beginner|lover|student", "A novice is a beginner."],
    [ANT + "The judge CONDEMNED the act.", "commended|criticised|examined|ignored", "Condemn is to blame strongly; commend is to praise."],
    [ANT + "The medicine will AGGRAVATE the pain.", "alleviate|worsen|cause|locate", "Alleviate means to make less severe."],
    [ANT + "He is very THRIFTY.", "extravagant|careful|poor|greedy", "A thrifty person saves; an extravagant one wastes."],
    [ANT + "Her joy was TRANSIENT.", "permanent|brief|great|sincere", "Transient means short-lived."],
    [ANT + "The village is ACCESSIBLE by road.", "unreachable|near|famous|open", "Accessible means able to be reached."],
    [ANT + "The price of the book is EXORBITANT.", "reasonable|excessive|fixed|new", "Exorbitant means far too high."]
  ]);

  const INT = "Choose the option that best explains: ";
  add("interpretation", [
    [INT + "'The minister's speech was all sound and no substance.'", "It was loud or impressive but said little of value.|It could hardly be heard.|It was too long to follow.|It was about music.", "'Substance' means real content."],
    [INT + "'Kunle let the cat out of the bag.'", "He revealed a secret.|He set an animal free.|He lost his property.|He started a quarrel.", "A standard idiom for disclosing a secret."],
    [INT + "'We had better bury the hatchet.'", "We should make peace.|We should hide the weapon.|We should forget our plans.|We should work harder.", "To bury the hatchet is to end a quarrel."],
    [INT + "'But for your help, I would have failed.'", "You helped me, so I did not fail.|You did not help me and I failed.|I failed in spite of your help.|I will fail unless you help.", "'But for' means 'if it had not been for'."],
    [INT + "'Tunde is no stranger to hardship.'", "He has often experienced hardship.|He has never known hardship.|He dislikes strangers.|He causes hardship.", "'No stranger to' means familiar with."],
    [INT + "'The contract was awarded on a silver platter.'", "It was obtained without any effort.|It was very expensive.|It was presented at a dinner.|It was won after a hard contest.", "Something given on a silver platter is got too easily."],
    [INT + "'She can hardly afford a bicycle, let alone a car.'", "A car is far beyond her means.|She prefers a bicycle to a car.|She has a car but no bicycle.|She will buy both soon.", "'Let alone' stresses that the second is even less possible."],
    [INT + "'Had he known, he would not have gone.'", "He did not know, and he went.|He knew, so he stayed.|He knew but still went.|He does not want to go.", "Inverted unreal past condition: the facts are the reverse."],
    [INT + "'The new prefect is a chip off the old block.'", "He is very like his parent.|He is small for his age.|He is old-fashioned.|He is difficult to deal with.", "The idiom means resembling one's parent in character."],
    [INT + "'Only a few candidates did not pass.'", "Most candidates passed.|Most candidates failed.|No candidate failed.|Only a few candidates passed.", "If few did not pass, the majority passed."]
  ]);

  const VOW = "Which word has the same vowel sound as the capitalised part of ";
  add("vowels", [
    [VOW + "sEAt?", "key|sit|great|bread", "/iː/ as in 'key'."],
    [VOW + "bIRd?", "word|bard|beard|board", "/ɜː/ as in 'word'."],
    [VOW + "cUp?", "blood|put|food|cope", "/ʌ/ as in 'blood'."],
    [VOW + "pUt?", "wolf|pool|cut|pot", "Short /ʊ/ as in 'wolf'."],
    [VOW + "sAId?", "friend|paid|made|seed", "/e/: 'said' rhymes with 'bed'."],
    [VOW + "cAre?", "there|car|here|cure", "The diphthong/long vowel /eə/."],
    [VOW + "gO?", "sew|cow|shoe|law", "/əʊ/; 'sew' is pronounced like 'so'."],
    [VOW + "lAUgh?", "heart|law|lamp|loaf", "/ɑː/ as in 'heart' in British English."]
  ]);

  const CON = "Which word has the same consonant sound as the capitalised letters in ";
  add("consonants", [
    [CON + "THin?", "author|this|mother|Thomas", "Voiceless /θ/. 'Thomas' begins with /t/."],
    [CON + "THen?", "breathe|breath|think|bath", "Voiced /ð/."],
    [CON + "SHip?", "machine|chip|sip|chemist", "/ʃ/, spelt 'ch' in 'machine'."],
    [CON + "CHurch?", "nature|chorus|chef|shore", "/tʃ/, spelt 't' in 'nature'."],
    [CON + "meaSUre?", "vision|passion|sugar|session", "/ʒ/ as in 'vision'."],
    [CON + "JuDGe?", "soldier|guest|get|yes", "/dʒ/, spelt 'di' in 'soldier'."],
    [CON + "PHone?", "laugh|plough|pneumonia|shepherd", "/f/, spelt 'gh' in 'laugh'."],
    ["In which word is the letter 'b' silent?", "debt|cabin|robe|amber", "'Debt' is pronounced /det/."]
  ]);
  add("rhymes", [
    ["Which word rhymes with 'tough'?", "cuff|though|bough|cough", "/tʌf/ and /kʌf/."],
    ["Which word rhymes with 'weigh'?", "prey|high|key|weed", "Both end in /eɪ/."],
    ["Which word rhymes with 'quay'?", "key|way|play|quiet", "'Quay' is pronounced /kiː/."],
    ["Which word rhymes with 'height'?", "bite|eight|weight|hate", "/haɪt/ and /baɪt/."],
    ["Which word rhymes with 'comb'?", "home|bomb|tomb|come", "The b is silent: /kəʊm/."],
    ["Which word rhymes with 'suite'?", "sweet|suit|quite|site", "'Suite' sounds like 'sweet'."],
    ["Which word rhymes with 'heard'?", "bird|beard|hard|hoard", "Both have /ɜːd/."],
    ["Which word sounds the same as 'sword'?", "soared|sward|sworn|swore", "The w is silent: /sɔːd/."]
  ]);

  const WS = "Capitals show the stressed syllable. Choose the correct stress: ";
  add("wordstress", [
    [WS + "education", "edu-CA-tion|E-du-ca-tion|e-DU-ca-tion|edu-ca-TION", "Words ending -tion are stressed on the syllable before it."],
    [WS + "photography", "pho-TO-gra-phy|PHO-to-gra-phy|pho-to-GRA-phy|pho-to-gra-PHY", "-graphy words stress the third syllable from the end."],
    [WS + "economic", "eco-NO-mic|E-co-no-mic|e-CO-no-mic|eco-no-MIC", "-ic words stress the syllable before the ending."],
    ["Which word is stressed on the SECOND syllable?", "begin|table|doctor|market", "be-GIN; the other three stress the first syllable."],
    [WS + "develop", "de-VE-lop|DE-ve-lop|de-ve-LOP|DE-VE-lop", "Stress is on the second syllable."],
    ["Which word is stressed on the FIRST syllable?", "carpet|between|again|because", "CAR-pet; the other three stress the second syllable."],
    [WS + "university", "uni-VER-si-ty|U-ni-ver-si-ty|u-NI-ver-si-ty|uni-ver-SI-ty", "-ity words stress the third syllable from the end."],
    [WS + "comfortable", "COM-fort-a-ble|com-FORT-a-ble|com-fort-A-ble|com-fort-a-BLE", "Stress stays on 'com'."],
    [WS + "engineer", "en-gi-NEER|EN-gi-neer|en-GI-neer|EN-GI-neer", "-eer takes the stress."]
  ]);

  const EM = "The capitalised word is stressed. Which question does the sentence answer?\n";
  add("emphatic", [
    [EM + "ADE bought a new phone.", "Who bought a new phone?|Did Ade steal a new phone?|Did Ade buy a used phone?|Did Ade buy a new radio?", "Stress on 'Ade' corrects the person."],
    [EM + "Ade BORROWED a new phone.", "Did Ade buy a new phone?|Did Bola borrow a new phone?|Did Ade borrow an old phone?|Did Ade borrow a new radio?", "Stress on the verb corrects the action."],
    [EM + "The girl wrote a LONG letter.", "Did the girl write a short letter?|Did the boy write a long letter?|Did the girl read a long letter?|Did the girl write a long story?", "Stress on 'long' corrects the description."],
    [EM + "My brother will travel to Lagos on FRIDAY.", "Will your brother travel to Lagos on Monday?|Will your sister travel to Lagos on Friday?|Will your brother travel to Ibadan on Friday?|Will your brother drive to Lagos on Friday?", "Stress on the day corrects the day."],
    [EM + "The DOCTOR treated the child this morning.", "Did the nurse treat the child this morning?|Did the doctor treat the man this morning?|Did the doctor treat the child last night?|Did the doctor scold the child this morning?", "Only the question naming a different person fits."],
    [EM + "Ngozi sells RICE in the market.", "Does Ngozi sell beans in the market?|Does Amaka sell rice in the market?|Does Ngozi cook rice in the market?|Does Ngozi sell rice at home?", "Stress on 'rice' corrects the goods."]
  ]);

  const P1 = "Many students believe that the longer they stare at a page, the more they learn. Research on memory suggests otherwise. Rereading makes a text feel familiar, and familiarity is easily mistaken for mastery. A more reliable method is to close the book and try to recall the main points. This is harder and often uncomfortable, because it exposes what has not been understood. Yet the effort of retrieval is precisely what strengthens memory. Spacing matters too: three short sessions spread over a week usually serve a learner better than one long session on the night before a test.";
  add("comprehension", [
    ["The main idea of the passage is that", "recalling and spacing study work better than rereading.|students should read for longer hours.|familiar texts should be avoided.|tests should be held weekly.", "The whole passage contrasts rereading with recall and spacing."],
    ["According to the passage, rereading is misleading because it", "makes familiarity look like mastery.|is uncomfortable.|takes only a short time.|exposes weaknesses.", "Sentence three states this."],
    ["Recalling from memory is uncomfortable because it", "shows what one has not understood.|requires a closed room.|must be done at night.|takes a whole week.", "'It exposes what has not been understood.'"],
    ["'Retrieval' as used in the passage means", "bringing information back from memory.|returning a book.|rereading a page.|repeating a test.", "It refers to the recall described just before."],
    ["It can be inferred that last-minute study is", "usually less effective than spread-out study.|always useless.|better for difficult subjects.|the method research recommends.", "'Usually serve a learner better' supports 'less effective', not 'useless'."]
  ], P1);

  const P2 = "Water is essential to life, yet many communities do not have a ___(1)___ supply of it. In some villages, women and children ___(2)___ several kilometres each day to fetch water from streams that are often ___(3)___. As a result, diseases such as cholera ___(4)___ quickly. Government agencies have ___(5)___ to sink boreholes, but many of these ___(6)___ down within a year because nobody is trained to ___(7)___ them. Experts therefore ___(8)___ that residents be involved from the very ___(9)___, so that they regard each project as their ___(10)___.";
  add("cloze", [
    ["Gap (1)", "reliable|reliant|relative|relevant", "'A reliable supply' is one that can be depended on."],
    ["Gap (2)", "trek|drive|ride|march past", "To trek is to walk a long, tiring distance."],
    ["Gap (3)", "contaminated|condensed|contented|concentrated", "Disease follows from polluted water."],
    ["Gap (4)", "spread|spreads|spreading|are spread by", "Plural subject 'diseases' with a simple present verb."],
    ["Gap (5)", "attempted|avoided|refused|denied", "Only 'attempted' is followed by 'to sink' and fits the sense."],
    ["Gap (6)", "break|breaks|broke it|breaking", "Plural subject 'many of these' takes 'break'."],
    ["Gap (7)", "maintain|contain|sustainably|retain", "Boreholes need maintenance."],
    ["Gap (8)", "recommend|command|commend|remind", "'Recommend that residents be involved' uses the subjunctive."],
    ["Gap (9)", "beginning|begin|began|beginner", "The fixed phrase is 'from the very beginning'."],
    ["Gap (10)", "own|owner|owned|ownership", "'Regard it as their own'."]
  ], P2);

  const LESSONS = [
    { topic: "concord", title: "Subject-verb agreement", html: `
<p>The verb must match its <b>subject</b> in number. Find the real subject first; the nearest noun is often a trap.</p>
<h3>Core rules</h3>
<ol><li>Singular subject, singular verb: <i>The boy <b>runs</b>.</i> Plural: <i>The boys <b>run</b>.</i></li>
<li>Two subjects joined by <b>and</b> are plural, unless they name one thing: <i>Rice and beans <b>is</b> my lunch.</i></li>
<li><b>Either...or, neither...nor, not only...but also</b>: agree with the <b>nearer</b> subject. <i>Neither the man nor his sons <b>were</b> there. Neither the sons nor the man <b>was</b> there.</i></li>
<li><b>With, together with, as well as, in addition to</b> do not add subjects: <i>The captain, as well as the players, <b>is</b> ready.</i></li>
<li><b>Each, every, everybody, nobody, either of, neither of</b> are singular.</li>
<li><b>A number of</b> is plural; <b>the number of</b> is singular.</li>
<li>Amounts of money, time or distance taken as a whole are singular.</li>
<li><b>News, mathematics, physics</b> are singular; <b>police, cattle, people</b> are plural.</li></ol>
<h3>Trap: one of those who</h3><p><i>He is one of the boys who <b>are</b> late</i> (many boys are late). <i>He is <b>the only one</b> of the boys who <b>is</b> late.</i></p>
<h3>Exam method</h3><p>Cross out the words between commas, find the head noun, then check for either/neither.</p>` },
    { topic: "tenses", title: "Perfect tenses and conditionals", html: `
<h3>Past perfect (had + past participle)</h3>
<p>Use it for the <b>earlier</b> of two past events: <i>The film <b>had started</b> before we arrived.</i> Not needed when there is only one past event: <i>We arrived at six.</i></p>
<p>Signals: <i>by the time, before, after, already</i>, reported speech.</p>
<h3>Present perfect (has/have + participle)</h3>
<p>Links the past to now: <i>I <b>have lived</b> here since May.</i> Do not use it with a finished time: <s>I have seen him yesterday</s> → <i>I saw him yesterday.</i></p>
<h3>Future perfect (will have + participle)</h3><p><i>By Friday I <b>will have finished</b>.</i></p>
<h3>Three conditionals</h3>
<ol><li>Real: <i>If it <b>rains</b>, we <b>will</b> stay.</i></li><li>Unreal now: <i>If I <b>were</b> rich, I <b>would</b> travel.</i></li><li>Unreal past: <i>If he <b>had</b> asked, I <b>would have</b> helped.</i></li></ol>
<p>Inverted form: <i><b>Had</b> he asked, ...</i> means the same as <i>If he had asked</i>.</p>` },
    { topic: "spelling", title: "Words that are often misspelt", html: `
<p>Learn words in families and say them by syllables.</p>
<ul><li><b>Double letters twice:</b> accommodation, committee, embarrassment, millennium</li>
<li><b>Double once:</b> necessary (1 c, 2 s), recommend (1 c, 2 m), disappoint, professional</li>
<li><b>Endings:</b> occurrence, existence, maintenance, independent</li>
<li><b>No extra letter:</b> privilege, truly, argument</li>
<li><b>British forms:</b> colour, centre, programme, licence (noun) but license (verb), practice (noun) but practise (verb)</li></ul>
<p>After a wrong answer, write the word from memory three times over the next week, not three times in a row.</p>` },
    { topic: "wordstress", title: "Where the stress falls", html: `
<p>A word of two or more syllables has one <b>primary stress</b>: that syllable is louder, longer and higher.</p>
<h3>Useful patterns (they have exceptions)</h3>
<ul><li>Before <b>-tion, -sion, -ic</b>: edu-CA-tion, eco-NO-mic (exceptions: A-ra-bic, PO-li-tics)</li>
<li>Third from the end with <b>-ity, -graphy, -logy</b>: a-BI-li-ty, bi-O-lo-gy</li>
<li>On the ending <b>-ee, -eer, -ese, -ette</b>: en-gi-NEER, Chi-NESE (exception: com-MIT-tee)</li>
<li>Noun first, verb second: an IM-port / to im-PORT; a RE-cord / to re-CORD</li></ul>
<h3>Practise aloud</h3><p>Clap on the stressed syllable. Check any doubt in a pronouncing dictionary; do not guess from spelling.</p>` },
    { topic: "emphatic", title: "Emphatic stress", html: `
<p>Stressing one word signals a <b>contrast</b> with something else that was said or assumed.</p>
<p><i>MUSA broke the chair</i> answers "Who broke it?". <i>Musa broke the CHAIR</i> answers "Did Musa break the table?".</p>
<h3>Method</h3><ol><li>Note the capitalised word.</li><li>Pick the question that is <b>wrong about exactly that word</b> and right about everything else.</li></ol>` }
  ];

  // Longer diagnostic: questions per topic (53 in all; the reading text is left out).
  const DIAGNOSTIC = [["comprehension", 5], ["cloze", 10], ["interpretation", 4], ["antonyms", 4], ["synonyms", 4], ["concord", 4], ["tenses", 4], ["grammar", 4], ["spelling", 3], ["vowels", 2], ["consonants", 2], ["rhymes", 2], ["wordstress", 3], ["emphatic", 2]];

  window.CONTENT = { TOPICS, BLUEPRINT, QUESTIONS, LESSONS, DIAGNOSTIC, add };
})();
