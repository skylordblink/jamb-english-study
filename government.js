// Government, Part I (Elements of Government). Topics follow the official IBASS syllabus.
// Lessons and questions are original to this app. None is a JAMB past question.
// In every question the FIRST option is the correct one.
(function () {
  const C = window.CONTENT;
  const topic = (id, name, lesson, rows) => {
    C.TOPICS[id] = { name, section: "G1", subject: "government" };
    C.LESSONS.push({ topic: id, title: name, html: lesson });
    C.add(id, rows);
  };

  topic("gbasic", "Basic concepts", `
<p><b>Government</b> can mean an institution (the body that rules), a process (the way of ruling) or a field of study.</p>
<h3>Power, authority, legitimacy, sovereignty</h3>
<ul><li><b>Power</b>: the ability to make others do something, even against their wishes.</li>
<li><b>Authority</b>: the recognised right to use power. Max Weber named three sources: <b>traditional</b> (custom), <b>charismatic</b> (personal qualities) and <b>legal-rational</b> (law and office).</li>
<li><b>Legitimacy</b>: the people's acceptance that a government has the right to rule.</li>
<li><b>Sovereignty</b>: the supreme power of a state to make and enforce laws. <b>Internal</b>: over everyone inside it. <b>External</b>: freedom from outside control. Jean Bodin is the classic early writer.</li></ul>
<h3>Society, state, nation</h3>
<ul><li><b>Society</b>: people living together with shared ties.</li>
<li><b>State</b>: has four features: population, territory, government and sovereignty.</li>
<li><b>Nation</b>: people who feel they belong together through language, culture or history.</li>
<li><b>Nation-state</b>: a state whose people are largely one nation.</li></ul>
<h3>Political processes</h3>
<ul><li><b>Socialisation</b>: how people learn political values (family, school, peers, media, religion).</li>
<li><b>Participation</b>: voting, campaigning, joining parties, contesting, protesting lawfully.</li>
<li><b>Culture</b>: a people's attitudes to politics. Almond and Verba described <b>parochial</b>, <b>subject</b> and <b>participant</b> cultures.</li></ul>`, [
    ["The ability to make others act even against their will is", "power|legitimacy|authority|sovereignty", "Power does not depend on consent."],
    ["Authority is best defined as", "the recognised right to exercise power|the use of physical force|the size of a state's army|the popularity of a party", "Authority is rightful power."],
    ["A government is legitimate when", "the people accept its right to rule|it has a large army|it controls the press|it has ruled for a long time by force", "Legitimacy rests on acceptance."],
    ["The supreme power of a state to make and enforce laws is", "sovereignty|influence|legitimacy|socialisation", "That is sovereignty."],
    ["Which is NOT one of the four features of a state?", "a common language|a defined territory|a government|sovereignty", "A common language belongs to the idea of a nation."],
    ["Max Weber's authority based on a leader's personal qualities is", "charismatic authority|traditional authority|legal-rational authority|delegated authority", "Charisma is personal appeal."],
    ["An emir whose right to rule rests on long custom exercises", "traditional authority|charismatic authority|legal-rational authority|no authority", "Custom is the traditional source."],
    ["The process by which people learn political values and beliefs is political", "socialisation|participation|recruitment|mobility", "Family, school and media socialise."],
    ["Voting in an election is a form of political", "participation|socialisation|sovereignty|apathy", "It is taking part."],
    ["A people who feel bound by shared history and culture form a", "nation|state|government|constitution", "A nation is a matter of shared identity."]
  ]);

  topic("gforms", "Forms of government", `
<ul><li><b>Monarchy</b>: a king or queen, usually by inheritance. <b>Absolute</b> (unlimited) or <b>constitutional</b> (limited, as in Britain).</li>
<li><b>Aristocracy</b>: rule by a privileged few thought to be the best.</li>
<li><b>Oligarchy</b>: rule by a few in their own interest.</li>
<li><b>Autocracy</b>: one person holds unchecked power.</li>
<li><b>Republic</b>: the head of state is not a hereditary monarch and office comes from the people.</li>
<li><b>Democracy</b>: rule by the people. Lincoln: government "of the people, by the people, for the people". <b>Direct</b> (citizens decide, as in ancient Athens) or <b>representative</b> (through elected persons).</li></ul>
<h3>Democracy: merits and demerits</h3>
<p><b>Merits</b>: protects rights, allows peaceful change, makes rulers accountable. <b>Demerits</b>: costly, slow, majority may neglect minorities.</p>
<h3>Autocracy: merits and demerits</h3>
<p><b>Merits</b>: quick decisions. <b>Demerits</b>: abuse of power, no freedom, violent change.</p>`, [
    ["Rule by a few in their own interest is", "oligarchy|monarchy|democracy|republicanism", "Oligarchy is rule by a self-serving few."],
    ["A monarch whose powers are limited by law heads a", "constitutional monarchy|absolute monarchy|direct democracy|dictatorship", "The constitution limits the crown."],
    ["Direct democracy was practised in ancient", "Athens|Persia|Egypt|Benin", "Citizens of Athens voted on issues themselves."],
    ["In a representative democracy, citizens", "elect people to decide on their behalf|vote on every law themselves|inherit seats|are appointed by the monarch", "Representatives act for voters."],
    ["Which is a merit of democracy?", "Rulers are accountable to the people|Decisions are always quick|It is very cheap to run|Opposition is not allowed", "Elections enforce accountability."],
    ["A state whose head of state does not inherit office is a", "republic|monarchy|aristocracy|theocracy", "Republics have non-hereditary heads."],
    ["Government in which one person holds unchecked power is", "autocracy|oligarchy|aristocracy|federalism", "Auto means self: one ruler."],
    ["Rule by a privileged class regarded as the best is", "aristocracy|democracy|anarchy|communism", "Aristocracy means rule by the best."],
    ["'Government of the people, by the people, for the people' is associated with", "Abraham Lincoln|A. V. Dicey|Karl Marx|Jean Bodin", "From the Gettysburg Address."],
    ["A demerit of democracy is that it", "can be slow and expensive|forbids elections|has no opposition|gives one person all power", "Consultation takes time and money."]
  ]);

  topic("garms", "Arms of government", `
<h3>Legislature (makes law)</h3>
<ul><li><b>Unicameral</b>: one chamber. <b>Bicameral</b>: two. Nigeria's National Assembly has the <b>Senate</b> (109 members) and the <b>House of Representatives</b> (360).</li>
<li>Functions: law-making, approving the budget, oversight, representation, confirming appointments, impeachment.</li></ul>
<h3>Executive (carries out law)</h3>
<ul><li>Types: <b>presidential</b> (single), <b>parliamentary</b> (cabinet led by a Prime Minister).</li>
<li>Functions: enforcing laws, preparing the budget, foreign relations, defence, appointments.</li></ul>
<h3>Judiciary (interprets law)</h3>
<ul><li>Settles disputes, interprets the constitution, protects rights and reviews government action (<b>judicial review</b>).</li>
<li>Nigeria's highest court is the <b>Supreme Court</b>, followed by the Court of Appeal, then High Courts and others.</li>
<li>Independence is helped by security of tenure and secure pay.</li></ul>
<h3>Relationship</h3><p>Separate but checking one another: the President may withhold assent to a bill; the legislature may override with a <b>two-thirds</b> majority; courts may declare a law void.</p>`, [
    ["The main function of the legislature is to", "make laws|interpret laws|enforce laws|try offenders", "Law-making is the legislative function."],
    ["A legislature with two chambers is", "bicameral|unicameral|federal|confederal", "Bi means two."],
    ["The two chambers of Nigeria's National Assembly are the Senate and the", "House of Representatives|House of Assembly|House of Chiefs|House of Lords", "State legislatures are called Houses of Assembly."],
    ["The arm that carries out laws is the", "executive|judiciary|legislature|electorate", "The executive implements."],
    ["The power of courts to declare a law unconstitutional is", "judicial review|delegated legislation|impeachment|prorogation", "Courts review acts against the constitution."],
    ["The highest court in Nigeria is the", "Supreme Court|Court of Appeal|Federal High Court|National Industrial Court", "Its decisions are final."],
    ["Judicial independence is best promoted by", "security of tenure for judges|judges joining political parties|the executive fixing judges' pay at will|dismissing judges after each election", "A judge who cannot easily be removed can rule freely."],
    ["Removing a President by a legislative process is", "impeachment|recall|dissolution|referendum", "The legislature removes for gross misconduct."],
    ["The number of senators in Nigeria's Senate is", "109|360|36|469", "Three per state and one for the FCT."],
    ["Legislative control of the executive through committees is called", "oversight|assent|adjudication|franchise", "Committees oversee ministries."]
  ]);

  topic("gstructures", "Structures of governance", `
<h3>Unitary</h3><p>One central government holds supreme power; local bodies get power from it. <b>Adopted</b> where a state is small or its people similar. <b>Merits</b>: simple, cheaper, uniform laws. <b>Demerits</b>: remote from local needs, centre may be overloaded. Examples: Ghana, Britain.</p>
<h3>Federal</h3><p>The constitution <b>divides power</b> between a central government and component units; each is supreme in its own area. <b>Reasons</b>: large size, ethnic and cultural diversity, fear of domination, desire for unity without losing identity. <b>Features</b>: written, usually rigid constitution; division of powers; supreme court to settle disputes. <b>Merits</b>: local autonomy, unity in diversity. <b>Demerits</b>: costly, duplication, conflicts. Examples: Nigeria, United States.</p>
<h3>Confederal</h3><p>Independent states join for limited purposes; the <b>states remain sovereign</b> and the centre is weak. Members can usually withdraw. <b>Merit</b>: cooperation with independence. <b>Demerit</b>: weak and unstable. Examples: the Senegambia Confederation; the United States before 1789.</p>`, [
    ["In a unitary state, supreme power belongs to", "the central government|the local councils|the component states equally|foreign allies", "Local bodies derive power from the centre."],
    ["A key feature of federalism is", "constitutional division of powers|absence of a written constitution|a single level of government|the right of every unit to secede at will", "Powers are shared by the constitution."],
    ["In a confederation, sovereignty remains with the", "member states|central authority|judiciary|army", "The centre only has what members allow."],
    ["A major reason for adopting federalism in Nigeria is", "ethnic and cultural diversity|its very small size|the wish to have one culture|the absence of minorities", "Federalism accommodates diversity."],
    ["Which is a demerit of federalism?", "high cost from duplication|no local participation|total concentration of power|no written rules", "Many governments cost more."],
    ["Which country is a federation?", "Nigeria|Ghana|Britain|Gambia", "Nigeria shares power between the centre and states."],
    ["The weakest central authority is found in a", "confederation|federation|unitary state|military government", "Members keep their independence."],
    ["A merit of a unitary system is", "uniform laws and simple administration|strong protection of regional autonomy|several supreme governments|a weak centre", "One centre makes for uniformity."],
    ["Disputes between the federal and state governments are usually settled by the", "judiciary|electorate|civil service|press", "In Nigeria the Supreme Court has original jurisdiction."],
    ["Federal constitutions are usually", "written and rigid|unwritten and flexible|unwritten and rigid|made by one state alone", "Units need clear, protected terms."]
  ]);

  topic("gsystems", "Systems of governance", `
<h3>Presidential</h3><ul><li>One person is both head of state and head of government.</li><li>Fixed term; ministers are not members of the legislature.</li><li>Clear separation of powers. Examples: United States, Nigeria.</li></ul>
<h3>Parliamentary (cabinet)</h3><ul><li>Head of state (monarch or president) is separate from head of government (Prime Minister).</li><li>Ministers sit in parliament.</li><li><b>Collective responsibility</b>; government falls on a vote of no confidence. Examples: Britain; Nigeria's First Republic.</li></ul>
<h3>Monarchical</h3><p>A hereditary ruler heads the state, with absolute or limited power.</p>
<h3>Compare</h3><p>Presidential government is stable but may be rigid. Parliamentary government is flexible and accountable daily but may be unstable with many parties.</p>`, [
    ["In a presidential system, the President is", "both head of state and head of government|head of state only|head of government only|a member of parliament chosen as minister", "The offices are fused in one person."],
    ["In a parliamentary system, the head of government is usually the", "Prime Minister|Chief Justice|Speaker|Monarch", "The Prime Minister leads the cabinet."],
    ["A government can be removed by a vote of no confidence in a", "parliamentary system|presidential system|military system|confederal court", "The cabinet depends on parliament."],
    ["Ministers must be members of parliament under the", "cabinet system|presidential system|direct democracy|confederal system", "Fusion of the two arms."],
    ["Nigeria's First Republic operated a", "parliamentary system|presidential system|military system|communist system", "The presidential system came in 1979."],
    ["Separation of powers is clearest in a", "presidential system|parliamentary system|absolute monarchy|dictatorship", "Arms have separate personnel."],
    ["A feature of the presidential system is", "a fixed term of office|collective responsibility to parliament|a ceremonial head of state|dissolution of parliament at will", "The term does not depend on a confidence vote."],
    ["Collective responsibility means that", "ministers stand or fall together on government policy|each citizen pays equal tax|judges decide as a group|voters are responsible for laws", "Cabinet members publicly support decisions."],
    ["In a constitutional monarchy, the monarch is mainly", "a ceremonial head of state|the chief lawmaker alone|leader of the opposition|an elected officer", "Real power lies with ministers."],
    ["Nigeria adopted the presidential system in its", "1979 Constitution|1960 Constitution|1963 Constitution|1922 Constitution", "The Second Republic."]
  ]);

  topic("gideology", "Political ideologies", `
<ul><li><b>Communalism</b>: land and resources owned by the community; cooperative production.</li>
<li><b>Feudalism</b>: land held by lords; serfs or vassals give labour and loyalty for protection.</li>
<li><b>Capitalism</b>: private ownership of the means of production; profit and market competition. Associated with Adam Smith.</li>
<li><b>Socialism</b>: public or collective ownership of major means of production; fairer distribution.</li>
<li><b>Communism</b>: a classless, stateless society with common ownership. Karl Marx and Friedrich Engels.</li>
<li><b>Totalitarianism</b>: the state controls every part of life.</li>
<li><b>Fascism</b>: extreme nationalism, one leader, one party; Mussolini's Italy.</li>
<li><b>Nazism</b>: Hitler's German form, adding extreme racism.</li></ul>`, [
    ["Private ownership of the means of production is a mark of", "capitalism|communism|communalism|socialism", "Capitalism rests on private property and profit."],
    ["The thinker most associated with communism is", "Karl Marx|Adam Smith|A. V. Dicey|Montesquieu", "Marx wrote the Communist Manifesto with Engels."],
    ["A system in which serfs serve lords in return for land and protection is", "feudalism|fascism|capitalism|socialism", "That is the feudal bond."],
    ["Fascism in Italy was led by", "Benito Mussolini|Adolf Hitler|Joseph Stalin|Vladimir Lenin", "Mussolini founded Italian fascism."],
    ["Nazism is associated with", "Germany under Hitler|Italy under Mussolini|China under Mao|Britain under Churchill", "The National Socialist party."],
    ["A state that seeks to control every aspect of life is", "totalitarian|liberal|federal|confederal", "Total control."],
    ["The final stage expected in Marxist theory is", "a classless, stateless society|a monarchy|a free market|a feudal estate", "Communism is that stage."],
    ["Cooperative ownership of land by a traditional community is", "communalism|capitalism|fascism|Nazism", "Common in many pre-colonial societies."],
    ["Socialism mainly advocates", "public control of major means of production|unlimited private profit|rule by a hereditary king|racial supremacy", "It seeks fairer distribution."],
    ["Adam Smith is associated with", "free-market capitalism|scientific socialism|fascism|feudalism", "He wrote The Wealth of Nations."]
  ]);

  topic("gconstitution", "Constitution", `
<p>A <b>constitution</b> is the body of fundamental rules by which a state is governed. It is the supreme law.</p>
<h3>Sources</h3><p>Constitutional conferences and documents, statutes, judicial precedent, conventions, customs, writings of experts, international treaties.</p>
<h3>Functions</h3><p>Sets up institutions and their powers, limits government, protects rights, states duties and how it can be amended.</p>
<h3>Types</h3><ul><li><b>Written</b>: mainly in one document (Nigeria, USA). <b>Unwritten</b>: not in one document (Britain).</li>
<li><b>Rigid</b>: needs a special, harder procedure to amend. <b>Flexible</b>: changed like an ordinary law.</li></ul>
<h3>Convention</h3><p>A practice followed as binding although courts do not enforce it as law.</p>`, [
    ["A constitution is", "the fundamental law by which a state is governed|a party's campaign promise|a court judgment only|the national budget", "It is the supreme rulebook."],
    ["Which country is the usual example of an unwritten constitution?", "Britain|Nigeria|United States|Ghana", "Britain's rules are not in one document."],
    ["A constitution that requires a special procedure for amendment is", "rigid|flexible|unwritten|unitary", "Harder to change."],
    ["A flexible constitution can be amended", "by the ordinary law-making process|only by war|never|only by foreign states", "No special procedure."],
    ["Unwritten rules of political practice followed as binding are", "conventions|statutes|decrees|bye-laws", "Conventions."],
    ["Judicial precedent as a source of the constitution comes from", "earlier court decisions|party manifestos|newspaper opinion|election results", "Courts follow past rulings."],
    ["A major function of a constitution is to", "limit the powers of government|abolish citizens' rights|set market prices|choose party candidates", "Constitutionalism limits rulers."],
    ["Nigeria's current constitution is the one of", "1999|1979|1989|1963", "As amended."],
    ["A written constitution is one that is", "mainly contained in a single document|never amended|unknown to citizens|made only of customs", "One codified document."],
    ["Where a law conflicts with a supreme constitution, the law is", "void to the extent of the conflict|superior|still fully valid|sent to the electorate", "Section 1 of the 1999 Constitution says so."]
  ]);

  topic("gdemocracy", "Principles of democratic government", `
<ul><li><b>Rule of law</b> (A. V. Dicey): the law is supreme, all are equal before it, and rights are protected by courts.</li>
<li><b>Separation of powers</b> (Montesquieu): legislature, executive and judiciary should be separate.</li>
<li><b>Checks and balances</b>: each arm restrains the others.</li>
<li><b>Constitutionalism</b>: government limited by and acting within the constitution.</li>
<li><b>Representative government</b>: elected persons act for the people.</li>
<li><b>Individual responsibility</b>: a minister answers for their ministry. <b>Collective responsibility</b>: the cabinet answers together.</li>
<li><b>Ethics and accountability</b>: public officers must be honest and answer for their conduct. Nigeria has a Code of Conduct Bureau and Tribunal.</li></ul>`, [
    ["The writer most associated with the rule of law is", "A. V. Dicey|Karl Marx|Jean Bodin|Max Weber", "Dicey set out its classic principles."],
    ["Separation of powers is associated with", "Montesquieu|Adam Smith|Abraham Lincoln|Mussolini", "In The Spirit of the Laws."],
    ["Equality before the law is an element of the", "rule of law|feudal system|fusion of powers|closed ballot", "No one is above the law."],
    ["The executive's power to withhold assent to a bill illustrates", "checks and balances|delegated legislation|collective responsibility|gerrymandering", "One arm restrains another."],
    ["Government limited by and operating within a constitution is", "constitutionalism|totalitarianism|autocracy|anarchy", "Limited government."],
    ["A minister answering for the failures of their ministry shows", "individual responsibility|collective responsibility|separation of powers|sovereignty", "Personal ministerial responsibility."],
    ["The Nigerian body concerned with the conduct of public officers is the", "Code of Conduct Bureau|National Boundary Commission|Revenue Mobilisation Commission|Police Service Commission", "Officers declare their assets to it."],
    ["Which threatens the rule of law?", "arrest and detention without legal process|independent courts|publication of laws|fair hearing", "Rights must be protected by due process."],
    ["The main aim of separation of powers is to", "prevent abuse and concentration of power|make government cheaper|abolish the courts|unite all arms", "Power checks power."],
    ["Accountability in public office means officials must", "answer for their actions and use of resources|keep all spending secret|hold office for life|be above the law", "They owe an explanation."]
  ]);

  topic("glegislation", "Processes of legislation", `
<h3>From bill to law</h3><p>A <b>bill</b> is a proposed law. Usual stages: <b>first reading</b> (introduced), <b>second reading</b> (debate on principles), <b>committee stage</b> (detailed study), <b>report stage</b>, <b>third reading</b> (final vote), then <b>assent</b>.</p>
<h3>Kinds of enactment</h3><ul><li><b>Act</b>: by the National Assembly under civilian rule.</li><li><b>Law</b>: by a State House of Assembly.</li><li><b>Decree</b>: by a federal military government.</li><li><b>Edict</b>: by a military state government.</li><li><b>Bye-law</b>: by a local government council or other body.</li></ul>
<h3>Delegated legislation</h3><p>Rules made by ministers or agencies under power given by the legislature. <b>Merits</b>: saves time, uses experts, quick. <b>Dangers</b>: abuse and weak scrutiny. <b>Controls</b>: the courts (ultra vires) and legislative review.</p>`, [
    ["A proposed law before it is passed is called a", "bill|decree|edict|bye-law", "It becomes law after passage and assent."],
    ["Detailed clause-by-clause study of a bill happens at the", "committee stage|first reading|assent stage|dissolution", "Committees examine details."],
    ["The general principles of a bill are usually debated at the", "second reading|first reading|assent stage|gazetting", "First reading only introduces it."],
    ["A law made by a federal military government is a", "decree|act|bye-law|motion", "Military rulers legislate by decree."],
    ["A law made by a military state government is an", "edict|act|ordinance of parliament|amendment", "Edicts are state-level."],
    ["Laws made by a local government council are", "bye-laws|decrees|acts|edicts", "Local rules are bye-laws."],
    ["Rules made by a minister under powers given by the legislature are", "delegated legislation|judicial precedent|conventions|private bills", "Power is delegated."],
    ["An advantage of delegated legislation is that it", "saves the legislature's time|removes all checks|abolishes courts|needs no authority", "Details are left to experts."],
    ["A rule that goes beyond the power delegated is", "ultra vires|sub judice|bicameral|unicameral", "Beyond powers; courts can void it."],
    ["The executive's formal approval of a passed bill is", "assent|adjournment|quorum|franchise", "Assent makes it law."]
  ]);

  topic("gcitizenship", "Citizenship", `
<p>A <b>citizen</b> is a legal member of a state with rights and duties there.</p>
<h3>Ways of acquiring it (1999 Constitution)</h3><ul><li><b>By birth</b> (section 25): mainly through a parent or grandparent who is a citizen.</li><li><b>By registration</b> (section 26): for example, a woman married to a Nigerian citizen.</li><li><b>By naturalisation</b> (section 27): a foreigner of full age who meets conditions, including long residence of at least 15 years.</li></ul>
<p>In general, <b>jus soli</b> means citizenship by place of birth and <b>jus sanguinis</b> by descent.</p>
<h3>Losing it</h3><p><b>Renunciation</b>: giving it up by choice. <b>Deprivation</b>: taken away from a registered or naturalised citizen on stated grounds. A Nigerian <b>by birth</b> may hold another citizenship.</p>
<h3>Rights</h3><p>Life, dignity, personal liberty, fair hearing, private life, thought and religion, expression, assembly, movement, freedom from discrimination, property.</p>
<h3>Duties of citizens</h3><p>Obey laws, pay taxes, respect the national flag and anthem, help maintain order, defend the country.</p>
<h3>Duties of the state</h3><p>Protect lives and property, provide security and welfare, uphold rights.</p>`, [
    ["Citizenship granted to a foreigner after meeting conditions such as long residence is by", "naturalisation|birth|descent|conquest", "Naturalisation."],
    ["The principle of citizenship by descent is", "jus sanguinis|jus soli|ultra vires|habeas corpus", "Sanguinis refers to blood."],
    ["The principle of citizenship by place of birth is", "jus soli|jus sanguinis|sub judice|de facto", "Soli refers to soil."],
    ["Voluntarily giving up one's citizenship is", "renunciation|deportation|deprivation|naturalisation", "It is the person's own act."],
    ["Taking away citizenship from a naturalised person on legal grounds is", "deprivation|renunciation|registration|repatriation", "The state acts."],
    ["Which is a duty of a citizen?", "paying taxes|fair hearing|freedom of movement|dignity of person", "The others are rights."],
    ["Which is a duty of the state to citizens?", "protecting lives and property|paying tax to citizens' families|voting in elections|obeying bye-laws for them", "Security is the state's first duty."],
    ["Under the 1999 Constitution, a Nigerian citizen by birth who acquires another citizenship", "may keep Nigerian citizenship|automatically loses it|becomes stateless|must be deported", "Section 28 protects citizens by birth."],
    ["A foreign woman married to a Nigerian may seek citizenship by", "registration|birth|deprivation|renunciation", "Section 26."],
    ["The right to be heard before being judged is the right to", "fair hearing|property|peaceful assembly|private life", "Fair hearing."]
  ]);

  topic("gelections", "The electoral process", `
<h3>Suffrage (franchise)</h3><p>The right to vote. It widened over time from property owners and men to <b>universal adult suffrage</b>. In Nigeria a voter must be at least 18.</p>
<h3>Elections</h3><p>Types: general, by-election, primary, run-off, direct and indirect. <b>Free and fair</b> elections need an independent umpire, an accurate register, secret ballot, free campaigns, security and courts for petitions.</p>
<h3>Electoral systems</h3><ul><li><b>Simple majority</b> (first past the post): most votes wins. Simple, but many votes are wasted.</li><li><b>Absolute majority</b>: more than half, with a second ballot if needed.</li><li><b>Proportional representation</b>: seats match vote shares; fair to small parties but can bring coalitions.</li></ul>
<p><b>Gerrymandering</b>: drawing boundaries to favour a side.</p>
<h3>Electoral commission</h3><p>Nigeria's is <b>INEC</b>: registers voters and parties, delimits constituencies, conducts elections and monitors parties. Problems: funding, logistics, violence, rigging, vote-buying.</p>`, [
    ["The right to vote is", "franchise|impeachment|recall|assent", "Also called suffrage."],
    ["Giving the vote to all qualified adults is", "universal adult suffrage|restricted franchise|plural voting|indirect rule", "Universal suffrage."],
    ["The candidate with the most votes wins, even without half, under", "simple majority|absolute majority|proportional representation|a second ballot", "First past the post."],
    ["Seats are shared according to each party's share of votes in", "proportional representation|first past the post|a by-election|gerrymandering", "Proportionality."],
    ["An election held to fill a vacancy between general elections is a", "by-election|primary election|referendum|census", "By-election."],
    ["Drawing constituency boundaries to favour a party is", "gerrymandering|lobbying|filibustering|prorogation", "Gerrymandering."],
    ["Which helps make an election free and fair?", "secret ballot|open intimidation|a forged voters' register|a partisan umpire", "Secrecy protects choice."],
    ["The body that conducts federal elections in Nigeria is", "INEC|NEPAD|the Civil Service Commission|the National Judicial Council", "Independent National Electoral Commission."],
    ["An election within a party to choose its candidate is a", "primary|run-off|plebiscite|by-election", "Primaries pick candidates."],
    ["The minimum voting age in Nigeria is", "18|16|21|25", "Eighteen years."]
  ]);

  topic("gparties", "Political parties and party systems", `
<p>A <b>political party</b> is an organised group that seeks to <b>win and use government power</b>.</p>
<h3>Functions</h3><p>Present candidates, make programmes (manifestos), educate and mobilise voters, form government or opposition, link people and government, recruit leaders.</p>
<h3>Organisation</h3><p>Ward, local government, state and national levels; congresses, conventions and executive committees.</p>
<h3>Party systems</h3><ul><li><b>One-party</b>: only one party allowed or able to rule. Quick action, little choice.</li><li><b>Two-party</b>: two major parties alternate, as in the USA and Britain. Stable, limited choice.</li><li><b>Multi-party</b>: several serious parties, as in Nigeria. Wide choice; may lead to coalitions and instability.</li></ul>`, [
    ["The main aim of a political party is to", "win and control government|influence policy without seeking office|sell goods for profit|interpret the law", "This separates parties from pressure groups."],
    ["A party's published programme is its", "manifesto|constitution of the state|budget|edict", "A manifesto."],
    ["A system with two dominant parties is a", "two-party system|one-party system|multi-party system|non-party system", "Two-party."],
    ["Which is often a result of a multi-party system?", "coalition government|no choice for voters|a single candidate|abolition of opposition", "No party may win outright."],
    ["A merit often claimed for a one-party system is", "quick decision-making|wide choice|strong opposition|free competition", "Little delay from opposition."],
    ["The party not in power that criticises government is the", "opposition|cabinet|caucus of judges|civil service", "The opposition."],
    ["The United States is usually cited as an example of a", "two-party system|one-party system|zero-party system|military system", "Democrats and Republicans."],
    ["Parties help political recruitment by", "selecting and training leaders|appointing judges by lottery|printing money|conducting censuses", "They supply leaders."],
    ["A temporary alliance of parties to govern is a", "coalition|confederation|convention|cartel", "Coalition."],
    ["Nigeria today operates a", "multi-party system|one-party system|non-party system|legal two-party-only system", "Many parties are registered."]
  ]);

  topic("gpressure", "Pressure groups", `
<p>A <b>pressure group</b> is an organised group that seeks to <b>influence policy without itself seeking to form the government</b>.</p>
<h3>Types</h3><ul><li><b>Interest (sectional)</b>: protects members, e.g. Nigeria Labour Congress, Nigerian Bar Association.</li><li><b>Promotional (cause)</b>: promotes a cause, e.g. environmental or human rights groups.</li><li><b>Anomic</b>: sudden, unorganised outbursts such as riots.</li></ul>
<h3>Methods</h3><p>Lobbying, petitions, publicity, court action, demonstrations, strikes, boycotts.</p>
<h3>Functions</h3><p>Voice members' interests, inform government, educate the public, check abuse.</p>
<h3>Parties and pressure groups</h3><p>Parties contest elections to rule and have broad programmes. Pressure groups do not contest and usually have narrow aims.</p>`, [
    ["A pressure group differs from a political party mainly because it", "does not seek to form the government|has no members|never tries to affect policy|is part of the judiciary", "Influence, not office."],
    ["Which is an example of a pressure group?", "Nigeria Labour Congress|the Senate|INEC|the Supreme Court", "It protects workers' interests."],
    ["Trying to persuade lawmakers directly is", "lobbying|gerrymandering|impeaching|canvassing for office", "Lobbying."],
    ["A group formed to protect the environment is mainly a", "promotional group|sectional group only|political party|government agency", "It promotes a cause."],
    ["A professional body defending lawyers' interests is a", "sectional interest group|anomic group|party|ministry", "Like the Nigerian Bar Association."],
    ["Spontaneous riots are associated with", "anomic groups|promotional groups|professional associations|cabinets", "Unorganised outbursts."],
    ["Workers refusing to work to press a demand is a", "strike|boycott of goods|petition|referendum", "A strike."],
    ["Refusing to buy or take part as a protest is a", "boycott|lobby|injunction|lock-in", "Boycott."],
    ["One function of pressure groups is to", "check abuse of government power|pass laws themselves|conduct elections|try criminals", "They watch and criticise."],
    ["The success of a pressure group is often helped by", "a large, united membership and funds|keeping its aims secret from all|having no leaders|avoiding all publicity", "Numbers and resources matter."]
  ]);

  topic("gopinion", "Public opinion", `
<p><b>Public opinion</b> is the views held by a significant part of the people on public issues.</p>
<h3>Formation</h3><p>Family, schools, mass and social media, religious bodies, parties, pressure groups, leaders, public debate.</p>
<h3>Measurement</h3><p>Opinion polls, elections, referendums, press reports and letters, demonstrations, petitions. A good poll uses a <b>representative sample</b>.</p>
<h3>Functions</h3><p>Guides policy, checks rulers, signals grievances.</p>
<h3>Limitations</h3><p>Illiteracy, apathy, censorship, propaganda, biased media, bad sampling, fear, and views that change quickly.</p>`, [
    ["Public opinion refers to", "views held by a significant part of the people on public issues|the private wishes of the President|a court's judgment|the civil service rules", "It concerns public matters."],
    ["A direct popular vote on a particular issue is a", "referendum|by-election|primary|census", "Referendum."],
    ["An opinion poll is reliable only if its sample is", "representative of the population|made up of friends|very secret|drawn from one party", "Representative sampling."],
    ["Which is a means of forming public opinion?", "the mass media|a ballot box seal|a land register|a court bailiff", "Media inform and persuade."],
    ["Deliberate one-sided information to shape views is", "propaganda|adjudication|enumeration|delegation", "Propaganda."],
    ["Government control of what may be published is", "censorship|suffrage|lobbying|naturalisation", "Censorship limits free opinion."],
    ["Which limits the expression of public opinion?", "fear of arrest|a free press|literacy|open debate", "Fear silences."],
    ["A function of public opinion is to", "guide and check government policy|replace the constitution|appoint all judges|fix exchange rates", "Rulers respond to it."],
    ["Lack of interest in public affairs is political", "apathy|socialisation|mobilisation|culture", "Apathy."],
    ["Which is a method of gauging public opinion?", "elections|promulgating decrees in secret|military drills|printing currency", "Votes show preferences."]
  ]);

  topic("gcivil", "The civil service", `
<p>The <b>civil service</b> is the body of permanent, paid officials who carry out government policy. It does not include politicians, judges or the armed forces.</p>
<h3>Characteristics</h3><ul><li><b>Permanence</b>: stays when governments change.</li><li><b>Neutrality</b>: does not take sides in party politics.</li><li><b>Anonymity</b>: ministers answer publicly for its work.</li><li><b>Impartiality</b> and <b>expertise</b>.</li><li>Merit-based recruitment.</li></ul>
<h3>Functions</h3><p>Advise ministers, implement policy, draft bills and budgets, keep records.</p>
<h3>Structure</h3><p>Ministries and departments; a Permanent Secretary is the top official of a ministry.</p>
<h3>Control</h3><p>By ministers, the legislature, the courts, the Civil Service Commission and the public.</p>
<h3>Problems</h3><p>Red tape, corruption, political interference, poor pay, over-staffing.</p>`, [
    ["The principle that civil servants do not take part in party politics is", "neutrality|permanence|anonymity|seniority", "Political neutrality."],
    ["That civil servants stay when governments change shows", "permanence|neutrality|delegation|patronage", "Continuity of service."],
    ["The principle that ministers, not officials, answer publicly for policy is", "anonymity|permanence|expertise|red tape", "Officials stay out of the limelight."],
    ["The highest civil servant in a ministry is the", "Permanent Secretary|Minister|Speaker|Commissioner of Police", "The minister is a political head."],
    ["Excessive rules and delays in administration are called", "red tape|gerrymandering|lobbying|impeachment", "Red tape."],
    ["A major function of the civil service is to", "implement government policy|make the constitution alone|try offenders|contest elections", "It carries out policy."],
    ["Recruitment and discipline of civil servants is handled mainly by the", "Civil Service Commission|Electoral Commission|Supreme Court|National Boundary Commission", "The commission."],
    ["Appointment on the basis of ability and qualification is the", "merit system|spoils system|quota of relatives|feudal system", "Merit."],
    ["Rewarding party supporters with public posts is the", "spoils system|merit system|cabinet system|federal system", "Spoils system."],
    ["Which of these is NOT a civil servant?", "a senator|an administrative officer in a ministry|a Permanent Secretary|a ministry clerk", "A senator is an elected politician."]
  ]);
})();
