// Wounds to Wings, from online summaries. NOT checked against the novel.
// Chapter detail rests on one publisher (studentfirst.ng). Written in this app's own words.
(function () {
  const C = window.CONTENT;
  const warn = `<p class="note">Not checked against the novel. These notes come from online summaries, and the chapter detail rests on one site. Correct anything that differs from your book.</p>`;
  const reading = C.LESSONS.find(l => l.id === "reading");
  reading.html = reading.html.replace("<b>This app has no notes or questions on the novel yet.</b> They will be made from your copy.", "<b>The notes and questions here come from online summaries, not from the book.</b> Read the novel and use them as a guide.");

  C.LESSONS.push(
    { id: "novelplot", topic: "reading", title: "Wounds to Wings: chapter by chapter", html: warn + `
<p>By Samuel Adekoya. Ade tells his own story, looking back as a grown man who has become an eye doctor.</p>
<ol>
<li><b>Reality Check.</b> An outing to the zoo to celebrate Ade's WAEC results ends at a hospital, with his father gravely ill.</li>
<li><b>Fragility.</b> His father dies. We learn how Ade came to dream of being an eye doctor, inspired by a blind drummer. He goes to live with his uncle.</li>
<li><b>The Tides.</b> A warm welcome at Uncle Deji's turns sour. Ade is made to hawk. He learns graphic design and works towards a laptop, and Mrs Deji takes his wages.</li>
<li><b>Reasons and Reality.</b> Mr Fredrick teaches him about time, goals and pain, and gives him a small phone. After Mrs Deji's necklace goes missing and "cocaine" is found in Ade's bag, he is falsely accused and thrown out.</li>
<li><b>Through the Milestone.</b> Homeless, Ade meets his old friend Jerry, now in a robbery gang, and refuses to join. Outside a hotel he overhears Dominic boasting and records it on his phone.</li>
<li><b>Gratitude.</b> Mr Nagoma, Mrs Bunmi's driver, takes Ade in. Mrs Bunmi is in prison, accused of poisoning her business partner Clara.</li>
<li><b>The Verdict.</b> At the trial, Ade's recording is the key evidence.</li>
<li><b>The Written Words.</b> Mrs Bunmi thanks those who stood by her and adopts Ade. Years later he becomes an eye doctor.</li>
<li><b>The Four Letters of 'Love'.</b> On the way to visit a prison, Mrs Bunmi talks about love and marriage. Ade meets Simi again at a traffic light.</li>
<li><b>The Cost of Freedom.</b> In the prison are Jimmy, who is trying to change, and Jerry, crippled and full of regret.</li>
<li><b>Collision.</b> Dr Ade operates on Mrs Deji, who once treated him cruelly, restores her sight and forgives.</li>
</ol>` },
    { id: "novelpeople", topic: "reading", title: "Wounds to Wings: characters and themes", html: warn + `
<h3>Characters</h3>
<ul>
<li><b>Ade</b>: narrator and hero; wants to be an eye doctor.</li>
<li><b>Ade's father</b>: a company secretary and his son's first teacher.</li>
<li><b>Uncle Deji</b>: the father's only brother; weak beside his wife.</li>
<li><b>Mrs Deji</b>: a lawyer with a drinks business; harsh to Ade.</li>
<li><b>Simi</b>: the Dejis' daughter; kind to Ade.</li>
<li><b>David</b>: the Dejis' son; rude to Ade.</li>
<li><b>Mr Fredrick</b>: school counsellor and mentor.</li>
<li><b>Mr Gideon</b>: trains Ade in graphic design.</li>
<li><b>Jerry</b>: school friend who turns to armed robbery.</li>
<li><b>Mr Nagoma</b>: driver from Katsina who shelters Ade.</li>
<li><b>Mrs Bunmi Akintunde</b>: hotel owner, wrongly accused; adopts Ade.</li>
<li><b>Clara</b>: Mrs Bunmi's partner, who is poisoned.</li>
<li><b>Dominic Otche</b>: the real killer.</li>
<li><b>Jimmy</b>: an inmate and artist trying to give up drugs.</li>
</ul>
<h3>Themes, with examples</h3>
<ul>
<li><b>Resilience</b>: Ade keeps his dream through loss and homelessness.</li>
<li><b>Integrity</b>: he refuses Jerry's gang.</li>
<li><b>Injustice put right</b>: the recording clears Mrs Bunmi.</li>
<li><b>Mentorship</b>: the father, Mr Fredrick, Mr Nagoma.</li>
<li><b>Forgiveness and gratitude</b>: Ade heals Mrs Deji; Mrs Bunmi adopts him.</li>
</ul>
<p><b>The title:</b> painful experiences ("wounds") become the strength to rise ("wings").</p>` }
  );

  C.add("reading", [
    ["Who narrates 'Wounds to Wings'?", "Ade|Mr Nagoma|Mrs Bunmi|Jerry", "Ade looks back on his own life."],
    ["What profession does Ade dream of and eventually join?", "eye doctor|lawyer|graphic designer only|nurse", "He becomes an eye doctor."],
    ["The outing at the start of the story is to celebrate", "Ade's WAEC results|Ade's birthday|his father's promotion|Simi's graduation", "Chapter 1."],
    ["Ade's dream of treating eyes is linked to", "a blind drummer|a blind teacher|his mother's poor sight|a television programme", "Chapter 2."],
    ["After his father's death, Ade goes to live with", "Uncle Deji|Mr Fredrick|Mrs Bunmi|Mr Gideon", "He moves to his uncle's home."],
    ["Who takes Ade's wages?", "Mrs Deji|David|Jerry|Mr Gideon", "Chapter 3."],
    ["The skill Ade learns while at his uncle's is", "graphic design|tailoring|drumming|driving", "Mr Gideon trains him."],
    ["Who gives Ade a small phone?", "Mr Fredrick|Uncle Deji|Mr Nagoma|Simi", "His mentor, chapter 4."],
    ["Ade is thrown out after being falsely accused when", "a necklace goes missing|a laptop is broken|money is taken from a shop|a car is damaged", "Mrs Deji's necklace goes missing and a planted substance is found in his bag."],
    ["Which friend of Ade's turns to armed robbery?", "Jerry|Jimmy|David|Dominic", "Jerry is his school friend."],
    ["Ade records an important boast made by", "Dominic|Jimmy|Mr Gideon|David", "He overhears it outside a hotel."],
    ["Who takes Ade in when he is homeless?", "Mr Nagoma|Mr Fredrick|Clara|Amaka", "Mrs Bunmi's driver, chapter 6."],
    ["Mr Nagoma works for Mrs Bunmi as a", "driver|cook|gardener|lawyer", "He is her driver."],
    ["Mrs Bunmi is accused of", "poisoning her business partner|stealing company funds|forging a will|running a robbery gang", "Clara is the partner."],
    ["The key evidence at Mrs Bunmi's trial is", "Ade's recording|a letter from Clara|Jerry's confession|a photograph", "Chapter 7."],
    ["After the trial, Mrs Bunmi", "adopts Ade|sends Ade back to his uncle|leaves the country|employs Jerry", "Chapter 8."],
    ["Ade meets Simi again", "at a traffic light|in a courtroom|in the prison|at the zoo", "Chapter 9."],
    ["In the prison, the artist trying to change his ways is", "Jimmy|Jerry|Dominic|David", "Chapter 10."],
    ["Near the end, Dr Ade operates on", "Mrs Deji|Mrs Bunmi|Simi|Clara", "Chapter 11: he restores her sight."],
    ["Ade's treatment of Mrs Deji at the end chiefly shows", "forgiveness|revenge|indifference|fear", "He heals the woman who was cruel to him."],
    ["Ade's refusal to join Jerry's gang shows his", "integrity|cowardice|pride|laziness", "He keeps to what is right though homeless."],
    ["The last chapter of the novel is titled", "Collision|The Verdict|Gratitude|Fragility", "Chapter 11."],
    ["The title 'Wounds to Wings' suggests", "rising through painful experiences|learning to fly an aircraft|caring for injured birds|avoiding all suffering", "Hurt becomes strength."],
    ["The trial takes place in the chapter titled", "The Verdict|The Tides|Reality Check|The Cost of Freedom", "Chapter 7."]
  ]);
})();
