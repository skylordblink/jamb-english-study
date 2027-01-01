// Government, Part II (Political Development in Nigeria). Topics follow the official IBASS syllabus.
// Lessons and questions are original to this app. None is a JAMB past question.
// In every question the FIRST option is the correct one.
(function () {
  const C = window.CONTENT;
  const topic = (id, name, lesson, rows) => {
    C.TOPICS[id] = { name, section: "G2", subject: "government" };
    C.LESSONS.push({ topic: id, title: name, html: lesson });
    C.add(id, rows);
  };

  topic("gprecolonial", "Pre-colonial polities", `
<h3>Hausa/Fulani</h3><p>Before 1804 the Hausa states were ruled by a <b>Sarki</b> with titled officials. Usman dan Fodio's <b>jihad of 1804</b> produced the Sokoto Caliphate: a Sultan over Emirs, with Sharia law. Officials included the <b>Waziri</b> (chief adviser), <b>Madawaki</b> (army), <b>Galadima</b> (capital), <b>Ma'aji</b> (treasury) and <b>Alkali</b> (judge). It was centralised.</p>
<h3>Yoruba (Old Oyo)</h3><p>The <b>Alaafin</b> ruled with checks. The <b>Oyo Mesi</b> council, led by the <b>Bashorun</b>, could reject him. The <b>Ogboni</b> society mediated. The <b>Are Ona Kakanfo</b> led the army; a <b>Baale</b> headed a village.</p>
<h3>Igbo</h3><p>Mostly <b>decentralised</b> (no single king): village assemblies, councils of elders, age grades, title holders (Ozo), women's groups such as the Umuada, and oracles. Decisions were widely shared.</p>
<h3>Tiv</h3><p><b>Segmentary</b> society organised by lineage and led by elders, with no central ruler. The office of <b>Tor Tiv</b> was created under British rule.</p>`, [
    ["The jihad led by Usman dan Fodio began in", "1804|1861|1900|1914", "It led to the Sokoto Caliphate."],
    ["In the Old Oyo Empire, the head of state was the", "Alaafin|Sultan|Obi|Tor Tiv", "The Alaafin of Oyo."],
    ["The Oyo Mesi was headed by the", "Bashorun|Waziri|Galadima|Kakanfo", "The Bashorun led the council."],
    ["The commander of the Old Oyo army was the", "Are Ona Kakanfo|Madawaki|Ma'aji|Alkali", "Kakanfo."],
    ["The traditional Igbo political system was largely", "decentralised|a centralised monarchy|a military dictatorship|a caliphate", "Power was shared among villages and groups."],
    ["In the emirate system, the judge was the", "Alkali|Ma'aji|Galadima|Baale", "Alkali courts applied Sharia."],
    ["The emirate treasurer was the", "Ma'aji|Waziri|Madawaki|Bashorun", "Ma'aji kept the treasury."],
    ["Igbo age grades mainly", "performed community duties and enforced order|crowned the Alaafin|collected jizya for the Sultan|served as colonial officers", "Age groups did public work."],
    ["Traditional Tiv society is best described as", "segmentary and led by elders|a centralised empire|a feudal monarchy under one king|a republic with a president", "Lineage segments, no central ruler."],
    ["Which served as a check on the Alaafin?", "the Oyo Mesi|the Emirate Council|the Umuada|the Warrant Chiefs", "The council could reject him."]
  ]);

  topic("gimperialism", "Imperialist penetration", `
<h3>British acquisition</h3><p>Trade and missionaries came first. <b>Lagos became a colony in 1861</b>. The <b>Royal Niger Company</b> (charter 1886, led by George Taubman Goldie) ruled parts of the Niger area. On <b>1 January 1900</b> the Protectorates of Northern and Southern Nigeria began. In <b>1914</b> Lord Lugard <b>amalgamated</b> North and South.</p>
<h3>British policy</h3><p><b>Indirect rule</b>: governing through traditional rulers. It worked well in the North, less in the West, and poorly in the East, where the British created <b>Warrant Chiefs</b>. Resentment fed the <b>Aba Women's protest of 1929</b>. <b>Direct rule</b> uses colonial officials themselves.</p>
<h3>French policy</h3><p><b>Assimilation</b>: turning subjects into French people in culture and law. Later <b>association</b>: partnership that left more local ways in place.</p>
<h3>Impact</h3><p>New boundaries, cash-crop economy, railways, western education, English language, and also division between North and South.</p>`, [
    ["Lagos became a British colony in", "1861|1886|1900|1914", "Ceded in 1861."],
    ["The amalgamation of Northern and Southern Nigeria took place in", "1914|1900|1922|1960", "Under Lugard."],
    ["The British officer associated with amalgamation and indirect rule is", "Lord Lugard|Hugh Clifford|Arthur Richards|John Macpherson", "Frederick Lugard."],
    ["The Royal Niger Company was led by", "George Taubman Goldie|Mungo Park|Herbert Macaulay|Richard Lander", "Goldie."],
    ["Ruling through traditional rulers is", "indirect rule|direct rule|assimilation|federal rule", "Indirect rule."],
    ["Indirect rule was most successful in", "Northern Nigeria|Eastern Nigeria|Lagos Colony|the Niger Delta creeks", "Centralised emirates suited it."],
    ["Warrant Chiefs were created mainly in", "Eastern Nigeria|the Sokoto Caliphate|Bornu|Old Oyo", "The East had no central chiefs."],
    ["The Aba Women's protest took place in", "1929|1914|1946|1953", "Against taxation fears and warrant chiefs."],
    ["The French policy of making Africans French in culture was", "assimilation|association|indirect rule|apartheid", "Assimilation."],
    ["The Protectorates of Northern and Southern Nigeria began in", "1900|1861|1906|1914", "When company rule ended."]
  ]);

  topic("gnationalism", "Decolonisation and nationalism", `
<p><b>Nationalism</b> is loyalty to a nation and the wish to govern itself.</p>
<h3>Leaders and organisations</h3><ul><li><b>Herbert Macaulay</b>: Nigerian National Democratic Party, 1923.</li><li><b>Ladipo Solanke</b>: West African Students' Union, 1925.</li><li><b>Nigerian Youth Movement</b>, 1930s.</li><li><b>NCNC</b>, 1944: Macaulay and <b>Nnamdi Azikiwe</b>, who also ran the <i>West African Pilot</i>.</li><li><b>NEPU</b>, 1950: <b>Aminu Kano</b>.</li><li><b>Action Group</b>, 1951: <b>Obafemi Awolowo</b>.</li><li><b>Northern People's Congress</b>: <b>Ahmadu Bello</b>, <b>Tafawa Balewa</b>.</li><li><b>J. S. Tarka</b>: United Middle Belt Congress.</li></ul>
<h3>Road to independence</h3><p>Anthony Enahoro moved for self-government in <b>1953</b>. East and West became self-governing in 1957, the North in 1959. Independence: <b>1 October 1960</b>.</p>
<h3>External factors</h3><p>Pan-Africanism, Back-to-Africa ideas, the Second World War, the Atlantic Charter, the United Nations and independence elsewhere.</p>`, [
    ["Nigeria's first political party, the NNDP, is associated with", "Herbert Macaulay|Obafemi Awolowo|Aminu Kano|Ahmadu Bello", "Formed in 1923."],
    ["The West African Students' Union is associated with", "Ladipo Solanke|J. S. Tarka|Tafawa Balewa|Anthony Enahoro", "Founded in London in 1925."],
    ["The Action Group was led by", "Obafemi Awolowo|Nnamdi Azikiwe|Ahmadu Bello|Herbert Macaulay", "Formed in 1951."],
    ["The newspaper founded by Nnamdi Azikiwe was the", "West African Pilot|Daily Service|Iwe Irohin|Gaskiya", "The Pilot."],
    ["NEPU was led by", "Aminu Kano|Tafawa Balewa|J. S. Tarka|Ladoke Akintola", "Northern Elements Progressive Union."],
    ["The 1953 motion for self-government was moved by", "Anthony Enahoro|Ahmadu Bello|Herbert Macaulay|Ladipo Solanke", "Enahoro."],
    ["Nigeria became independent on", "1 October 1960|1 October 1963|29 May 1999|1 January 1914", "Republic status came in 1963."],
    ["Which external factor encouraged nationalism?", "the Second World War|the Nigerian Civil War|the creation of ECOWAS|the oil boom", "Returning soldiers and new ideas."],
    ["The first Prime Minister of Nigeria was", "Abubakar Tafawa Balewa|Ahmadu Bello|Nnamdi Azikiwe|Obafemi Awolowo", "Balewa."],
    ["Ahmadu Bello was Premier of the", "Northern Region|Western Region|Eastern Region|Mid-Western Region", "Also Sardauna of Sokoto."]
  ]);

  topic("gcolonialcons", "Constitutional development to 1960", `
<h3>Clifford, 1922</h3><p>First <b>elective principle</b>: four elected members (three for Lagos, one for Calabar). Led to political parties. The North was left outside the Legislative Council.</p>
<h3>Richards, 1946</h3><p>Introduced <b>regionalism</b> (North, West, East) and brought the North into the central legislature. Criticised for little consultation.</p>
<h3>Macpherson, 1951</h3><p>Made after wide consultation; stronger regional legislatures, a central House of Representatives and a Council of Ministers. It broke down over crises.</p>
<h3>Lyttleton, 1954</h3><p>Made Nigeria a true <b>federation</b>, with Lagos as federal capital, Premiers in the regions and <b>exclusive, concurrent and residual</b> powers.</p>
<h3>Independence, 1960</h3><p>Parliamentary system. The Queen stayed head of state, represented by a Governor-General (Azikiwe); Balewa was Prime Minister.</p>`, [
    ["The elective principle was first introduced by the", "Clifford Constitution|Richards Constitution|Macpherson Constitution|Lyttleton Constitution", "1922."],
    ["Regionalism was introduced by the", "Richards Constitution of 1946|Clifford Constitution of 1922|Republican Constitution of 1963|1999 Constitution", "Three regions."],
    ["The constitution made after wide public consultation was that of", "Macpherson|Richards|Clifford|Lugard", "1951."],
    ["Nigeria became a clear federation under the", "Lyttleton Constitution of 1954|Clifford Constitution of 1922|Richards Constitution of 1946|1966 Decree", "1954."],
    ["Under the Clifford Constitution, Lagos had how many elected seats?", "three|one|four|ten", "Lagos three, Calabar one."],
    ["A major criticism of the Richards Constitution was that it", "was made without enough consultation|abolished regions|granted full independence|created 12 states", "Nationalists attacked it."],
    ["At independence in 1960, Nigeria's head of state was", "the British monarch|the Prime Minister|a military head|the Chief Justice", "Represented by the Governor-General."],
    ["The 1960 Constitution provided for a", "parliamentary system|presidential system|one-party system|unitary system", "Westminster style."],
    ["The Clifford Constitution was introduced in", "1922|1914|1946|1951", "1922."],
    ["The first indigenous Governor-General was", "Nnamdi Azikiwe|Tafawa Balewa|Obafemi Awolowo|Ahmadu Bello", "Appointed in 1960."]
  ]);

  topic("gpostcons", "Post-independence constitutions", `
<h3>1963 Republican</h3><p>Nigeria became a republic. A ceremonial President (Azikiwe) replaced the Queen; appeals to the Privy Council ended; the parliamentary system stayed. <b>Shortcoming</b>: regional imbalance and crisis.</p>
<h3>1979</h3><p><b>Presidential</b> system, separation of powers, bicameral National Assembly, federal character, 19 states. Shortcomings: costly; weakness against abuse; ended by the 1983 coup.</p>
<h3>1989</h3><p>Meant for the Third Republic with a <b>two-party system</b>. It never came fully into operation.</p>
<h3>1999</h3><p>In force today (amended several times): presidential, 36 states and the FCT, 774 local government areas. Criticisms: made under military rule, a strong centre.</p>`, [
    ["Nigeria became a republic in", "1963|1960|1979|1999", "1 October 1963."],
    ["The 1963 Constitution ended appeals to the", "Judicial Committee of the Privy Council|Supreme Court|Court of Appeal|National Assembly", "The Supreme Court became final."],
    ["The first ceremonial President was", "Nnamdi Azikiwe|Tafawa Balewa|Shehu Shagari|Aguiyi-Ironsi", "Azikiwe."],
    ["The 1979 Constitution introduced the", "presidential system|parliamentary system|confederal system|one-party system", "American style."],
    ["The 1989 Constitution provided for a", "two-party system|one-party system|non-party system|hereditary monarchy", "SDP and NRC."],
    ["The present Constitution came into force in", "1999|1995|1979|2007", "29 May 1999."],
    ["Under the 1999 Constitution, Nigeria has", "36 states and a Federal Capital Territory|30 states only|19 states and a capital|12 states", "36 plus FCT."],
    ["The number of local government areas listed in the 1999 Constitution is", "774|360|109|589", "774."],
    ["The federal character principle became constitutional in", "1979|1960|1954|1946", "To spread appointments fairly."],
    ["A common criticism of the 1999 Constitution is that it", "was produced under military rule|has no courts|abolished states|created a monarchy", "Its origin is questioned."]
  ]);

  topic("ginstitutions", "Institutions since independence", `
<h3>Legislature</h3><p>First Republic: parliament of Senate and House of Representatives. Military regimes suspended it and ruled by decree. Today: the National Assembly and 36 State Houses of Assembly.</p>
<h3>Executive</h3><p>First Republic: Prime Minister and cabinet. Military: a ruling council (for example the Supreme Military Council) and an executive council. Today: President, Vice-President and ministers; Governors in states.</p>
<h3>Judiciary</h3><p>Supreme Court, Court of Appeal, High Courts, and customary and Sharia courts. The National Judicial Council advises on judges' appointment and discipline.</p>
<h3>Agencies</h3><p>Civil service, armed forces, police (a single Nigeria Police Force under the 1999 Constitution), and others.</p>`, [
    ["Military governments in Nigeria mainly made law by", "decrees|acts of parliament|referendums|conventions", "Legislatures were suspended."],
    ["The highest ruling body under Murtala and Obasanjo was the", "Supreme Military Council|Federal Executive Council|National Assembly|Council of State Governors", "SMC."],
    ["Nigeria's national legislature today is the", "National Assembly|House of Chiefs|Provisional Ruling Council|Legislative Council", "Senate and House of Representatives."],
    ["The chief executive of a state under the 1999 Constitution is the", "Governor|Premier|Resident|Sole Administrator", "Governor."],
    ["Premiers headed regional governments during the", "First Republic|Fourth Republic|Second Republic|military era", "Regions had Premiers."],
    ["The body that advises on the appointment and discipline of judges is the", "National Judicial Council|Police Service Commission|Code of Conduct Bureau|INEC", "NJC."],
    ["Under the 1999 Constitution, the police force is", "one federal force|owned separately by each local government|part of the judiciary|controlled by parties", "Section 214."],
    ["The legislature of a state is the", "House of Assembly|Senate|House of Representatives|National Assembly", "State House of Assembly."],
    ["Ministers of the Federation are appointed by the", "President, subject to Senate confirmation|Chief Justice|electorate directly|State Governors alone", "The Senate confirms."],
    ["The first institution usually suspended after a military coup is the", "legislature|civil service|judiciary|police", "Coups dissolve parliament."]
  ]);

  topic("gcommissions", "Public commissions", `
<p>Commissions are bodies set up to do particular public duties with some independence.</p>
<ul><li><b>Civil Service Commission</b>: appoints, promotes and disciplines civil servants.</li><li><b>Public Complaints Commission</b> (1975): an <b>ombudsman</b> for citizens' complaints against administration.</li><li><b>Electoral Commission</b>: FEDECO (Second Republic), NEC, NECON and now <b>INEC</b>.</li><li><b>National Boundary Commission</b>: boundary disputes.</li><li><b>National Population Commission</b>: censuses.</li><li><b>Federal Character Commission</b>: fair spread of posts.</li><li><b>Revenue Mobilisation Allocation and Fiscal Commission</b>: revenue sharing formula.</li></ul>
<h3>Problems</h3><p>Political interference, poor funding, corruption, weak power to enforce findings.</p>`, [
    ["The Public Complaints Commission acts mainly as an", "ombudsman|electoral umpire|army tribunal|census office", "It hears complaints against officials."],
    ["The electoral body of the Second Republic was", "FEDECO|INEC|NECON|NEPAD", "Federal Electoral Commission."],
    ["Censuses are conducted by the", "National Population Commission|National Boundary Commission|Civil Service Commission|Police Service Commission", "NPC."],
    ["Fair distribution of federal posts is monitored by the", "Federal Character Commission|Public Complaints Commission|INEC|National Judicial Council", "Federal character."],
    ["Disputes over state and international borders concern the", "National Boundary Commission|Federal Civil Service Commission|Code of Conduct Tribunal|FEDECO", "NBC."],
    ["Appointment and discipline of federal civil servants is done by the", "Federal Civil Service Commission|Senate|Supreme Court|Public Complaints Commission", "FCSC."],
    ["The revenue allocation formula is proposed by the", "Revenue Mobilisation Allocation and Fiscal Commission|Central police|Population Commission|Boundary Commission", "RMAFC."],
    ["The Public Complaints Commission was established in", "1975|1960|1993|1999", "1975."],
    ["A common problem of public commissions is", "political interference|too much independence from all law|having no duties|being elected every week", "Governments interfere."],
    ["The present electoral commission is", "INEC|FEDECO|NECON|ECOWAS", "Since 1998."]
  ]);

  topic("gparties2", "Parties in post-independence Nigeria", `
<h3>First Republic (1960–66)</h3><p><b>NPC</b> (North), <b>NCNC</b> (East and beyond), <b>AG</b> (West), <b>NEPU</b>, UMBC. Largely regional.</p>
<h3>Second Republic (1979–83)</h3><p><b>NPN</b> (Shagari, winner), <b>UPN</b> (Awolowo), <b>NPP</b> (Azikiwe), <b>PRP</b> (Aminu Kano), <b>GNPP</b> (Waziri Ibrahim).</p>
<h3>Third Republic (1990s)</h3><p>Two government-created parties: <b>SDP</b> and <b>NRC</b>. The 12 June 1993 presidential election, won by M. K. O. Abiola of the SDP, was annulled.</p>
<h3>Fourth Republic (1999–)</h3><p>PDP, APP and AD at first. <b>PDP</b> ruled 1999–2015; the <b>APC</b>, a 2013 merger, has ruled since 2015.</p>`, [
    ["The NPC drew most of its support from", "the North|the West|the East|Lagos only", "Northern People's Congress."],
    ["Which party won the presidency in 1979?", "NPN|UPN|NPP|PRP", "Shehu Shagari."],
    ["The UPN was led by", "Obafemi Awolowo|Nnamdi Azikiwe|Aminu Kano|Waziri Ibrahim", "Unity Party of Nigeria."],
    ["The PRP is associated with", "Aminu Kano|Shehu Shagari|M. K. O. Abiola|Ahmadu Bello", "People's Redemption Party."],
    ["The two parties of the aborted Third Republic were", "SDP and NRC|PDP and APC|NPC and AG|NPN and UPN", "Set up by government."],
    ["The annulled presidential election was held on", "12 June 1993|1 October 1979|29 May 1999|15 January 1966", "June 12."],
    ["The APC first won the presidency in", "2015|2007|1999|2011", "Muhammadu Buhari."],
    ["From 1999 to 2015 the ruling party was the", "PDP|APC|AD|APP", "People's Democratic Party."],
    ["A major weakness of First Republic parties was that they were", "regionally and ethnically based|all one party|banned from elections|run by the army", "Regional bases."],
    ["The NPP presidential candidate in 1979 was", "Nnamdi Azikiwe|Obafemi Awolowo|Aminu Kano|Shehu Shagari", "Nigerian People's Party."]
  ]);

  topic("gfederalism", "Nigerian federalism", `
<p><b>Why federalism</b>: size, many ethnic groups, fear of domination, different historical administrations.</p>
<h3>Tiers</h3><p>Federal, state and local government. Powers are in the <b>exclusive</b> list (federal), the <b>concurrent</b> list (both) and the <b>residual</b> matters (states).</p>
<h3>State creation</h3><p>1963: Mid-Western Region (four regions). <b>1967</b>: 12 states. <b>1976</b>: 19. <b>1987</b>: 21. <b>1991</b>: 30. <b>1996</b>: 36.</p>
<h3>Problems and remedies</h3><p>Census disputes, revenue allocation, resource control, minority fears, ethnic and religious conflict. Remedies include federal character, state creation, revenue formulas and dialogue.</p>`, [
    ["The Mid-Western Region was created in", "1963|1954|1967|1976", "The only new region."],
    ["Twelve states were created in", "1967|1976|1991|1996", "By Gowon."],
    ["The number of states became 19 in", "1976|1967|1987|1991", "Under Murtala."],
    ["Nigeria reached 36 states in", "1996|1991|1987|1999", "Under Abacha."],
    ["Matters on which both federal and state governments may legislate are on the", "concurrent list|exclusive list|residual list|voters' list", "Shared."],
    ["Defence is on the", "exclusive list|concurrent list|residual list|local list", "Federal only."],
    ["A device to ensure fair representation of states in appointments is", "federal character|delegated legislation|indirect rule|gerrymandering", "Federal character."],
    ["A persistent problem of Nigerian federalism is", "disputes over revenue allocation|having only one ethnic group|having no states|absence of any constitution", "Who gets what."],
    ["The number of states was raised to 30 in", "1991|1987|1976|1963", "Under Babangida."],
    ["Residual matters are mainly for the", "states|federal government alone|army|United Nations", "Not listed, so left to states."]
  ]);

  topic("gcorporations", "Public corporations and parastatals", `
<p>A <b>public corporation</b> is a body set up by law, owned by government, to provide goods or services, with its own board. <b>Parastatal</b> is the wider word for government agencies and companies outside ministries.</p>
<h3>Purpose</h3><p>Provide essential services, build industries private investors avoid, prevent private monopoly, employ people.</p>
<h3>Control</h3><p>Minister, legislature, courts, board and public. <b>Problems</b>: political interference, corruption, inefficiency, losses.</p>
<h3>Reform</h3><ul><li><b>Privatisation</b>: selling government ownership to private investors.</li><li><b>Commercialisation</b>: government keeps ownership but the body must run on business lines.</li><li><b>Deregulation</b>: removing government controls so others can compete.</li></ul>
<p>Nigeria's <b>Bureau of Public Enterprises</b> manages privatisation.</p>`, [
    ["A public corporation is usually created by", "a statute or decree|a private family|a foreign embassy|a party congress", "It is set up by law."],
    ["Transfer of government ownership to private investors is", "privatisation|commercialisation|nationalisation|indigenisation", "Privatisation."],
    ["Running a government body on profit lines while government keeps ownership is", "commercialisation|privatisation|deregulation|confiscation", "Commercialisation."],
    ["Removing government controls to allow competition is", "deregulation|nationalisation|gerrymandering|annulment", "Deregulation."],
    ["The takeover of private firms by government is", "nationalisation|privatisation|deregulation|liquidation", "The reverse of privatisation."],
    ["The Nigerian agency that manages privatisation is the", "Bureau of Public Enterprises|Code of Conduct Bureau|Federal Character Commission|Public Complaints Commission", "BPE."],
    ["A reason for setting up public corporations is to", "provide essential services|enrich board members|replace the courts|conduct elections", "Public service."],
    ["A common problem of public corporations is", "political interference|too much competition from courts|having no owner|lack of any employees", "Appointments and decisions are politicised."],
    ["Which was a public corporation?", "Nigerian Railway Corporation|Nigeria Labour Congress|Nigerian Bar Association|Action Group", "Owned by government."],
    ["Political control of a public corporation is exercised mainly by the", "supervising minister|market women|foreign press|students' union", "The minister gives policy direction."]
  ]);

  topic("glocal", "Local government", `
<p>Before 1976, local administration differed by region, largely through <b>Native Authorities</b>.</p>
<h3>1976 reform</h3><p>One uniform system nationwide; local government recognised as a <b>third tier</b>; elected councils; statutory share of revenue; traditional rulers moved to advisory traditional councils.</p>
<h3>1989 reform</h3><p>Under Babangida: separation of executive (Chairman) and legislature (councillors), more autonomy.</p>
<h3>Functions</h3><p>Markets, motor parks, sanitation, local roads, primary education and health (with states), registration of births and deaths.</p>
<h3>Problems</h3><p>Lack of funds, state interference (including the State Joint Local Government Account), corruption, shortage of skilled staff.</p>`, [
    ["The nationwide uniform local government reform took place in", "1976|1954|1989|1999", "1976."],
    ["The 1976 reform made local government", "a recognised third tier of government|part of the judiciary|a private company|a colonial office", "Third tier."],
    ["Before 1976, much local administration was through", "Native Authorities|FEDECO|public corporations|the Senate", "Native Authority system."],
    ["The political head of a local government is the", "Chairman|Governor|Premier|Resident", "Chairman of the council."],
    ["Members of a local government legislative council are", "councillors|senators|commissioners|emirs only", "Councillors."],
    ["Which is a typical local government function?", "maintaining markets and motor parks|declaring war|printing currency|signing treaties", "Local services."],
    ["The 1989 reform is noted for", "separating the local executive from the legislature|abolishing local government|restoring Warrant Chiefs|creating regions", "Chairman and council."],
    ["A major problem of local government in Nigeria is", "interference by state governments|too much money and no duties|control by the UN|absence of any people", "Autonomy is weak."],
    ["After 1976, traditional rulers mainly served in", "advisory traditional councils|the Supreme Court|the army high command|INEC", "Advisory role."],
    ["State allocations to councils pass through the", "State Joint Local Government Account|Privy Council|Royal Niger Company|Police Fund", "Section 162 of the Constitution."]
  ]);

  topic("gmilitary", "The military in Nigerian politics", `
<h3>Causes of intervention</h3><p>Corruption, election malpractice, ethnic and regional conflict, crisis in the West, economic hardship, ambition of officers.</p>
<h3>Regimes</h3><p>15 January 1966 coup, then Ironsi; July 1966, Gowon; 1967–70 civil war; 1975 Murtala, then Obasanjo; 1979 hand-over to Shagari; 31 December 1983 Buhari; 1985 Babangida; 1993 Interim National Government (Shonekan), then Abacha; 1998 Abdulsalami; <b>29 May 1999</b> civilian rule.</p>
<h3>Structure</h3><p>A Head of State, a supreme ruling council, an executive council and military governors; rule by decrees.</p>
<h3>Impact</h3><p>State creation; <b>Decree 34 of 1966</b> (unification); centralisation; abuse of rights; the <b>Structural Adjustment Programme</b> of 1986; some infrastructure.</p>
<h3>Disengagement</h3><p>Transition programmes: lifting the ban on politics, registering parties, new constitution, elections, hand-over.</p>`, [
    ["Nigeria's first military coup took place in", "January 1966|July 1975|December 1983|August 1985", "15 January 1966."],
    ["The first military Head of State was", "J. T. U. Aguiyi-Ironsi|Yakubu Gowon|Murtala Mohammed|Olusegun Obasanjo", "Ironsi."],
    ["Decree No. 34 of 1966 introduced a", "unitary system|federal system of 36 states|two-party system|presidential election", "The Unification Decree."],
    ["The Nigerian Civil War lasted from", "1967 to 1970|1960 to 1963|1975 to 1979|1993 to 1998", "1967–70."],
    ["The military handed power to a civilian President in 1979 under", "Olusegun Obasanjo|Yakubu Gowon|Sani Abacha|Ibrahim Babangida", "To Shehu Shagari."],
    ["The Structural Adjustment Programme was introduced in 1986 by", "Babangida|Gowon|Abacha|Murtala", "SAP."],
    ["The Interim National Government of 1993 was headed by", "Ernest Shonekan|M. K. O. Abiola|Sani Abacha|Abdulsalami Abubakar", "Shonekan."],
    ["The military handed over to civilians in the Fourth Republic on", "29 May 1999|1 October 1979|12 June 1993|1 October 1960", "To Obasanjo."],
    ["A reason often given for military intervention is", "corruption among politicians|excellent elections|perfect national unity|too much prosperity", "Coup makers cited it."],
    ["General Buhari came to power in a coup in", "December 1983|January 1966|July 1975|November 1993", "31 December 1983."]
  ]);
})();
