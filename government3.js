// Government, Parts III (foreign policy) and IV (international organisations).
// Topics follow the official IBASS syllabus. Lessons and questions are original to this app.
// None is a JAMB past question. In every question the FIRST option is the correct one.
(function () {
  const C = window.CONTENT;
  const add = section => (id, name, lesson, rows) => {
    C.TOPICS[id] = { name, section, subject: "government" };
    C.LESSONS.push({ topic: id, title: name, html: lesson });
    C.add(id, rows);
  };
  const three = add("G3"), four = add("G4");

  three("gforeign", "Foreign policy", `
<p><b>Foreign policy</b> is a state's plan for dealing with other states and international bodies in pursuit of its <b>national interest</b>.</p>
<h3>Purpose</h3><p>Security, economic development, prestige, protecting citizens abroad and promoting the state's values.</p>
<h3>Determinants</h3><ul><li><b>Internal</b>: geography, population, economy, military strength, type of government, leadership, public opinion.</li><li><b>External</b>: the world system, neighbours, international law and organisations, alliances.</li></ul>
<h3>Formulation and implementation</h3><p>Shaped by the President, the Ministry of Foreign Affairs, the legislature and advisers. Carried out through <b>diplomacy</b> (ambassadors and high commissioners), treaties, aid, trade, sanctions and, at the extreme, force.</p>`, [
    ["Foreign policy is mainly guided by a state's", "national interest|weather|party anthem|local bye-laws", "National interest is the key idea."],
    ["Which is an internal determinant of foreign policy?", "the strength of the economy|the policies of other states|international law|foreign alliances", "It lies inside the state."],
    ["Which is an external determinant of foreign policy?", "the behaviour of neighbouring states|the size of the population|the leader's personality|local public opinion", "It comes from outside."],
    ["Managing relations between states by negotiation is", "diplomacy|propaganda|suffrage|adjudication", "Diplomacy."],
    ["A state's representative to another Commonwealth country is called a", "High Commissioner|Resident|Governor|Premier", "Elsewhere the title is Ambassador."],
    ["The ministry that carries out foreign policy is the Ministry of", "Foreign Affairs|Interior|Information|Justice", "Foreign Affairs."],
    ["A formal binding agreement between states is a", "treaty|bye-law|manifesto|edict", "Treaty."],
    ["Withholding trade to pressure another state is an economic", "sanction|subsidy|franchise|mandate", "Sanction."],
    ["The usual final step that makes a signed treaty binding is", "ratification|gazetting of a bye-law|a party primary|a census", "Ratification confirms it."],
    ["A major purpose of foreign policy is to", "protect the security of the state|draw ward boundaries|appoint local councillors|collect market fees", "Security comes first."]
  ]);

  three("gnigforeign", "Nigeria's foreign policy", `
<h3>Objectives</h3><p>Section 19 of the 1999 Constitution: promote and protect the national interest; promote African integration and unity; promote international cooperation and peace and end discrimination; respect international law and settle disputes peacefully; promote a just world economic order.</p>
<h3>Non-alignment</h3><p>Not joining either Cold War bloc (the West or the East) and judging issues on their merit. Balewa's government declared it; Nigeria is a member of the <b>Non-Aligned Movement</b>.</p>
<h3>Major powers</h3><p>Close early ties with Britain; the <b>Anglo-Nigerian Defence Pact</b> was cancelled in 1962 after protests. The USSR supplied arms during the civil war. Relations now include the USA, China and the EU.</p>
<h3>Developing countries</h3><p>The <b>Technical Aid Corps</b> (1987) sends Nigerian professionals to African, Caribbean and Pacific countries.</p>`, [
    ["Nigeria's policy of not joining either Cold War bloc was", "non-alignment|assimilation|isolationism|colonialism", "Non-alignment."],
    ["The foreign policy objectives are stated in the 1999 Constitution in", "section 19|section 1|section 162|section 214", "Section 19."],
    ["The Anglo-Nigerian Defence Pact was cancelled in", "1962|1960|1975|1999", "Public protest led to its end."],
    ["The Technical Aid Corps was established in", "1987|1960|1975|2001", "1987."],
    ["The Technical Aid Corps mainly", "sends Nigerian professionals to serve in other developing countries|conducts Nigerian censuses|buys weapons|collects import duties", "Manpower assistance."],
    ["Nigeria's first Prime Minister, responsible for early foreign policy, was", "Tafawa Balewa|Ahmadu Bello|Shehu Shagari|Yakubu Gowon", "Balewa."],
    ["During the civil war the federal government obtained important arms from the", "Soviet Union|League of Nations|OPEC|Commonwealth Secretariat", "The USSR supplied aircraft and arms."],
    ["Which is an objective of Nigeria's foreign policy?", "promotion of African unity|colonisation of neighbours|withdrawal from all organisations|support for racial discrimination", "Section 19."],
    ["Non-alignment means", "judging each issue on its merit without belonging to a power bloc|never trading with anyone|having no foreign policy|always supporting one superpower", "Independent judgement."],
    ["The 1975–76 government gave strong support to which liberation movement?", "the MPLA in Angola|the Tamil movement|the Irish movement|the Basque movement", "Under Murtala Mohammed."]
  ]);

  three("gafrica", "Nigeria and Africa; NEPAD", `
<h3>Africa as the centrepiece</h3><p>Principles: equality and sovereignty of states, respect for borders, non-interference, peaceful settlement of disputes, ending colonialism and apartheid, African cooperation.</p>
<h3>In practice</h3><p>Support for liberation in Angola, Zimbabwe, Namibia and South Africa; peacekeeping in Congo, Liberia and Sierra Leone (<b>ECOMOG</b>); founding ECOWAS; aid to neighbours.</p>
<p><b>Implications</b>: prestige and leadership, but heavy cost.</p>
<h3>NEPAD</h3><p>The <b>New Partnership for Africa's Development</b>, adopted in <b>2001</b>. Leading promoters: Obasanjo, Mbeki (South Africa), Bouteflika (Algeria), Wade (Senegal). Aims: end poverty, sustainable growth, good governance, fuller place in the world economy. The <b>African Peer Review Mechanism</b> checks governance. NEPAD is now the African Union Development Agency (AUDA-NEPAD).</p>`, [
    ["The phrase often used for Africa's place in Nigeria's foreign policy is", "the centrepiece|the last resort|the buffer|the mandate", "Africa as centrepiece."],
    ["NEPAD stands for", "New Partnership for Africa's Development|Nigerian Economic Plan and Development|New Petroleum Agreement for Development|National Electoral Programme for Democracy", "NEPAD."],
    ["NEPAD was adopted in", "2001|1963|1975|2015", "2001."],
    ["Which Nigerian leader was a leading promoter of NEPAD?", "Olusegun Obasanjo|Sani Abacha|Yakubu Gowon|Shehu Shagari", "With Mbeki, Bouteflika and Wade."],
    ["The NEPAD instrument for checking governance in member states is the", "African Peer Review Mechanism|Security Council|Commonwealth Fund|Lome Convention", "APRM."],
    ["ECOMOG was a", "West African peacekeeping force|petroleum cartel|development bank|court of appeal", "Deployed in Liberia and Sierra Leone."],
    ["Which is a guiding principle of Nigeria's African policy?", "non-interference in internal affairs|annexation of small states|support for colonial rule|rejection of existing borders", "Respect for sovereignty."],
    ["Nigeria opposed which system in South Africa?", "apartheid|federalism|republicanism|bicameralism", "Apartheid."],
    ["A main objective of NEPAD is to", "reduce poverty and promote sustainable growth|set oil production quotas|replace national constitutions|restore colonial rule", "Development."],
    ["A common criticism of the Africa-centred policy is that it", "has cost Nigeria a lot with limited returns|ignores Africa completely|forbids peacekeeping|has no principles", "Cost versus benefit."]
  ]);

  three("gnigorgs", "Nigeria in international organisations", `
<ul><li><b>United Nations</b>: joined on <b>7 October 1960</b>; large peacekeeping contributor; has served on the Security Council as a non-permanent member.</li>
<li><b>Commonwealth</b>: member since independence; <b>suspended in 1995</b> after the execution of Ken Saro-Wiwa and others; restored in 1999.</li>
<li><b>OAU (1963) and AU (2002)</b>: founding member.</li>
<li><b>ECOWAS</b>: founding member (1975) and host of its headquarters in Abuja.</li>
<li><b>OPEC</b>: joined in <b>1971</b>.</li></ul>
<h3>Gains and costs</h3><p>Gains: influence, security, trade, technical help, jobs for Nigerians. Costs: dues, troops, and limits on independent action such as oil quotas.</p>`, [
    ["Nigeria joined the United Nations in", "1960|1945|1963|1971", "7 October 1960."],
    ["Nigeria was suspended from the Commonwealth in", "1995|1966|1979|2005", "After the Ogoni executions."],
    ["Nigeria was restored to full Commonwealth membership in", "1999|1996|2003|1990", "With the return to civilian rule."],
    ["Nigeria joined OPEC in", "1971|1960|1975|1987", "1971."],
    ["The headquarters of ECOWAS is in", "Abuja|Accra|Lomé|Dakar", "Abuja."],
    ["In the African Union, Nigeria is", "one of the founding members|an observer only|not a member|a suspended member since 2002", "Founding member."],
    ["Nigeria's UN peacekeeping role mainly involves", "providing troops and police|setting oil prices|appointing the Secretary-General alone|holding a veto", "Nigeria has no veto."],
    ["A cost of OPEC membership to Nigeria is", "accepting production quotas|losing its seat at the UN|giving up its currency|closing its parliament", "Quotas limit output."],
    ["The suspension of 1995 followed the execution of", "Ken Saro-Wiwa and other activists|members of the opposition in Ghana|Commonwealth officials|ECOWAS soldiers", "The Ogoni Nine."],
    ["Which of these has Nigeria held on the UN Security Council?", "non-permanent seats|a permanent seat with veto|the only African veto|the presidency for life", "Elected terms only."]
  ]);

  four("gecowas", "ECOWAS", `
<p><b>Economic Community of West African States</b>, founded by the <b>Treaty of Lagos, 28 May 1975</b>. Gowon and Eyadema of Togo were its main promoters. Headquarters: Abuja. The treaty was revised in 1993.</p>
<h3>Aims</h3><p>Economic integration, free movement of people and goods, a common market, and later peace and security.</p>
<h3>Organs</h3><p>Authority of Heads of State and Government (highest), Council of Ministers, Commission, Community Parliament, Community Court of Justice, ECOWAS Bank for Investment and Development.</p>
<h3>Achievements and problems</h3><p>Visa-free movement, ECOMOG peacekeeping, roads. Problems: poor finance, many currencies, language blocs, instability, weak enforcement.</p>
<p><b>Membership</b>: Mali, Burkina Faso and Niger left in January 2025, leaving 12 members. Many textbooks still say 15.</p>`, [
    ["ECOWAS was established in", "1975|1963|1960|2002", "Treaty of Lagos."],
    ["The founding treaty of ECOWAS was signed in", "Lagos|Accra|Addis Ababa|Banjul", "Lagos, 28 May 1975."],
    ["The highest organ of ECOWAS is the", "Authority of Heads of State and Government|Commission|Community Court of Justice|Community Parliament", "The Authority."],
    ["A major aim of ECOWAS is", "economic integration of West Africa|control of world oil prices|defence of Europe|restoring colonial borders", "Integration."],
    ["Which Head of State worked with Gowon to promote ECOWAS?", "Gnassingbe Eyadema of Togo|Nelson Mandela of South Africa|Haile Selassie of Ethiopia|Julius Nyerere of Tanzania", "Eyadema."],
    ["Which three countries left ECOWAS in 2025?", "Mali, Burkina Faso and Niger|Ghana, Togo and Benin|Liberia, Gambia and Senegal|Guinea, Cabo Verde and Nigeria", "They formed the Alliance of Sahel States."],
    ["Which is an achievement of ECOWAS?", "visa-free movement among members|a single African government|a veto at the UN|an end to all conflicts", "The free movement protocol."],
    ["The revised ECOWAS treaty was signed in", "1993|1985|2001|2010", "Cotonou, 1993."],
    ["A problem facing ECOWAS is", "political instability in member states|having no headquarters|membership of only one country|a ban on trade", "Coups and conflicts."],
    ["Which of these is NOT in West Africa or ECOWAS?", "Kenya|Ghana|Senegal|Sierra Leone", "Kenya is in East Africa."]
  ]);

  four("gau", "OAU and African Union", `
<h3>OAU</h3><p>Founded <b>25 May 1963</b> in <b>Addis Ababa</b>. Aims: unity and solidarity, ending colonialism, defending sovereignty and independence. Principles included non-interference and respect for inherited borders.</p>
<p><b>Achievements</b>: support for liberation. <b>Problems</b>: weak finance, no army, non-interference shielded abuses, divisions.</p>
<h3>African Union</h3><p>Replaced the OAU in <b>2002</b> (launched in Durban); headquarters in Addis Ababa. Promotes integration, democracy, peace and development. It may intervene in a member state in cases of <b>war crimes, genocide and crimes against humanity</b>.</p>
<h3>Organs</h3><p>Assembly (highest), Executive Council, Commission, Pan-African Parliament, Peace and Security Council, Court of Justice (planned) and others.</p>`, [
    ["The OAU was founded in", "1963|1960|1975|2002", "May 1963."],
    ["The OAU was founded in which city?", "Addis Ababa|Lagos|Accra|Cairo", "Addis Ababa."],
    ["The African Union replaced the OAU in", "2002|1993|1999|2010", "Durban, 2002."],
    ["The headquarters of the African Union is in", "Addis Ababa|Abuja|Pretoria|Nairobi", "Addis Ababa."],
    ["A major aim of the OAU was to", "end colonialism in Africa|fix oil prices|create a European market|abolish African states", "Liberation."],
    ["Unlike the OAU, the AU may", "intervene in a member state in cases of genocide|set OPEC quotas|veto UN resolutions|appoint national judges", "A right of intervention."],
    ["The highest organ of the African Union is the", "Assembly|Commission|Executive Council|Pan-African Parliament", "Heads of State and Government."],
    ["A weakness of the OAU was", "strict non-interference even when abuses occurred|too strong a standing army|excess funds|having only two members", "It limited action."],
    ["The day marked as Africa Day is", "25 May|1 October|29 May|24 October", "The OAU's founding day."],
    ["The Pan-African Parliament is an organ of the", "African Union|Commonwealth|ECOWAS|OPEC", "AU organ."]
  ]);

  four("gcommonwealth", "The Commonwealth", `
<p>A voluntary association of states, mostly former British colonies. The <b>Statute of Westminster, 1931</b> gave the dominions legislative equality; the modern Commonwealth dates from the <b>London Declaration, 1949</b>. It now has 56 members.</p>
<h3>Structure</h3><p>Head of the Commonwealth (King Charles III), Commonwealth Heads of Government Meeting (<b>CHOGM</b>), Secretariat in <b>London</b> led by a Secretary-General (set up 1965).</p>
<h3>Aims</h3><p>Democracy, human rights, rule of law, cooperation, development and peace.</p>
<h3>Benefits and problems</h3><p>Technical aid, scholarships, sport (Commonwealth Games), a forum for small states. Problems: weak enforcement, unequal members, limited funds.</p>`, [
    ["Most members of the Commonwealth were once", "British colonies or territories|French colonies|OPEC members|Soviet republics", "British historical ties."],
    ["The Commonwealth Secretariat is in", "London|New York|Geneva|Ottawa", "Marlborough House, London."],
    ["The modern Commonwealth is usually dated from the", "London Declaration of 1949|Treaty of Lagos|Berlin Conference|UN Charter", "1949."],
    ["The Head of the Commonwealth at present is", "King Charles III|the UN Secretary-General|the Prime Minister of India|the AU Chairperson", "Since 2022."],
    ["The main meeting of Commonwealth leaders is called", "CHOGM|COP|UNGA|APRM", "Commonwealth Heads of Government Meeting."],
    ["The Commonwealth is best described as a", "voluntary association of states|military alliance|single federation|court of law", "Voluntary."],
    ["One strong measure the Commonwealth can take against a member is", "suspension|military conquest|annexation|abolishing its government", "As with Nigeria in 1995."],
    ["The Statute of Westminster was passed in", "1931|1914|1945|1960", "1931."],
    ["A benefit of Commonwealth membership is", "scholarships and technical assistance|a veto at the UN|fixed oil quotas|a common passport for all", "Cooperation."],
    ["The Commonwealth Secretariat is headed by a", "Secretary-General|President|Premier|Sultan", "Secretary-General."]
  ]);

  four("gopec", "OPEC", `
<p><b>Organization of the Petroleum Exporting Countries</b>, founded in <b>Baghdad, September 1960</b> by Iran, Iraq, Kuwait, Saudi Arabia and Venezuela. Headquarters: <b>Vienna</b>.</p>
<h3>Aims</h3><p>Coordinate members' petroleum policies, secure fair and stable prices, a regular supply to consumers and a fair return to investors.</p>
<h3>Organs</h3><p>Conference (highest), Board of Governors, Secretariat led by a Secretary General.</p>
<h3>Achievements and problems</h3><p>More control by producers over their oil and income. Problems: members breaking quotas, political quarrels, competition from non-members and other energy.</p>
<p><b>Membership changes</b>: Angola left in 2024 and the United Arab Emirates in May 2026. Nigeria joined in 1971.</p>`, [
    ["OPEC was founded in", "1960|1971|1945|1975", "September 1960."],
    ["OPEC was founded in which city?", "Baghdad|Vienna|Riyadh|Lagos", "Baghdad."],
    ["The headquarters of OPEC is in", "Vienna|Geneva|Baghdad|London", "Vienna, Austria."],
    ["Which was a founding member of OPEC?", "Venezuela|Nigeria|Algeria|Libya", "Nigeria joined in 1971."],
    ["A main aim of OPEC is to", "coordinate petroleum policies of members|keep peace in the whole world|regulate elections|promote European trade", "Oil policy."],
    ["OPEC influences oil prices mainly through", "production quotas|military alliances|court judgments|import of food", "Limiting supply."],
    ["The highest organ of OPEC is the", "Conference|Secretariat|Security Council|Assembly of Judges", "Ministerial Conference."],
    ["A common problem within OPEC is", "members exceeding their quotas|having no oil|lack of any headquarters|banning all exports", "Quota breaking."],
    ["Which of these has never been a member of OPEC?", "Ghana|Nigeria|Iran|Saudi Arabia", "Ghana is not a member."],
    ["Which country left OPEC in 2024?", "Angola|Nigeria|Saudi Arabia|Iran", "Angola."]
  ]);

  four("guno", "United Nations Organisation", `
<p>Founded <b>24 October 1945</b> after the Second World War, replacing the <b>League of Nations</b>. Charter signed in San Francisco. Headquarters: <b>New York</b>. 193 members.</p>
<h3>Aims</h3><p>Maintain peace and security, develop friendly relations, solve world problems, protect human rights.</p>
<h3>Principal organs</h3><ul><li><b>General Assembly</b>: all members, one vote each.</li><li><b>Security Council</b>: 15 members; five permanent with a <b>veto</b> (China, France, Russia, UK, USA) and ten elected for two years.</li><li><b>Economic and Social Council</b>.</li><li><b>Trusteeship Council</b> (suspended).</li><li><b>International Court of Justice</b> at The Hague.</li><li><b>Secretariat</b>, headed by the Secretary-General.</li></ul>
<h3>Agencies</h3><p>WHO, UNESCO, UNICEF, FAO, ILO and others.</p>
<h3>Problems</h3><p>Veto deadlock, funding, no standing army, great-power influence.</p>`, [
    ["The United Nations was founded in", "1945|1919|1960|1963", "24 October 1945."],
    ["The headquarters of the United Nations is in", "New York|Geneva|The Hague|London", "New York."],
    ["The UN replaced the", "League of Nations|Commonwealth|Organisation of African Unity|Warsaw Pact", "The League."],
    ["How many permanent members does the Security Council have?", "five|ten|fifteen|two", "The P5."],
    ["Which country is NOT a permanent member of the Security Council?", "Germany|France|China|Russia", "Germany is not."],
    ["The principal judicial organ of the UN is the", "International Court of Justice|Security Council|General Assembly|Secretariat", "At The Hague."],
    ["In the General Assembly each member state has", "one vote|votes according to population|a veto|votes according to wealth", "Sovereign equality."],
    ["The head of the UN Secretariat is the", "Secretary-General|President of the Security Council|Chief Justice|Director of WHO", "Secretary-General."],
    ["The UN agency concerned with health is", "WHO|UNESCO|ILO|FAO", "World Health Organization."],
    ["The main UN organ for maintaining peace and security is the", "Security Council|Economic and Social Council|Trusteeship Council|Secretariat", "Primary responsibility."]
  ]);

  four("gappo", "African Petroleum Producers", `
<p>The <b>African Petroleum Producers Association (APPA)</b> was set up in <b>Lagos in January 1987</b>. It is now called the <b>African Petroleum Producers' Organization (APPO)</b>. Headquarters: <b>Brazzaville</b>, Republic of the Congo.</p>
<p>The founding group of eight included Algeria, Angola, Benin, Cameroon, Congo, Gabon, Libya and Nigeria.</p>
<h3>Aims</h3><p>Cooperation among African producers, sharing technology and training, policy coordination and using petroleum for African development.</p>
<h3>Problems and prospects</h3><p>Limited funds, weak refining capacity, reliance on foreign technology and the move to other energy. Prospects lie in joint finance, refining and African markets.</p>`, [
    ["The African Petroleum Producers Association was set up in", "1987|1960|1975|2001", "January 1987."],
    ["It was founded in which city?", "Lagos|Algiers|Luanda|Brazzaville", "Lagos."],
    ["Its headquarters is in", "Brazzaville|Lagos|Vienna|Tripoli", "Brazzaville."],
    ["Its present name is the African Petroleum Producers'", "Organization|Union Bank|Commission of Justice|Commonwealth", "APPO."],
    ["A main aim of the body is", "cooperation among African petroleum producers|running African elections|keeping an army|issuing a single currency", "Cooperation."],
    ["Which was a founding member?", "Algeria|Kenya|Ethiopia|Senegal", "A producer."],
    ["The body differs from OPEC mainly because it", "is limited to African producers|has no interest in oil|is older than OPEC|has its headquarters in Vienna", "African membership."],
    ["A problem facing African producers is", "limited refining capacity and technology|too many local refineries everywhere|no oil reserves|a ban on exports by the UN", "Dependence on foreigners."],
    ["One way it hopes to help members is by", "sharing skills and training|deciding national budgets|replacing national governments|conducting censuses", "Technical cooperation."],
    ["Nigeria's position in the organisation is that of a", "founding member|non-member|observer from Europe|former colony", "Founding member."]
  ]);
})();
