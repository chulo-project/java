// ============================================================
// SEARCH.JS — BM25 + Fuzzy Search Engine
// Supports: exact match, prefix matching, Levenshtein typo tolerance
// ============================================================

class SearchEngine {
  constructor() {
    this.docs = [];
    this.avgDl = 0;
    this.k1 = 1.5;
    this.b = 0.75;
    this.idf = {};
  }

  tokenize(text) {
    return text.toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length > 1);
  }

  addDocument(id, text, type, meta) {
    const tokens = this.tokenize(text);
    const tf = {};
    for (const t of tokens) tf[t] = (tf[t] || 0) + 1;
    this.docs.push({ id, text, type, meta, tokens, tf, len: tokens.length });
  }

  build() {
    const N = this.docs.length;
    this.avgDl = this.docs.reduce((s, d) => s + d.len, 0) / N || 1;
    const df = {};
    for (const doc of this.docs) {
      const seen = new Set(doc.tokens);
      for (const t of seen) df[t] = (df[t] || 0) + 1;
    }
    for (const t in df) {
      this.idf[t] = Math.log((N - df[t] + 0.5) / (df[t] + 0.5) + 1);
    }
    // Build vocabulary for fuzzy matching
    this.vocab = Object.keys(df);
  }

  // Levenshtein Distance (for typo tolerance)
  levenshtein(a, b) {
    if (a === b) return 0;
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;
    // Optimization: if lengths differ too much, skip
    if (Math.abs(a.length - b.length) > 2) return 3;
    const matrix = [];
    for (let i = 0; i <= a.length; i++) matrix[i] = [i];
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + cost
        );
      }
    }
    return matrix[a.length][b.length];
  }

  // Expand query token → matching vocab tokens (exact + prefix + fuzzy)
  expandToken(qToken) {
    const matches = new Map(); // token → weight

    for (const vToken of this.vocab) {
      // Exact match
      if (vToken === qToken) {
        matches.set(vToken, 1.0);
        continue;
      }
      // Prefix match: "data" matches "database", "datagram"
      if (vToken.startsWith(qToken) && qToken.length >= 3) {
        const weight = qToken.length / vToken.length; // longer prefix = higher weight
        if (!matches.has(vToken) || matches.get(vToken) < weight) {
          matches.set(vToken, weight);
        }
        continue;
      }
      // Suffix match: "base" matches "database"
      if (vToken.endsWith(qToken) && qToken.length >= 4) {
        const weight = 0.5 * qToken.length / vToken.length;
        if (!matches.has(vToken) || matches.get(vToken) < weight) {
          matches.set(vToken, weight);
        }
        continue;
      }
      // Substring match: "socket" in "serversocket"
      if (qToken.length >= 4 && vToken.includes(qToken)) {
        const weight = 0.6 * qToken.length / vToken.length;
        if (!matches.has(vToken) || matches.get(vToken) < weight) {
          matches.set(vToken, weight);
        }
        continue;
      }
      // Levenshtein fuzzy (for typos): only for tokens of similar length
      if (qToken.length >= 4) {
        const dist = this.levenshtein(qToken, vToken);
        if (dist <= 1) {
          matches.set(vToken, 0.8);
        } else if (dist === 2 && qToken.length >= 5) {
          if (!matches.has(vToken)) matches.set(vToken, 0.4);
        }
      }
    }

    return matches;
  }

  search(query, limit = 15) {
    const qTokens = this.tokenize(query);
    if (qTokens.length === 0) return [];

    // Expand each query token
    const expandedTokens = qTokens.map(qt => this.expandToken(qt));

    // Score each document
    const scores = [];
    for (const doc of this.docs) {
      let score = 0;
      for (const expanded of expandedTokens) {
        let tokenScore = 0;
        for (const [term, weight] of expanded) {
          const tf = doc.tf[term] || 0;
          if (tf === 0) continue;
          const idf = this.idf[term] || 0;
          const tfNorm = (tf * (this.k1 + 1)) / (tf + this.k1 * (1 - this.b + this.b * doc.len / this.avgDl));
          tokenScore = Math.max(tokenScore, idf * tfNorm * weight);
        }
        score += tokenScore;
      }
      if (score > 0) scores.push({ ...doc, score });
    }

    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, limit);
  }
}

// Will be initialized after data loads
let SEARCH_ENGINE = null;

function initSearch() {
  SEARCH_ENGINE = new SearchEngine();

  // Index all questions
  for (const q of ALL_QUESTIONS) {
    SEARCH_ENGINE.addDocument(q.id, q.text, 'question', {
      paperId: q.paperId, paperLabel: q.paperLabel,
      qn: q.qn, marks: q.marks, unitId: q.unitId
    });
  }

  // Index syllabus units
  for (const u of SYLLABUS) {
    const unitText = u.title + ' ' + u.sections.map(s => s.title + ' ' + s.topics.join(' ')).join(' ');
    SEARCH_ENGINE.addDocument('unit-' + u.id, unitText, 'unit', { unitId: u.id });
  }

  // Index syllabus sections
  for (const u of SYLLABUS) {
    for (const s of u.sections) {
      const secText = s.title + ' ' + s.topics.join(' ');
      SEARCH_ENGINE.addDocument(s.id, secText, 'section', { unitId: u.id, sectionId: s.id });
    }
  }

  SEARCH_ENGINE.build();
}
