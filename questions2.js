// Phase 2 questions. Original material, not JAMB past questions. First option is the correct one.
(function () {
  const add = window.CONTENT.add;
  const SYN = "Choose the word nearest in meaning to the word in capitals: ";
  const ANT = "Choose the word opposite in meaning to the word in capitals: ";
  const INT = "Choose the option that best explains: ";
  const VOW = "Which word has the same vowel sound as the capitalised part of ";
  const CON = "Which word has the same consonant sound as the capitalised letters in ";
  const WS = "Capitals show the stressed syllable. Choose the correct stress: ";
  const EM = "The capitalised word is stressed. Which question does the sentence answer?\n";

  add("synonyms", [
    [SYN + "The new law will CURTAIL public spending.", "reduce|increase|record|delay", "'Curtail' means cut down."],
    [SYN + "His account of the event was FABRICATED.", "invented|detailed|shortened|confirmed", "'Fabricated' means made up."],
    [SYN + "The nurse showed great COMPASSION.", "sympathy|skill|courage|patience", "'Compassion' is fellow feeling for those who suffer."],
    [SYN + "The evidence against him is OVERWHELMING.", "very strong|very weak|confusing|recent", "Too great to resist or deny."],
    [SYN + "She gave a CONCISE report.", "brief|correct|careless|long", "'Concise' means short and to the point."],
    [SYN + "The boy is very INQUISITIVE.", "curious|talkative|clever|rude", "'Inquisitive' means eager to find out."],
    [SYN + "Smoking is DETRIMENTAL to health.", "harmful|useful|common|unpleasant", "'Detrimental' means causing damage."],
    [SYN + "The governor will INAUGURATE the library.", "formally open|inspect|finance|close", "To inaugurate is to open or start officially."],
    [SYN + "The traders were APPREHENSIVE about the new tax.", "worried|angry|hopeful|ignorant", "'Apprehensive' means anxious about what may happen."],
    [SYN + "He made a DELIBERATE mistake.", "intentional|serious|careless|small", "'Deliberate' means done on purpose."],
    [SYN + "Good roads are INDISPENSABLE to trade.", "essential|helpful|expensive|unnecessary", "Cannot be done without."],
    [SYN + "The crowd DISPERSED after the rain began.", "scattered|gathered|cheered|complained", "'Disperse' means go in different directions."]
  ]);

  add("antonyms", [
    [ANT + "The task was TEDIOUS.", "interesting|boring|difficult|lengthy", "Tedious means dull and tiring."],
    [ANT + "He is known for his HONESTY.", "deceit|kindness|shyness|wisdom", "Deceit is the opposite of honesty."],
    [ANT + "The patient's condition has IMPROVED.", "deteriorated|recovered|changed|continued", "Deteriorate means become worse."],
    [ANT + "Food was ABUNDANT that year.", "scarce|plentiful|cheap|fresh", "Abundant means more than enough."],
    [ANT + "The chairman ACCEPTED the proposal.", "rejected|received|discussed|amended", "Reject is the opposite of accept."],
    [ANT + "Her manner is very COURTEOUS.", "rude|polite|quiet|formal", "Courteous means polite."],
    [ANT + "The officer's action was LAWFUL.", "illicit|legal|brave|official", "Illicit means forbidden."],
    [ANT + "We noticed a DECREASE in sales.", "rise|fall|change|pattern", "A rise is an increase."],
    [ANT + "He is an OPTIMIST.", "pessimist|idealist|realist|enthusiast", "A pessimist expects the worst."],
    [ANT + "The road is very NARROW here.", "broad|short|rough|straight", "Broad means wide."],
    [ANT + "The witness's story was CREDIBLE.", "implausible|believable|lengthy|moving", "Implausible means hard to believe."],
    [ANT + "Membership of the club is TEMPORARY.", "permanent|brief|voluntary|limited", "Permanent means lasting."]
  ]);

  add("interpretation", [
    [INT + "'The boy is too short to reach the shelf.'", "He cannot reach the shelf.|He can just reach the shelf.|He should not reach the shelf.|The shelf is short.", "'Too...to' carries a negative meaning."],
    [INT + "'Scarcely had she arrived when the meeting ended.'", "The meeting ended just after she arrived.|She arrived after the meeting ended.|The meeting ended before she set out.|She did not arrive.", "'Scarcely...when' shows immediate sequence."],
    [INT + "'Not all the students passed.'", "Some students failed.|No student passed.|All the students failed.|Only one student passed.", "'Not all' means at least some did not."],
    [INT + "'He has few friends.'", "He has hardly any friends.|He has several friends.|He has no friend at all.|He has many friends.", "'Few' without 'a' stresses smallness."],
    [INT + "'Unless you hurry, you will miss the bus.'", "If you do not hurry, you will miss the bus.|If you hurry, you will miss the bus.|You will miss the bus although you hurry.|You have missed the bus.", "'Unless' means 'if not'."],
    [INT + "'Femi visits us once in a blue moon.'", "He visits very rarely.|He visits every month.|He visits at night.|He visits without warning.", "The idiom means very seldom."],
    [INT + "'The councillor is sitting on the fence.'", "He will not take a side.|He is resting.|He supports both sides strongly.|He is in danger.", "The idiom means remaining undecided openly."],
    [INT + "'Losing that job was a blessing in disguise.'", "It seemed bad but turned out well.|It was a disaster.|He pretended to lose it.|He was blessed before losing it.", "Good hidden in apparent misfortune."],
    ["Name the figure of speech: 'The classroom was a zoo.'", "metaphor|simile|personification|euphemism", "A direct identification without 'like' or 'as'."],
    ["Name the figure of speech: 'The sun smiled on the village.'", "personification|simile|metonymy|oxymoron", "A human action is given to the sun."]
  ]);

  add("concord", [
    ["The secretary and treasurer ___ absent. (One person holds both posts.)", "is|are|were|have been", "One person, so the verb is singular."],
    ["Five kilometres ___ a long way to walk in this heat.", "is|are|were|have been", "A distance taken as one amount."],
    ["The quality of the mangoes ___ poor.", "was|were|are|have been", "The head noun is 'quality'."],
    ["Many a student ___ made that mistake.", "has|have|are|were", "'Many a' takes a singular verb."],
    ["Neither Bola nor I ___ going.", "am|is|are|be", "Agree with the nearer subject, 'I'."],
    ["The cattle ___ grazing near the road.", "are|is|was|has been", "'Cattle' is plural."]
  ]);

  add("tenses", [
    ["This time tomorrow, I ___ to Abuja.", "will be travelling|will travelled|have travelled|had travelled", "An action in progress at a future time."],
    ["She ___ here since morning, and she is still waiting.", "has been waiting|is waiting|waited|had waited", "Started in the past and still going on."],
    ["They ___ the match yesterday.", "won|have won|had been winning|have been winning", "A finished time takes the simple past."],
    ["No sooner had he sat down than the phone ___.", "rang|had rung|rings|has rung", "The second event is in the simple past."],
    ["I wish I ___ how to swim.", "knew|know|will know|am knowing", "A wish about the present uses the past form."],
    ["When the doctor arrived, the patient ___.", "had already died|has already died|already dies|will have died", "Earlier past event: past perfect."]
  ]);

  add("grammar", [
    ["In 'What she said surprised us', the capitalised group 'What she said' is a", "noun clause|adjectival clause|adverbial clause|noun phrase", "It has a verb and is the subject of 'surprised'."],
    ["In 'The house that he built has fallen', 'that he built' functions as", "an adjectival clause|a noun clause|an adverbial clause|a prepositional phrase", "It describes 'house'."],
    ["In 'He left because he was tired', 'because he was tired' is an adverbial clause of", "reason|time|condition|place", "It says why."],
    ["In 'The girl ran with great speed', 'with great speed' is", "an adverbial phrase|an adjectival phrase|a noun phrase|an adverbial clause", "No finite verb; it says how she ran."],
    ["'She gave me a book.' The pattern is", "subject, verb, object, object|subject, verb, object, complement|subject, verb, complement|subject, verb, adverb", "'Me' is the indirect object, 'a book' the direct."],
    ["'I came, but he had gone' is a ___ sentence.", "compound|simple|complex|compound-complex", "Two main clauses joined by 'but'."],
    ["In 'Swimming is good exercise', 'Swimming' is a", "noun|verb|adjective|adverb", "A gerund acting as subject."],
    ["I suggest that he ___ a doctor.", "see|sees|saw|seeing", "The subjunctive follows 'suggest that'."],
    ["The plural of 'criterion' is", "criteria|criterions|criterias|criterion's", "Greek plural."],
    ["He is senior ___ me in the office.", "to|than|than to|over than", "'Senior' takes 'to'."],
    ["Open the window, ___?", "will you|do you|isn't it|aren't you", "Tag after an imperative."],
    ["She rarely complains, ___?", "does she|doesn't she|is she|hasn't she", "'Rarely' is negative, so the tag is positive."],
    ["Choose the correctly punctuated sentence.", "The boys' shoes are wet.|The boy's shoes' are wet.|The boys shoe's are wet.|The boys shoes' are wet.", "Several boys: apostrophe after the s."],
    ["Choose the correctly punctuated sentence.", "The dog wagged its tail.|The dog wagged it's tail.|The dog wagged its' tail.|The dog, wagged its tail.", "Possessive 'its' has no apostrophe."],
    ["Choose the correctly capitalised sentence.", "We speak Yoruba on Sundays.|We speak yoruba on Sundays.|We speak Yoruba on sundays.|we speak Yoruba on Sundays.", "Languages and days take capitals."],
    ["The teacher gave us some useful ___.", "advice|advices|an advice|advises", "'Advice' is uncountable."]
  ]);

  add("spelling", [
    ["Choose the correctly spelt word.", "committee|commitee|comittee|committe", "Double m, double t, double e."],
    ["Choose the correctly spelt word.", "disappoint|dissapoint|disapoint|dissappoint", "dis + appoint."],
    ["Choose the correctly spelt word.", "conscientious|concientious|conscientous|consciencious", "Built on 'conscience'."],
    ["Choose the correctly spelt word.", "existence|existance|existense|exsistence", "Ends -ence."],
    ["Choose the correctly spelt word.", "questionnaire|questionaire|questionnair|questionare", "Double n, ending -aire."],
    ["Choose the correctly spelt word.", "liaison|liason|liasion|laison", "Two i's around the a."],
    ["Choose the correctly spelt word.", "pronunciation|pronounciation|pronuncation|pronounsiation", "The noun drops the 'o' of 'pronounce'."],
    ["Choose the correctly spelt word.", "receipt|reciept|receit|recipt", "'ei' after c, silent p."]
  ]);

  add("vowels", [
    [VOW + "shIp?", "women|sheep|machine|field", "/ɪ/: 'women' is /ˈwɪmɪn/."],
    [VOW + "cAt?", "plait|plate|calm|any", "/æ/: 'plait' is /plæt/."],
    [VOW + "hOt?", "wash|home|woman|wolf", "/ɒ/ as in 'wash'."],
    [VOW + "lAw?", "bought|boat|flow|shout", "/ɔː/ as in 'bought'."],
    [VOW + "fOOd?", "group|good|foot|blood", "/uː/ as in 'group'."],
    [VOW + "bOY?", "noise|buy|go|now", "/ɔɪ/."],
    [VOW + "nOW?", "plough|know|low|snow", "/aʊ/: 'plough' is /plaʊ/."],
    [VOW + "hERE?", "beer|heir|hair|her", "/ɪə/."]
  ]);

  add("consonants", [
    [CON + "siNG?", "tongue|sin|singe|range", "/ŋ/ as in 'tongue'."],
    [CON + "Yes?", "union|jest|gym|judge", "'Union' begins with /j/."],
    [CON + "Zoo?", "scissors|source|sure|cease", "'Scissors' has /z/ in the middle."],
    [CON + "Ch in 'CHaracter'?", "queue|chair|machine|church", "/k/."],
    ["In which word is the letter 'k' silent?", "knife|kite|sky|bake", "'kn' at the start is pronounced /n/."],
    ["In which word is the letter 't' silent?", "listen|list|after|water", "'Listen' is /ˈlɪsən/."],
    ["Which word begins with a cluster of three consonant sounds?", "straight|three|shrine|chrome", "/str/. 'Three', 'shrine' and 'chrome' begin with two sounds."],
    ["In which word is 'gh' pronounced /f/?", "rough|though|night|daughter", "'Rough' is /rʌf/."]
  ]);

  add("rhymes", [
    ["Which word rhymes with 'though'?", "sew|tough|bough|through", "All /əʊ/: though, sew."],
    ["Which word rhymes with 'said'?", "bread|paid|bead|raid", "/sed/ and /bred/."],
    ["Which word rhymes with 'break'?", "steak|beak|speak|creak", "Both end /eɪk/."],
    ["Which word rhymes with 'foot'?", "put|boot|shoot|cut", "Short /ʊt/."],
    ["Which word rhymes with 'won'?", "sun|on|gone|own", "'Won' sounds like 'one', /wʌn/."],
    ["Which word sounds the same as 'aisle'?", "isle|ail|ale|also", "Both /aɪl/."],
    ["Which word sounds the same as 'knight'?", "night|neat|net|knit", "Silent k and gh."],
    ["Which word sounds the same as 'flour'?", "flower|floor|flew|flow", "Both /ˈflaʊə/."]
  ]);

  add("wordstress", [
    [WS + "biology", "bi-O-lo-gy|BI-o-lo-gy|bi-o-LO-gy|bi-o-lo-GY", "-logy words stress the third syllable from the end."],
    [WS + "examination", "e-xa-mi-NA-tion|e-XA-mi-na-tion|E-xa-mi-na-tion|e-xa-MI-na-tion", "Stress before -tion."],
    [WS + "democracy", "de-MO-cra-cy|DE-mo-cra-cy|de-mo-CRA-cy|de-mo-cra-CY", "Third syllable from the end."],
    [WS + "democratic", "de-mo-CRA-tic|de-MO-cra-tic|DE-mo-cra-tic|de-mo-cra-TIC", "Stress before -ic."],
    [WS + "Japanese", "Ja-pa-NESE|JA-pa-nese|ja-PA-nese|JA-PA-nese", "-ese takes the stress."],
    [WS + "important", "im-POR-tant|IM-por-tant|im-por-TANT|IM-POR-tant", "Second syllable."],
    [WS + "ability", "a-BI-li-ty|A-bi-li-ty|a-bi-LI-ty|a-bi-li-TY", "-ity rule."],
    [WS + "understand", "un-der-STAND|UN-der-stand|un-DER-stand|UN-DER-stand", "Main stress on the last syllable."],
    ["Which word is stressed on the SECOND syllable?", "advise|promise|office|answer", "ad-VISE; the others stress the first."],
    ["Which word is stressed on the FIRST syllable?", "circus|canoe|hotel|police", "CIR-cus; the others stress the second."]
  ]);

  add("emphatic", [
    [EM + "Tola PAINTED the gate yesterday.", "Did Tola wash the gate yesterday?|Did Sola paint the gate yesterday?|Did Tola paint the door yesterday?|Did Tola paint the gate today?", "The action is being corrected."],
    [EM + "The farmer sold THREE goats.", "Did the farmer sell five goats?|Did the trader sell three goats?|Did the farmer buy three goats?|Did the farmer sell three rams?", "The number is being corrected."],
    [EM + "HIS sister won the prize.", "Did her sister win the prize?|Did his brother win the prize?|Did his sister lose the prize?|Did his sister win the race?", "'His' corrects whose sister."],
    [EM + "We met the bishop at the AIRPORT.", "Did you meet the bishop at the station?|Did you meet the pastor at the airport?|Did you see the bishop off at the airport?|Did they meet the bishop at the airport?", "The place is being corrected."],
    [EM + "MARY cooked the soup.", "Did Jane cook the soup?|Did Mary taste the soup?|Did Mary cook the rice?|Did Mary spill the soup?", "Only the person is wrong."],
    [EM + "The pupils read the BLUE book.", "Did the pupils read the red book?|Did the teachers read the blue book?|Did the pupils tear the blue book?|Did the pupils read the blue letter?", "The colour is being corrected."]
  ]);

  const P3 = "When the market in our town burnt down, officials spoke of rebuilding it within six months. Two years later, the traders still sell from wooden tables along the highway, where dust coats their goods and lorries pass an arm's length away. The officials blame a shortage of funds. The traders, who have paid a monthly levy throughout, find this explanation difficult to swallow. 'We are not asking for a palace,' one of them said, 'only for a roof and a place where our children will not be knocked down.'";
  add("comprehension", [
    ["The writer's main concern is", "the failure to rebuild the market as promised.|the cause of the fire.|the dust on the highway.|the behaviour of lorry drivers.", "The passage contrasts the promise with what happened."],
    ["The traders doubt the officials' explanation because they", "have continued to pay a levy.|saw the funds spent.|prefer the highway.|were promised a palace.", "Sentence four links the levy to their doubt."],
    ["'Difficult to swallow' means", "hard to believe.|painful to the throat.|too long to hear.|impossible to repeat.", "An idiom for something hard to accept."],
    ["'An arm's length away' suggests that the traders are", "in danger from passing lorries.|friendly with the drivers.|far from the road.|able to stop the lorries.", "Closeness to lorries implies danger."],
    ["The writer's attitude towards the traders is", "sympathetic.|mocking.|indifferent.|hostile.", "Their hardship and words are presented with sympathy."]
  ], P3);

  const P4 = "The mobile telephone has changed how many farmers sell their produce. Formerly, a farmer carried yams to market without knowing the price and often accepted whatever a middleman offered. Now a single call can reveal what yams fetch in three towns. This does not remove every difficulty: a bad road can still make the best market unreachable, and a flat battery silences the best-informed seller. Information, in other words, is useful only to those who are able to act on it.";
  add("comprehension", [
    ["According to the passage, farmers formerly accepted low offers mainly because they", "did not know the market price.|had too many yams.|liked the middlemen.|had bad telephones.", "Sentence two."],
    ["The writer mentions bad roads to show that", "information alone does not solve every problem.|telephones are useless.|yams should not be sold in towns.|middlemen repair roads.", "It is offered as a remaining difficulty."],
    ["'Fetch' as used in the passage means", "sell for.|go and bring.|weigh.|require.", "'What yams fetch' is their selling price."],
    ["'A flat battery silences the best-informed seller' means that", "without power the seller cannot get or use information.|informed sellers prefer silence.|batteries are sold in markets.|the seller loses his voice.", "A dead phone cuts off calls."],
    ["The best summary of the passage is that", "mobile telephones help farmers, but only where they can act on what they learn.|mobile telephones have ended farmers' problems.|farmers should stop using middlemen and roads.|yam prices differ from town to town.", "It joins the benefit and its limit."]
  ], P4);

  const P5 = "Reading is a habit that grows with ___(1)___. A child who is ___(2)___ with books at home usually finds school work ___(3)___ difficult. Such a child has met many words ___(4)___ the teacher introduces them. Parents need not be ___(5)___ to give this advantage; a few borrowed books and a quiet ___(6)___ will do. What matters is that reading should not be ___(7)___ as a punishment. A child who is forced to read ___(8)___ of playing because he has misbehaved soon learns to ___(9)___ the very thing that could have ___(10)___ him.";
  add("cloze", [
    ["Gap (1)", "practice|practise|practical|practised", "The noun is 'practice' in British English."],
    ["Gap (2)", "surrounded|surpassed|suspended|suppressed", "'Surrounded with books' means having many around."],
    ["Gap (3)", "less|fewer|lesser than|least of", "'Less difficult' compares degree."],
    ["Gap (4)", "before|until|unless|despite", "The words are met earlier than the lesson."],
    ["Gap (5)", "wealthy|wealth|wealthier than|wealthily", "An adjective follows 'be'."],
    ["Gap (6)", "corner|angle|edge|bend", "'A quiet corner' is the natural expression."],
    ["Gap (7)", "imposed|impose|imposing|imposes", "Passive: 'should not be imposed'."],
    ["Gap (8)", "instead|spite|front|account", "'Instead of' means in place of."],
    ["Gap (9)", "hate|enjoy|admire|prefer", "Punishment produces dislike."],
    ["Gap (10)", "enriched|enrich|riched|richly", "'Could have' takes a past participle."]
  ], P5);
})();
