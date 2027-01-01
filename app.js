const { TOPICS, BLUEPRINT, QUESTIONS, LESSONS, DIAGNOSTIC } = window.CONTENT;
const { reviewQueue, topicStats, parseImport, habit } = window.LOGIC;
const view = document.getElementById("view");
const FIRST_MISSES = ["concord", "spelling", "wordstress", "tenses"];
const lessonId = l => l.id || l.topic;
const SECONDS_PER_QUESTION = 40; // our setting: 60 questions in 40 minutes
const DAILY_GOAL = 20;
const EXAM_FROM = "2027-03-15T00:00:00"; // reported start of the 2027 UTME
// The syllabus gives no question split for Government; this one follows the number of topics in each part.
const GOV_MOCK = [["G1", 16], ["G2", 13], ["G3", 5], ["G4", 6]];
const icon = d => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICON = {
  arrow: icon('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  check: icon('<path d="M5 13l4 4 10-10"/>')
};
let db, attempts = [], imported = [], session = null, ticker = null, shownAt = 0;
const SUBJECTS = [["english", "English"], ["government", "Government"], ["literature", "Literature"], ["crs", "CRS"]];
let subject = SUBJECTS.some(([id]) => id === localStorage.getItem("subject")) ? localStorage.getItem("subject") : "english";
const SECTIONS = { english: [["A", "Section A"], ["B", "Section B"], ["C", "Section C"]], government: [["G1", "Part I: Elements of government"], ["G2", "Part II: Political development in Nigeria"], ["G3", "Part III: Foreign policy"], ["G4", "Part IV: International organisations"]], literature: [["L1", "Genres and literary terms"], ["L2", "Literary appreciation"], ["L3", "Set works: the older texts"]], crs: [["R1", "Section A: Creation to the divided kingdom"], ["R2", "Section B: Divided kingdom, exile and the prophets"], ["R3", "Section C: The Gospels and Acts"], ["R4", "Section D: The Epistles"]] };
const mine = id => (TOPICS[id].subject || "english") === subject;
const myTopics = () => Object.keys(TOPICS).filter(mine);
const switcher = () => `<div class="switch" role="group" aria-label="Subject">${SUBJECTS.map(([id, name]) =>
  `<button data-subject="${id}" aria-pressed="${subject === id}">${name}</button>`).join("")}</div>`;

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const bank = () => QUESTIONS.concat(imported);
const byId = id => bank().find(q => q.id === id);

/* ---------- storage ---------- */
function openDB() {
  return new Promise((ok, fail) => {
    const r = indexedDB.open("jamb-english", 1);
    r.onupgradeneeded = () => {
      r.result.createObjectStore("attempts", { autoIncrement: true });
      r.result.createObjectStore("questions", { keyPath: "id" });
      r.result.createObjectStore("meta");
    };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => fail(r.error);
  });
}
function tx(store, mode, work) {
  return new Promise((ok, fail) => {
    const t = db.transaction(store, mode);
    const req = work(t.objectStore(store));
    t.oncomplete = () => ok(req && req.result);
    t.onerror = t.onabort = () => fail(t.error);
  });
}
const all = store => tx(store, "readonly", s => s.getAll());
const saveSession = () => tx("meta", "readwrite", s => session && session.timed ? s.put(session, "session") : s.delete("session"));
async function record(list) {
  await tx("attempts", "readwrite", s => list.forEach(a => s.add(a)));
  attempts.push(...list);
}

/* ---------- building sets ---------- */
function makeItem(q) {
  const order = q.origin === "original" ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3];
  return { id: q.id, order, chosen: null, flag: false, ms: 0 };
}
// Passage questions stay together and in order; the rest are drawn at random.
function pick(topics, count) {
  const pool = bank().filter(q => topics.includes(q.topic));
  if (!pool.some(q => q.passage)) return shuffle(pool).slice(0, count);
  const groups = new Map();
  for (const q of pool) { const k = q.passage || q.id; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(q); }
  return shuffle([...groups.values()]).flat().slice(0, count);
}
function start(questions, { title, timed = false, seconds = 0, note = "", mode = "" }) {
  if (!questions.length) return alert("There are no questions here yet. Import some under More.");
  session = { title, timed, note, mode: mode || (timed ? "test" : "practice"), run: Date.now(), i: 0, items: questions.map(makeItem), deadline: timed ? Date.now() + seconds * 1000 : 0 };
  saveSession();
  location.hash = "#quiz";
  render();
}
function startMock() {
  const chosen = [], missing = [];
  for (const b of BLUEPRINT) {
    const got = pick(b.topics, b.count);
    chosen.push(...got);
    if (got.length < b.count) missing.push(`${b.label}: ${got.length} of ${b.count}`);
  }
  const note = missing.length ? `Short mock, ${chosen.length} of 60. Missing: ${missing.join("; ")}.` : "Full 60-question mock. Novel questions come from online summaries, not the book.";
  start(chosen, { title: "Mock exam", timed: true, seconds: chosen.length * SECONDS_PER_QUESTION, note });
}

// Spread each part's questions over as many of its topics as possible.
function startGovMock() {
  const chosen = GOV_MOCK.flatMap(([sec, count]) => {
    const topics = shuffle(myTopics().filter(t => TOPICS[t].section === sec));
    const each = topics.map(t => pick([t], count));
    const got = [];
    for (let i = 0; got.length < count && i < count; i++) for (const list of each) if (list[i] && got.length < count) got.push(list[i]);
    return got;
  });
  const note = "Practice mock from this app's own questions. The split between the four parts is our choice, not JAMB's.";
  start(shuffle(chosen), { title: "Government mock", timed: true, seconds: chosen.length * SECONDS_PER_QUESTION, note });
}

const diagnosticSet = () => subject === "english" ? DIAGNOSTIC : myTopics().map(t => [t, bank().some(q => q.topic === t && q.passage) ? 4 : myTopics().length > 40 ? 1 : 2]);
const diagnosticSize = () => diagnosticSet().reduce((n, [, c]) => n + c, 0);
function startDiagnostic() {
  const chosen = diagnosticSet().flatMap(([topic, n]) => pick([topic], n));
  start(chosen, { title: "Diagnostic", mode: "diagnostic", timed: true, seconds: chosen.length * 60 });
}
// Score per topic for a list of attempts, weakest first.
function byTopic(list) {
  const sum = new Map();
  for (const a of list) {
    const t = sum.get(a.topic) || { topic: a.topic, right: 0, total: 0 };
    t.total++;
    if (a.correct) t.right++;
    sum.set(a.topic, t);
  }
  return [...sum.values()].sort((x, y) => x.right / x.total - y.right / y.total);
}
function lastDiagnostic() {
  const done = attempts.filter(a => a.mode === "diagnostic" && mine(a.topic));
  if (!done.length) return null;
  const run = Math.max(...done.map(a => a.run));
  const list = done.filter(a => a.run === run);
  return { run, right: list.filter(a => a.correct).length, total: list.length, topics: byTopic(list) };
}
const scoreRows = topics => topics.map(t => `<div class="card line"><div><b>${TOPICS[t.topic].name}</b><span class="muted">${t.right} of ${t.total}</span></div>
  <a href="#lesson-${lessonId(LESSONS.find(l => l.topic === t.topic))}">Lesson</a><button data-practice="${t.topic}">Practise</button></div>`).join("");

// Topics in study order: weakest first after a diagnostic. Mastered means 80% over at least 10 answers.
function topicPath(diag) {
  const first = diag ? diag.topics.map(t => t.topic) : subject === "english" ? FIRST_MISSES : [];
  return [...new Set([...first, ...myTopics()])].filter(id => mine(id) && bank().some(q => q.topic === id)).map(id => {
    const st = topicStats(attempts, id);
    return { id, pct: st.pct, done: st.answered >= 10 && st.pct >= 80 };
  });
}

/* ---------- quiz ---------- */
function answerOf(q) { return q.answer ?? 0; }
function tag(q) {
  if (q.origin === "past") return `JAMB ${esc(q.year)} · ${esc(q.source)}`;
  if (q.origin === "original" && q.topic === "reading") return "From online summaries, not checked against the novel";
  return q.origin === "imported" ? "Imported, source not stated" : "Original practice question";
}
function clockText() {
  const left = Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
  return `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
}
function addTime() {
  const item = session && !session.done && session.items[session.i];
  if (item && shownAt && !document.hidden) item.ms += Date.now() - shownAt;
  shownAt = Date.now();
}
function quizView() {
  if (!session) { location.hash = "#home"; return; }
  if (session.done) return resultView();
  const item = session.items[session.i], q = byId(item.id);
  if (!q) { session.items.splice(session.i, 1); session.i = 0; if (!session.items.length) session = null; return quizView(); }
  const revealed = !session.timed && item.chosen !== null;
  const options = item.order.map((n, k) => {
    let cls = item.chosen === n ? "picked" : "";
    if (revealed) cls = n === answerOf(q) ? "right" : item.chosen === n ? "wrong" : "";
    return `<button class="option ${cls}" data-choose="${n}" ${revealed ? "disabled" : ""}><b>${"ABCD"[k]}</b><span>${esc(q.options[n])}</span></button>`;
  }).join("");
  const palette = session.timed ? `<div class="palette">${session.items.map((x, n) =>
    `<button data-go="${n}" class="${x.chosen !== null ? "done" : ""} ${x.flag ? "flag" : ""} ${n === session.i ? "here" : ""}" aria-label="Question ${n + 1}">${n + 1}</button>`).join("")}</div>` : "";
  const last = session.i === session.items.length - 1;
  view.innerHTML = `
    <div class="quizbar"><a href="#home">‹ Exit</a><span>${esc(session.title)} · ${session.i + 1}/${session.items.length}</span>${session.timed ? `<strong id="clock">${clockText()}</strong>` : ""}</div>
    ${session.note && session.i === 0 ? `<p class="note">${esc(session.note)}</p>` : ""}
    ${q.passage ? `<div class="passage">${esc(q.passage)}</div>` : ""}
    <p class="tag">${TOPICS[q.topic].name} · ${tag(q)}</p>
    <h2 class="question">${esc(q.q)}</h2>
    ${options}
    ${revealed ? `<div class="explain ${item.chosen === answerOf(q) ? "good" : "bad"}"><strong>${item.chosen === answerOf(q) ? "Correct" : "Not correct"}</strong><p>${esc(q.explanation || "No explanation was supplied with this question.")}</p>${AUDIO.buttons(AUDIO.wordsFor(q))}</div>` : ""}
    <div class="row">
      <button data-go="${session.i - 1}" ${session.i === 0 ? "disabled" : ""}>Back</button>
      ${session.timed ? `<button data-act="flag">${item.flag ? "Unflag" : "Flag"}</button>` : ""}
      ${last ? `<button class="primary" data-act="finish">${session.timed ? "Submit" : "Finish"}</button>` : `<button class="primary" data-go="${session.i + 1}">Next</button>`}
    </div>
    ${palette}
    ${session.timed && !last ? `<button class="link" data-act="finish">Submit test now</button>` : ""}`;
  shownAt = Date.now();
}
const toAttempt = item => {
  const q = byId(item.id);
  return { qid: q.id, topic: q.topic, correct: item.chosen === null ? null : item.chosen === answerOf(q), ms: item.ms, at: Date.now(), mode: session.mode, run: session.run };
};
async function choose(n) {
  addTime();
  const item = session.items[session.i];
  item.chosen = n;
  if (session.timed) await saveSession();
  else await record([toAttempt(item)]);
  quizView();
}
async function finish(expired) {
  if (!session || session.done) return;
  if (session.timed) {
    const blank = session.items.filter(x => x.chosen === null).length;
    if (!expired && !confirm(blank ? `${blank} unanswered. Submit anyway?` : "Submit your test?")) return;
    addTime();
    session.done = true;
    const list = session.items.filter(x => byId(x.id)).map(toAttempt);
    await tx("meta", "readwrite", s => s.delete("session"));
    await record(list);
  } else session.done = true;
  render();
}
function resultView() {
  const items = session.items.filter(x => byId(x.id));
  const answered = items.filter(x => x.chosen !== null);
  const right = answered.filter(x => x.chosen === answerOf(byId(x.id))).length;
  const total = session.timed ? items.length : answered.length;
  const secs = answered.length ? Math.round(answered.reduce((n, x) => n + x.ms, 0) / answered.length / 1000) : 0;
  const misses = items.filter(x => (session.timed || x.chosen !== null) && x.chosen !== answerOf(byId(x.id)));
  const pct = total ? Math.round(100 * right / total) : 0;
  const ring = 2 * Math.PI * 62;
  const topics = session.timed ? byTopic(items.map(x => ({ topic: byId(x.id).topic, correct: x.chosen === answerOf(byId(x.id)) }))) : [];
  view.innerHTML = `
    <div class="result">
      <p class="muted flat">${esc(session.title)} result</p>
      <h1>${pct >= 80 ? "Excellent work" : pct >= 60 ? "Good progress" : total ? "Keep going" : "Nothing answered"}</h1>
      <svg class="dial" width="150" height="150" viewBox="0 0 150 150" role="img" aria-label="${right} of ${total} correct, ${pct} percent">
        <circle cx="75" cy="75" r="62" class="track"/>${pct ? `<circle cx="75" cy="75" r="62" class="arc" style="stroke-dasharray:${ring};stroke-dashoffset:${ring * (1 - pct / 100)}"/>` : ""}
        <text x="75" y="76" text-anchor="middle" class="big-num">${right}/${total}</text><text x="75" y="100" text-anchor="middle">${pct}%</text></svg>
      <p class="muted">${items.length - answered.length} unanswered · about ${secs}s per answered question</p>
    </div>
    ${session.note ? `<p class="note">${esc(session.note)}</p>` : ""}
    ${topics.length ? `<h3>By topic, weakest first</h3>${topics.map(t => `<button class="topic" data-practice="${t.topic}"><span><b>${TOPICS[t.topic].name}</b><small>${t.right} of ${t.total} · tap to practise</small></span>
      <i class="meter"><i style="width:${Math.round(100 * t.right / t.total)}%"></i></i></button>`).join("")}` : ""}
    <h3>${misses.length ? `Go over these (${misses.length})` : "Nothing to correct"}</h3>
    ${misses.map((x, n) => { const q = byId(x.id); return `<details class="miss" ${n === 0 ? "open" : ""}><summary>${esc(q.q)}</summary>
      ${q.passage ? `<details class="inner"><summary>Read passage</summary><div class="passage">${esc(q.passage)}</div></details>` : ""}
      <p class="was">${x.chosen === null ? "Not answered" : `You chose: ${esc(q.options[x.chosen])}`}</p>
      <p class="is">Correct: ${esc(q.options[answerOf(q)])}</p><p class="muted">${esc(q.explanation)}</p>${AUDIO.buttons(AUDIO.wordsFor(q))}</details>`; }).join("")}
    <a class="button primary" href="#home">Done</a>`;
}

/* ---------- pages ---------- */
const pages = {
  home() {
    const answered = attempts.filter(a => a.correct !== null);
    const due = reviewQueue(attempts, Date.now()).map(byId).filter(q => q && mine(q.topic)).length;
    const diag = lastDiagnostic();
    const { today, streak, week } = habit(attempts, Date.now());
    const days = Math.ceil((new Date(EXAM_FROM) - Date.now()) / 86400000);
    const testing = session && session.timed && !session.done;
    const path = topicPath(diag);
    const open = path.filter(p => !p.done);
    const next = open[0] || path[0];
    const listed = open.slice(1, 4);
    const todayIndex = (new Date().getDay() + 6) % 7;
    view.innerHTML = `
      ${switcher()}
      <p class="muted flat">${days > 0 ? `${days} days to your exam` : "Exam period"}</p>
      <h1>${today >= DAILY_GOAL ? "Goal reached today" : "Ready for today?"}</h1>
      <div class="home">
      <section>
        <div class="card hero">
          <span class="muted">${testing ? "Test in progress" : "Next up"}</span>
          <h2>${testing ? esc(session.title) : TOPICS[next.id].name}</h2>
          <span class="muted">${testing ? `${clockText()} left` : `${today} of ${DAILY_GOAL} questions today`}</span>
          ${testing ? `<a class="button primary" href="#quiz">Resume</a>`
            : `<button class="button primary" data-practice="${next.id}">${answered.length ? "Continue" : "Start"}</button>
               <a class="quiet" href="#lesson-${lessonId(LESSONS.find(l => l.topic === next.id))}">Read the lesson first</a>`}
        </div>
        <ol class="week" aria-label="This week: ${week.filter(Boolean).length} study days">${"MTWTFSS".split("").map((d, i) =>
          `<li class="${week[i] ? "on" : ""} ${i === todayIndex ? "today" : ""}"><span>${d}</span><b>${week[i] ? ICON.check : ""}</b></li>`).join("")}</ol>
        <p class="muted center">${streak ? `${streak} day${streak === 1 ? "" : "s"} in a row` : "Answer 10 questions to mark today"}</p>
        ${due ? `<button class="button" data-act="review">Review ${due} missed question${due > 1 ? "s" : ""}</button>` : ""}
      </section>
      <section>
        <h3>${diag ? "Your weakest topics" : "Coming next"}</h3>
        ${listed.map(p => `<button class="topic" data-practice="${p.id}"><span><b>${TOPICS[p.id].name}</b><small>${p.pct === null ? "Not started" : `${p.pct}% correct`}</small></span>
          <i class="meter"><i style="width:${p.pct || 0}%"></i></i></button>`).join("")}
        <a class="quiet" href="#practice">All topics</a>
        <button class="topic" data-act="diagnostic"><span><b>${diag ? "Retake the diagnostic" : "Take the diagnostic"}</b><small>${diag ? `Last score ${diag.right}/${diag.total}` : `${diagnosticSize()} questions to find your weak topics`}</small></span>${ICON.arrow}</button>
      </section>
      </div>`;
  },
  learn() {
    view.innerHTML = switcher() + `<h1>Lessons</h1>` + SECTIONS[subject].map(([sec, label]) => `<h3>${label}</h3>` + LESSONS.filter(l => TOPICS[l.topic].section === sec).map(l =>
      `<a class="topic" href="#lesson-${lessonId(l)}"><span><b>${l.title}</b><small>${TOPICS[l.topic].name}</small></span>${ICON.arrow}</a>`).join("")).join("");
  },
  lesson(id) {
    const l = LESSONS.find(x => lessonId(x) === id);
    if (!l) return pages.learn();
    const has = bank().some(q => q.topic === l.topic);
    // Each sub-heading starts a new block.
    const blocks = (l.html + AUDIO.lessonBlock(lessonId(l))).split(/(?=<h3)/).filter(b => b.trim());
    view.innerHTML = `<a class="back" href="#learn">‹ Lessons</a><article class="lesson"><p class="muted flat">${TOPICS[l.topic].name}</p><h1>${l.title}</h1>
      ${blocks.map(b => `<section>${b}</section>`).join("")}</article>
      ${has ? `<div class="dock"><button class="button primary" data-practice="${l.topic}">Practise this</button></div>` : ""}`;
  },
  drill() { AUDIO.drillView(view); },
  practice() {
    view.innerHTML = `${switcher()}<h1>Practice</h1><p class="muted">Untimed, with the explanation after each answer.</p>
      ${subject !== "english" ? "" : `<a class="card line" href="#drill"><div><b>Sound drill</b><span class="muted">Listen and match vowel and consonant sounds</span></div></a>`}
      ${SECTIONS[subject].map(([sec, label]) => `<h3>${label}</h3>` + Object.entries(TOPICS).filter(([, t]) => t.section === sec).map(([id, t]) => {
        const n = bank().filter(q => q.topic === id).length, s = topicStats(attempts, id);
        return `<button class="card line" data-practice="${id}" ${n ? "" : "disabled"}><div><b>${t.name}</b><span class="muted">${n ? `${n} questions` : "No questions yet: import them under More"}${s.pct === null ? "" : ` · ${s.pct}% · ${s.label}`}</span></div></button>`;
      }).join("")).join("")}`;
  },
  test() {
    if (subject === "literature" || subject === "crs") return void (view.innerHTML = `${switcher()}<h1>Timed tests</h1><p class="muted">No explanations until you submit. ${subject === "crs" ? "" : "Of the set works, only the three older ones are covered."}</p>
      <button class="card line" data-act="diagnostic"><div><b>Diagnostic</b><span class="muted">${diagnosticSize()} questions, from every topic, 60 seconds each</span></div></button>
      <button class="card line" data-act="speed"><div><b>Speed drill</b><span class="muted">10 mixed questions, 20 seconds each</span></div></button>`);
    if (subject === "government") return void (view.innerHTML = `${switcher()}<h1>Timed tests</h1><p class="muted">No explanations until you submit.</p>
      <button class="card line" data-act="diagnostic"><div><b>Diagnostic</b><span class="muted">${diagnosticSize()} questions, two from every topic, 60 seconds each</span></div></button>
      <button class="card line" data-act="govMock"><div><b>Mock exam</b><span class="muted">40 questions across all four parts, ${SECONDS_PER_QUESTION} seconds each</span></div></button>
      ${SECTIONS.government.map(([sec, label]) => `<button class="card line" data-part="${sec}"><div><b>${label.split(":")[0]} test</b><span class="muted">Two questions from each of its ${myTopics().filter(t => TOPICS[t].section === sec).length} topics</span></div></button>`).join("")}
      <button class="card line" data-act="speed"><div><b>Speed drill</b><span class="muted">10 mixed questions, 20 seconds each</span></div></button>`);
    view.innerHTML = `${switcher()}<h1>Timed tests</h1><p class="muted">No explanations until you submit. The clock keeps running if you close the app.</p>
      <button class="card line" data-act="diagnostic"><div><b>Diagnostic</b><span class="muted">53 questions across the topics, 60 seconds each</span></div></button>
      <button class="card line" data-act="speed"><div><b>Speed drill</b><span class="muted">10 mixed questions, 20 seconds each</span></div></button>
      <button class="card line" data-act="sectionB"><div><b>Lexis and Structure</b><span class="muted">25 questions, exam mix</span></div></button>
      <button class="card line" data-act="mock"><div><b>Mock exam</b><span class="muted">Official question distribution, ${SECONDS_PER_QUESTION} seconds per question</span></div></button>`;
  },
  more() {
    view.innerHTML = `<h1>More</h1><p class="muted">A personal study app. Not affiliated with JAMB.</p>
      <div class="card"><b>Import questions</b><p class="muted">CSV or JSON from files you have. CSV headings:</p>
        <code>topic,question,a,b,c,d,answer,explanation,year,source,passage</code>
        <p class="muted">A question is shown as a JAMB past question only when both year and source are filled in.</p>
        <p class="muted">Topics: ${Object.keys(TOPICS).join(", ")}</p>
        <input type="file" id="importQ" accept=".csv,.json"><p id="importMsg" role="status"></p>
        <p class="muted">${imported.length} imported question${imported.length === 1 ? "" : "s"} stored.</p></div>
      <div class="card"><b>Backup</b><p class="muted">Your progress lives only on this phone. Save a copy now and then.</p>
        <div class="row"><button data-act="export">Save backup</button></div>
        <p class="muted">Restore from a backup file:</p><input type="file" id="restore" accept=".json"><p id="restoreMsg" role="status"></p></div>
      <div class="card"><b>Reset</b><p class="muted">Deletes your answer history. Imported questions stay.</p><button data-act="reset">Reset progress</button></div>`;
  }
};

function render() {
  clearInterval(ticker);
  const [page, arg] = location.hash.slice(1).split("-");
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + (page === "lesson" ? "learn" : page === "drill" ? "practice" : page || "home")));
  document.body.classList.toggle("in-quiz", page === "quiz");
  if (page === "quiz") quizView(); else (pages[page] || pages.home)(arg);
  if (session && session.timed && !session.done) ticker = setInterval(() => {
    if (Date.now() >= session.deadline) { clearInterval(ticker); location.hash = "#quiz"; finish(true); }
    else { const c = document.getElementById("clock"); if (c) c.textContent = clockText(); }
  }, 500);
}

/* ---------- events ---------- */
const actions = {
  finish: () => finish(false),
  flag: () => { addTime(); const x = session.items[session.i]; x.flag = !x.flag; saveSession(); quizView(); },
  review: () => start(shuffle(reviewQueue(attempts, Date.now()).map(byId).filter(q => q && mine(q.topic))).slice(0, 20), { title: "Review" }),
  speed: () => guard(() => start(shuffle(bank().filter(q => !q.passage && mine(q.topic))).slice(0, 10), { title: "Speed drill", timed: true, seconds: 200 })),
  sectionB: () => guard(() => start(BLUEPRINT.slice(3, 7).flatMap(b => pick(b.topics, b.count)), { title: "Lexis and Structure", timed: true, seconds: 25 * SECONDS_PER_QUESTION })),
  mock: () => guard(startMock),
  govMock: () => guard(startGovMock),
  diagnostic: () => guard(startDiagnostic),
  export: () => {
    const text = JSON.stringify({ app: "jamb-english", version: 1, attempts, questions: imported });
    const name = `jamb-english-backup-${new Date().toISOString().slice(0, 10)}.json`;
    if (window.AndroidApp) return window.AndroidApp.saveBackup(name, text); // the Android app cannot download a file itself
    const blob = new Blob([text], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  reset: async () => {
    if (!confirm("Delete all your answer history? This cannot be undone without a backup.")) return;
    await tx("attempts", "readwrite", s => s.clear());
    await tx("meta", "readwrite", s => s.clear());
    attempts = []; session = null; location.hash = "#home"; render();
  }
};
function guard(go) {
  if (session && session.timed && !session.done && !confirm("This abandons the test in progress. Continue?")) return;
  go();
}

view.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  if (b.dataset.subject) { subject = b.dataset.subject; localStorage.setItem("subject", subject); render(); }
  else if (b.dataset.part) guard(() => {
    const topics = myTopics().filter(t => TOPICS[t].section === b.dataset.part);
    const title = SECTIONS.government.find(x => x[0] === b.dataset.part)[1].split(":")[0];
    start(topics.flatMap(t => pick([t], 2)), { title: `Government ${title} test`, timed: true, seconds: topics.length * 2 * SECONDS_PER_QUESTION });
  });
  else if (b.dataset.say) AUDIO.say(b.dataset.say);
  else if (b.dataset.drill) AUDIO.drillClick(b, view);
  else if (b.dataset.choose !== undefined) choose(Number(b.dataset.choose));
  else if (b.dataset.go !== undefined) { addTime(); session.i = Number(b.dataset.go); saveSession(); quizView(); window.scrollTo(0, 0); }
  else if (b.dataset.practice) guard(() => start(pick([b.dataset.practice], 20), { title: TOPICS[b.dataset.practice].name }));
  else if (actions[b.dataset.act]) actions[b.dataset.act]();
});

view.addEventListener("change", async e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const text = await file.text();
  if (e.target.id === "importQ") {
    const { questions, errors } = parseImport(text, TOPICS);
    await tx("questions", "readwrite", s => questions.forEach(q => s.put(q)));
    imported = await all("questions");
    render();
    document.getElementById("importMsg").textContent = `${questions.length} imported. ${errors.length} skipped. ${errors.slice(0, 5).join("; ")}`;
  } else if (e.target.id === "restore") {
    try {
      const data = JSON.parse(text);
      const okAttempt = a => a && typeof a.qid === "string" && TOPICS[a.topic] && typeof a.at === "number" && [true, false, null].includes(a.correct);
      const okQuestion = q => q && typeof q.id === "string" && TOPICS[q.topic] && typeof q.q === "string" && Array.isArray(q.options) && q.options.length === 4;
      if (data.app !== "jamb-english" || !data.attempts.every(okAttempt) || !data.questions.every(okQuestion)) throw new Error("bad file");
      if (!confirm(`Replace your history with ${data.attempts.length} saved answers?`)) return;
      await tx("attempts", "readwrite", s => { s.clear(); data.attempts.forEach(a => s.add(a)); });
      await tx("questions", "readwrite", s => data.questions.forEach(q => s.put(q)));
      attempts = await all("attempts"); imported = await all("questions");
      render();
      document.getElementById("restoreMsg").textContent = "Backup restored.";
    } catch { document.getElementById("restoreMsg").textContent = "That is not a valid backup file. Nothing was changed."; }
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) { if (session && !session.done && shownAt) { session.items[session.i].ms += Date.now() - shownAt; shownAt = 0; saveSession(); } }
  else if (session && !session.done) shownAt = Date.now();
});
window.addEventListener("hashchange", () => {
  render(); window.scrollTo(0, 0);
  view.classList.remove("enter"); void view.offsetWidth; view.classList.add("enter");
});

(async function init() {
  try {
    db = await openDB();
    attempts = await all("attempts");
    imported = await all("questions");
    session = (await tx("meta", "readonly", s => s.get("session"))) || null;
    if (session && Date.now() >= session.deadline) { location.hash = "#quiz"; await finish(true); }
    render();
  } catch (e) {
    console.error(e);
    view.textContent = "This browser would not open its local database, so progress cannot be saved. Try Chrome outside private mode.";
  }
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(console.error);
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
})();
