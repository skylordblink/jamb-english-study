// Christian Religious Studies, Sections A and B. Themes and passages follow the official IBASS syllabus.
// Notes and questions are original to this app. None is a JAMB past question.
// In every question the FIRST option is the correct one.
(function () {
  const C = window.CONTENT;
  const add = section => (id, name, refs, notes, rows) => {
    C.TOPICS[id] = { name, section, subject: "crs" };
    C.LESSONS.push({ topic: id, title: name, html: `<p><b>Read:</b> ${refs}</p>\n${notes}` });
    C.add(id, rows);
  };
  const a = add("R1"), b = add("R2");

  a("rsovereign", "The sovereignty of God", "Gen. 1 and 2; Amos 9:5-6; Is. 45:5-12; Ps. 19:1-6; Jer. 18:1-16; Rom. 8:28", `
<p><b>Sovereignty</b> means God's supreme authority over all things: He creates and He controls.</p>
<h3>Order of creation (Gen. 1)</h3><ul><li>1 light</li><li>2 the sky (firmament)</li><li>3 dry land, seas and plants</li><li>4 sun, moon and stars</li><li>5 sea creatures and birds</li><li>6 land animals and human beings</li><li>7 God rested</li></ul>
<h3>Man's role</h3><p>Made in God's image; to multiply, rule other creatures and care for the garden.</p>
<h3>Over nations</h3><p>God is like a potter who can remake clay (Jer. 18). "There is no other" (Is. 45). All things work for good for those who love God (Rom. 8:28).</p>`, [
    ["God's sovereignty means His", "supreme authority over all creation|need for human help|rule over Israel only|power limited to heaven", "He is creator and controller."],
    ["According to Genesis 1, what was created first?", "light|plants|man|the sun", "Light came on the first day."],
    ["The sun, moon and stars were made on the", "fourth day|first day|third day|sixth day", "Day four."],
    ["Human beings were created on the", "sixth day|fifth day|fourth day|seventh day", "Day six, after the animals."],
    ["On the seventh day God", "rested and blessed it|created the birds|planted Eden|sent the flood", "He hallowed it."],
    ["Man was made in the", "image of God|image of the angels|likeness of the beasts|shape of the firmament", "Gen. 1:26-27."],
    ["In Genesis 2, the woman was made from the man's", "rib|dust|breath|side garment", "Gen. 2:21-22."],
    ["Jeremiah's visit to which workman showed God's control over nations?", "the potter|the carpenter|the smith|the weaver", "Jer. 18."],
    ["\"The heavens are telling the glory of God\" is from", "Psalm 19|Genesis 1|Amos 9|Romans 8", "Ps. 19:1."],
    ["Romans 8:28 teaches that for those who love God", "in everything God works for good|there is no suffering at all|riches are certain|the law saves", "God's purpose holds."]
  ]);

  a("rcovenant", "The covenant", "Gen. 6-9; 12:1-9; 17; 21:1-13; Ex. 19, 20, 24; Deut. 28; Jer. 31:31-34; Ezek. 36:25-28", `
<p>A <b>covenant</b> is a solemn agreement carrying promises and duties.</p>
<ul><li><b>Noah</b>: after the flood God promised never again to destroy the earth by flood. Sign: the <b>rainbow</b>.</li>
<li><b>Abraham</b>: called at 75 to leave Haran; promised land, descendants and blessing. Sign: <b>circumcision</b>. Isaac was born when he was 100.</li>
<li><b>Israel at Sinai</b>: through Moses; the <b>Ten Commandments</b>; sealed with blood. Obedience brings blessing, disobedience curses (Deut. 28).</li>
<li><b>New covenant</b>: God's law written on <b>hearts</b> (Jer. 31); a new heart and new spirit (Ezek. 36).</li></ul>`, [
    ["A covenant is", "a solemn agreement with promises and duties|a temple offering|a royal decree on taxes|a prophetic dream", "Both sides are bound."],
    ["The sign of God's covenant with Noah was", "the rainbow|circumcision|the Sabbath lamp|the ark of wood", "Gen. 9:13."],
    ["The sign of the covenant with Abraham was", "circumcision|the rainbow|unleavened bread|a pillar of fire", "Gen. 17."],
    ["God promised Noah never again to destroy the earth by", "flood|fire|famine|war", "Gen. 9:11."],
    ["How old was Abraham when Isaac was born?", "one hundred|seventy-five|ninety|forty", "Gen. 21:5."],
    ["God's covenant with Israel was made at", "Mount Sinai|Mount Carmel|Mount Nebo|Mount Moriah", "Ex. 19."],
    ["The mediator of the Sinai covenant was", "Moses|Aaron|Joshua|Samuel", "Moses."],
    ["Deuteronomy 28 sets out", "blessings for obedience and curses for disobedience|the order of creation|the duties of kings only|the story of Ruth", "Conditions of the covenant."],
    ["In Jeremiah's new covenant God's law will be written", "on people's hearts|on two stone tablets|on the temple walls|on a scroll for priests", "Jer. 31:33."],
    ["Ezekiel 36 promises", "a new heart and a new spirit|a new king of Assyria|a second flood|an end to prayer", "Inner renewal."]
  ]);

  a("rleaders", "Leadership qualities", "Gen. 37, 41, 45; Ex. 1-5, 12; Num. 13, 14, 27; Josh. 1, 6, 7, 24; Judg. 4, 6, 13, 16", `
<ul><li><b>Joseph</b>: sold by his brothers; faithful in Potiphar's house and prison; interpreted Pharaoh's dreams (seven years of plenty, seven of famine); governed Egypt wisely and forgave his brothers.</li>
<li><b>Moses</b>: called at the burning bush; with Aaron as spokesman led Israel out of Egypt; humble, patient, intercessor.</li>
<li><b>Joshua</b>: one of two faithful spies (with Caleb); succeeded Moses; took Jericho; renewed the covenant at Shechem.</li>
<li><b>Deborah</b>: prophetess and judge; with <b>Barak</b> defeated Sisera, who was killed by <b>Jael</b>.</li>
<li><b>Gideon</b>: tested God with a fleece; beat Midian with 300 men.</li>
<li><b>Samson</b>: a Nazirite of great strength, ruined through <b>Delilah</b>.</li></ul>`, [
    ["Joseph rose to power in Egypt after he", "interpreted Pharaoh's dreams|defeated Egypt in war|married Pharaoh's wife|built the pyramids", "Gen. 41."],
    ["Pharaoh's dreams foretold seven years of plenty followed by seven years of", "famine|war|flood|peace", "Gen. 41."],
    ["God called Moses from", "a burning bush|a whirlwind|a still pool|a cloud over the sea", "Ex. 3."],
    ["Who was appointed to speak for Moses?", "Aaron|Joshua|Caleb|Hur", "Ex. 4."],
    ["Which two spies urged Israel to enter the land?", "Joshua and Caleb|Moses and Aaron|Gideon and Barak|Eli and Samuel", "Num. 14."],
    ["The city whose walls fell before Joshua was", "Jericho|Ai|Shechem|Hebron", "Josh. 6."],
    ["The judge who went with Barak against Sisera was", "Deborah|Jael|Hannah|Miriam", "Judg. 4."],
    ["Sisera was killed by", "Jael|Deborah|Barak|Gideon", "With a tent peg."],
    ["Gideon defeated the Midianites with", "three hundred men|ten thousand men|his family of twelve|the ark only", "Judg. 7."],
    ["Samson's strength left him when", "his hair was shaved|he prayed in the temple|he crossed the Jordan|he gave up his sword", "The Nazirite vow was broken."]
  ]);

  a("rprovidence", "Providence, guidance and protection", "Ex. 13:17-22; 14; 16; 17:1-7; Josh. 8:1-22; 1 Kgs 17:1-16; Dan. 6:16-23; Ps. 91; Num. 20:1-13", `
<h3>Guidance</h3><p>God led Israel by a <b>pillar of cloud</b> by day and <b>fire</b> by night, and guided Joshua in the ambush at Ai.</p>
<h3>Protection</h3><p>The crossing of the <b>Red Sea</b>; Daniel in the lions' den; Psalm 91's picture of God as refuge.</p>
<h3>Provision</h3><p><b>Manna</b> and quails; water from the <b>rock</b> (Rephidim and Meribah); Elijah fed by <b>ravens</b> at the brook Cherith and by the widow of <b>Zarephath</b>.</p>
<p>God still provides for people today, and calls them to trust Him.</p>`, [
    ["God led Israel at night by", "a pillar of fire|a star in the east|the light of the moon|an angel with a lamp", "Ex. 13:21."],
    ["By day God guided Israel with a pillar of", "cloud|fire|stone|salt", "Ex. 13:21."],
    ["Israel escaped the Egyptian army by crossing the", "Red Sea|Jordan|Nile|Dead Sea", "Ex. 14."],
    ["The bread God provided in the wilderness was called", "manna|unleavened cake|shewbread|barley meal", "Ex. 16."],
    ["At Rephidim water came from a", "rock|well dug by Joshua|cloud|tree", "Ex. 17."],
    ["Elijah was fed at the brook Cherith by", "ravens|doves|angels with fish|shepherds", "1 Kgs 17:6."],
    ["The widow who shared her last meal with Elijah lived at", "Zarephath|Bethlehem|Shunem|Nain", "1 Kgs 17."],
    ["Daniel was protected when God", "shut the lions' mouths|put out a furnace|opened the sea|sent ravens", "Dan. 6:22."],
    ["Psalm 91 chiefly teaches", "God's protection of those who trust Him|the order of creation|the duties of priests|the fall of Jerusalem", "God is refuge."],
    ["At Ai, Joshua won by means of", "an ambush|a wall-shaking shout|a single combat|a treaty", "Josh. 8."]
  ]);

  a("rparents", "Parental responsibility", "1 Sam. 2-4; 8; 2 Sam. 13, 15, 18, 19:1-8; 1 Kgs 15:9-15; Deut. 6:4-9; Prov. 22:6; 31:10-31", `
<ul><li><b>Eli</b>: failed to restrain his sons <b>Hophni</b> and <b>Phinehas</b>, who abused the priesthood. Both died in battle, the ark was captured and Eli fell and died.</li>
<li><b>Samuel</b>: his sons Joel and Abijah took bribes, so the elders asked for a king.</li>
<li><b>David</b>: did not discipline well; <b>Amnon</b> violated Tamar, <b>Absalom</b> killed Amnon and later rebelled.</li>
<li><b>Asa</b>: pleased God by removing idols, even removing <b>Maacah</b> as queen mother.</li></ul>
<p>Parents should teach God's word diligently (Deut. 6) and train a child in the right way (Prov. 22:6).</p>`, [
    ["Eli's two sons were", "Hophni and Phinehas|Joel and Abijah|Amnon and Absalom|Nadab and Abihu", "1 Sam. 2."],
    ["Eli's main failure was that he", "did not restrain his wicked sons|worshipped Baal|sold the temple|refused to teach Samuel", "1 Sam. 3:13."],
    ["When Eli's sons died in battle, the Israelites also lost the", "ark of God|crown of Saul|city of Jerusalem|tablets to Egypt", "The Philistines took it."],
    ["Samuel's sons were guilty of", "taking bribes|building idols at Dan|killing a prophet|leading a revolt", "1 Sam. 8:3."],
    ["Because of Samuel's sons, the elders asked for a", "king|new priest|temple|census", "1 Sam. 8:5."],
    ["Which son of David rebelled against him?", "Absalom|Solomon|Nathan|Jonathan", "2 Sam. 15."],
    ["Absalom killed Amnon because Amnon had", "violated Tamar|stolen the throne|insulted David|worshipped idols", "2 Sam. 13."],
    ["King Asa pleased God mainly by", "removing idols from the land|taxing the people|building a navy|marrying foreign wives", "1 Kgs 15."],
    ["\"Train up a child in the way he should go\" is from", "Proverbs|Psalms|Deuteronomy|Ecclesiastes", "Prov. 22:6."],
    ["Deuteronomy 6 tells parents to", "teach God's commands diligently to their children|leave teaching to priests only|send children to kings|avoid speaking of the law", "Deut. 6:7."]
  ]);

  a("robedience", "Obedience and disobedience", "Gen. 22:1-19; 2:15-25; 3; Dan. 3; 1 Sam. 30:1-20; 10, 15, 31; Ex. 16:22-30; 32; Num. 20:7-12; Deut. 34:1-6", `
<h3>Obedience and reward</h3><ul><li><b>Abraham</b> was ready to offer Isaac; God provided a ram and renewed the blessing.</li><li><b>Shadrach, Meshach and Abednego</b> refused the golden image and were saved from the furnace.</li><li><b>David</b> at Ziklag sought God, pursued the raiders and recovered all.</li></ul>
<h3>Disobedience and consequences</h3><ul><li><b>Adam and Eve</b> ate the forbidden fruit and were driven from Eden.</li><li>Some gathered <b>manna</b> on the Sabbath.</li><li>The <b>golden calf</b>: Moses broke the tablets and many died.</li><li><b>Moses</b> struck the rock; he saw the land but did not enter it.</li><li><b>Saul</b> spared Agag and the best animals; he was rejected. "To obey is better than sacrifice."</li></ul>`, [
    ["On Mount Moriah God provided which animal in place of Isaac?", "a ram|a goat|a calf|a dove", "Gen. 22:13."],
    ["Shadrach, Meshach and Abednego refused to", "worship the golden image|eat any food|serve the king at all|leave Babylon", "Dan. 3."],
    ["David's men lost their families at", "Ziklag|Hebron|Gilgal|Endor", "1 Sam. 30."],
    ["Adam and Eve's punishment included", "being driven out of Eden|a forty-day flood|exile to Babylon|loss of speech", "Gen. 3:23."],
    ["The golden calf was made by", "Aaron|Moses|Joshua|Korah", "Ex. 32."],
    ["On seeing the golden calf Moses", "broke the tablets|returned to Egypt|offered incense to it|struck Aaron dead", "Ex. 32:19."],
    ["Moses was not allowed to enter Canaan because he", "did not honour God at the waters of Meribah|built the golden calf|refused to leave Egypt|married a Midianite", "Num. 20:12."],
    ["Moses saw the promised land from Mount", "Nebo|Carmel|Horeb|Gilboa", "Deut. 34."],
    ["\"To obey is better than sacrifice\" was said by", "Samuel to Saul|Nathan to David|Elijah to Ahab|Moses to Aaron", "1 Sam. 15:22."],
    ["Saul disobeyed by sparing", "Agag and the best livestock|Goliath and his armour|David and Jonathan|the priests of Nob", "1 Sam. 15."]
  ]);

  a("rdavid", "A man after God's own heart", "1 Sam. 16, 17, 24, 26; 2 Sam. 2, 11, 12; Ps. 51, 130", `
<ul><li>Youngest son of <b>Jesse</b>, a shepherd, anointed by <b>Samuel</b> at Bethlehem.</li>
<li>Played the harp for Saul; killed <b>Goliath</b>; friend of <b>Jonathan</b>.</li>
<li><b>Submission</b>: twice spared Saul, the Lord's anointed (a cave at En-gedi; taking his spear and water jar).</li>
<li>Made king of Judah at <b>Hebron</b>.</li>
<li><b>Sin</b>: adultery with <b>Bathsheba</b> and the death of her husband <b>Uriah</b>. <b>Nathan</b> rebuked him with a parable of a ewe lamb.</li>
<li><b>Repentance</b>: "I have sinned"; Psalm 51. He was forgiven but the child died.</li></ul>`, [
    ["David was anointed by", "Samuel|Nathan|Eli|Abiathar", "1 Sam. 16."],
    ["David's father was", "Jesse|Kish|Boaz|Saul", "Jesse of Bethlehem."],
    ["Before he became king David was", "a shepherd|a carpenter|a fisherman|a tax collector", "He kept sheep."],
    ["David killed Goliath with", "a sling and a stone|Saul's sword at first|a spear|a bow", "1 Sam. 17."],
    ["David refused to kill Saul because Saul was", "the Lord's anointed|his own father|stronger than him|a prophet", "1 Sam. 24."],
    ["Bathsheba's husband was", "Uriah|Joab|Abner|Nabal", "2 Sam. 11."],
    ["The prophet who confronted David was", "Nathan|Gad|Elijah|Samuel", "2 Sam. 12."],
    ["Nathan's parable was about", "a poor man's ewe lamb|a lost coin|a vineyard on a hill|two builders", "2 Sam. 12:1-4."],
    ["The psalm linked with David's repentance is", "Psalm 51|Psalm 23|Psalm 91|Psalm 19", "A plea for mercy."],
    ["David's response to Nathan's rebuke was to", "confess his sin|deny everything|imprison the prophet|blame Bathsheba", "\"I have sinned against the Lord.\""]
  ]);

  a("rdecisions", "Decision making", "1 Sam. 28:3-25; 1 Kgs 3:3-28; 4:29-34; 8; 9:15-23; 11; 12:1-20", `
<ul><li><b>Saul</b>, afraid of the Philistines and getting no answer from God, consulted a <b>medium at Endor</b>. Samuel's message: Saul would die.</li>
<li><b>Solomon</b> asked God for an understanding mind at <b>Gibeon</b>; showed it in judging two women who claimed one baby; built and dedicated the temple.</li>
<li><b>Unwise policies</b>: forced labour, heavy burdens, many foreign wives and their gods. The prophet <b>Ahijah</b> tore a garment into twelve and gave Jeroboam ten.</li>
<li><b>Rehoboam</b> rejected the elders' advice for that of young men. The kingdom divided at <b>Shechem</b>.</li></ul>`, [
    ["When God gave him no answer, Saul consulted", "a medium at Endor|Nathan the prophet|the Urim at Gibeon again|his son David", "1 Sam. 28."],
    ["The spirit Saul asked to be brought up was that of", "Samuel|Moses|Eli|Jonathan", "1 Sam. 28:11."],
    ["Solomon asked God for", "wisdom to govern|long life|great wealth|victory over enemies", "1 Kgs 3."],
    ["God appeared to Solomon in a dream at", "Gibeon|Bethel|Shiloh|Hebron", "1 Kgs 3:5."],
    ["Solomon's wisdom is shown in the case of", "two women claiming one child|a stolen vineyard|a lost axe head|a widow's oil", "1 Kgs 3:16-28."],
    ["Solomon's heart was turned to other gods by his", "foreign wives|soldiers|priests|brothers", "1 Kgs 11."],
    ["The prophet who gave Jeroboam ten pieces of a garment was", "Ahijah|Elijah|Nathan|Amos", "1 Kgs 11:31."],
    ["Rehoboam took the advice of", "the young men who grew up with him|the old counsellors|Jeroboam|the high priest", "1 Kgs 12."],
    ["The result of Rehoboam's decision was", "the division of the kingdom|the building of the temple|peace with Egypt|the return from exile", "Ten tribes left."],
    ["The first king of the northern kingdom was", "Jeroboam|Rehoboam|Ahab|Omri", "1 Kgs 12:20."]
  ]);

  b("rgreed", "Greed and its effects", "1 Kgs 21; 22:1-40; 2 Kgs 9:30-37; 5:1-27; cf. Josh. 7", `
<p><b>Greed</b> is an excessive desire for more than one needs or has a right to.</p>
<ul><li><b>Ahab</b> wanted <b>Naboth's vineyard</b> at Jezreel. <b>Jezebel</b> arranged false witnesses and Naboth was stoned. Elijah pronounced judgment: Ahab died in battle at <b>Ramoth-gilead</b>; Jezebel was thrown from a window.</li>
<li><b>Gehazi</b>, Elisha's servant, ran after <b>Naaman</b>, who had been healed, and got silver and clothes by lying. Naaman's leprosy came upon him.</li>
<li>Compare <b>Achan</b>, who took devoted things at Jericho (Josh. 7).</li></ul>`, [
    ["Ahab coveted the vineyard of", "Naboth|Naaman|Nabal|Obadiah", "1 Kgs 21."],
    ["Naboth refused to give up the vineyard because it was", "his inheritance from his fathers|already sold|part of the temple|too small", "1 Kgs 21:3."],
    ["Who arranged Naboth's death?", "Jezebel|Ahab's army captain|Gehazi|Jehu", "False witnesses."],
    ["The prophet who condemned Ahab over Naboth was", "Elijah|Elisha|Amos|Isaiah", "1 Kgs 21:17-24."],
    ["Ahab died in battle at", "Ramoth-gilead|Jericho|Gilboa|Carmel", "1 Kgs 22."],
    ["Gehazi was the servant of", "Elisha|Elijah|Naaman|Ahab", "2 Kgs 5."],
    ["Naaman was healed after washing seven times in the", "Jordan|Nile|Euphrates|Kishon", "2 Kgs 5:14."],
    ["Gehazi's punishment was", "leprosy|blindness|exile|death by stoning", "2 Kgs 5:27."],
    ["Who took devoted things at Jericho?", "Achan|Gehazi|Agag|Korah", "Josh. 7."],
    ["Naaman was a commander of the army of", "Syria|Egypt|Moab|Israel", "2 Kgs 5:1."]
  ]);

  b("rsupreme", "The supremacy of God", "1 Kgs 16:29-34; 17:1-7; 18; 19:1-18", `
<p>Under <b>Ahab</b> and <b>Jezebel</b>, Baal worship spread in Israel. <b>Elijah</b> announced a drought.</p>
<h3>Mount Carmel</h3><ul><li>Elijah against <b>450 prophets of Baal</b>.</li><li>They called all day with no answer.</li><li>Elijah repaired the altar with <b>twelve stones</b>, drenched the sacrifice and prayed; fire fell.</li><li>The people said, "The LORD, he is God." Rain returned.</li></ul>
<h3>Horeb</h3><p>Fleeing Jezebel, Elijah heard God not in wind, earthquake or fire but in a <b>still small voice</b>. He was sent to anoint Hazael, Jehu and Elisha.</p>`, [
    ["The king of Israel in Elijah's contest was", "Ahab|Jeroboam|Josiah|Saul", "1 Kgs 18."],
    ["Who promoted Baal worship alongside Ahab?", "Jezebel|Athaliah|Bathsheba|Huldah", "His queen."],
    ["The contest with the prophets of Baal took place on Mount", "Carmel|Sinai|Horeb|Zion", "1 Kgs 18:19."],
    ["How many prophets of Baal faced Elijah?", "450|100|12|7000", "1 Kgs 18:22."],
    ["Elijah built the altar with twelve stones to represent the", "tribes of Israel|apostles|months|gates of Jerusalem", "1 Kgs 18:31."],
    ["The true God was to be the one who answered by", "fire|rain|earthquake|a dream", "1 Kgs 18:24."],
    ["At Horeb, God spoke to Elijah through", "a still small voice|an earthquake|a strong wind|a fire", "1 Kgs 19:12."],
    ["Elijah fled to Horeb because", "Jezebel threatened his life|Ahab exiled him|the drought continued|God rejected him", "1 Kgs 19:2."],
    ["Whom was Elijah told to anoint as prophet in his place?", "Elisha|Micaiah|Jonah|Gehazi", "1 Kgs 19:16."],
    ["God told Elijah that the number in Israel who had not bowed to Baal was", "seven thousand|four hundred and fifty|twelve|none", "1 Kgs 19:18."]
  ]);

  b("rreforms", "Religious reforms in Judah", "2 Kgs 22; 23:1-30", `
<ul><li><b>Josiah</b> became king at <b>eight</b>.</li>
<li>In his eighteenth year, while the temple was being repaired, the high priest <b>Hilkiah</b> found the <b>book of the law</b>.</li>
<li><b>Shaphan</b> read it to the king, who tore his clothes.</li>
<li>The prophetess <b>Huldah</b> confirmed God's judgment.</li>
<li>Josiah <b>renewed the covenant</b>, removed idols and high places, and kept the <b>Passover</b>.</li></ul>
<p>Lesson: God's word brings self-examination and reform.</p>`, [
    ["Josiah became king at the age of", "eight|twelve|eighteen|thirty", "2 Kgs 22:1."],
    ["The book of the law was found by", "Hilkiah|Shaphan|Huldah|Ezra", "The high priest."],
    ["The book was found during", "repairs to the temple|a battle|the Passover|a famine", "2 Kgs 22."],
    ["Who read the book to King Josiah?", "Shaphan|Hilkiah|Jeremiah|Asaiah's son", "The secretary."],
    ["On hearing the words of the law Josiah", "tore his clothes|burned the scroll|laughed at it|ignored it", "A sign of distress."],
    ["The prophetess consulted was", "Huldah|Deborah|Miriam|Anna", "2 Kgs 22:14."],
    ["One of Josiah's reforms was to", "destroy idols and high places|build altars to Baal|abolish the Passover|move the capital", "2 Kgs 23."],
    ["Josiah renewed the", "covenant with the Lord|treaty with Assyria|kingdom of Israel under Jeroboam|law of the Medes", "2 Kgs 23:3."],
    ["The festival Josiah ordered to be kept was the", "Passover|Purim|Dedication|New Year of Babylon", "2 Kgs 23:21."],
    ["Josiah was king of", "Judah|Israel|Syria|Moab", "The southern kingdom."]
  ]);

  b("rjudah", "Concern for Judah", "2 Kgs 24; 25:1-17; Neh. 1, 2, 4, 5, 6; Ezra 1, 3, 4, 5, 6, 7", `
<h3>Fall of Jerusalem</h3><p><b>Nebuchadnezzar</b> of Babylon besieged the city; King <b>Zedekiah</b> was captured and blinded; the temple was burned and the people exiled (about 586 BC).</p>
<h3>Return</h3><ul><li><b>Cyrus</b> of Persia allowed the Jews to go back (Ezra 1). <b>Zerubbabel</b> and <b>Jeshua</b> led the rebuilding of the temple, encouraged by <b>Haggai</b> and <b>Zechariah</b>.</li>
<li><b>Ezra</b>, priest and scribe, taught the law.</li>
<li><b>Nehemiah</b>, cupbearer to King Artaxerxes, rebuilt the walls despite <b>Sanballat</b> and <b>Tobiah</b>. The builders worked with weapons ready.</li></ul>`, [
    ["The Babylonian king who destroyed Jerusalem was", "Nebuchadnezzar|Cyrus|Artaxerxes|Sennacherib", "2 Kgs 25."],
    ["The last king of Judah was", "Zedekiah|Josiah|Hezekiah|Rehoboam", "2 Kgs 25."],
    ["The Persian king who first allowed the exiles to return was", "Cyrus|Darius the Mede|Pharaoh Neco|Ahasuerus", "Ezra 1."],
    ["Nehemiah served the king of Persia as", "cupbearer|general|scribe|treasurer", "Neh. 1:11."],
    ["Nehemiah's main work was to", "rebuild the walls of Jerusalem|write the Psalms|lead Israel from Egypt|anoint a king", "Neh. 2."],
    ["Two opponents of Nehemiah were", "Sanballat and Tobiah|Haggai and Zechariah|Ezra and Jeshua|Hophni and Phinehas", "Neh. 4."],
    ["Faced with threats, the builders", "worked while keeping weapons ready|stopped the work|fled to Babylon|paid their enemies", "Neh. 4:17."],
    ["Ezra was", "a priest and scribe|a king|a Babylonian officer|a shepherd from Tekoa", "Ezra 7."],
    ["Which two prophets encouraged the temple rebuilding?", "Haggai and Zechariah|Amos and Hosea|Elijah and Elisha|Isaiah and Jonah", "Ezra 5:1."],
    ["On hearing of Jerusalem's ruin, Nehemiah first", "wept, fasted and prayed|gathered an army|wrote to Egypt|blamed the exiles", "Neh. 1:4."]
  ]);

  b("rfaith", "Faith, courage and protection", "Dan. 3:1-30; 6:1-28", `
<h3>The fiery furnace</h3><p><b>Nebuchadnezzar</b> set up a golden image. <b>Shadrach, Meshach and Abednego</b> refused to worship it: God could save them, "but if not", they still would not. A fourth figure walked with them in the fire; not a hair was singed.</p>
<h3>The lions' den</h3><p>Jealous officials got King <b>Darius</b> to forbid prayer to anyone but him. <b>Daniel</b> still prayed three times a day. God shut the lions' mouths, and the accusers were thrown in.</p>
<p>Qualities: faith, courage, integrity, loyalty to God.</p>`, [
    ["The golden image was set up by", "Nebuchadnezzar|Darius|Cyrus|Belshazzar", "Dan. 3:1."],
    ["The punishment for refusing to worship the image was", "a burning fiery furnace|the lions' den|stoning|exile", "Dan. 3:6."],
    ["\"But if not\" in the answer of the three men shows", "faith that holds even without rescue|doubt that God exists|willingness to bow later|fear of the fire", "Dan. 3:18."],
    ["In the furnace the king saw", "four men walking|three bodies|a pillar of cloud|an empty fire", "Dan. 3:25."],
    ["Daniel was thrown to the lions because he", "prayed to his God despite a decree|refused the king's food only|led a revolt|stole temple vessels", "Dan. 6."],
    ["The king who reluctantly sent Daniel to the den was", "Darius|Nebuchadnezzar|Cyrus|Artaxerxes", "Dan. 6:16."],
    ["How often did Daniel pray each day?", "three times|once|seven times|twice", "Dan. 6:10."],
    ["Daniel's accusers acted out of", "jealousy|loyalty to Israel|love for Daniel|fear of lions", "They envied his position."],
    ["After Daniel was saved, his accusers were", "thrown into the den|promoted|sent home|forgiven by decree", "Dan. 6:24."],
    ["A lesson from these stories is that believers should", "stay faithful under pressure|obey any law without question|hide their faith|seek revenge", "Faith and courage."]
  ]);

  b("rjonah", "God's message to Nineveh", "Jonah 1, 2, 3, 4", `
<ul><li>God sent <b>Jonah</b> to <b>Nineveh</b>; he fled by ship from <b>Joppa</b> towards <b>Tarshish</b>.</li>
<li>A storm came; lots fell on him; he was thrown overboard and swallowed by a great fish for <b>three days and nights</b>.</li>
<li>He prayed, was cast ashore and preached: "Yet <b>forty days</b>, and Nineveh shall be overthrown."</li>
<li>The king and people fasted in sackcloth and God spared them.</li>
<li>Jonah was angry; through a <b>plant</b> God taught him His pity for all.</li></ul>`, [
    ["God sent Jonah to preach in", "Nineveh|Babylon|Samaria|Damascus", "Jonah 1:2."],
    ["Instead of going, Jonah fled towards", "Tarshish|Egypt|Jerusalem|Sidon", "Jonah 1:3."],
    ["Jonah boarded the ship at", "Joppa|Tyre|Caesarea|Elath", "Jonah 1:3."],
    ["How did the sailors find out Jonah was the cause of the storm?", "by casting lots|by a dream|from a prophet|from a letter", "Jonah 1:7."],
    ["Jonah was in the fish for", "three days and three nights|forty days|seven days|one night", "Jonah 1:17."],
    ["Jonah's message gave Nineveh how long?", "forty days|three days|seventy years|one year", "Jonah 3:4."],
    ["The people of Nineveh responded by", "repenting and fasting|stoning Jonah|ignoring him|leaving the city", "Jonah 3:5."],
    ["When God spared the city, Jonah was", "angry|joyful|indifferent|afraid of the king", "Jonah 4:1."],
    ["God taught Jonah a lesson using", "a plant that withered|a burning bush|a fleece|a basket of fruit", "Jonah 4:6-11."],
    ["The main lesson of the book is that God's mercy", "extends to all who repent|is for Israel alone|cannot be obtained|depends on wealth", "Universal mercy."]
  ]);

  b("rjustice", "Social justice, true religion and divine love", "Amos 2:6-8; 4; 5; 6:1-14; 7:10-17; 8:4-14; Hos. 1-4; 6; 14; James 1:19-27", `
<h3>Amos</h3><p>A shepherd from <b>Tekoa</b> who preached in Israel under <b>Jeroboam II</b>. He attacked oppression of the poor, bribery, luxury and empty worship: "Let justice roll down like waters." <b>Amaziah</b>, priest of Bethel, told him to leave.</p>
<h3>Hosea</h3><p>His marriage to <b>Gomer</b> pictured Israel's unfaithfulness and God's faithful love. Children: <b>Jezreel</b>, <b>Lo-ruhamah</b> (not pitied), <b>Lo-ammi</b> (not my people). "I desire steadfast love and not sacrifice."</p>
<h3>True religion (James 1)</h3><p>Be doers of the word; care for orphans and widows; keep oneself unstained.</p>`, [
    ["Amos came from", "Tekoa|Bethel|Samaria|Anathoth", "Amos 1:1."],
    ["Before his call Amos was", "a herdsman and dresser of sycamore trees|a priest at Bethel|a king's cupbearer|a fisherman", "Amos 7:14."],
    ["The priest who opposed Amos at Bethel was", "Amaziah|Eli|Hilkiah|Caiaphas", "Amos 7:10."],
    ["\"Let justice roll down like waters\" is from", "Amos|Hosea|Jonah|James", "Amos 5:24."],
    ["One evil Amos condemned was", "oppression of the poor|too much fasting by the poor|building city walls|keeping flocks", "Amos 2:6-7."],
    ["Hosea's wife was", "Gomer|Gehazi's daughter|Jezebel|Huldah", "Hos. 1:3."],
    ["The name Lo-ammi means", "not my people|not pitied|God sows|God with us", "Hos. 1:9."],
    ["Hosea's marriage illustrates", "God's love for unfaithful Israel|the duty to divorce|the building of the temple|the wisdom of kings", "Love that seeks return."],
    ["\"I desire steadfast love and not sacrifice\" is found in", "Hosea|Amos|Jeremiah|Ezra", "Hos. 6:6."],
    ["According to James, pure religion includes", "caring for orphans and widows|offering many animals|speaking without restraint|keeping wealth", "James 1:27."]
  ]);

  b("rholiness", "Holiness and the divine call", "Is. 6:1-13; Ezek. 2; 3:1-11; Jer. 1:4-10", `
<ul><li><b>Isaiah</b>: called in the year King <b>Uzziah</b> died. He saw the Lord on a throne; seraphim cried "Holy, holy, holy". A burning coal cleansed his lips; he answered, "Here am I! Send me."</li>
<li><b>Ezekiel</b>: called among the exiles; addressed as "son of man"; told to <b>eat a scroll</b> and speak to a rebellious house.</li>
<li><b>Jeremiah</b>: set apart before birth; objected "I am only a youth"; God touched his mouth and made him a prophet to the nations.</li></ul>
<p>God is holy and expects those He calls to be holy.</p>`, [
    ["Isaiah received his call in the year that", "King Uzziah died|Jerusalem fell|Josiah was born|the exiles returned", "Is. 6:1."],
    ["The beings that cried \"Holy, holy, holy\" were", "seraphim|shepherds|elders|disciples", "Is. 6:2-3."],
    ["Isaiah's lips were cleansed with", "a burning coal|water from the Jordan|oil|hyssop", "Is. 6:6-7."],
    ["\"Here am I! Send me\" was said by", "Isaiah|Jeremiah|Ezekiel|Jonah", "Is. 6:8."],
    ["Ezekiel was told to eat", "a scroll|unleavened bread|locusts and honey|manna", "Ezek. 3:1."],
    ["God usually addressed Ezekiel as", "son of man|son of David|my servant the king|man of Tekoa", "Ezek. 2:1."],
    ["Jeremiah's objection to his call was that he was", "only a youth|slow because of his wealth|a foreigner|already a priest-king", "Jer. 1:6."],
    ["God said He had consecrated Jeremiah", "before he was born|on Mount Carmel|in Babylon|after he married", "Jer. 1:5."],
    ["Jeremiah was appointed a prophet to", "the nations|Bethel only|the priests only|the Persian court", "Jer. 1:5."],
    ["In Isaiah's vision the Lord was", "sitting upon a throne, high and lifted up|walking in a garden|speaking from a bush|riding on a donkey", "Is. 6:1."]
  ]);

  b("rhope", "Punishment and hope", "Jer. 3:11-18; 4:5-8; 32:26-35; Ezek. 18; 37:1-14; Is. 61", `
<h3>Punishment</h3><p>Idolatry and rebellion brought invasion and exile.</p>
<h3>Personal responsibility (Ezek. 18)</h3><p>"The soul that sins shall die." Children are not punished simply for their parents; the wicked who turn will live.</p>
<h3>Hope</h3><ul><li>God invites faithless Israel to return (Jer. 3).</li><li>The <b>valley of dry bones</b>: God's Spirit can restore a dead nation (Ezek. 37).</li><li>Isaiah 61: good news to the afflicted and liberty to captives.</li></ul>
<p>Conditions of restoration: repentance and obedience.</p>`, [
    ["Israel's punishment was mainly for", "idolatry and disobedience|building the temple|keeping the Passover|helping the poor", "Jer. 32:26-35."],
    ["Ezekiel saw a valley full of", "dry bones|green vines|broken altars only|sheaves", "Ezek. 37."],
    ["The dry bones represented", "the house of Israel|the army of Babylon|the prophets of Baal|the people of Nineveh", "Ezek. 37:11."],
    ["The bones came to life when", "breath from God entered them|water was poured on them|a king touched them|the sun rose", "God's Spirit gives life."],
    ["Ezekiel 18 stresses", "individual responsibility|punishment passed on without end|the rule of kings|the order of creation", "Each answers for his own sin."],
    ["According to Ezekiel 18, a wicked person who turns from sin", "shall live|is still condemned|must go into exile|must pay silver", "God wants repentance."],
    ["\"The Spirit of the Lord God is upon me, because the Lord has anointed me\" is from", "Isaiah 61|Jeremiah 3|Ezekiel 18|Amos 5", "Later read by Jesus at Nazareth."],
    ["Isaiah 61 announces", "good news and liberty to captives|a new flood|the fall of Nineveh|a heavier tax", "A message of hope."],
    ["In Jeremiah 3, God calls faithless Israel to", "return to Him|flee to Egypt|build idols|choose another god", "Mercy is offered."],
    ["A condition for restoration is", "repentance|military strength|great wealth|silence", "Turning back to God."]
  ]);
})();
