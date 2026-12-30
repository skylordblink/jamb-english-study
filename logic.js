// Pure functions, shared by the app and the tests.
(function (root) {
  const DAY = 86400000;
  const GAPS = [0, 1, 3, 7, 14];

  // Spaced review, derived from the answer history. A miss puts a question in the queue;
  // five correct answers, each given when it was due, take it out.
  function reviewQueue(attempts, now) {
    const state = new Map();
    for (const a of [...attempts].sort((x, y) => x.at - y.at)) {
      if (a.correct !== true) state.set(a.qid, { streak: 0, due: a.at });
      else {
        const s = state.get(a.qid);
        if (!s || a.at < s.due) continue;
        s.streak++;
        if (s.streak >= GAPS.length) state.delete(a.qid);
        else s.due = a.at + GAPS[s.streak] * DAY;
      }
    }
    return [...state].filter(([, s]) => s.due <= now).map(([qid]) => qid);
  }

  // Judged on the last 20 answered questions; unanswered ones are counted separately.
  function topicStats(attempts, topic) {
    const all = attempts.filter(a => a.topic === topic);
    const answered = all.filter(a => a.correct !== null).sort((x, y) => x.at - y.at);
    const recent = answered.slice(-20);
    const pct = recent.length ? Math.round(100 * recent.filter(a => a.correct).length / recent.length) : null;
    let label = "Not enough answers";
    if (answered.length >= 10) label = pct < 50 ? "Relearn" : pct < 70 ? "Practise more" : pct < 80 ? "Nearly there" : pct < 90 ? "Provisional mastery" : "Strong";
    return { answered: answered.length, skipped: all.length - answered.length, pct, label };
  }

  function parseCSV(text) {
    const rows = []; let row = [], cell = "", quoted = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') quoted = false;
        else cell += c;
      } else if (c === '"') quoted = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += c;
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(r => r.some(v => v.trim() !== ""));
  }

  // Turns a JSON or CSV file into questions; returns { questions, errors }.
  function parseImport(text, topics) {
    let records;
    const t = text.replace(/^\uFEFF/, "").trim();
    try {
      if (t.startsWith("[")) records = JSON.parse(t);
      else {
        const [head, ...rows] = parseCSV(t);
        const keys = head.map(h => h.trim().toLowerCase());
        records = rows.map(r => Object.fromEntries(keys.map((k, i) => [k, r[i] || ""])));
      }
    } catch (e) { return { questions: [], errors: ["The file could not be read: " + e.message] }; }
    const questions = [], errors = [];
    records.forEach((r, i) => {
      const str = v => String(v ?? "").trim();
      const topic = str(r.topic).toLowerCase(), q = str(r.question);
      const options = (Array.isArray(r.options) ? r.options : [r.a, r.b, r.c, r.d]).map(str);
      const answer = "ABCD".indexOf(str(r.answer).toUpperCase());
      const bad = !topics[topic] ? "unknown topic '" + topic + "'"
        : !q ? "no question text"
        : options.length !== 4 || options.some(o => !o) ? "needs four options"
        : str(r.answer).length !== 1 || answer < 0 ? "answer must be A, B, C or D"
        : null;
      if (bad) return errors.push("Row " + (i + 1) + ": " + bad);
      let h = 5381;
      for (const c of topic + q + options.join()) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
      const year = str(r.year), source = str(r.source);
      questions.push({ id: "imp-" + h.toString(36), topic, q, options, answer, explanation: str(r.explanation), year, source, passage: str(r.passage) || undefined, origin: year && source ? "past" : "imported" });
    });
    return { questions, errors };
  }

  // Questions answered today, and the run of days with at least ACTIVE_DAY answers.
  // A run stays alive through today until midnight.
  const ACTIVE_DAY = 10;
  function habit(attempts, now) {
    const count = new Map();
    for (const a of attempts) if (a.correct !== null) { const k = new Date(a.at).toDateString(); count.set(k, (count.get(k) || 0) + 1); }
    const d = new Date(now), has = () => (count.get(d.toDateString()) || 0) >= ACTIVE_DAY;
    const today = count.get(d.toDateString()) || 0;
    if (!has()) d.setDate(d.getDate() - 1);
    let streak = 0;
    while (has()) { streak++; d.setDate(d.getDate() - 1); }
    // Monday to Sunday of the current week: true where the day counted.
    const monday = new Date(now);
    monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
    const week = Array.from({ length: 7 }, (_, i) => {
      const x = new Date(monday); x.setDate(x.getDate() + i);
      return (count.get(x.toDateString()) || 0) >= ACTIVE_DAY;
    });
    return { today, streak, week };
  }

  const api = { reviewQueue, topicStats, parseImport, habit, DAY };
  if (typeof module !== "undefined") module.exports = api; else root.LOGIC = api;
})(typeof window !== "undefined" ? window : globalThis);
