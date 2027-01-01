// Christian Religious Studies, Section D (selected Epistles). Themes and passages follow the IBASS syllabus.
// Notes and questions are original to this app. None is a JAMB past question.
// In every question the FIRST option is the correct one.
(function () {
  const C = window.CONTENT;
  const d = (id, name, refs, notes, rows) => {
    C.TOPICS[id] = { name, section: "R4", subject: "crs" };
    C.LESSONS.push({ topic: id, title: name, html: `<p><b>Read:</b> ${refs}</p>\n${notes}` });
    C.add(id, rows);
  };

  d("rjustification", "Justification by faith", "Rom. 3:21-26; 5:1-11; 10:1-13; Gal. 2:16-21", `
<p><b>Justification</b>: God declares a sinner righteous. It is a gift of <b>grace</b>, through <b>faith</b> in Jesus Christ, not by works of the law.</p>
<p><b>Condition</b>: confess with your lips that Jesus is Lord and believe in your heart that God raised him.</p>
<p><b>Fruits</b>: peace with God, access to grace, hope, endurance, God's love poured into hearts, reconciliation.</p>`, [
    ["To be justified means to be", "counted righteous before God|made rich|excused from good conduct|born a Jew", "A right standing."],
    ["Paul says a person is justified by", "faith in Christ, not works of the law|circumcision|sacrifices|family descent", "Gal. 2:16."],
    ["All have sinned and", "fall short of the glory of God|are beyond help|need no saviour|keep the law", "Rom. 3:23."],
    ["Being justified by faith, we have", "peace with God|freedom from all trouble|great wealth|no need to pray", "Rom. 5:1."],
    ["According to Romans 5, suffering produces", "endurance, character and hope|anger and despair|riches|pride", "Rom. 5:3-4."],
    ["Salvation in Romans 10 requires confessing with the lips and", "believing in the heart|paying a tithe|keeping feasts|being circumcised", "Rom. 10:9."],
    ["God shows his love in that Christ died for us", "while we were yet sinners|after we became perfect|only for the righteous|because we kept the law", "Rom. 5:8."],
    ["\"It is no longer I who live, but Christ who lives in me\" is from", "Galatians 2|Romans 3|James 1|Philemon", "Gal. 2:20."]
  ]);

  d("rlaw", "The law and grace", "Rom. 3:24; 4:13-25; 5:18-21; Gal. 3:10-14, 19-29", `
<p>The <b>Law</b> given through Moses showed God's will and exposed sin; it could not by itself save. It was a <b>custodian</b> until Christ.</p>
<p><b>Grace</b> is God's free, unearned favour. Abraham was counted righteous through faith before the law. Christ redeemed us from the curse of the law.</p>`, [
    ["Grace means", "God's unmerited favour|a reward earned by work|a temple offering|the Ten Commandments", "Free gift."],
    ["Paul calls the law a", "custodian until Christ came|final saviour|human invention|covenant of no value", "Gal. 3:24."],
    ["One purpose of the law was to", "make people aware of sin|remove the need for God|bless only Gentiles|abolish the promise", "Gal. 3:19."],
    ["Who is Paul's example of righteousness by faith before the law?", "Abraham|Moses|David's son|Aaron", "Rom. 4."],
    ["Where sin increased,", "grace abounded all the more|the law was removed at once|God withdrew|faith ended", "Rom. 5:20."],
    ["Christ redeemed us from the curse of the law by", "becoming a curse for us|keeping the Sabbath|offering animals|building the temple", "Gal. 3:13."],
    ["One man's act of obedience leads to", "many being made righteous|many being condemned|the return of the law|exile", "Rom. 5:19."],
    ["In Christ there is neither Jew nor Greek, slave nor free,", "male nor female|young nor old|rich nor learned|king nor priest", "Gal. 3:28."]
  ]);

  d("rnewlife", "New life in Christ", "Rom. 6:1-14; 12; Col. 3:1-17; Gal. 5:16-26; 2 Cor. 5:16-19; 1 Thess. 4:1-8", `
<p>Through baptism the believer dies with Christ to sin and rises to new life. "If anyone is in Christ, he is a <b>new creation</b>."</p>
<p><b>Old life (works of the flesh)</b>: immorality, idolatry, jealousy, anger, drunkenness. <b>New life (fruit of the Spirit)</b>: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.</p>
<p>Present your bodies as a <b>living sacrifice</b>; be transformed, not conformed to the world.</p>`, [
    ["Anyone who is in Christ is", "a new creation|under a curse|bound to the old ways|a priest of Levi", "2 Cor. 5:17."],
    ["Which is a fruit of the Spirit?", "self-control|jealousy|drunkenness|strife", "Gal. 5:23."],
    ["Which is a work of the flesh?", "idolatry|patience|gentleness|faithfulness", "Gal. 5:20."],
    ["In Romans 6, baptism pictures", "dying and rising with Christ|joining a trade|receiving wages|becoming a Roman", "Rom. 6:4."],
    ["Paul urges believers to present their bodies as", "a living sacrifice|burnt offerings|slaves of men|temple servants only", "Rom. 12:1."],
    ["\"Do not be conformed to this world but be transformed by", "the renewal of your mind|the law of Rome|fasting alone|your riches", "Rom. 12:2."],
    ["Colossians 3 tells believers to set their minds on", "things that are above|things on earth|their enemies|their past", "Col. 3:2."],
    ["What binds everything together in perfect harmony?", "love|knowledge|law|wealth", "Col. 3:14."]
  ]);

  d("rheirs", "Christians as joint heirs with Christ", "Gal. 3:23-29; 4:1-7", `
<p>Before faith came, people were like a child under guardians, no better than a slave. God sent his Son to redeem those under the law so that they might receive <b>adoption as sons</b>. The Spirit cries "<b>Abba! Father!</b>"</p>
<p>All who belong to Christ, male and female, Jew and Gentile, are Abraham's offspring and <b>heirs</b> of the promise.</p>`, [
    ["Through Christ believers receive", "adoption as sons|a new tribe by birth|the office of high priest|Roman citizenship", "Gal. 4:5."],
    ["A child who is heir, before coming of age, is no better than", "a slave|a king|a stranger|a prophet", "Gal. 4:1."],
    ["God sent his Son, born of woman, born under", "the law|Rome's tax|the altar|the monarchy", "Gal. 4:4."],
    ["The Spirit in believers' hearts cries", "Abba! Father!|Hosanna!|Maranatha only|Holy, holy, holy", "Gal. 4:6."],
    ["Those who are Christ's are", "Abraham's offspring and heirs|under the curse|servants of the law|excluded from the promise", "Gal. 3:29."],
    ["One becomes a child of God through", "faith in Christ|circumcision|wealth|nationality", "Gal. 3:26."],
    ["The equality of male and female in Christ means", "both share fully as God's children|only men inherit|only women serve|there is no family", "Gal. 3:28."],
    ["Being baptised into Christ is described as having", "put on Christ|left the Church|paid a debt|kept the Sabbath", "Gal. 3:27."]
  ]);

  d("rhumility", "Humility", "Phil. 2:1-11; 1 Pet. 5:5-11; Jas. 4:10; Mt. 23:12", `
<p><b>Humility</b> is lowliness of mind: not thinking oneself above others.</p>
<p>Christ, though in the form of God, <b>emptied himself</b>, took the form of a servant and obeyed unto death on a cross; therefore God highly exalted him.</p>
<p>Requirements: do nothing from selfishness; look to others' interests. Reward: God gives grace to the humble and exalts them.</p>`, [
    ["The supreme example of humility in Philippians 2 is", "Christ|Moses|Paul|Timothy", "Phil. 2:5-8."],
    ["Christ emptied himself, taking the form of", "a servant|a king|an angel|a judge", "Phil. 2:7."],
    ["Christ was obedient unto", "death on a cross|the age of twelve|the Roman senate|the scribes", "Phil. 2:8."],
    ["God opposes the proud but gives grace to the", "humble|strong|learned|rich", "1 Pet. 5:5."],
    ["Humble yourselves before the Lord and he will", "exalt you|forget you|test you no more|give you a throne at once", "Jas. 4:10."],
    ["Humility requires believers to", "count others better than themselves|seek the first seat|boast of their gifts|look only to their own interests", "Phil. 2:3."],
    ["\"Whoever exalts himself will be", "humbled|praised|rewarded|followed", "Mt. 23:12."],
    ["At the name of Jesus", "every knee should bow|only Jews should pray|the law ends|angels are silent", "Phil. 2:10."]
  ]);

  d("rforgiveness", "Forgiveness", "Philemon; 2 Cor. 2:5-11; Mt. 6:14-15", `
<p>Paul asked <b>Philemon</b> to receive back his runaway slave <b>Onesimus</b>, now a believer, "no longer as a slave but as a beloved brother", and offered to repay any debt.</p>
<p>The Corinthians were to forgive and comfort an offender so that he would not be overwhelmed by sorrow, and so that Satan would gain no advantage.</p>
<p>If you forgive others, your Father forgives you.</p>`, [
    ["Onesimus was", "a runaway slave of Philemon|a Roman governor|Paul's jailer|a silversmith", "Philemon."],
    ["Paul asked Philemon to receive Onesimus as", "a beloved brother|a prisoner|a debtor to be punished|a stranger", "Phlm. 16."],
    ["Paul offered to", "repay whatever Onesimus owed|punish Onesimus himself|keep him without permission|sell him", "Phlm. 18-19."],
    ["Paul wrote to Philemon while he was", "a prisoner|a free trader|in Eden|serving as high priest", "Phlm. 1."],
    ["The Corinthians should forgive the offender so that he is not", "overwhelmed by excessive sorrow|made a leader|given money|sent to Rome", "2 Cor. 2:7."],
    ["Failure to forgive may let", "Satan gain an advantage|the law return|the church grow rich|angels rejoice", "2 Cor. 2:11."],
    ["According to Matthew 6:14-15, God forgives those who", "forgive others|fast longest|give the most|never sin", "A condition."],
    ["A benefit of forgiveness is", "restored relationships|lasting bitterness|more revenge|division", "Reconciliation."]
  ]);

  d("rgifts", "Spiritual gifts", "1 Cor. 12; 14; Rom. 12:3-18", `
<p>There are varieties of gifts but the <b>same Spirit</b>. They are given for the <b>common good</b>: wisdom, knowledge, faith, healing, miracles, prophecy, discernment, tongues and interpretation.</p>
<p>The Church is <b>one body with many members</b>; each is needed. Prophecy builds up the church; tongues need an interpreter. All things should be done decently and in order.</p>
<p>A talent is a natural ability; a spiritual gift is given by the Spirit for service.</p>`, [
    ["Spiritual gifts are given mainly for", "the common good|personal pride|earning money|ruling others", "1 Cor. 12:7."],
    ["Paul compares the Church to", "a body with many members|an army with one soldier|a market|a single vine branch", "1 Cor. 12:12."],
    ["There are varieties of gifts but", "the same Spirit|different gods|one person holds all|no order", "1 Cor. 12:4."],
    ["Paul preferred which gift for building up the church?", "prophecy|tongues without interpretation|miracles only|none", "1 Cor. 14:3-5."],
    ["Speaking in tongues in church requires", "an interpreter|a trumpet|a priest from Levi|silence from all prophets forever", "1 Cor. 14:27-28."],
    ["All things in worship should be done", "decently and in order|as loudly as possible|only by apostles|in secret", "1 Cor. 14:40."],
    ["Which is listed among the gifts in Romans 12?", "teaching|fishing|tent-making|tax collecting", "Rom. 12:7."],
    ["Paul warns each one not to", "think of himself more highly than he ought|use any gift|serve others|give generously", "Rom. 12:3."]
  ]);

  d("rgiving", "Christian giving", "Phil. 4:14-20; 2 Cor. 8:1-15; 9; Mt. 6:2-4", `
<p>The churches of <b>Macedonia</b> gave generously despite poverty, first giving themselves to the Lord. Christ became poor so that we might become rich.</p>
<p>"He who sows sparingly will also reap sparingly." Give as you have decided, not reluctantly: "<b>God loves a cheerful giver</b>." Give secretly, not for praise.</p>`, [
    ["God loves", "a cheerful giver|a reluctant giver|only large gifts|a boastful giver", "2 Cor. 9:7."],
    ["Which churches gave generously in spite of poverty?", "the churches of Macedonia|the churches of Egypt|the Pharisees|the churches of Babylon", "2 Cor. 8:1-2."],
    ["He who sows sparingly will", "reap sparingly|reap abundantly|reap nothing at all|never sow again", "2 Cor. 9:6."],
    ["The church that shared with Paul in giving and receiving was at", "Philippi|Athens|Ephesus only|Rome only", "Phil. 4:15."],
    ["Paul points to Christ, who though rich,", "became poor for our sake|kept his riches|gave only tithes|sold the temple", "2 Cor. 8:9."],
    ["When you give alms, do not", "sound a trumpet before you|tell God|help the poor|use your own money", "Mt. 6:2."],
    ["Giving should be", "willing, according to what one has|forced by law|more than one owns|only once in life", "2 Cor. 8:12."],
    ["One result of generous giving is", "thanksgiving to God|division|pride|poverty of faith", "2 Cor. 9:11-12."]
  ]);

  d("rcivic", "Civic responsibility", "Rom. 13; 1 Tim. 2:1-4; 1 Pet. 2:13-17", `
<p>Governing authorities are instituted by God: be subject to them, pay <b>taxes</b> and revenue, give respect and honour. Rulers are God's servants to punish wrong and reward good.</p>
<p>Pray and give thanks for kings and all in high positions. Love fulfils the law.</p>`, [
    ["Paul says governing authorities are", "instituted by God|outside God's concern|to be resisted always|only for unbelievers", "Rom. 13:1."],
    ["Which duty is mentioned in Romans 13?", "paying taxes|avoiding all officials|forming an army|refusing respect", "Rom. 13:6-7."],
    ["Christians are urged to pray for", "kings and all in high positions|only their families|no rulers|enemies' defeat", "1 Tim. 2:2."],
    ["The purpose of such prayer is that we may lead", "a quiet and peaceable life|a rich life|a warlike life|an idle life", "1 Tim. 2:2."],
    ["\"Fear God. Honour the", "emperor|scribe|merchant|rebel", "1 Pet. 2:17."],
    ["He who resists the authorities resists", "what God has appointed|only a man's opinion|the prophets of Baal|nothing", "Rom. 13:2."],
    ["Owe no one anything except to", "love one another|pay a tithe twice|fear them|serve them as slaves", "Rom. 13:8."],
    ["A good citizen should", "obey just laws and do good|evade taxes|spread disorder|despise leaders", "Civic duty."]
  ]);

  d("rlabour", "Dignity of labour", "Mt. 20:1-16; 2 Thess. 3:6-15; Col. 3:23-25", `
<p>All honest work is honourable. Paul worked night and day so as not to burden others: "If any one will not work, let him <b>not eat</b>." He warned against idleness.</p>
<p>Work heartily, as serving the Lord and not men. The <b>labourers in the vineyard</b> shows the owner's generosity.</p>`, [
    ["\"If any one will not work, let him", "not eat|pray more|be given more|rest", "2 Thess. 3:10."],
    ["Paul worked to support himself so as", "not to burden others|to become rich|to avoid preaching|to please Caesar", "2 Thess. 3:8."],
    ["Whatever your task, work heartily as", "serving the Lord|pleasing men only|seeking praise|avoiding blame", "Col. 3:23."],
    ["Idle believers in Thessalonica were", "busybodies|generous givers|teachers|widows", "2 Thess. 3:11."],
    ["In the parable of the vineyard, workers hired late received", "the same pay as the early ones|nothing|half pay|double pay", "Mt. 20:9-10."],
    ["The owner's answer to complaints stressed his", "right to be generous|poverty|anger at all workers|wish to close the vineyard", "Mt. 20:15."],
    ["Dignity of labour means that", "every honest work deserves respect|only office work is honourable|manual work is shameful|work is a curse to avoid", "All honest work."],
    ["A benefit of honest work is", "self-reliance|dependence on others|idleness|gossip", "One can provide."]
  ]);

  d("rcoming", "The second coming of Christ", "1 Thess. 4:13-18; 5:1-11; 2 Thess. 2:1-12; Mt. 25:31-46; 2 Pet. 3:1-13", `
<p>The Lord will descend with a cry, the archangel's call and the trumpet; the <b>dead in Christ rise first</b>. The day will come like a <b>thief in the night</b>. Before it come rebellion and the <b>man of lawlessness</b>.</p>
<p><b>Preparation</b>: watchfulness, sobriety, holy living and care for the needy (sheep and goats). God is patient, wishing all to repent.</p>`, [
    ["The day of the Lord will come like", "a thief in the night|a royal procession announced years ahead|a harvest festival|a slow sunrise", "1 Thess. 5:2."],
    ["At Christ's coming, who will rise first?", "the dead in Christ|the living|kings|the angels", "1 Thess. 4:16."],
    ["Before that day there must come", "rebellion and the man of lawlessness|a new temple tax|the end of all prayer|another flood", "2 Thess. 2:3."],
    ["In the judgment of Matthew 25 the nations are separated like", "sheep from goats|wheat from stones|light from water|salt from sand", "Mt. 25:32."],
    ["The righteous are commended for", "helping the hungry, sick and prisoners|building monuments|knowing dates|winning battles", "Mt. 25:35-36."],
    ["With the Lord one day is as", "a thousand years|an hour|forty days|nothing", "2 Pet. 3:8."],
    ["The Lord delays because he", "wishes all to reach repentance|has forgotten|cannot come|has changed his promise", "2 Pet. 3:9."],
    ["Believers should prepare by", "being watchful and sober|stopping work|predicting the date|ignoring others", "1 Thess. 5:6."]
  ]);

  d("rimpartial", "Impartiality", "Jas. 2:1-13; Acts 10:34-35; Mt. 7:1-5; Lk. 6:31", `
<p><b>Impartiality</b>: treating people fairly without favouritism. James condemns giving the best seat to a rich man and shaming the poor.</p>
<p>The royal law: "Love your neighbour as yourself." God shows no partiality. Judge not; remove the log from your own eye. Do to others as you wish them to do to you.</p>`, [
    ["James condemns giving a better seat to", "a man in fine clothes over a poor man|an old person|a widow|a child", "Jas. 2:2-4."],
    ["The royal law is", "you shall love your neighbour as yourself|an eye for an eye|keep the feasts|pay the tax", "Jas. 2:8."],
    ["\"God shows no partiality\" was said by Peter at the house of", "Cornelius|Ananias|Simon the Pharisee|Lydia", "Acts 10:34."],
    ["Judgment is without mercy to", "one who has shown no mercy|the poor|all believers|the humble", "Jas. 2:13."],
    ["Before removing the speck from another's eye, one should", "remove the log from one's own eye|report him|close one's eyes|judge him harshly", "Mt. 7:5."],
    ["\"As you wish that men would do to you, do so to them\" is from", "Luke 6:31|James 5:1|Acts 15|Romans 1", "The golden rule."],
    ["God has chosen the poor in the world to be", "rich in faith|despised forever|slaves of the rich|without hope", "Jas. 2:5."],
    ["A consequence of partiality is", "injustice and division|greater unity|fairness|peace", "It harms fellowship."]
  ]);

  d("rprayer", "Effective prayer", "Jas. 1:2-8; 4:1-3; 5:13-18; Mt. 6:5-13", `
<p>Ask in <b>faith</b>, without doubting. Prayers fail when people ask <b>wrongly</b>, to spend on their passions. The prayer of a righteous person has great power: <b>Elijah</b> prayed and rain stopped, then returned.</p>
<p>Types: thanksgiving, praise, confession, petition, intercession. Jesus taught the Lord's Prayer and warned against show and empty phrases.</p>`, [
    ["He who asks for wisdom must ask", "in faith with no doubting|with many words|only in the temple|after paying", "Jas. 1:6."],
    ["James says some ask and do not receive because they", "ask wrongly, to spend on their passions|ask too rarely in Latin|stand while praying|pray at night", "Jas. 4:3."],
    ["The prayer of a righteous man", "has great power in its effects|changes nothing|is for priests only|must be public", "Jas. 5:16."],
    ["James uses which prophet as an example of prayer?", "Elijah|Jonah|Amos|Elisha", "Jas. 5:17."],
    ["Is any sick? Let him call for", "the elders of the church|a medium|the Roman doctor only|the tax collector", "Jas. 5:14."],
    ["Is any cheerful? Let him", "sing praise|fast|weep|keep silent", "Jas. 5:13."],
    ["Praying on behalf of others is", "intercession|confession|adoration|meditation", "Intercession."],
    ["Jesus warned against praying like hypocrites who", "love to be seen|pray in their rooms|use few words|forgive others", "Mt. 6:5."]
  ]);

  d("rcommunity", "Christian living in the community", "Rom. 12:3-21; 15:1-2; Heb. 13; 1 Pet. 1-5; 2 Pet. 1:3-11; Eph. 6:1-9; Col. 3:18-21", `
<ul><li><b>Among Christians</b>: brotherly love, hospitality, humble leadership ("tend the flock" willingly).</li>
<li><b>Among non-Christians</b>: good conduct so that they glorify God; overcome evil with good.</li>
<li><b>Persecution</b>: rejoice to share Christ's sufferings; do not return evil; be ready to give a reason for your hope with gentleness.</li>
<li><b>Family</b>: wives and husbands show respect and love; children obey; parents do not provoke.</li></ul>`, [
    ["Children are told to", "obey their parents in the Lord|rule the home|leave home early|ignore instruction", "Eph. 6:1."],
    ["Fathers are told not to", "provoke their children|teach their children|love their children|pray with them", "Eph. 6:4."],
    ["Do not be overcome by evil, but overcome evil with", "good|force|silence|money", "Rom. 12:21."],
    ["Elders should tend the flock", "willingly and as examples|for shameful gain|by domineering|only when forced", "1 Pet. 5:2-3."],
    ["Faced with persecution, Christians should", "rejoice that they share Christ's sufferings|take revenge|deny their faith|curse their enemies", "1 Pet. 4:13."],
    ["Some have entertained angels unawares by", "showing hospitality to strangers|fasting|building altars|keeping vows", "Heb. 13:2."],
    ["We who are strong ought to", "bear with the failings of the weak|please ourselves|despise the weak|leave them", "Rom. 15:1."],
    ["Husbands are told to", "love their wives and not be harsh|rule with force|ignore their wives|leave all care to them", "Col. 3:19."]
  ]);

  d("rcorruption", "Corruption", "1 Tim. 6:6-11; 2 Tim. 3:8; 2 Pet. 1:4-11; Jas. 5:1-6", `
<p><b>Corruption</b> is dishonest or immoral conduct, especially misuse of position or wealth. Causes include <b>love of money</b>, greed, passion and lack of contentment.</p>
<p>Godliness with contentment is great gain. James condemns rich people who kept back labourers' wages. Remedy: flee these things; add virtue, knowledge, self-control, steadfastness, godliness, brotherly affection and love to faith.</p>`, [
    ["The root of all evils is", "the love of money|money itself|hard work|education", "1 Tim. 6:10."],
    ["There is great gain in godliness with", "contentment|riches|power|fame", "1 Tim. 6:6."],
    ["James accuses the rich of", "keeping back the wages of labourers|giving too much|fasting wrongly|refusing to farm", "Jas. 5:4."],
    ["We brought nothing into the world and", "we cannot take anything out|we take our wealth with us|we own all|we need nothing now", "1 Tim. 6:7."],
    ["Timothy is told to shun these things and aim at", "righteousness, godliness, faith and love|riches and honour|power over others|ease", "1 Tim. 6:11."],
    ["According to 2 Peter 1:4, corruption in the world comes from", "passion|poverty alone|government only|the law", "2 Pet. 1:4."],
    ["One way to curb corruption is", "teaching contentment and self-control|praising greed|hiding offences|rewarding bribery", "Character."],
    ["An effect of corruption is", "injustice to the poor|fair wages|public trust|peace", "The weak suffer."]
  ]);

  d("rimmorality", "Sexual immorality", "1 Cor. 6:16-20; Heb. 13:4; Eph. 5:3-10; Mt. 5:28-32; Rom. 1:24-32; Prov. 7:10-27; Lev. 18; 20; Deut. 22:22", `
<p>The passages teach that the body is a <b>temple of the Holy Spirit</b>; believers are to shun immorality and glorify God in the body.</p>
<ul><li>Prostitution joins a person to another in one body; Proverbs warns of its snare.</li><li><b>Adultery</b> and <b>fornication</b>: marriage is to be held in honour; Jesus said lustful looking is adultery in the heart.</li><li>Romans 1 and Leviticus also forbid homosexual acts.</li></ul>
<p>Ways to avoid: flee temptation, guard thoughts and company, walk as children of light.</p>`, [
    ["Paul says the believer's body is", "a temple of the Holy Spirit|his own to use as he likes|of no importance|a burden only", "1 Cor. 6:19."],
    ["Paul's instruction about immorality is to", "shun it|study it|tolerate it|ignore it", "1 Cor. 6:18."],
    ["Let marriage be held", "in honour among all|lightly|only by leaders|as optional to keep", "Heb. 13:4."],
    ["Jesus taught that whoever looks at a woman lustfully has", "committed adultery in his heart|done no wrong|broken only a custom|kept the law", "Mt. 5:28."],
    ["\"You are not your own; you were bought with", "a price|silver coins|animal blood|the law", "1 Cor. 6:19-20."],
    ["Proverbs 7 compares the man who follows the immoral woman to", "an ox going to the slaughter|a wise builder|a tree by water|a faithful soldier", "Prov. 7:22."],
    ["Ephesians 5 urges believers to walk as", "children of light|sons of darkness|strangers to truth|people of the night", "Eph. 5:8."],
    ["A way to avoid immorality is", "guarding one's thoughts and company|seeking temptation|secrecy|idleness", "Self-control."]
  ]);
})();
