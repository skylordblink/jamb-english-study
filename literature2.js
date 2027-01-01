// Literature set works that are old enough to be in the public domain.
// Notes and questions are original to this app. None is a JAMB past question.
// In every question the FIRST option is the correct one.
(function () {
  const C = window.CONTENT;
  const topic = (id, name, lesson, rows) => {
    C.TOPICS[id] = { name, section: "L3", subject: "literature" };
    C.LESSONS.push({ topic: id, title: name, html: lesson });
    C.add(id, rows);
  };

  topic("santonyplot", "Antony and Cleopatra: plot", `
<p>Shakespeare's tragedy in five acts. It moves between <b>Egypt</b> and <b>Rome</b>. Read the play itself; these notes only help you follow it.</p>
<h3>The story</h3><ul>
<li>The Roman world is ruled by three <b>triumvirs</b>: Mark Antony, Octavius Caesar and Lepidus.</li>
<li>Antony stays in Alexandria with Cleopatra, neglecting Rome. His wife <b>Fulvia</b> dies and the threat from <b>Pompey</b> calls him back.</li>
<li>To repair the alliance Antony marries Caesar's sister <b>Octavia</b>. Cleopatra is furious and strikes the messenger who brings the news.</li>
<li>Antony returns to Egypt. War follows. At <b>Actium</b> Antony fights at sea against advice; Cleopatra's ships flee and he follows her.</li>
<li><b>Enobarbus</b> deserts to Caesar. Antony sends his treasure after him, and Enobarbus dies broken by remorse.</li>
<li>After a brief success Antony is defeated and blames Cleopatra. She hides in her <b>monument</b> and sends word that she is dead.</li>
<li><b>Eros</b> kills himself instead of killing Antony. Antony falls on his own sword, is lifted into the monument and dies with Cleopatra.</li>
<li>Learning that Caesar means to parade her in Rome, Cleopatra kills herself with <b>asps</b> brought in a basket of figs. Her women <b>Iras</b> and <b>Charmian</b> die too.</li></ul>`, [
    ["Who are the three triumvirs at the start of the play?", "Antony, Octavius Caesar and Lepidus|Antony, Pompey and Enobarbus|Caesar, Brutus and Cassius|Antony, Eros and Dolabella", "The three who share the Roman world."],
    ["Antony marries Octavia mainly to", "strengthen his alliance with Caesar|gain the throne of Egypt|please Cleopatra|end his friendship with Lepidus", "A political marriage."],
    ["Octavia is Octavius Caesar's", "sister|wife|daughter|mother", "His sister."],
    ["Cleopatra reacts to news of Antony's marriage by", "attacking the messenger|sending a wedding gift|leaving Egypt for Rome|joining Pompey", "She strikes him."],
    ["The decisive sea battle is fought at", "Actium|Alexandria's market|Philippi|Carthage", "Actium."],
    ["At Actium, Antony is disgraced because he", "follows Cleopatra's fleeing ship|refuses to leave Rome|surrenders to Pompey|falls ill before the battle", "He abandons the fight."],
    ["When Enobarbus deserts, Antony", "sends his treasure after him|orders his family killed|ignores him completely|follows him to Caesar", "His generosity breaks Enobarbus."],
    ["Cleopatra's false report that she is dead leads Antony to", "try to take his own life|return to Octavia|make peace with Caesar|sail to Rome", "He falls on his sword."],
    ["Cleopatra dies from", "the bite of asps|a sword wound|drowning|a Roman execution", "Snakes in a basket of figs."],
    ["Cleopatra chooses death partly to avoid", "being displayed in Caesar's triumph in Rome|marrying Pompey|losing her women to Antony|fighting another sea battle", "She refuses public humiliation."]
  ]);

  topic("santonythemes", "Antony and Cleopatra: people and themes", `
<h3>Characters</h3><ul>
<li><b>Antony</b>: great soldier, generous, torn between duty and passion.</li>
<li><b>Cleopatra</b>: Queen of Egypt; clever, changeable, dramatic; dies with dignity.</li>
<li><b>Octavius Caesar</b>: cool, calculating, politically successful; Antony's foil.</li>
<li><b>Enobarbus</b>: Antony's blunt friend and commentator.</li>
<li><b>Lepidus</b>: the weak third triumvir. <b>Octavia</b>: quiet and loyal.</li></ul>
<h3>Themes</h3><p>Love against duty; <b>Rome</b> (order, discipline) against <b>Egypt</b> (pleasure, feeling); honour and reputation; loyalty and betrayal; power and politics.</p>
<h3>Lines to know</h3><ul>
<li>"Age cannot wither her, nor custom stale / Her infinite variety." (Enobarbus on Cleopatra)</li>
<li>"The barge she sat in, like a burnish'd throne, / Burn'd on the water." (Enobarbus)</li>
<li>"I am dying, Egypt, dying." (Antony)</li>
<li>"Give me my robe, put on my crown; I have / Immortal longings in me." (Cleopatra)</li></ul>`, [
    ["\"Age cannot wither her, nor custom stale her infinite variety\" is said by", "Enobarbus|Antony|Caesar|Charmian", "Praising Cleopatra."],
    ["\"I am dying, Egypt, dying\" is spoken by Antony to", "Cleopatra|the land of Egypt's army|Octavia|Iras", "Egypt is Cleopatra, its queen."],
    ["\"Egypt\" used for Cleopatra is an example of", "metonymy|onomatopoeia|litotes|pun on a number", "The ruler named by the country."],
    ["\"The barge she sat in, like a burnish'd throne\" contains a", "simile|euphemism|dirge|paradox about death", "Uses like."],
    ["The character who best serves as a foil to Antony is", "Octavius Caesar|Eros|Iras|the clown", "Cool calculation against passion."],
    ["In the play, Rome chiefly stands for", "duty, order and political ambition|pleasure and idleness|magic and dreams|rural peace", "Set against Egypt."],
    ["A central conflict in the play is between", "love and public duty|youth and school|farmers and traders|religion and science", "Antony's dilemma."],
    ["\"I have immortal longings in me\" is said as Cleopatra", "prepares for death|meets Antony for the first time|hears of Fulvia's death|sails from Actium", "She dresses as a queen to die."],
    ["The play belongs to the genre of", "tragedy|farce|comedy of manners|opera", "The heroes fall and die."],
    ["The triumvir shown as the weakest is", "Lepidus|Antony|Caesar|none of them", "He is pushed aside."]
  ]);

  topic("sbyron", "Byron: She Walks in Beauty", `
<p><b>Lord Byron</b>, English Romantic poet. Written in 1814 and published in <i>Hebrew Melodies</i> (1815). Keep the poem beside you: it is short and worth learning by heart.</p>
<h3>Meaning</h3><p>The speaker admires a woman whose beauty joins <b>darkness and light</b> in perfect balance, and whose looks show a good, peaceful mind.</p>
<ul><li>Stanza 1: her beauty is like a clear starry night.</li><li>Stanza 2: one shade more or less would spoil it; her face shows sweet, pure thoughts.</li><li>Stanza 3: her smiles and colour tell of a life of goodness and an innocent heart.</li></ul>
<h3>Form and devices</h3><p>Three stanzas of six lines, rhyming <b>ababab</b>, mostly iambic tetrameter. <b>Simile</b> ("like the night"), <b>alliteration</b> ("cloudless climes and starry skies"), <b>contrast</b> of dark and bright.</p>
<p><b>Theme</b>: outward beauty reflecting inner goodness. <b>Tone</b>: calm admiration.</p>`, [
    ["\"She walks in beauty, like the night\" contains a", "simile|metaphor only|apostrophe|pun", "Uses like."],
    ["\"Cloudless climes and starry skies\" shows", "alliteration|onomatopoeia|litotes|irony", "Repeated initial sounds."],
    ["The woman's beauty is presented as a balance of", "dark and light|youth and age|wealth and poverty|noise and silence", "The best of dark and bright."],
    ["How many stanzas does the poem have?", "three|two|four|six", "Three."],
    ["Each stanza of the poem has", "six lines|four lines|fourteen lines|eight lines", "Sestets."],
    ["The rhyme scheme of each stanza is", "ababab|aabbcc|abcabc|abba cd", "Alternate rhyme."],
    ["The speaker's tone is best described as", "admiring|angry|mocking|mournful", "Calm praise."],
    ["In the poem, the woman's outward looks suggest", "inner goodness and peace|hidden cruelty|great wealth|a love of war", "A mind at peace."],
    ["Byron belongs to which literary movement?", "Romanticism|Metaphysical poetry|Negritude|Modernist drama", "An English Romantic."],
    ["The main theme of the poem is", "the harmony of physical and moral beauty|the horror of battle|the journey of a sailor|the greed of rulers", "Beauty and goodness."]
  ]);

  topic("schaucer", "Chaucer: The Nun's Priest's Tale", `
<p>From <i>The Canterbury Tales</i> by <b>Geoffrey Chaucer</b>. The syllabus sets a <b>shortened</b> version, so check these notes against your copy.</p>
<h3>Story</h3><ul>
<li>A poor widow keeps a rooster, <b>Chauntecleer</b>, who lives with seven hens. His favourite is <b>Pertelote</b>.</li>
<li>He dreams of a dog-like, reddish beast that wants to seize him.</li>
<li>Pertelote mocks his fear, blames his stomach and advises herbs. He argues that dreams can warn, then ignores his own warning.</li>
<li>A fox, <b>Russell</b>, flatters his singing. Chauntecleer stretches his neck and shuts his eyes, and the fox grabs him.</li>
<li>The widow and neighbours give chase. Chauntecleer persuades the fox to boast at them; when the fox opens his mouth, the cock flies into a tree.</li></ul>
<h3>Form, themes, lessons</h3><p>A <b>beast fable</b> told in a <b>mock-heroic</b> style, in rhyming couplets. Themes: pride, flattery, dreams and warning. Lessons: beware of flatterers; do not shut your eyes when you should watch; do not open your mouth when you should keep quiet.</p>`, [
    ["The Nun's Priest's Tale is part of", "The Canterbury Tales|Paradise Lost|Hebrew Melodies|Antony and Cleopatra", "Chaucer's collection."],
    ["The rooster in the tale is called", "Chauntecleer|Russell|Pertelote|Enobarbus", "The cock."],
    ["Pertelote is", "Chauntecleer's favourite hen|the widow|the fox|the narrator's horse", "His favourite."],
    ["Chauntecleer's dream warns him of", "a beast that wants to seize him|a great flood|a fire in the house|the death of the widow", "The fox."],
    ["The fox traps Chauntecleer mainly through", "flattery|a net|poisoned food|threats", "He praises his singing."],
    ["Chauntecleer escapes when the fox", "opens his mouth to speak|falls asleep|is shot by the widow|sets him down to drink", "Out-tricked."],
    ["A story in which animals act like people to teach a lesson is a", "beast fable|sonnet|elegy|biography", "Beast fable."],
    ["Treating a farmyard rooster's troubles in grand, heroic language is", "mock-heroic|blank verse|stream of consciousness|dirge", "Comic grandeur."],
    ["A lesson of the tale is to", "beware of flattery|trust every stranger|never dream|avoid singing forever", "Flattery endangers."],
    ["The owner of the rooster is", "a poor widow|a rich knight|a nun|a Roman general", "A widow with a small farm."]
  ]);
})();
