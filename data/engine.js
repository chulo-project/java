// ============================================================
// ENGINE.JS — BM25 Importance Scoring, Question Indexing, Popular Questions
// Depends on: syllabus.js, papers/*.js (SYLLABUS, PAPERS)
// ============================================================

// ── Data containers populated by notes/*.js and answers/*.js ──
const NOTES = {};
const ANSWERS = {};

const BM25_STOPWORDS = new Set(['a','an','the','is','are','was','were','be','been','being','have','has','had','do','does','did','will','would','shall','should','can','could','may','might','must','and','but','or','nor','not','no','so','if','then','else','when','at','by','for','with','about','against','between','through','during','before','after','above','below','to','from','up','down','in','out','on','off','over','under','again','further','of','it','its','this','that','these','those','i','me','my','we','our','you','your','he','him','his','she','her','they','them','their','what','which','who','whom','how','all','each','every','both','few','more','most','other','some','such','any','own','same','than','too','very','just','also','into','as']);

function tokenize(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(t => t.length > 1 && !BM25_STOPWORDS.has(t));
}

function computeTF(tokens) {
  const tf = {};
  tokens.forEach(t => { tf[t] = (tf[t] || 0) + 1; });
  return tf;
}

// ── Build Question Index + Unit Tagging ───────────────────
function buildQuestionIndex() {
  const allQuestions = [];
  const unitKeywords = {};
  SYLLABUS.forEach(unit => {
    const kws = new Set();
    kws.add(unit.title.toLowerCase());
    unit.sections.forEach(s => {
      s.title.toLowerCase().split(/\s+/).forEach(w => { if (w.length > 2) kws.add(w); });
      s.topics.forEach(t => { t.toLowerCase().split(/[\s,]+/).forEach(w => { if (w.length > 2) kws.add(w); }); });
    });
    unitKeywords[unit.id] = kws;
  });

  const kwMap = {
    'rmi': 8, 'corba': 8, 'idl': 8, 'stub': 8, 'skeleton': 8, 'distributed': 8,
    'servlet': 7, 'jsp': 7, 'cookie': 7, 'session': 7, 'implicit': 7, 'doget': 7, 'dopost': 7, 'scriptlet': 7, 'web container': 7,
    'javafx': 6, 'flowpane': 6, 'borderpane': 6, 'hbox': 6, 'vbox': 6, 'gridpane': 6, 'hyperlink': 6,
    'socket': 5, 'tcp': 5, 'udp': 5, 'mail api': 5, 'email': 5, 'url': 5, 'network': 5,
    'jdbc': 4, 'resultset': 4, 'result set': 4, 'prepared statement': 4, 'sql': 4, 'driver type': 4, 'row set': 4, 'cached row': 4, 'database': 4,
    'event': 3, 'listener': 3, 'adapter': 3, 'delegation': 3, 'action command': 3, 'key event': 3, 'mouse event': 3,
    'swing': 2, 'layout': 2, 'awt': 2, 'gridbag': 2, 'flow layout': 2, 'border layout': 2, 'grid layout': 2, 'checkbox': 2, 'radio button': 2, 'jframe': 2, 'jpanel': 2, 'menu': 2, 'slider': 2, 'scroll pane': 2, 'dialog': 2, 'table': 2, 'internal frame': 2, 'applet': 2,
    'exception': 1, 'finally': 1, 'thread': 1, 'synchroniz': 1, 'multithreading': 1, 'file': 1, 'serializable': 1, 'package': 1, 'inheritance': 1, 'final': 1, 'interface': 1, 'inner class': 1, 'class': 1, 'overloading': 1, 'overriding': 1, 'array': 1, 'object': 1, 'oop': 1, 'buzzword': 1
  };

  function detectUnit(text) {
    const lower = text.toLowerCase();
    for (const [kw, unitId] of Object.entries(kwMap)) {
      if (lower.includes(kw)) return unitId;
    }
    let bestUnit = 1, bestScore = 0;
    SYLLABUS.forEach(unit => {
      let score = 0;
      unitKeywords[unit.id].forEach(kw => { if (lower.includes(kw)) score++; });
      if (score > bestScore) { bestScore = score; bestUnit = unit.id; }
    });
    return bestUnit;
  }

  PAPERS.forEach(paper => {
    paper.groups.forEach(group => {
      group.questions.forEach(q => {
        allQuestions.push({
          id: `${paper.id}-q${q.qn}`, text: q.text, qn: q.qn, marks: group.marks,
          group: group.name, paperId: paper.id, paperLabel: paper.label,
          paperType: paper.type, unitId: detectUnit(q.text)
        });
      });
    });
  });
  return allQuestions;
}

const ALL_QUESTIONS = buildQuestionIndex();

// ── BM25 Topic Importance ─────────────────────────────────
function computeTopicImportance() {
  const docs = ALL_QUESTIONS.map(q => tokenize(q.text));
  const N = docs.length;
  const k1 = 1.5, b = 0.75;
  const avgdl = docs.reduce((s, d) => s + d.length, 0) / N;
  const df = {};
  docs.forEach(d => { new Set(d).forEach(t => { df[t] = (df[t] || 0) + 1; }); });

  function bm25Score(queryTokens) {
    let total = 0;
    docs.forEach(doc => {
      const tf = computeTF(doc), dl = doc.length;
      let s = 0;
      queryTokens.forEach(qt => {
        if (df[qt]) {
          const idf = Math.log((N - df[qt] + 0.5) / (df[qt] + 0.5) + 1);
          s += idf * ((tf[qt]||0) * (k1+1)) / ((tf[qt]||0) + k1 * (1 - b + b * dl / avgdl));
        }
      });
      total += s;
    });
    return total;
  }

  const unitScores = {}, sectionScores = {}, unitQuestionCount = {};
  SYLLABUS.forEach(u => {
    unitScores[u.id] = bm25Score(tokenize(u.title + ' ' + u.sections.map(s => s.title + ' ' + s.topics.join(' ')).join(' ')));
    u.sections.forEach(s => { sectionScores[s.id] = bm25Score(tokenize(s.title + ' ' + s.topics.join(' '))); });
  });
  ALL_QUESTIONS.forEach(q => { unitQuestionCount[q.unitId] = (unitQuestionCount[q.unitId] || 0) + 1; });
  return { unitScores, sectionScores, unitQuestionCount };
}

const IMPORTANCE = computeTopicImportance();

function getImportanceLevel(unitId) {
  const count = IMPORTANCE.unitQuestionCount[unitId] || 0;
  if (count >= 15) return { level: 'hot', label: '🔥 High', cls: 'hot' };
  if (count >= 8) return { level: 'medium', label: '⭐ Medium', cls: 'medium' };
  return { level: 'low', label: '📌 Standard', cls: 'low' };
}

function getSectionImportance(sectionId) {
  const score = IMPORTANCE.sectionScores[sectionId] || 0;
  const maxScore = Math.max(...Object.values(IMPORTANCE.sectionScores));
  const ratio = score / maxScore;
  if (ratio > 0.6) return 'hot';
  if (ratio > 0.3) return 'medium';
  return 'low';
}

// ── Popular Questions ─────────────────────────────────────
function findPopularQuestions() {
  const groups = [], used = new Set();
  ALL_QUESTIONS.forEach((q, i) => {
    if (used.has(i)) return;
    const qTokens = new Set(tokenize(q.text));
    const similar = [q], papers = new Set([q.paperId]);
    ALL_QUESTIONS.forEach((q2, j) => {
      if (i === j || used.has(j)) return;
      const q2Tokens = new Set(tokenize(q2.text));
      const inter = [...qTokens].filter(t => q2Tokens.has(t)).length;
      const union = new Set([...qTokens, ...q2Tokens]).size;
      if (union > 0 && inter / union > 0.35) { similar.push(q2); papers.add(q2.paperId); used.add(j); }
    });
    if (papers.size >= 2) { used.add(i); groups.push({ representative: q, appearances: similar, papers: [...papers], count: papers.size }); }
  });
  groups.sort((a, b) => b.count - a.count);
  return groups;
}

const POPULAR_QUESTIONS = findPopularQuestions();
