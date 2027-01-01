// Literature in English: genres, literary terms and unseen appreciation (no set books needed).
// Topics follow the official IBASS syllabus. Lessons, passages and questions are original to this app.
// None is a JAMB past question. In every question the FIRST option is the correct one.
(function () {
  const C = window.CONTENT;
  const topic = (section, id, name, lesson, rows) => {
    C.TOPICS[id] = { name, section, subject: "literature" };
    C.LESSONS.push({ topic: id, title: name, html: lesson });
    if (rows) C.add(id, rows);
  };

  topic("L1", "ldrama", "Types of drama", `
<p><b>Drama</b> is a story written to be acted on stage.</p>
<ul><li><b>Tragedy</b>: serious; a noble hero falls, often through a <b>tragic flaw</b>. The audience feels pity and fear (<b>catharsis</b>).</li>
<li><b>Comedy</b>: light, amusing, ends happily.</li>
<li><b>Tragicomedy</b>: mixes both; serious events but a happy or mixed ending.</li>
<li><b>Melodrama</b>: exaggerated feelings, clear heroes and villains, sensational action.</li>
<li><b>Farce</b>: absurd situations and rough physical humour.</li>
<li><b>Opera</b>: drama that is mainly sung to music.</li></ul>`, [
    ["A play in which a noble hero falls, often through a personal weakness, is a", "tragedy|comedy|farce|opera", "The fall of the hero marks tragedy."],
    ["The weakness that leads to a tragic hero's downfall is the", "tragic flaw|denouement|soliloquy|prologue", "Also called hamartia."],
    ["The release of pity and fear in an audience is", "catharsis|climax|irony|caricature", "Aristotle's term."],
    ["A play built on absurd situations and rough physical humour is a", "farce|tragedy|melodrama|masque of sorrow", "Farce."],
    ["A drama that is mainly sung is", "an opera|a mime|a farce|a monologue", "Opera."],
    ["A play with serious events that ends happily is often called a", "tragicomedy|tragedy|farce|dirge", "It blends both."],
    ["Exaggerated emotion with clear-cut heroes and villains is typical of", "melodrama|comedy of manners|blank verse|biography", "Melodrama."],
    ["A comedy usually ends", "happily|with the hero's death|in exile for all|without any action", "Happy endings."],
    ["A writer of plays is a", "playwright|novelist|biographer|lyricist only", "Playwright."],
    ["Drama differs from other genres mainly because it is meant to be", "performed|printed in columns|read silently only|written without characters", "Performance."]
  ]);

  topic("L1", "ltechnique", "Dramatic techniques", `
<ul><li><b>Dialogue</b>: talk between characters. <b>Monologue</b>: a long speech by one character to others.</li>
<li><b>Soliloquy</b>: a character speaks thoughts aloud while alone. <b>Aside</b>: words for the audience that other characters are taken not to hear.</li>
<li><b>Flashback</b>: a return to an earlier time.</li>
<li><b>Mime</b>: action without words.</li>
<li><b>Costume</b>, <b>décor</b> (scenery), music and dance help create character and setting.</li>
<li>A play is divided into <b>acts</b>, and acts into <b>scenes</b>.</li>
<li><b>Stage directions</b>: the writer's instructions to actors and director.</li></ul>`, [
    ["A speech in which a character, alone, reveals inner thoughts is a", "soliloquy|dialogue|prologue|chorus", "Alone on stage."],
    ["Words spoken to the audience but not meant for other characters are an", "aside|epilogue|act|overture", "An aside."],
    ["Conversation between characters is", "dialogue|mime|soliloquy|costume", "Dialogue."],
    ["Acting without words is", "mime|monologue|narration|recitation", "Mime."],
    ["A scene that takes the action back to an earlier time is a", "flashback|foreshadowing|climax|sub-plot", "Flashback."],
    ["The written instructions for movement and setting are", "stage directions|footnotes|stanzas|chapters", "Stage directions."],
    ["The major divisions of a play are called", "acts|stanzas|cantos|paragraphs", "Acts, then scenes."],
    ["The clothes worn by actors are the", "costume|décor|plot|diction", "Costume."],
    ["The scenery and stage furnishing are the", "décor|dialogue|theme|persona", "Décor."],
    ["A long speech by one character addressed to others is a", "monologue|soliloquy|aside|mime", "A soliloquy is spoken alone."]
  ]);

  topic("L1", "lprose", "Types of prose", `
<p><b>Prose</b> is ordinary written language, arranged in sentences and paragraphs.</p>
<h3>Fiction (imagined)</h3><ul><li><b>Novel</b>: long, many characters and incidents.</li><li><b>Novella</b>: shorter than a novel.</li><li><b>Short story</b>: brief, usually one main incident.</li></ul>
<h3>Non-fiction (factual)</h3><ul><li><b>Biography</b>: a life written by another person.</li><li><b>Autobiography</b>: a life written by that person.</li><li><b>Memoir</b>: the writer's memories of particular events or a period.</li></ul>
<p><b>Faction</b> combines fact and fiction.</p>`, [
    ["A person's life story written by that person is", "an autobiography|a biography|a novella|a fable", "Auto means self."],
    ["A life story written by someone else is a", "biography|autobiography|memoir by the subject|diary", "Biography."],
    ["A work that combines fact and fiction is", "faction|farce|an ode|an epic", "Fact + fiction."],
    ["A work of fiction shorter than a novel but longer than a short story is a", "novella|sonnet|memoir|monologue", "Novella."],
    ["Which is non-fiction?", "memoir|novel|short story|novella", "A memoir records real memories."],
    ["A short story usually centres on", "a single main incident|many generations|several long sub-plots|stage directions", "Brevity."],
    ["Ordinary written language in paragraphs is", "prose|verse|drama|rhyme", "Prose."],
    ["A long fictional narrative with developed characters is a", "novel|lyric|dirge|sketch of a stage", "Novel."],
    ["A writer of novels is a", "novelist|playwright|dramatist|choreographer", "Novelist."],
    ["A memoir differs from a full autobiography because it usually", "focuses on selected experiences|is entirely invented|is written in verse|has no narrator", "A part of the life."]
  ]);

  topic("L1", "lnarrative", "Narrative techniques and character", `
<h3>Point of view</h3><ul><li><b>First person</b>: "I", a narrator in the story.</li><li><b>Second person</b>: "you".</li><li><b>Third person</b>: "he, she, they".</li><li><b>Omniscient</b>: the narrator knows everyone's thoughts.</li><li><b>Stream of consciousness</b>: the flow of a mind's thoughts as they come.</li><li><b>Epiphany</b>: a sudden moment of insight.</li></ul>
<h3>Characters</h3><ul><li><b>Protagonist</b>: main character. <b>Antagonist</b>: opposes them.</li><li><b>Round</b>: complex, may change. <b>Flat</b>: one or two traits.</li><li><b>Foil</b>: contrasts with and highlights another.</li><li><b>Hero/heroine</b>, <b>villain</b>, <b>antihero</b> (a main figure lacking heroic qualities).</li></ul>
<h3>Story parts</h3><p><b>Plot</b> (arrangement of events), <b>setting</b> (time and place), <b>theme</b> (central idea), <b>conflict</b>, <b>climax</b>, <b>denouement</b> (final unravelling).</p>`, [
    ["A story told using \"I\" is in the", "first-person point of view|second-person point of view|third-person point of view|omniscient voice only", "I = first person."],
    ["A narrator who knows the thoughts of all characters is", "omniscient|unreliable by definition|dramatic|silent", "All-knowing."],
    ["A character who is complex and develops is", "round|flat|stock|absent", "Round."],
    ["A character who highlights another by contrast is a", "foil|narrator|chorus|patron", "Foil."],
    ["The character who opposes the main character is the", "antagonist|protagonist|confidant|narrator", "Antagonist."],
    ["The time and place of a story are its", "setting|theme|plot|diction", "Setting."],
    ["The central idea of a work is its", "theme|setting|costume|rhyme", "Theme."],
    ["A sudden moment of insight in a character is an", "epiphany|epilogue|epithet|elegy", "Epiphany."],
    ["The point of highest tension in a plot is the", "climax|exposition|prologue|setting", "Climax."],
    ["A main character who lacks the usual heroic qualities is an", "antihero|villain only|antagonist|understudy", "Antihero."]
  ]);

  topic("L1", "lpoetry", "Types of poetry", `
<ul><li><b>Sonnet</b>: 14 lines. <b>Petrarchan</b>: octave + sestet. <b>Shakespearean</b>: three quatrains + couplet.</li>
<li><b>Ode</b>: a dignified poem praising or addressing a subject.</li>
<li><b>Lyric</b>: short poem of personal feeling.</li>
<li><b>Elegy</b>: a poem of mourning. A <b>dirge</b> is a funeral song.</li>
<li><b>Ballad</b>: tells a story in simple stanzas, often with a refrain.</li>
<li><b>Panegyric</b>: high praise.</li>
<li><b>Epic</b>: long narrative of heroic deeds.</li>
<li><b>Blank verse</b>: unrhymed iambic pentameter. <b>Free verse</b>: no fixed metre or rhyme.</li>
<li><b>Terza rima</b>: three-line stanzas rhyming aba, bcb, cdc.</li></ul>`, [
    ["A poem of fourteen lines is a", "sonnet|ballad|epic|limerick", "Sonnet."],
    ["A poem mourning the dead is an", "elegy|ode|epic|epigram", "Elegy."],
    ["A long narrative poem about heroic deeds is an", "epic|lyric|elegy|epigram", "Epic."],
    ["A poem that tells a story in simple stanzas, often with a refrain, is a", "ballad|sonnet|ode|haiku", "Ballad."],
    ["A poem of high praise is a", "panegyric|dirge|satire|parody", "Panegyric."],
    ["Unrhymed iambic pentameter is", "blank verse|free verse|terza rima|doggerel", "Blank verse keeps a metre."],
    ["Three-line stanzas rhyming aba bcb cdc form", "terza rima|a Shakespearean sonnet|blank verse|a ballad stanza", "Interlocking rhyme."],
    ["A Shakespearean sonnet ends with a", "couplet|sestet|tercet|refrain of eight lines", "Rhymed pair."],
    ["The first eight lines of a Petrarchan sonnet are the", "octave|sestet|quatrain|couplet", "Octave."],
    ["A short poem expressing personal feeling is a", "lyric|epic|ballad|chronicle", "Lyric."]
  ]);

  topic("L1", "lsound", "Poetic devices and sound", `
<ul><li><b>Rhyme</b>: matching end sounds. <b>Rhythm</b>: pattern of stresses.</li>
<li><b>Alliteration</b>: repeated beginning consonant sounds. <b>Assonance</b>: repeated vowel sounds. <b>Consonance</b>: repeated consonants within or at the ends of words.</li>
<li><b>Onomatopoeia</b>: a word that imitates a sound.</li>
<li><b>Repetition</b>; <b>refrain</b> (a repeated line); <b>pun</b> (play on words).</li>
<li><b>Imagery</b>: language appealing to the senses.</li>
<li><b>Diction</b>: choice of words. <b>Persona</b>: the speaker in a poem.</li>
<li><b>Enjambment</b>: a sentence running over from one line to the next.</li></ul>`, [
    ["\"Big black bears bite\" mainly shows", "alliteration|assonance only|onomatopoeia|pun", "Repeated initial b."],
    ["A word that imitates a sound, such as \"hiss\", shows", "onomatopoeia|metaphor|enjambment|irony", "Sound word."],
    ["The repetition of vowel sounds, as in \"the rain in Spain\", is", "assonance|alliteration|rhythm only|refrain", "Same vowel."],
    ["The speaker in a poem is called the", "persona|playwright|publisher|foil", "Not always the poet."],
    ["A poet's choice of words is", "diction|décor|plot|metre", "Diction."],
    ["Language that appeals to the senses is", "imagery|refrain|caesura|stanza", "Imagery."],
    ["A line repeated at intervals is a", "refrain|couplet|prologue|foot", "Refrain."],
    ["A play on words with two meanings is a", "pun|simile|oxymoron|litotes", "Pun."],
    ["A sentence that runs on from one line to the next is", "enjambment|end-stop|rhyme|elision", "Run-on line."],
    ["A group of lines in a poem is a", "stanza|scene|chapter|paragraph", "Stanza."]
  ]);

  topic("L1", "lfigures", "Figures of speech", `
<ul><li><b>Simile</b>: comparison using like or as. <b>Metaphor</b>: says one thing is another.</li>
<li><b>Personification</b>: human qualities to non-humans. <b>Apostrophe</b>: addressing an absent person or thing.</li>
<li><b>Hyperbole</b>: exaggeration. <b>Litotes</b>: understatement by denying the opposite ("not bad").</li>
<li><b>Irony</b>: meaning the opposite. <b>Oxymoron</b>: joined opposites ("sweet sorrow"). <b>Paradox</b>: a seeming contradiction that holds truth.</li>
<li><b>Metonymy</b>: naming something by a thing closely linked ("the crown" for the monarch). <b>Synecdoche</b>: a part for the whole ("all hands").</li>
<li><b>Euphemism</b>: a gentle expression for something harsh.</li></ul>`, [
    ["\"She is as tall as a palm tree\" is a", "simile|metaphor|metonymy|paradox", "Uses as."],
    ["\"The man is a lion in battle\" is a", "metaphor|simile|litotes|apostrophe", "Direct identification."],
    ["\"The wind whispered to the trees\" is", "personification|hyperbole|euphemism|synecdoche", "Wind acts like a person."],
    ["\"I have told you a million times\" is", "hyperbole|litotes|irony|oxymoron", "Exaggeration."],
    ["\"Sweet sorrow\" is an example of", "oxymoron|simile|metonymy|onomatopoeia", "Joined opposites."],
    ["\"O Death, where is your sting?\" is an", "apostrophe|allusion to a pun only|euphemism|analogy of numbers", "Addressing death."],
    ["\"The crown has announced new taxes\" uses", "metonymy|simile|hyperbole|litotes", "Crown stands for the monarch."],
    ["\"We need more hands on the farm\" uses", "synecdoche|apostrophe|irony|pun", "Hands stand for workers."],
    ["Saying \"he passed away\" for \"he died\" is", "euphemism|hyperbole|paradox|sarcasm", "Softened."],
    ["\"He is no small fool\" is an example of", "litotes|simile|apostrophe|alliteration", "Understatement by negation."]
  ]);

  topic("L1", "lterms", "General literary terms", `
<ul><li><b>Foreshadowing</b>: hints of what is to come. <b>Suspense</b>: anxious waiting.</li>
<li><b>Symbolism</b>: something standing for a bigger idea.</li>
<li><b>Satire</b>: ridicule used to correct vice or folly.</li>
<li><b>Allusion</b>: a reference to a known person, event or work.</li>
<li><b>Allegory</b>: a story with a second, deeper meaning.</li>
<li><b>Dramatic irony</b>: the audience knows what a character does not.</li>
<li><b>Prologue</b>: opening section. <b>Epilogue</b>: closing section.</li>
<li><b>Theatre</b>: the place or art of performance.</li></ul>`, [
    ["Hints about later events are called", "foreshadowing|flashback|denouement|refrain", "It points ahead."],
    ["Ridicule meant to correct folly is", "satire|elegy|panegyric|allegory of praise", "Satire."],
    ["A dove standing for peace is an example of", "symbolism|onomatopoeia|enjambment|foil", "Symbol."],
    ["When the audience knows what a character does not, we have", "dramatic irony|soliloquy|suspense of the actor|blank verse", "Dramatic irony."],
    ["A story with a hidden second meaning is an", "allegory|epigram|aside|overture", "Allegory."],
    ["A reference to a well-known story or person is an", "allusion|illusion|elision|aside", "Do not confuse with illusion."],
    ["The anxious wait to know what happens next is", "suspense|catharsis|exposition|diction", "Suspense."],
    ["The introductory section of a work is the", "prologue|epilogue|sestet|climax", "Pro = before."],
    ["The concluding section added after the main action is the", "epilogue|prologue|exposition|octave", "Epilogue."],
    ["The main character of a work is the", "protagonist|antagonist|narrator in every case|foil", "Protagonist."]
  ]);

  topic("L2", "lappreciation", "Unseen appreciation", `
<p>The exam gives short extracts you have not seen. Work in this order:</p>
<ol><li>Read once for the general meaning.</li><li>Ask <b>who is speaking, to whom, about what</b>.</li><li>Note the <b>mood</b> (the feeling of the piece) and <b>tone</b> (the speaker's attitude).</li><li>Find the devices: comparisons, sound, repetition.</li><li>Answer from the extract, not from guesswork.</li></ol>`);

  C.add("lappreciation", [
    ["The dominant figure of speech in \"the sun ... sharpens his knives\" is", "personification|litotes|synecdoche|euphemism", "The sun is given a human action."],
    ["\"My mother's hands are cracked like the river bed\" is a", "simile|metaphor|apostrophe|pun", "Uses like."],
    ["The mood of the poem is best described as one of", "hardship and quiet endurance|wild celebration|mockery|romantic joy", "Heat, cracked hands, yet she keeps planting."],
    ["The line \"Still she plants\" suggests the woman's", "perseverance|laziness|anger at her child|wish to travel", "She carries on."]
  ], `At noon the sun comes down and sharpens his knives.
My mother's hands are cracked like the river bed.
No cloud. No word from the sky.
Still she plants.`);

  C.add("lappreciation", [
    ["The extract is told from the", "first-person point of view|second-person point of view|third-person point of view|omniscient point of view", "The narrator says I."],
    ["The narrator's repeated touching of the letter shows", "anxiety|boredom|pride|amusement", "Nervous behaviour."],
    ["The clock that \"seemed to hold its breath\" is an example of", "personification|hyperbole of size|metonymy|rhyme", "A clock cannot breathe."],
    ["The writer creates suspense mainly by", "delaying the opening of the letter|describing a feast|stating the result at once|using a chorus", "We wait to learn the news."]
  ], `I had read the name on the envelope six times. I turned it over, laid it on the table, and picked it up again. The clock on the wall seemed to hold its breath. Outside, my brother was calling me to eat, but I could not answer him. Whatever the letter said, I knew that one of my two lives would end when I opened it.`);

  C.add("lappreciation", [
    ["This extract is from a work of", "drama|prose fiction|a biography|a sonnet", "Speakers' names and stage directions."],
    ["The words spoken by BOLA with her face turned away are an", "aside|epilogue|soliloquy|chorus", "Meant for the audience."],
    ["The situation shows dramatic irony because", "the audience learns the money is gone while the Chief does not|the Chief has no money at all|Bola is not on stage|nobody speaks", "We know more than the Chief."],
    ["The Chief is presented as", "boastful and unaware|humble and careful|silent and wise|frightened of Bola", "He praises his own wisdom while deceived."]
  ], `CHIEF: (patting the empty box) No thief can outsmart a man of my wisdom. Here my gold sleeps, safe as a child.
BOLA: (aside) It sleeps indeed, but not in that box. My uncle took it at dawn.
CHIEF: Bring drinks! Tonight we celebrate my foresight.`);
})();
