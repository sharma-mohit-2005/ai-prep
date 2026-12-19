/* AI Prep: single-page app (hash routes, no build step). Data: plan.js (core 9 weeks), legacy.js (old 14-week curriculum). */
(function () {
'use strict';

/* ================= constants ================= */
const KEY = 'aiprep.state.v1';
const TOTAL_WEEKS = PLAN_WEEKS.length;
const INTERVIEW_DATE = new Date(2027, 3, 1);   // 1 Apr 2027
const PHASE_B_END = new Date(2027, 2, 31);     // 31 Mar 2027
const PROJECT_WEEK = { p1: 'w4', p2: 'w6', p3: 'w8' };

const NOTES = {
  w1: { title: 'Python for AI + LLM Fundamentals', html: 'notes/src/week1.html', pdf: 'notes/Week-1-Notes.pdf' },
  w2: { title: 'LLM APIs, Prompting, Structured Output, Tool Calling', html: 'notes/src/week2.html', pdf: 'notes/Week-2-Notes.pdf' },
};

// Old 14-week curriculum modules that the new core plan already covers -> where.
const COVERED = {
  'M0.1': 'W1', 'M0.3': 'W1', 'M0.7': 'W7',
  'M1.1': 'W1', 'M1.2': 'W1', 'M1.3': 'W1', 'M1.4': 'W1+W8', 'M1.5': 'W8', 'M1.6': 'W1', 'M1.8': 'W1',
  'M2.1': 'W2', 'M2.2': 'W1', 'M2.3': 'W2', 'M2.4': 'W2', 'M2.5': 'W2', 'M2.6': 'W2', 'M2.7': 'W2', 'M2.9': 'W2', 'M2.10': 'W6',
  'M3.1': 'W2', 'M3.2': 'W2', 'M3.3': 'W2', 'M3.4': 'W2', 'M3.5': 'W2', 'M3.6': 'W2', 'M3.7': 'W2', 'M3.8': 'W7',
  'M4.1': 'W3', 'M4.2': 'W3', 'M4.3': 'W3', 'M4.4': 'W3', 'M4.5': 'W3', 'M4.6': 'W4', 'M4.8': 'W3', 'M4.9': 'W3', 'M4.10': 'W4', 'M4.11': 'W4', 'M4.12': 'W4',
  'M5.1': 'W5', 'M5.2': 'W5', 'M5.3': 'W5', 'M5.4': 'W2', 'M5.5': 'W5', 'M5.6': 'W5', 'M5.7': 'W5',
  'M6.7': 'W7',
  'M7.1': 'W6', 'M7.2': 'W6', 'M7.7': 'W7', 'M7.8': 'W6', 'M7.9': 'W6',
  'M8.1': 'W7', 'M8.2': 'W7', 'M8.3': 'W7', 'M8.4': 'W7', 'M8.6': 'W7',
  'M10.5': 'W7', 'M10.6': 'W7', 'M10.7': 'W7', 'M10.9': 'W6',
  'M12.1–3': 'W9', 'M12.4': 'W9', 'M12.6–8': 'W9', 'M12.9': 'W9', 'M12.12': 'W8',
  'M13.1–2': 'W8', 'M13.3–4': 'W8', 'M13.5–7': 'W8',
  'P14.1': 'W4', 'P14.3': 'W6', 'P14.5': 'W7',
  'M15.6': 'Interview prep', 'M15.8': 'Interview prep',
};
const PRIORITY = { 0: 'medium', 1: 'low', 2: 'medium', 3: 'low', 4: 'medium', 5: 'medium', 6: 'high', 7: 'high', 8: 'medium', 9: 'high', 10: 'medium', 11: 'low', 12: 'low', 13: 'medium', 14: 'medium', 15: 'high' };
const SPRINTS = [
  ['Sprint 1', 'System design + interview scenarios', 'L9, L15'],
  ['Sprint 2', 'Context engineering (agents that stay reliable)', 'L6'],
  ['Sprint 3', 'Remaining evals + security + red-teaming', 'L7, L8'],
  ['Sprint 4', 'LLMOps: prompt versioning, CI eval gate, monitoring', 'L10'],
  ['Sprint 5', 'RAG variants, agent extras, your Android MCP server', 'L4, L5, P14.4'],
  ['Sprint 6', 'Buffer + mock interviews (managed clouds L11 only if the company needs it)', 'L11'],
];
const CONCEPTS = [
  ['Transformers & LLM fundamentals', 'W1'], ['Tokenization & embeddings', 'W1'], ['Prompt engineering', 'W2'],
  ['RAG', 'W3–W4'], ['Vector DBs & search', 'W3–W4'], ['Tool calling, function calling & MCP', 'W2'],
  ['Agents & agentic workflows', 'W5'], ['Memory & multi-agent systems', 'W5'], ['Fine-tuning (LoRA, QLoRA, PEFT)', 'W8'],
  ['Alignment & distillation (RLHF, DPO)', 'W8'], ['Quantization & compression', 'W8'], ['Inference & serving (KV cache, vLLM)', 'W8'],
  ['Multimodal & vision-language models', 'W9'], ['Evals & hallucination detection', 'W6'], ['Safety, observability & production', 'W7'],
];

/* ================= state ================= */
const DEF = () => ({ name: 'Mohit', start: '2026-12-19', done: {}, apps: 0, hours: 0, days: {}, reflect: {}, proof: { p1: '', p2: '', p3: '' } });
let S = load();
function load() {
  try { return Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return DEF(); }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full / blocked */ } }

/* ================= helpers ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => (/^https?:\/\//i.test(String(u || '').trim()) ? String(u).trim() : '');
const pad = n => String(n).padStart(2, '0');
const fmt = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const nice = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
const niceY = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
const weekRange = (start, i) => [addDays(parse(start), 7 * i), addDays(parse(start), 7 * i + 6)];

const ICONS = {
  home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  plan: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/>',
  notes: '<path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M8 9h8M8 13h6"/>',
  depth: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  mentor: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .8 3.5 2.6 3.5 5.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  ext: '<path d="M7 17L17 7M8 7h9v9"/>',
  dl: '<path d="M12 3v12M7 11l5 5 5-5M4 20h16"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  shrink: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
};
const ic = n => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>';

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 1800);
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('Copied'); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Copied'); } catch (e2) { toast('Copy failed: select and copy manually'); }
    ta.remove();
  }
}

/* ================= progress maths ================= */
function curWeek(start) {
  const diff = Math.floor((today() - parse(start)) / 864e5);
  if (diff < 0) return -1;
  const i = Math.floor(diff / 7);
  return i >= TOTAL_WEEKS ? TOTAL_WEEKS : i;   // TOTAL_WEEKS = build phase finished
}
function weekProg(st, w) {
  let d = 0; w.tasks.forEach((_, i) => { if (st.done[w.id + ':' + i]) d++; });
  if (st.done[w.id + ':build']) d++;
  return [d, w.tasks.length + 1];
}
let _depth;
function depthMods() {
  if (_depth) return _depth;
  _depth = [];
  LEVELS.forEach(L => L.modules.forEach(m => { if (!COVERED[m[0]]) _depth.push({ id: m[0], lv: L.n }); }));
  return _depth;
}
function totals(st) {
  let d = 0, n = 0;
  const wk = PLAN_WEEKS.map(w => { const [a, b] = weekProg(st, w); d += a; n += b; return [a, b]; });
  PHASE_B.forEach((_, i) => { n++; if (st.done['B:' + i]) d++; });
  PHASE_C.forEach((_, i) => { n++; if (st.done['C:' + i]) d++; });
  const dep = depthMods(); let dd = 0; dep.forEach(m => { if (st.done['D:' + m.id]) dd++; });
  return { d, n, wk, dd, dn: dep.length, pct: Math.round(d / n * 100) };
}
function projectsDone(st) { return Object.values(PROJECT_WEEK).filter(w => st.done[w + ':build']).length; }
function streakOf(days) {
  let s = 0, d = today();
  if (!days[fmt(d)]) d = addDays(d, -1);
  while (days[fmt(d)]) { s++; d = addDays(d, -1); }
  return s;
}
function expectedTasks(start) {
  const ci = curWeek(start); if (ci < 0) return 0;
  const dayNo = Math.floor((today() - parse(start)) / 864e5);
  let e = 0;
  PLAN_WEEKS.forEach((w, i) => {
    const n = w.tasks.length + 1;
    if (ci >= TOTAL_WEEKS || i < ci) e += n;
    else if (i === ci) e += n * Math.min(7, (dayNo % 7) + 1) / 7;
  });
  return Math.round(e);
}
function paceInfo(st, start) {
  const coreDone = PLAN_WEEKS.reduce((a, w) => a + weekProg(st, w)[0], 0);
  const exp = expectedTasks(start), diff = coreDone - exp;
  if (curWeek(start) < 0) return { txt: 'Not started yet', cls: 'ink', coreDone, exp };
  if (diff >= -1) return { txt: diff > 1 ? 'Ahead of plan' : 'On track', cls: 'green', coreDone, exp };
  return { txt: 'Behind by ~' + Math.abs(diff) + ' tasks', cls: 'amber', coreDone, exp };
}
function ring(pct) {
  const r = 28, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
  return '<svg class="ring" viewBox="0 0 72 72"><circle class="bg" cx="36" cy="36" r="' + r + '"/><circle class="fg" cx="36" cy="36" r="' + r + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>';
}
function taskRow(key, text, ro, st) {
  const c = (st || S).done[key];
  return '<label class="task' + (c ? ' done' : '') + (ro ? ' ro' : '') + '"><input type="checkbox" data-k="' + esc(key) + '"' + (c ? ' checked' : '') + (ro ? ' disabled' : '') + '><span>' + esc(text) + '</span></label>';
}

/* ================= shell (nav) ================= */
const NAV = [['', 'Home', 'home'], ['plan', 'Plan', 'plan'], ['notes', 'Notes', 'notes'], ['depth', 'Depth', 'depth'], ['mentor', 'Mentor', 'mentor']];
function renderNav(active) {
  $('#side').innerHTML = '<div class="brand"><i>A</i>AI Prep</div>' +
    NAV.map(n => '<a class="nav' + (n[0] === active ? ' on' : '') + '" href="#/' + n[0] + '">' + ic(n[2]) + n[1] + '</a>').join('') +
    '<a class="nav' + (active === 'settings' ? ' on' : '') + '" href="#/settings">' + ic('gear') + 'Settings</a>' +
    '<div class="foot">9-week job-ready plan · interviews from 1 Apr 2027.<br>Progress is saved in this browser.</div>';
  $('#tabbar').innerHTML = NAV.map(n => '<a class="' + (n[0] === active ? 'on' : '') + '" href="#/' + n[0] + '">' + ic(n[2]) + n[1] + '</a>').join('');
}

/* ================= pages ================= */
function pageHome() {
  const ci = curWeek(S.start), t = totals(S), pace = paceInfo(S, S.start);
  const gaps = Math.max(0, Math.ceil((INTERVIEW_DATE - today()) / 864e5));
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  let hero, upNext = [];
  if (ci < 0) {
    const days = Math.ceil((parse(S.start) - today()) / 864e5);
    hero = { eye: 'Starts ' + niceY(parse(S.start)), title: 'Week 1 begins in ' + days + ' day' + (days === 1 ? '' : 's'), link: '#/week/w1', cta: 'Preview Week 1' };
    PLAN_WEEKS[0].tasks.slice(0, 5).forEach((x, i) => upNext.push(['w1:' + i, x]));
  } else if (ci >= TOTAL_WEEKS) {
    hero = { eye: 'Build phase complete', title: 'Polish, apply and interview prep', link: '#/plan', cta: 'Open checklist' };
    PHASE_B.forEach((x, i) => { if (!S.done['B:' + i]) upNext.push(['B:' + i, x]); });
    upNext = upNext.slice(0, 5);
  } else {
    const w = PLAN_WEEKS[ci], r = weekRange(S.start, ci);
    hero = { eye: 'Week ' + (ci + 1) + ' of ' + TOTAL_WEEKS + ' · ' + nice(r[0]) + ' – ' + nice(r[1]), title: w.t.replace(/^Week \d+(–\d+)?: /, ''), link: '#/week/' + w.id, cta: 'Open week' };
    w.tasks.forEach((x, i) => { if (!S.done[w.id + ':' + i]) upNext.push([w.id + ':' + i, x]); });
    if (!S.done[w.id + ':build']) upNext.push([w.id + ':build', 'BUILD: ' + w.build]);
    upNext = upNext.slice(0, 5);
  }
  const wid = ci >= 0 && ci < TOTAL_WEEKS ? PLAN_WEEKS[ci].id : 'w1';
  const wk = ci >= 0 && ci < TOTAL_WEEKS ? t.wk[ci] : [0, 1];
  const weekPct = Math.round(wk[0] / wk[1] * 100);
  return '<div class="top"><div><h1>' + greet + ', ' + esc(S.name) + '</h1><p>' + (gaps ? gaps + ' days to interview season (1 Apr)' : 'Interview season is on') + '</p></div><a class="iconbtn" href="#/settings" aria-label="Settings">' + ic('gear') + '</a></div>' +
    '<div class="hero"><div class="eyebrow">' + esc(hero.eye) + '</div><h2>' + esc(hero.title) + '</h2>' +
    '<div class="ringwrap">' + ring(weekPct) + '<div class="ringtxt"><b>' + weekPct + '%</b>this week · ' + wk[0] + '/' + wk[1] + ' done</div></div>' +
    '<div class="row"><a class="btn red" href="' + hero.link + '">' + esc(hero.cta) + '</a>' + (NOTES[wid] ? '<a class="btn ghost" style="color:var(--cream);border-color:var(--cream)" href="#/notes/' + wid + '">Read notes</a>' : '') + '</div></div>' +
    '<div class="stats">' +
    '<div class="stat"><b>' + S.apps + '</b><span>Applications sent</span><div class="row"><button class="btn sm ghost" data-a="app-" aria-label="Remove one">−</button><button class="btn sm red" data-a="app+" aria-label="Add one">+1</button></div></div>' +
    '<div class="stat"><b>' + (Math.round(S.hours * 10) / 10) + ' h</b><span>Study hours</span><div class="row"><input id="hrs" type="number" min="0" step="0.5" value="1" aria-label="Hours"><button class="btn sm red" data-a="hrs">Add</button></div></div>' +
    '<div class="stat"><b>' + streakOf(S.days) + '</b><span>Day streak</span></div>' +
    '<div class="stat"><b>' + projectsDone(S) + ' / 3</b><span>Projects shipped</span></div></div>' +
    '<div class="sec"><h2>Up next <small>' + (pace.cls === 'green' ? '✓ ' : '') + esc(pace.txt) + '</small></h2><div class="card">' +
    (upNext.length ? upNext.map(u => taskRow(u[0], u[1])).join('') : '<p class="muted" style="margin:6px 0">All tasks for this stretch are done. 🎉</p>') + '</div></div>' +
    '<div class="sec"><h2>Overall <small>' + t.d + ' / ' + t.n + ' tasks</small></h2><div class="card"><div class="bar"><i style="width:' + t.pct + '%"></i></div>' +
    '<p class="muted" style="margin:10px 0 0">Applications start in <b>Week 4</b>. Send 5–10 tailored ones every week; interviews are practice too.</p></div></div>';
}

let planTab = 'build';
function pagePlan() {
  const ci = curWeek(S.start), t = totals(S);
  const tabs = [['build', 'Build · 9 weeks'], ['apply', 'Polish & apply'], ['interview', 'Interview prep']];
  let body = '';
  if (planTab === 'build') {
    body = PLAN_WEEKS.map((w, i) => {
      const [a, b] = t.wk[i], r = weekRange(S.start, i), done = a === b;
      return '<a class="course' + (i === ci ? ' now' : '') + (done ? ' done' : '') + '" href="#/week/' + w.id + '"><div class="num"><div>Week<b>' + (i + 1) + '</b></div></div><div class="info"><h3>' + esc(w.t.replace(/^Week \d+(–\d+)?: /, '')) + '</h3><div class="meta">' +
        '<span class="pill">' + nice(r[0]) + ' – ' + nice(r[1]) + '</span><span class="pill ' + (done ? 'green' : 'purple') + '">' + a + '/' + b + ' done</span>' +
        (NOTES[w.id] ? '<span class="pill amber">Notes</span>' : '') + (i === ci ? '<span class="pill red">This week</span>' : '') + '</div>' +
        '<div class="bar"><i style="width:' + Math.round(a / b * 100) + '%"></i></div></div></a>';
    }).join('');
  } else if (planTab === 'apply') {
    const r0 = addDays(parse(S.start), 7 * TOTAL_WEEKS);
    body = '<div class="card"><p class="muted" style="margin:0 0 6px">' + nice(r0) + ' – ' + nice(PHASE_B_END) + ' · make the work visible to recruiters. Start sending applications from Week 4, not now.</p>' +
      PHASE_B.map((x, i) => taskRow('B:' + i, x)).join('') + '</div>';
  } else {
    body = '<div class="card"><p class="muted" style="margin:0 0 6px">Continuous, ~1 hour a day, intensify in March. Interviews: April–May.</p>' +
      PHASE_C.map((x, i) => taskRow('C:' + i, x)).join('') + '</div>' +
      '<div class="sec"><h2>Question banks & guides</h2><div class="res">' + PHASE_C_LINKS.map(r => '<a href="' + esc(r[1]) + '" target="_blank" rel="noopener"><span>' + esc(r[0]) + '</span><small>' + esc(host(r[1])) + '</small></a>').join('') + '</div></div>';
  }
  return '<div class="top"><div><h1>Plan</h1><p>Start ' + niceY(parse(S.start)) + ' · build ends ' + niceY(addDays(parse(S.start), 7 * TOTAL_WEEKS - 1)) + '</p></div></div>' +
    '<div class="chips" style="margin-bottom:18px">' + tabs.map(x => '<button class="chip' + (planTab === x[0] ? ' on' : '') + '" data-a="plantab" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>' + body;
}

function pageWeek(id) {
  const i = PLAN_WEEKS.findIndex(w => w.id === id);
  if (i < 0) return pageNotFound();
  const w = PLAN_WEEKS[i], r = weekRange(S.start, i), [a, b] = weekProg(S, w);
  const projKey = w.project;
  return '<a class="back" href="#/plan">' + ic('back') + 'Plan</a>' +
    '<div class="wk-head"><span class="pill ink" style="background:var(--red);color:#fff">Week ' + (i + 1) + ' of ' + TOTAL_WEEKS + ' · ' + nice(r[0]) + ' – ' + nice(r[1]) + '</span><h1>' + esc(w.t.replace(/^Week \d+(–\d+)?: /, '')) + '</h1>' +
    '<div class="chips">' + w.concepts.map(c => '<span>' + esc(c) + '</span>').join('') + '</div></div>' +
    '<div class="row" style="margin-bottom:6px">' + (NOTES[w.id] ? '<a class="btn red" href="#/notes/' + w.id + '">' + ic('notes') + 'Read detailed notes</a>' : '<button class="btn" disabled>Notes for this week: coming soon</button>') + '<span class="pill green">' + a + '/' + b + ' done</span></div>' +
    '<div class="sec"><h2>Tasks</h2><div class="card">' + w.tasks.map((x, k) => taskRow(w.id + ':' + k, x)).join('') +
    '<div class="build"><span class="tag">Build</span>' + taskRow(w.id + ':build', w.build) + '</div></div></div>' +
    (projKey ? '<div class="sec"><h2>Project link <small>mentor can open this</small></h2><input class="txt" data-proof="' + projKey + '" placeholder="https://github.com/… or live demo URL" value="' + esc(S.proof[projKey] || '') + '"></div>' : '') +
    '<div class="sec"><h2>Resources <small>' + w.res.length + ' links</small></h2><div class="res">' + w.res.map(r2 => '<a href="' + esc(r2[1]) + '" target="_blank" rel="noopener"><span>' + esc(r2[0]) + '</span><small>' + esc(host(r2[1])) + '</small></a>').join('') + '</div></div>' +
    '<div class="sec"><h2>Weekly reflection <small>what broke, what you learned (shared with mentor)</small></h2><textarea data-reflect="' + w.id + '" maxlength="400" placeholder="2-3 lines. Be specific.">' + esc(S.reflect[w.id] || '') + '</textarea></div>';
}

function pageNotes() {
  const rows = PLAN_WEEKS.map((w, i) => {
    const n = NOTES[w.id];
    return '<div class="ncard' + (n ? '' : ' off') + '"><div class="cover"><div>Week<b>' + (i + 1) + '</b></div></div><div class="info"><h3>' + esc(n ? n.title : w.t.replace(/^Week \d+(–\d+)?: /, '')) + '</h3>' +
      (n ? '<div class="row"><a class="btn sm red" href="#/notes/' + w.id + '">Read</a><a class="btn sm ghost" href="#/notes/' + w.id + '/pdf">PDF view</a><a class="btn sm ghost" href="' + n.pdf + '" download>' + ic('dl') + 'Download</a></div>' : '<span class="pill">Coming soon</span>') + '</div></div>';
  }).join('');
  return '<div class="top"><div><h1>Detailed notes</h1><p>Hinglish theory, examples, exercises, project and resources. Read here or download the PDF.</p></div></div>' + rows;
}
function pageReader(id, mode) {
  const n = NOTES[id], wk = PLAN_WEEKS.find(w => w.id === id);
  if (!n || !wk) return pageNotFound();
  const m = mode === 'pdf' ? 'pdf' : 'read';
  const src = m === 'pdf' ? n.pdf + '#view=FitH' : n.html;
  return '<a class="back" href="#/notes">' + ic('back') + 'All notes</a>' +
    '<div class="reader"><div class="bar2"><div class="seg"><button class="' + (m === 'read' ? 'on' : '') + '" data-a="nav" data-v="#/notes/' + id + '">Read</button><button class="' + (m === 'pdf' ? 'on' : '') + '" data-a="nav" data-v="#/notes/' + id + '/pdf">PDF view</button></div>' +
    '<button class="btn sm red" data-a="expand" id="expandbtn">' + ic('expand') + '<span>Full screen</span></button>' +
    '<a class="btn sm" href="' + n.pdf + '" download>' + ic('dl') + 'Download PDF</a><a class="btn sm ghost" href="' + (m === 'pdf' ? n.pdf : n.html) + '" target="_blank" rel="noopener">' + ic('ext') + 'New tab</a></div>' +
    (m === 'pdf' ? '<p class="muted" style="margin:0 0 8px;font-size:13px">PDF preview not showing on your phone? Use <b>Read</b> mode (same content) or Download.</p>' : '') +
    '<div class="frame"><iframe title="' + esc(n.title) + '" src="' + src + '" loading="lazy"></iframe></div></div>';
}

let depthMode = 'missing';
function pageDepth() {
  const t = totals(S);
  const open = [...document.querySelectorAll('details.lv[open]')].map(x => x.dataset.id);
  const levels = LEVELS.map(L => {
    const mods = L.modules.map(m => ({ id: m[0], name: m[1], topics: m[2], res: m[3] || [], cov: COVERED[m[0]] }));
    const miss = mods.filter(m => !m.cov);
    if (depthMode === 'missing' && !miss.length) return '';
    const done = miss.filter(m => S.done['D:' + m.id]).length;
    const list = (depthMode === 'missing' ? miss : mods);
    const pr = PRIORITY[L.n];
    return '<details class="lv" data-id="' + L.n + '"' + (open.includes(String(L.n)) ? ' open' : '') + '><summary><div class="t"><b>L' + L.n + ' · ' + esc(L.t) + '</b><small>' + (miss.length ? done + '/' + miss.length + ' depth modules done' : 'Fully covered in core plan') + ' · ' + (mods.length - miss.length) + ' covered in core</small></div>' +
      '<span class="pill ' + (pr === 'high' ? 'red' : pr === 'medium' ? 'amber' : '') + '">' + pr + ' priority</span></summary><div class="body"><div class="why">' + esc(L.why) + '</div>' +
      list.map(m => '<div class="mod' + (m.cov ? ' cov' : '') + '">' + (m.cov ? '<div class="row"><span class="pill green">In core · ' + esc(m.cov) + '</span><b>' + esc(m.id) + ' ' + esc(m.name) + '</b></div>' : taskRow('D:' + m.id, m.id + ' · ' + m.name)) +
        '<div class="topics">' + esc(m.topics) + '</div><div class="links">' + m.res.filter(r => RES[r]).map(r => '<a href="' + esc(RES[r][2]) + '" target="_blank" rel="noopener">' + esc(RES[r][1].split(' — ')[0].slice(0, 46)) + '</a>').join('') + '</div></div>').join('') +
      (L.project ? '<div class="card" style="margin-top:10px"><span class="tag">Capstone idea</span><p style="margin:4px 0 0"><b>' + esc(L.project[0]) + '</b><br><span class="muted">' + esc(L.project[1]) + '</span></p></div>' : '') +
      '</div></details>';
  }).join('');
  return '<div class="top"><div><h1>Depth track</h1><p>Everything from the older 14-week curriculum that the 9-week core plan does not cover. Optional: take it after core, in sprints.</p></div></div>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><b>' + t.dd + ' / ' + t.dn + ' depth modules done</b><span class="pill purple">not part of the core %</span></div><div class="bar" style="margin-top:10px"><i style="width:' + Math.round(t.dd / t.dn * 100) + '%"></i></div></div>' +
    '<div class="sec"><h2>Suggested sprints <small>Phase B, after Week 9</small></h2><div class="card">' + SPRINTS.map(s => '<div class="row" style="padding:8px 0;border-top:1px solid var(--line)"><span class="pill ink">' + s[0] + '</span><span style="flex:1;min-width:180px"><b>' + esc(s[1]) + '</b></span><span class="muted">' + esc(s[2]) + '</span></div>').join('') + '</div>' +
    '<p class="muted" style="margin:10px 2px 0">Your edge as an Android engineer: <b>P14.4</b> (ADB/logcat MCP server) and on-device AI in <b>L12</b>. Few candidates can show that.</p></div>' +
    '<div class="chips" style="margin:22px 0 14px"><button class="chip' + (depthMode === 'missing' ? ' on' : '') + '" data-a="depthmode" data-v="missing">Missing from core</button><button class="chip' + (depthMode === 'all' ? ' on' : '') + '" data-a="depthmode" data-v="all">All modules</button></div>' + levels;
}

function pageMentor() {
  const t = totals(S);
  const research = [
    ['Python + LLM APIs', 'In nearly every JD (Python ~71%, LLM ~66% of 3,449 postings)', '<a href="https://dev.to/gnana_6392e836fd500a957dc/ai-engineer-skills-companies-want-in-2026-3449-posting-analysis-5f9l" target="_blank" rel="noopener">InterviewStack analysis</a>'],
    ['RAG + vector DB + reranking', 'Most common concrete requirement (Pinecone/Qdrant/FAISS/Chroma, hybrid search)', '<a href="https://www.hirist.tech/j/ai-engineer-llm-rag-1650697?jobPos=9" target="_blank" rel="noopener">Hirist JD</a>'],
    ['Agents, tool calling, LangGraph', 'Fastest growing; agentic AI postings up ~500% YoY', '<a href="https://www.dice.com/career-advice/ai-related-jobs-top-linkedins-fastest-growing-roles-list-for-2026" target="_blank" rel="noopener">Dice</a>'],
    ['Evals', '~56% of AI engineer postings; ship/no-ship decisions', '<a href="https://www.kdnuggets.com/the-ai-skills-that-actually-show-up-in-job-postings-right-now" target="_blank" rel="noopener">KDnuggets</a>'],
    ['Production (FastAPI, Docker, guardrails, cost, tracing)', 'Expected on top of the above', '<a href="https://www.masaischool.com/blog/genai-engineer-jobs-in-india/" target="_blank" rel="noopener">India GenAI JD guide</a>'],
    ['Fine-tuning, quantization, serving', 'Usually "preferred"; breadth with one demo each', '<a href="https://wellfound.com/jobs/5035073-generative-ai-engineer" target="_blank" rel="noopener">Wellfound JD</a>'],
    ['Interview format', 'Coding + LLM/RAG concepts + "build a tiny RAG in 45–60 min" + AI system design + project deep-dive', '<a href="https://careerservices.upenn.edu/blog/2026/06/25/45-ai-engineer-interview-questions-answers-2026-guide/" target="_blank" rel="noopener">Penn guide</a>'],
  ];
  return '<div class="top"><div><h1>For my mentor</h1><p>Review the plan, then check my real progress.</p></div></div>' +
    '<div class="share"><h2 style="font-size:22px">Share my progress</h2><p>A read-only snapshot link (tasks done, pace, project links, reflections). Send it to your mentor; they need no login. Re-share after updating.</p>' +
    '<input id="sharelink" readonly value="Generating link…" aria-label="Share link"><div class="row"><button class="btn red" data-a="copylink">Copy link</button><button class="btn ghost" style="color:var(--cream);border-color:var(--cream)" data-a="copysummary">Copy text summary</button><button class="btn ghost" style="color:var(--cream);border-color:var(--cream)" data-a="nativeshare">' + ic('share') + 'Share…</button></div></div>' +
    '<div class="sec"><h2>Why this plan <small>from ~30 sampled 2026 JDs + interview guides</small></h2><div class="tw"><table class="t"><tr><th>Skill</th><th>Signal</th><th>Source</th></tr>' + research.map(r => '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>').join('') + '</table></div>' +
    '<p class="muted" style="margin:10px 2px 0;font-size:13px">Caveat: sources are blogs/vendor analyses with different methods; read percentages as directional. Entry-level is a small slice of postings, so the plan leans on projects with measured results.</p></div>' +
    '<div class="sec"><h2>Coverage of the 15 interview concepts</h2><div class="tw"><table class="t"><tr><th>#</th><th>Concept</th><th>Where</th></tr>' + CONCEPTS.map((c, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(c[0]) + '</td><td><span class="pill purple">' + c[1] + '</span></td></tr>').join('') + '</table></div></div>' +
    '<div class="sec"><h2>Deliberately skipped in core</h2><div class="card"><p style="margin:0">Context-engineering deep dives, managed clouds (Bedrock/Vertex/Foundry), AWS deploys, GraphRAG and exotic RAG variants, MLOps tooling. They live in the <a href="#/depth"><b>Depth track</b></a> for later sprints.</p></div></div>' +
    '<div class="sec"><h2>What I would like feedback on</h2><div class="card"><ul class="clean"><li>Is the depth right for the roles I am targeting (AI Engineer / GenAI Engineer / intern)?</li><li>Are the 3 projects convincing enough, and is the Android + on-device AI angle worth leading with?</li><li>Anything you see in your hiring loops that this plan misses?</li><li>Is my pace realistic? (Current: ' + esc(paceInfo(S, S.start).txt) + ', ' + t.pct + '% overall.)</li></ul></div></div>';
}

function pageSettings() {
  return '<a class="back" href="#/">' + ic('back') + 'Home</a><div class="top"><div><h1>Settings</h1><p>Saved in this browser only.</p></div></div>' +
    '<div class="card"><label class="muted" for="nm">Your name (shown to mentor)</label><input class="txt" id="nm" value="' + esc(S.name) + '" maxlength="30" data-a-input="name"></div>' +
    '<div class="card"><label class="muted" for="st">Plan start date (Week 1)</label><input class="txt" id="st" type="date" value="' + esc(S.start) + '" data-a-input="start"><div class="row" style="margin-top:10px"><button class="btn sm" data-a="starttoday">Start today</button></div><p class="muted" style="margin:10px 0 0;font-size:13px">All week dates shift with this. 9 weeks of build, then polish + apply until 31 Mar.</p></div>' +
    '<div class="card"><b>Backup</b><p class="muted" style="margin:4px 0 12px">Browser data can be cleared. Export now and then.</p><div class="row"><button class="btn sm" data-a="export">Export backup</button><button class="btn sm ghost" data-a="import">Import backup</button><button class="btn sm ghost" data-a="reset" style="color:var(--red);border-color:var(--red)">Reset all progress</button></div></div>';
}
function pageNotFound() { return '<div class="top"><div><h1>Not found</h1><p><a href="#/">Go home</a></p></div></div>'; }

/* ================= shared (mentor) view ================= */
function b64u(bytes) { let s = ''; bytes.forEach(b => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function unb64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const bin = atob(s); return Uint8Array.from(bin, c => c.charCodeAt(0)); }
async function encodeSnap(obj) {
  const json = JSON.stringify(obj);
  if ('CompressionStream' in window) {
    const buf = await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();
    return 'z' + b64u(new Uint8Array(buf));
  }
  return 'p' + b64u(new TextEncoder().encode(json));
}
async function decodeSnap(str) {
  const kind = str[0], bytes = unb64u(str.slice(1));
  if (kind === 'z') {
    const buf = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
    return JSON.parse(new TextDecoder().decode(buf));
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}
function makeSnap() {
  const r = {}; Object.keys(S.reflect).forEach(k => { if (S.reflect[k]) r[k] = S.reflect[k].slice(0, 400); });
  return { v: 1, n: S.name, s: S.start, t: Date.now(), d: Object.keys(S.done).filter(k => S.done[k]), a: S.apps, h: S.hours, sk: streakOf(S.days), ad: Object.keys(S.days).length, r, p: S.proof };
}
async function shareUrl() { return location.origin + location.pathname + '#/shared/' + await encodeSnap(makeSnap()); }
function summaryText(url) {
  const t = totals(S), p = paceInfo(S, S.start), ci = curWeek(S.start);
  return 'AI Prep progress: ' + S.name + ' (' + niceY(today()) + ')\n' +
    'Overall: ' + t.d + '/' + t.n + ' (' + t.pct + '%) · ' + (ci < 0 ? 'not started' : ci >= TOTAL_WEEKS ? 'build phase done' : 'Week ' + (ci + 1) + ' of ' + TOTAL_WEEKS) + ' · ' + p.txt + '\n' +
    'Applications: ' + S.apps + ' · Hours: ' + (Math.round(S.hours * 10) / 10) + ' · Streak: ' + streakOf(S.days) + ' days · Projects: ' + projectsDone(S) + '/3\n' +
    PLAN_WEEKS.map((w, i) => 'W' + (i + 1) + ' ' + t.wk[i][0] + '/' + t.wk[i][1]).join(' · ') + '\n' +
    (url ? 'Details: ' + url : '');
}

async function pageShared(payload) {
  let snap;
  try { snap = await decodeSnap(payload); } catch (e) { return '<div class="top"><div><h1>Invalid link</h1><p>This share link is damaged or cut off. Ask for a fresh one.</p></div></div>'; }
  const st = { done: {} }; (snap.d || []).forEach(k => { st.done[k] = true; });
  const start = snap.s || '2026-12-19', t = totals(st), pace = paceInfo(st, start), ci = curWeek(start);
  const projs = [['p1', 'Project 1 · Document Q&A app (RAG)'], ['p2', 'Project 2 · Tool-using agent with evals'], ['p3', 'Project 3 · QLoRA + quantization demo']];
  return '<div class="banner">Read-only snapshot shared by ' + esc(snap.n || 'a learner') + ' · updated ' + niceY(new Date(snap.t || Date.now())) + '</div>' +
    '<div class="top"><div><h1>' + esc(snap.n || 'Learner') + '\'s progress</h1><p>9-week job-ready AI Engineer plan · started ' + niceY(parse(start)) + ' · <a href="#/mentor"><b>why this plan</b></a></p></div></div>' +
    '<div class="hero"><div class="eyebrow">' + (ci < 0 ? 'Not started' : ci >= TOTAL_WEEKS ? 'Build phase done' : 'Week ' + (ci + 1) + ' of ' + TOTAL_WEEKS) + '</div><h2>' + esc(pace.txt) + '</h2><div class="ringwrap">' + ring(t.pct) + '<div class="ringtxt"><b>' + t.pct + '%</b>' + t.d + ' of ' + t.n + ' tasks · expected ~' + pace.exp + ' core tasks by today</div></div></div>' +
    '<div class="stats"><div class="stat"><b>' + (snap.a || 0) + '</b><span>Applications sent</span></div><div class="stat"><b>' + (Math.round((snap.h || 0) * 10) / 10) + ' h</b><span>Study hours</span></div><div class="stat"><b>' + (snap.sk || 0) + '</b><span>Day streak</span></div><div class="stat"><b>' + projectsDone(st) + ' / 3</b><span>Projects shipped</span></div></div>' +
    '<div class="sec"><h2>Projects</h2><div class="card">' + projs.map(p => { const url = safeUrl((snap.p || {})[p[0]]); return '<div class="row" style="padding:8px 0;border-top:1px solid var(--line)"><span class="pill ' + (st.done[PROJECT_WEEK[p[0]] + ':build'] ? 'green' : '') + '">' + (st.done[PROJECT_WEEK[p[0]] + ':build'] ? 'Shipped' : 'In progress') + '</span><b style="flex:1;min-width:200px">' + p[1] + '</b>' + (url ? '<a class="btn sm" target="_blank" rel="noopener" href="' + esc(url) + '">' + ic('ext') + 'Open</a>' : '<span class="muted">no link yet</span>') + '</div>'; }).join('') + '</div></div>' +
    '<div class="sec"><h2>Weeks</h2>' + PLAN_WEEKS.map((w, i) => {
      const [a, b] = t.wk[i], r = weekRange(start, i);
      return '<details class="lv"><summary><div class="t"><b>Week ' + (i + 1) + ' · ' + esc(w.t.replace(/^Week \d+(–\d+)?: /, '')) + '</b><small>' + nice(r[0]) + ' – ' + nice(r[1]) + '</small></div><span class="pill ' + (a === b ? 'green' : 'purple') + '">' + a + '/' + b + '</span></summary><div class="body">' +
        w.tasks.map((x, k) => taskRow(w.id + ':' + k, x, true, st)).join('') + '<div class="build">' + taskRow(w.id + ':build', w.build, true, st) + '</div>' +
        (snap.r && snap.r[w.id] ? '<div class="card" style="margin-top:10px"><span class="tag">Reflection</span><p style="margin:4px 0 0">' + esc(snap.r[w.id]) + '</p></div>' : '') + '</div></details>';
    }).join('') + '</div>' +
    '<div class="sec"><h2>Other tracks</h2><div class="card"><div class="row" style="justify-content:space-between"><span>Polish & apply</span><b>' + PHASE_B.filter((_, i) => st.done['B:' + i]).length + ' / ' + PHASE_B.length + '</b></div><div class="row" style="justify-content:space-between;margin-top:8px"><span>Interview prep</span><b>' + PHASE_C.filter((_, i) => st.done['C:' + i]).length + ' / ' + PHASE_C.length + '</b></div><div class="row" style="justify-content:space-between;margin-top:8px"><span>Depth track (optional)</span><b>' + t.dd + ' / ' + t.dn + '</b></div></div></div>';
}

/* ================= router ================= */
let rendering = 0;
async function render() {
  const token = ++rendering;
  const h = location.hash.replace(/^#\/?/, ''), parts = h.split('/'), r = parts[0] || '', a = parts[1], b = parts[2];
  const y = window.scrollY;
  let html, active = r;
  if (r === '') html = pageHome();
  else if (r === 'plan') html = pagePlan();
  else if (r === 'week') { html = pageWeek(a); active = 'plan'; }
  else if (r === 'notes') html = a ? pageReader(a, b) : pageNotes();
  else if (r === 'depth') html = pageDepth();
  else if (r === 'mentor') html = pageMentor();
  else if (r === 'settings') html = pageSettings();
  else if (r === 'shared') { html = await pageShared(a || ''); active = 'mentor'; }
  else html = pageNotFound();
  if (token !== rendering) return;
  $('#view').innerHTML = html;
  renderNav(active);
  if (r === 'mentor') shareUrl().then(u => { const el = $('#sharelink'); if (el) el.value = u; });
  if (_keepScroll) { window.scrollTo(0, y); _keepScroll = false; } else if (!_sameRoute()) window.scrollTo(0, 0);
  _lastHash = location.hash;
}
let _keepScroll = false, _lastHash = '';
function _sameRoute() { return _lastHash === location.hash; }
function rerender() { _keepScroll = true; render(); }

/* ================= events ================= */
document.addEventListener('change', e => {
  const k = e.target.dataset && e.target.dataset.k;
  if (!k || e.target.disabled) return;
  S.done[k] = e.target.checked;
  if (e.target.checked) S.days[fmt(today())] = true;
  save(); rerender();
});
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, v = el.dataset.v;
  if (a === 'app+') { S.apps++; S.days[fmt(today())] = true; save(); rerender(); }
  else if (a === 'app-') { S.apps = Math.max(0, S.apps - 1); save(); rerender(); }
  else if (a === 'hrs') { const n = parseFloat($('#hrs').value); if (n > 0 && n <= 24) { S.hours += n; S.days[fmt(today())] = true; save(); rerender(); } }
  else if (a === 'plantab') { planTab = v; rerender(); }
  else if (a === 'depthmode') { depthMode = v; rerender(); }
  else if (a === 'nav') { location.hash = v; }
  else if (a === 'expand') { toggleExpand(); }
  else if (a === 'copylink') { const i = $('#sharelink'); if (i) copy(i.value); }
  else if (a === 'copysummary') { shareUrl().then(u => copy(summaryText(u))); }
  else if (a === 'nativeshare') {
    shareUrl().then(u => { if (navigator.share) navigator.share({ title: 'My AI Prep progress', text: 'My progress on the 9-week AI Engineer plan', url: u }).catch(() => {}); else copy(u); });
  }
  else if (a === 'starttoday') { S.start = fmt(today()); save(); rerender(); toast('Week 1 starts today'); }
  else if (a === 'export') {
    const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' })); l.download = 'ai-prep-backup.json'; l.click();
  }
  else if (a === 'import') {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.json';
    i.onchange = () => { const fr = new FileReader(); fr.onload = () => { try { S = Object.assign(DEF(), JSON.parse(fr.result)); save(); rerender(); toast('Imported'); } catch (x) { toast('Invalid backup file'); } }; fr.readAsText(i.files[0]); };
    i.click();
  }
  else if (a === 'reset') { if (confirm('Delete all progress saved in this browser?')) { S = DEF(); save(); rerender(); } }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.reflect) { S.reflect[t.dataset.reflect] = t.value; save(); }
  else if (t.dataset.proof) { S.proof[t.dataset.proof] = t.value; save(); }
  else if (t.dataset.aInput === 'name') { S.name = t.value.trim() || 'Mohit'; save(); }
  else if (t.dataset.aInput === 'start' && /^\d{4}-\d{2}-\d{2}$/.test(t.value)) { S.start = t.value; save(); }
});
/* Reader full screen: CSS overlay (works everywhere, incl. iOS) + real Fullscreen API where available. */
function setExpanded(on) {
  const rd = document.querySelector('.reader'); if (!rd) return;
  rd.classList.toggle('expanded', on);
  document.body.classList.toggle('noscroll', on);
  const b = $('#expandbtn');
  if (b) b.innerHTML = ic(on ? 'shrink' : 'expand') + '<span>' + (on ? 'Exit full screen' : 'Full screen') + '</span>';
  if (on && rd.requestFullscreen && !document.fullscreenElement) rd.requestFullscreen().catch(() => {});
  if (!on && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
}
function toggleExpand() { const rd = document.querySelector('.reader'); setExpanded(!(rd && rd.classList.contains('expanded'))); }
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) setExpanded(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setExpanded(false); });
window.addEventListener('hashchange', () => { document.body.classList.remove('noscroll'); });
window.addEventListener('hashchange', render);
render();
})();
