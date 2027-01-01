// Listening practice using the phone's built-in speech. No audio files.
(function () {
  // Inside the Android app there is no browser speech, so the app speaks for the page.
  const native = window.AndroidApp;
  const can = !!native || (typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined");

  // British first, then Nigerian, then any English; voices stored on the phone before online ones.
  function voice() {
    const rank = v => (/^en[-_]GB/i.test(v.lang) ? 0 : /^en[-_]NG/i.test(v.lang) ? 2 : 4) + (v.localService ? 0 : 1);
    return speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => rank(a) - rank(b))[0];
  }
  function say(text) {
    if (!can) return;
    if (native) return native.speak(text.toLowerCase());
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.toLowerCase()); // capitals would be spelt out
    const v = voice();
    if (v) u.voice = v;
    u.lang = v ? v.lang : "en-GB";
    u.rate = 0.8;
    speechSynthesis.speak(u);
  }

  // The words worth hearing for a question. Stress and emphasis marks cannot be voiced reliably,
  // so a stress question plays only the real word and emphatic stress plays nothing.
  function wordsFor(q) {
    if (q.origin !== "original") return [];
    if (["vowels", "consonants", "rhymes"].includes(q.topic)) {
      const key = q.q.match(/'([A-Za-z]+)'/) || q.q.match(/(?:part of|letters? in) ([A-Za-z]+)\?/);
      return [...new Set((key ? [key[1]] : []).concat(q.options).map(w => w.toLowerCase()))];
    }
    if (q.topic === "wordstress") {
      const one = q.q.match(/correct stress: ([A-Za-z]+)/);
      return one ? [one[1]] : q.options;
    }
    return [];
  }
  const buttons = words => can && words.length
    ? `<div class="say">${words.map(w => `<button data-say="${w}">🔊 ${w}</button>`).join("")}</div>` : "";

  const LESSON_WORDS = {
    vowels: [
      ["Pure vowels", "seat sit bed cat car hot law put pool cup bird about"],
      ["Diphthongs", "day my boy go now here there tour"],
      ["Triphthongs", "player fire royal lower hour"],
      ["Pairs", "ship sheep full fool cot caught cat cart"]
    ],
    consonants: [
      ["Voiceless then voiced", "pin bin ten den coat goat fan van thin then sip zip ship measure church judge"],
      ["Silent letters", "debt comb knee psalm hour listen sword sign receipt"],
      ["Clusters", "strong aspiring sixths"]
    ],
    rhymes: [
      ["Homophones", "sea see flour flower their there sail sale whole hole mail male"],
      ["Look-alikes that sound different", "though through tough cough bough"]
    ],
    wordstress: [["Stress patterns", "education economic ability biology engineer Chinese committee"]]
  };
  const lessonBlock = id => can && LESSON_WORDS[id]
    ? `<h3>Listen</h3>` + LESSON_WORDS[id].map(([label, words]) => `<p class="muted">${label}</p>${buttons(words.split(" "))}`).join("") : "";

  /* ---------- sound drill ---------- */
  const VOWELS = {
    "iː": "seat key field people quay", "ɪ": "sit ship busy women build", "e": "bed said friend bread many",
    "æ": "cat hand plait bag", "ɑː": "car heart calm laugh", "ɒ": "hot wash watch cough", "ɔː": "law bought board sword",
    "ʊ": "put good wolf foot", "uː": "pool group shoe rude", "ʌ": "cup blood love rough", "ɜː": "bird word heard burn",
    "eɪ": "day weigh break rain", "aɪ": "my height buy aisle", "əʊ": "go sew though boat", "aʊ": "now plough house shout",
    "ɔɪ": "boy noise voice coin"
  };
  const CONSONANTS = { // first sound of each word
    "θ": "think thumb thank three", "ð": "this then those them", "ʃ": "ship shoe sugar chef", "tʃ": "church chair cheap child",
    "dʒ": "judge gym jam giant", "s": "city sun scene psalm", "z": "zoo zip zero zebra", "k": "cat queue chorus kite",
    "f": "phone fish fan photo", "v": "van very vest voice", "n": "knee knife gnaw name", "h": "hat whole who house",
    "w": "wet one wheel wine"
  };
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function makeDrill(count = 10) {
    const sets = [[VOWELS, "vowel sound", count / 2], [CONSONANTS, "first consonant sound", count / 2]];
    return mix(sets.flatMap(([table, kind, n]) => mix(Object.keys(table)).slice(0, n).map(sound => {
      const [heard, answer] = mix(table[sound].split(" "));
      const others = mix(Object.keys(table).filter(s => s !== sound)).slice(0, 3)
        .map(s => mix(table[s].split(" ")).find(w => w !== heard && w !== answer));
      return { kind, sound, heard, answer, options: mix([answer, ...others]) };
    })));
  }

  let drill = null;
  function drillView(view) {
    if (!can) { view.innerHTML = `<h1>Sound drill</h1><p class="note">This browser cannot speak words. Try Chrome on your phone.</p>`; return; }
    if (!drill) {
      view.innerHTML = `<a href="#practice">‹ Practice</a><h1>Sound drill</h1>
        <p class="muted">You hear a word. Pick the word with the same vowel sound, or the same first consonant sound. Turn your volume up.</p>
        ${voice() && !/^en[-_]GB/i.test(voice().lang) ? `<p class="note">No British voice was found, so some vowels (as in “hot” or “heart”) may sound different from the exam standard.</p>` : ""}
        <button class="button primary" data-drill="new">Start 10 words</button>`;
      return;
    }
    if (drill.i >= drill.items.length) {
      view.innerHTML = `<h1>Sound drill</h1><div class="score"><strong>${drill.right}/${drill.items.length}</strong><span>correct</span></div>
        <button class="button primary" data-drill="new">Another 10</button><a class="button" href="#practice">Done</a>`;
      return;
    }
    const x = drill.items[drill.i];
    view.innerHTML = `<a href="#practice">‹ Practice</a><p class="tag">Sound drill · ${drill.i + 1}/${drill.items.length}</p>
      <h2 class="question">Which word has the same ${x.kind} as the word you hear?</h2>
      <button class="button" data-say="${x.heard}">🔊 Play the word</button>
      ${x.options.map((w, k) => `<button class="option ${drill.picked === null ? "" : w === x.answer ? "right" : w === drill.picked ? "wrong" : ""}" data-drill="pick" data-word="${w}" ${drill.picked === null ? "" : "disabled"}><b>${"ABCD"[k]}</b><span>${w}</span></button>`).join("")}
      ${drill.picked === null ? "" : `<div class="explain ${drill.picked === x.answer ? "good" : "bad"}"><strong>${drill.picked === x.answer ? "Correct" : "Not correct"}</strong><p>You heard “${x.heard}”. It shares /${x.sound}/ with “${x.answer}”.</p></div>
        ${buttons([x.heard, ...x.options])}<button class="button primary" data-drill="next">Next</button>`}`;
  }
  function drillClick(b, view) {
    if (b.dataset.drill === "new") drill = { items: makeDrill(), i: 0, right: 0, picked: null };
    else if (b.dataset.drill === "next") { drill.i++; drill.picked = null; }
    else { drill.picked = b.dataset.word; if (drill.picked === drill.items[drill.i].answer) drill.right++; }
    drillView(view);
    if (b.dataset.drill !== "pick" && drill.i < drill.items.length) say(drill.items[drill.i].heard);
  }

  const api = { say, wordsFor, buttons, lessonBlock, makeDrill, drillView, drillClick, VOWELS, CONSONANTS };
  if (typeof window !== "undefined") window.AUDIO = api;
})();
