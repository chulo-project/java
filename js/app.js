// ============================================================
// APP.JS — SPA Router, Page Renderers, Theme System
// ============================================================

const $ = id => document.getElementById(id);
const page = $('page');

// ── Theme System ──────────────────────────────────────────
function getTheme() {
  const session = sessionStorage.getItem('theme');
  if (session) return session;
  const local = localStorage.getItem('theme');
  if (local) return local;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  $('themeToggle').textContent = theme === 'dark' ? '☀️' : '🌙';
  sessionStorage.setItem('theme', theme);
  localStorage.setItem('theme', theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

applyTheme(getTheme());

// ── Mobile Nav ────────────────────────────────────────────
function toggleMobileNav() {
  const isOpen = $('nav').classList.toggle('open');
  $('navOverlay').classList.toggle('open');
  document.body.classList.toggle('no-scroll');
}

// Auto-close mobile nav on navigate/click
document.addEventListener('click', e => {
  if (e.target.closest('.nav-link') || e.target.closest('.logo')) {
    if ($('nav').classList.contains('open')) toggleMobileNav();
  }
});

// ── Search ────────────────────────────────────────────────
let searchIdx = -1;

function openSearch() {
  $('searchOverlay').classList.add('open');
  document.body.classList.add('no-scroll');
  $('searchInput').value = '';
  $('searchResults').innerHTML = '';
  searchIdx = -1;
  setTimeout(() => $('searchInput').focus(), 100);
}

function closeSearch() {
  $('searchOverlay').classList.remove('open');
  document.body.classList.remove('no-scroll');
}

$('searchInput').addEventListener('input', function () {
  const q = this.value.trim();
  const container = $('searchResults');
  searchIdx = -1;
  if (q.length < 2) { container.innerHTML = ''; return; }
  if (!SEARCH_ENGINE) return;

  const results = SEARCH_ENGINE.search(q, 15);
  if (results.length === 0) {
    container.innerHTML = '<div style="padding:32px;text-align:center;color:var(--text-muted)">No results found</div>';
    return;
  }

  container.innerHTML = results.map((r, i) => {
    const badge = r.type === 'question' ? 'question' : r.type === 'unit' ? 'unit' : 'section';
    const label = r.type === 'question' ? 'Q' : r.type === 'unit' ? 'Unit' : 'Topic';
    let meta = '';
    if (r.type === 'question') {
      meta = `<div class="search-result-meta">${r.meta.paperLabel} · Q${r.meta.qn} · ${r.meta.marks}m · Unit ${r.meta.unitId}</div>`;
    } else if (r.type === 'unit') {
      meta = `<div class="search-result-meta">Unit ${r.meta.unitId}</div>`;
    }
    const truncText = r.text.length > 120 ? r.text.slice(0, 120) + '…' : r.text;
    const data = JSON.stringify({type: r.type, id: r.id, meta: r.meta}).replace(/"/g, '&quot;');
    return `<div class="search-result-item" data-idx="${i}" data-nav="${data}" onclick="searchNavigate('${r.type}','${r.id}',${JSON.stringify(r.meta).replace(/"/g, '&quot;')})">
      <span class="search-result-badge ${badge}">${label}</span>
      <div><div class="search-result-text">${escapeHtml(truncText)}</div>${meta}</div>
    </div>`;
  }).join('');
});

$('searchInput').addEventListener('keydown', e => {
  const items = document.querySelectorAll('.search-result-item');
  if (!items.length) return;

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    searchIdx = (searchIdx + 1) % items.length;
    updateSearchSelection(items);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    searchIdx = (searchIdx - 1 + items.length) % items.length;
    updateSearchSelection(items);
  } else if (e.key === 'Enter' && searchIdx > -1) {
    e.preventDefault();
    const data = JSON.parse(items[searchIdx].dataset.nav.replace(/&quot;/g, '"'));
    searchNavigate(data.type, data.id, data.meta);
  }
});

function updateSearchSelection(items) {
  items.forEach((item, i) => {
    item.classList.toggle('selected', i === searchIdx);
    if (i === searchIdx) item.scrollIntoView({ block: 'nearest' });
  });
}

function searchNavigate(type, id, meta) {
  closeSearch();
  if (type === 'question') navigate(`questions/${meta.paperId}`);
  else if (type === 'unit') navigate(`notes/${meta.unitId}`);
  else if (type === 'section') navigate(`notes/${meta.unitId}`);
}

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape') closeSearch();
});

// ── Helpers ───────────────────────────────────────────────
function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

// ── Router ────────────────────────────────────────────────
function navigate(path) {
  window.location.hash = path;
}

function getRoute() {
  return window.location.hash.replace('#', '').replace(/^\//, '');
}

function updateNav(route) {
  const base = route.split('/')[0];
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === base);
  });
  $('nav').classList.remove('open');
}

window.addEventListener('hashchange', render);
window.addEventListener('load', render);

function render() {
  const route = getRoute();
  updateNav(route);
  page.classList.remove('page-enter');
  void page.offsetWidth; // reflow
  page.classList.add('page-enter');

  if (route === '' || route === '/') renderHome();
  else if (route === 'syllabus') renderSyllabus();
  else if (route.startsWith('syllabus/')) renderUnitDetail(parseInt(route.split('/')[1]));
  else if (route === 'questions') renderQuestionBank();
  else if (route.startsWith('questions/')) renderPaperDetail(route.split('/')[1]);
  else if (route === 'notes') renderNotes();
  else if (route.startsWith('notes/')) renderUnitNotes(parseInt(route.split('/')[1]));
  else renderHome();

  window.scrollTo(0, 0);
}

// ── Home Page ─────────────────────────────────────────────
function renderHome() {
  const totalQ = ALL_QUESTIONS.length;
  const totalPapers = PAPERS.length;
  const totalUnits = SYLLABUS.length;
  const totalHours = SYLLABUS.reduce((s, u) => s + u.hours, 0);

  const popularHTML = POPULAR_QUESTIONS.slice(0, 6).map(pq => `
    <div class="popular-card" onclick="navigate('questions/${pq.representative.paperId}')">
      <div class="popular-card-count">🔥 ${pq.count} papers</div>
      <div class="popular-card-text">${escapeHtml(pq.representative.text)}</div>
      <div class="popular-card-papers">${pq.papers.map(p => `<span>${p}</span>`).join('')}</div>
    </div>
  `).join('');

  const unitCards = SYLLABUS.map(u => {
    const imp = getImportanceLevel(u.id);
    const qCount = IMPORTANCE.unitQuestionCount[u.id] || 0;
    return `<div class="card" onclick="navigate('syllabus/${u.id}')">
      <div class="card-icon">${u.icon}</div>
      <div class="card-title">Unit ${u.id}: ${u.title}</div>
      <div class="card-desc">${u.sections.map(s => s.title).join(', ')}</div>
      <div class="card-meta">
        <span>📚 ${u.hours} hrs</span>
        <span>❓ ${qCount} questions</span>
        <span class="badge ${imp.cls}">${imp.label}</span>
      </div>
    </div>`;
  }).join('');

  page.innerHTML = `
    <div class="hero">
      <div class="hero-label">📘 CSC409 · BSc CSIT · 7th Semester</div>
      <h1>Advanced Java<br>Study Hub</h1>
      <p>Your comprehensive preparation companion — notes, solved questions, syllabus analysis, and smart search all in one place.</p>
      <div class="hero-stats">
        <div class="hero-stat"><div class="hero-stat-value">${totalUnits}</div><div class="hero-stat-label">Units</div></div>
        <div class="hero-stat"><div class="hero-stat-value">${totalQ}</div><div class="hero-stat-label">Questions</div></div>
        <div class="hero-stat"><div class="hero-stat-value">${totalPapers}</div><div class="hero-stat-label">Papers</div></div>
        <div class="hero-stat"><div class="hero-stat-value">${totalHours}</div><div class="hero-stat-label">Hours</div></div>
      </div>
    </div>

    <div class="section-header">
      <div>
        <div class="section-title">🔥 Most Asked Questions</div>
        <div class="section-subtitle">Questions appearing across multiple papers</div>
      </div>
    </div>
    <div class="popular-grid">${popularHTML}</div>

    <div class="section-header">
      <div>
        <div class="section-title">📚 Course Units</div>
        <div class="section-subtitle">Click any unit to explore topics and notes</div>
      </div>
      <button class="nav-link" onclick="navigate('syllabus')">View All →</button>
    </div>
    <div class="card-grid">${unitCards}</div>

    <div class="section-header">
      <div>
        <div class="section-title">📝 Quick Access</div>
      </div>
    </div>
    <div class="card-grid">
      <div class="card" onclick="navigate('questions')">
        <div class="card-icon">📝</div>
        <div class="card-title">Question Bank</div>
        <div class="card-desc">All ${totalPapers} papers with detailed solutions, grouped by year and section.</div>
      </div>
      <div class="card" onclick="navigate('notes')">
        <div class="card-icon">📖</div>
        <div class="card-title">Study Notes</div>
        <div class="card-desc">Comprehensive notes for all ${totalUnits} units with code examples, tables, and exam tips.</div>
      </div>
      <div class="card" onclick="openSearch()">
        <div class="card-icon">🔍</div>
        <div class="card-title">Smart Search</div>
        <div class="card-desc">BM25-powered search across questions, topics, and notes. Press Ctrl+K anytime.</div>
      </div>
    </div>
  `;
}

// ── Syllabus Page ─────────────────────────────────────────
function renderSyllabus() {
  const cards = SYLLABUS.map(u => {
    const imp = getImportanceLevel(u.id);
    const qCount = IMPORTANCE.unitQuestionCount[u.id] || 0;
    const sections = u.sections.map(s => {
      const sImp = getSectionImportance(s.id);
      return `<li><span class="badge ${sImp}" style="margin-right:6px">${sImp === 'hot' ? '🔥' : sImp === 'medium' ? '⭐' : '📌'}</span>${s.title}</li>`;
    }).join('');
    return `<div class="card" onclick="navigate('syllabus/${u.id}')">
      <div class="card-icon">${u.icon}</div>
      <div class="card-title">Unit ${u.id}: ${u.title}</div>
      <div class="card-meta" style="margin-bottom:12px">
        <span>📚 ${u.hours} hrs</span>
        <span>❓ ${qCount} questions</span>
        <span class="badge ${imp.cls}">${imp.label}</span>
      </div>
      <ul style="list-style:none;padding:0;font-size:.85rem;color:var(--text-secondary)">${sections}</ul>
    </div>`;
  }).join('');

  page.innerHTML = `
    <div class="section-header">
      <div>
        <div class="section-title">📋 Syllabus</div>
        <div class="section-subtitle">CSC409 — ${SYLLABUS.reduce((s, u) => s + u.hours, 0)} total hours · Importance based on past papers</div>
      </div>
    </div>
    <div class="card-grid">${cards}</div>
  `;
}

// ── Unit Detail ───────────────────────────────────────────
function renderUnitDetail(unitId) {
  const unit = SYLLABUS.find(u => u.id === unitId);
  if (!unit) return renderSyllabus();
  const imp = getImportanceLevel(unit.id);
  const unitQuestions = ALL_QUESTIONS.filter(q => q.unitId === unitId);

  const sectionsHTML = unit.sections.map(sec => {
    const sImp = getSectionImportance(sec.id);
    const relQ = unitQuestions.filter(q => {
      const lower = q.text.toLowerCase();
      return sec.topics.some(t => lower.includes(t.toLowerCase().split(' ')[0]));
    });
    return `
      <div class="note-section" style="margin-bottom:16px">
        <h3>${sec.id} ${sec.title} <span class="badge ${sImp}" style="margin-left:8px">${sImp === 'hot' ? '🔥 High' : sImp === 'medium' ? '⭐ Medium' : '📌 Standard'}</span></h3>
        <ul>${sec.topics.map(t => `<li>${t}</li>`).join('')}</ul>
        ${relQ.length > 0 ? `<div class="related-questions"><h4>📝 Related Questions</h4>${relQ.slice(0, 5).map(q => `
          <div class="rq-item" onclick="navigate('questions/${q.paperId}')">
            <span class="rq-paper">${q.paperLabel}</span>
            ${escapeHtml(q.text.slice(0, 80))}${q.text.length > 80 ? '…' : ''}
          </div>
        `).join('')}</div>` : ''}
      </div>`;
  }).join('');

  page.innerHTML = `
    <button class="back-btn" onclick="navigate('syllabus')">← Syllabus</button>
    <div class="unit-header">
      <div class="unit-icon">${unit.icon}</div>
      <div class="unit-info">
        <h1>Unit ${unit.id}: ${unit.title}</h1>
        <p>${unit.hours} hours · ${unitQuestions.length} related questions · <span class="badge ${imp.cls}">${imp.label}</span></p>
      </div>
    </div>
    ${sectionsHTML}
    <div style="margin-top:20px">
      <button class="nav-link" style="background:var(--accent);color:var(--accent-text);padding:10px 24px;border-radius:var(--radius-sm)" onclick="navigate('notes/${unit.id}')">📖 Read Full Notes →</button>
    </div>
  `;
}

// ── Question Bank ─────────────────────────────────────────
function renderQuestionBank() {
  const tabs = PAPERS.map(p =>
    `<button class="tab" onclick="navigate('questions/${p.id}')">${p.label}</button>`
  ).join('');

  // Show all papers as cards
  const cards = PAPERS.map(p => {
    const totalQ = p.groups.reduce((s, g) => s + g.questions.length, 0);
    const icon = p.type === 'exam' ? '📄' : p.type === 'collection' ? '📚' : '📋';
    const desc = p.type === 'exam' ? `Board Exam ${p.year}` : p.type === 'collection' ? 'Curated Practice Set' : 'Model Set';
    return `<div class="card" onclick="navigate('questions/${p.id}')">
      <div class="card-icon">${icon}</div>
      <div class="card-title">${p.label}</div>
      <div class="card-desc">${desc} · ${totalQ} questions</div>
      <div class="card-meta">
        ${p.groups.map(g => `<span>${g.name.split('—')[0].trim()}: ${g.questions.length}Q</span>`).join('')}
      </div>
    </div>`;
  }).join('');

  page.innerHTML = `
    <div class="section-header">
      <div>
        <div class="section-title">📝 Question Bank</div>
        <div class="section-subtitle">${PAPERS.length} papers · ${ALL_QUESTIONS.length} total questions with detailed solutions</div>
      </div>
    </div>
    <div class="tab-bar">${tabs}</div>
    <div class="card-grid">${cards}</div>
  `;
}

// ── Paper Detail ──────────────────────────────────────────
function renderPaperDetail(paperId) {
  const paper = PAPERS.find(p => p.id === paperId);
  if (!paper) return renderQuestionBank();

  const tabs = PAPERS.map(p =>
    `<button class="tab ${p.id === paperId ? 'active' : ''}" onclick="navigate('questions/${p.id}')">${p.label}</button>`
  ).join('');

  const groupsHTML = paper.groups.map(group => {
    const accordions = group.questions.map(q => {
      const qId = `${paperId}-q${q.qn}`;
      const answer = ANSWERS[qId] || '<p style="color:var(--text-muted)">Answer coming soon…</p>';
      const unitId = ALL_QUESTIONS.find(aq => aq.id === qId)?.unitId || 1;
      return `
        <div class="accordion" id="acc-${qId}">
          <button class="accordion-header" onclick="toggleAccordion('acc-${qId}')">
            <span class="accordion-qn">${q.qn}</span>
            <span class="accordion-text">${escapeHtml(q.text)}</span>
            <span class="accordion-arrow">▼</span>
          </button>
          <div class="accordion-body">
            <div class="answer-content">${answer}</div>
            <div class="accordion-footer">
              <a class="answer-link" onclick="navigate('notes/${unitId}')">📖 View Unit ${unitId} Notes →</a>
              <button class="accordion-collapse-btn" onclick="toggleAccordion('acc-${qId}')">▲ Collapse</button>
            </div>
          </div>
        </div>`;
    }).join('');

    return `
      <div class="group-header">
        <span>${group.name} — ${group.instruction}</span>
        <span class="group-marks">${group.marks} marks each</span>
      </div>
      ${accordions}`;
  }).join('');

  page.innerHTML = `
    <button class="back-btn" onclick="navigate('questions')">← Question Bank</button>
    <div class="section-header">
      <div>
        <div class="section-title">${paper.label}</div>
        <div class="section-subtitle">${paper.type === 'exam' ? 'Board Examination' : paper.type === 'collection' ? 'Question Collection — Curated Practice Set' : 'Model Set'} · ${paper.type !== 'collection' ? COURSE.fullMarks + ' marks · ' + COURSE.passMarks + ' pass' : paper.groups.reduce((s, g) => s + g.questions.length, 0) + ' questions organized by unit'}</div>
      </div>
    </div>
    <div class="tab-bar">${tabs}</div>
    ${groupsHTML}
  `;
}

function toggleAccordion(id) {
  const el = document.getElementById(id);
  el.classList.toggle('open');
}

// ── Notes Page ────────────────────────────────────────────
function renderNotes() {
  const btns = SYLLABUS.map(u => {
    const imp = getImportanceLevel(u.id);
    return `<button class="notes-nav-btn" onclick="navigate('notes/${u.id}')">${u.icon} Unit ${u.id} <span class="badge ${imp.cls}" style="margin-left:6px">${imp.label}</span></button>`;
  }).join('');

  const cards = SYLLABUS.map(u => {
    const imp = getImportanceLevel(u.id);
    return `<div class="card" onclick="navigate('notes/${u.id}')">
      <div class="card-icon">${u.icon}</div>
      <div class="card-title">Unit ${u.id}: ${u.title}</div>
      <div class="card-desc">${u.sections.length} sections · ${u.hours} hours</div>
      <div class="card-meta"><span class="badge ${imp.cls}">${imp.label}</span></div>
    </div>`;
  }).join('');

  page.innerHTML = `
    <div class="section-header">
      <div>
        <div class="section-title">📖 Study Notes</div>
        <div class="section-subtitle">Comprehensive notes for all 8 units with code, tables, and exam tips</div>
      </div>
    </div>
    <div class="notes-nav">${btns}</div>
    <div class="card-grid">${cards}</div>
  `;
}

// ── Unit Notes ────────────────────────────────────────────
function renderUnitNotes(unitId) {
  const unit = SYLLABUS.find(u => u.id === unitId);
  if (!unit) return renderNotes();
  const imp = getImportanceLevel(unit.id);
  const content = NOTES[unitId] || '<p>Notes coming soon…</p>';

  const navBtns = SYLLABUS.map(u =>
    `<button class="notes-nav-btn ${u.id === unitId ? 'active' : ''}" onclick="navigate('notes/${u.id}')">${u.icon} ${u.id}</button>`
  ).join('');

  const unitQuestions = ALL_QUESTIONS.filter(q => q.unitId === unitId);
  const relQHTML = unitQuestions.length > 0 ? `
    <div class="note-section" style="margin-top:24px">
      <h3>📝 Related Questions (${unitQuestions.length})</h3>
      ${unitQuestions.map(q => `
        <div class="rq-item" onclick="navigate('questions/${q.paperId}')">
          <span class="rq-paper">${q.paperLabel} Q${q.qn}</span>
          ${escapeHtml(q.text.slice(0, 100))}${q.text.length > 100 ? '…' : ''}
        </div>
      `).join('')}
    </div>` : '';

  page.innerHTML = `
    <button class="back-btn" onclick="navigate('notes')">← All Notes</button>
    <div class="notes-nav">${navBtns}</div>
    <div class="unit-header">
      <div class="unit-icon">${unit.icon}</div>
      <div class="unit-info">
        <h1>Unit ${unit.id}: ${unit.title}</h1>
        <p>${unit.hours} hours · <span class="badge ${imp.cls}">${imp.label}</span></p>
      </div>
    </div>
    <div class="note-section">${content}</div>
    ${relQHTML}
    <div style="display:flex;justify-content:space-between;margin-top:20px">
      ${unitId > 1 ? `<button class="back-btn" onclick="navigate('notes/${unitId - 1}')">← Unit ${unitId - 1}</button>` : '<span></span>'}
      ${unitId < 8 ? `<button class="back-btn" onclick="navigate('notes/${unitId + 1}')">Unit ${unitId + 1} →</button>` : '<span></span>'}
    </div>
  `;
}

// ── Initialize Search Engine ──────────────────────────────
initSearch();

// ── Service Worker Registration ───────────────────────────
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => { });
}
