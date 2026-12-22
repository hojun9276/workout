'use strict';
/* 내 운동일지 — 기록은 모두 폰 안(브라우저 저장소)에만 저장됩니다. */
const APP_VERSION = '1.0.2';
const KEY = 'myworkout.v1';
const TIMER_KEY = 'myworkout.timer';
const PARTS = ['가슴', '등', '어깨', '하체', '팔', '복근', '유산소'];
const TOOLS = ['바벨', '덤벨', '머신', '케이블', '스미스머신', '맨몸', '기타'];
const TYPES = { w: '무게 × 횟수', r: '횟수만', t: '시간(초)', c: '유산소(분 · km)' };
const COLS = { w: [['kg', 'kg'], ['reps', '회']], r: [['reps', '회']], t: [['sec', '초']], c: [['min', '분'], ['km', 'km']] };
const REST_OPTS = [30, 45, 60, 75, 90, 105, 120, 150, 180, 240, 300];
const WD = ['일', '월', '화', '수', '목', '금', '토'];
const CHEERS = ['좋아요! 숨 고르고 다음 세트 준비해요', '물 한 모금 마시고 가볼까요?', '방금 자세를 떠올리며 쉬어요', '어깨 힘 빼고 천천히 호흡해요', '잘하고 있어요. 조금만 쉬어요'];

/* ---------- 작은 도구들 ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : 0; };
const fmtNum = n => (Math.round(n * 100) / 100).toLocaleString('ko-KR');
const pad = n => String(n).padStart(2, '0');
const mmss = s => { s = Math.max(0, Math.round(s)); return pad(Math.floor(s / 60)) + ':' + pad(s % 60); };
const hms = s => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600); return (h ? h + ':' : '') + pad(Math.floor(s % 3600 / 60)) + ':' + pad(s % 60); };
const restLabel = s => Math.floor(s / 60) + ':' + pad(s % 60);
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => ymd(new Date());
const dateTitle = s => { const d = parseYmd(s); return `${d.getMonth() + 1}월 ${d.getDate()}일 (${WD[d.getDay()]})`; };
const shortDate = s => { const d = parseYmd(s); return `${String(d.getFullYear()).slice(2)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${WD[d.getDay()]}`; };
const md = s => { const d = parseYmd(s); return `${d.getMonth() + 1}/${d.getDate()}`; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const pick = a => a[Math.floor(Math.random() * a.length)];
function h(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }

const svg = (d, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  back: svg('<path d="M15 5l-7 7 7 7"/>'),
  left: svg('<path d="M14 6l-6 6 6 6"/>'),
  right: svg('<path d="M10 6l6 6-6 6"/>'),
  more: svg('<circle cx="12" cy="5" r="1.6" class="f"/><circle cx="12" cy="12" r="1.6" class="f"/><circle cx="12" cy="19" r="1.6" class="f"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
  star: svg('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  minus: svg('<path d="M5 12h14"/>'),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>'),
  timer: svg('<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V10M10 3h4M18.5 6.5l-1.3 1.3"/>'),
  play: svg('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.3v5.4l4.6-2.7z" class="f"/>'),
  redo: svg('<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>'),
  moon: svg('<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>'),
  cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  list: svg('<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.5" cy="6.5" r="1.2" class="f"/><circle cx="4.5" cy="12" r="1.2" class="f"/><circle cx="4.5" cy="17.5" r="1.2" class="f"/>'),
  scale: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 9a5 5 0 0 1 7 0L12 12z"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>'),
  dumbbell: svg('<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>'),
};

/* ---------- 저장소 ---------- */
function blank() {
  return { version: 1, workouts: {}, weights: {}, routines: [], customEx: [], favs: [],
    settings: { rest: 90, autoRest: true, vibrate: true, sound: true, notify: false, awake: true, askedNotif: false, lastBackup: '' } };
}
function normalize(d) {
  const b = blank();
  return Object.assign(b, d, { settings: Object.assign(b.settings, d.settings || {}) });
}
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.version) return normalize(d); } catch (e) { /* 손상 시 새로 시작 */ }
  return blank();
}
let db = load();
let persistAsked = false;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast('저장 실패: 저장 공간이 부족해요'); }
  if (!persistAsked && navigator.storage && navigator.storage.persist) { persistAsked = true; navigator.storage.persist().catch(() => {}); }
}

/* ---------- 종목 ---------- */
const BASE_MAP = Object.fromEntries(BASE_EXERCISES.map(e => [e.id, e]));
const exList = () => BASE_EXERCISES.concat(db.customEx);
function getEx(id) {
  return BASE_MAP[id] || db.customEx.find(e => e.id === id) || { id, name: '삭제된 종목', part: '기타', tool: '기타', type: 'w', img: 0 };
}
// 1은 기존 파일, 2는 exercises.js에 묶은 오프라인 삽화. 같은 그림은 한 번만 디코딩한다.
const artURLs = new Map();
function artURL(ex, detail = false) {
  const key = ex.id + (detail ? '' : '_t');
  if (ex.img !== 2) return 'fig/' + key + '.webp';
  if (!artURLs.has(key)) {
    const encoded = EXERCISE_ART[ex.id][detail ? 1 : 0];
    const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
    artURLs.set(key, URL.createObjectURL(new Blob([bytes], { type: 'image/webp' })));
  }
  return artURLs.get(key);
}
const thumb = (ex, cls = 'th') => ex.img
  ? `<img class="${cls}" src="${artURL(ex)}" decoding="async" alt="">`
  : `<span class="${cls} noimg">${esc(ex.part)}</span>`;

/* ---------- 운동 기록 도우미 ---------- */
function getW(date, create) {
  let w = db.workouts[date];
  if (!w && create) w = db.workouts[date] = { items: [], rest: false, start: null, end: null };
  return w;
}
const newSet = type => Object.assign(Object.fromEntries(COLS[type].map(c => [c[0], ''])), { done: false });
const setHasValue = s => Object.keys(s).some(k => k !== 'done' && s[k] !== '' && s[k] != null);
const completed = s => s.done === true;
const hasDone = w => !!w && w.items.some(it => it.sets.some(completed));
function cleanupW(date) {
  const w = db.workouts[date];
  if (w && !w.rest && !w.items.length) { delete db.workouts[date]; save(); }
}
function completedItem(workout, exId) {
  const item = workout.items.find(i => i.ex === exId && i.sets.some(completed));
  return item && { ...item, sets: item.sets.filter(completed) };
}
function lastRecord(exId, before) {
  const dates = Object.keys(db.workouts).filter(d => d < before).sort().reverse();
  for (const d of dates) {
    const it = completedItem(db.workouts[d], exId);
    if (it) return { date: d, item: it };
  }
  return null;
}
function lastMemo(exId, before) {
  const dates = Object.keys(db.workouts).filter(d => d < before).sort().reverse();
  for (const d of dates) {
    const it = db.workouts[d].items.find(i => i.ex === exId && i.memo && i.memo.trim());
    if (it) return { date: d, memo: it.memo };
  }
  return null;
}
// 운동 기록은 완료된 세트만, 완료 버튼이 없는 루틴 편집기는 계획 전체를 합산한다.
function vol(item, includePlanned = false) {
  const t = getEx(item.ex).type; let a = 0, b = 0;
  for (const s of item.sets) {
    if (!includePlanned && !completed(s)) continue;
    if (t === 'w') a += num(s.kg) * num(s.reps);
    else if (t === 'r') a += num(s.reps);
    else if (t === 't') a += num(s.sec);
    else { a += num(s.min); b += num(s.km); }
  }
  return { t, a, b };
}
function volText(v) {
  if (v.t === 'w') return fmtNum(v.a) + 'kg';
  if (v.t === 'r') return fmtNum(v.a) + '회';
  if (v.t === 't') return fmtNum(v.a) + '초';
  return fmtNum(v.a) + '분' + (v.b ? ' · ' + fmtNum(v.b) + 'km' : '');
}
function diffHtml(x, unit) {
  if (!x) return '';
  return `<b class="${x > 0 ? 'up' : 'down'}">${x > 0 ? '+' : ''}${fmtNum(x)}${unit}</b>`;
}
function setText(s, type) {
  if (type === 'w') return `${s.kg || 0}kg×${s.reps || 0}`;
  if (type === 'r') return `${s.reps || 0}회`;
  if (type === 't') return `${s.sec || 0}초`;
  return `${s.min || 0}분${s.km ? ' ' + s.km + 'km' : ''}`;
}
function copySets(item, type) {
  const keys = COLS[type].map(c => c[0]);
  return item.sets.map(s => Object.assign(Object.fromEntries(keys.map(k => [k, s[k] ?? ''])), { done: false }));
}
function makeItem(exId, ctx) {
  const ex = getEx(exId);
  const prev = ctx.kind === 'w' ? lastRecord(exId, ctx.date) : null;
  const n = prev ? Math.min(prev.item.sets.length, 10) : 3;
  return { uid: uid(), ex: exId, rest: (prev && prev.item.rest) || db.settings.rest, memo: '', sets: Array.from({ length: n || 3 }, () => newSet(ex.type)) };
}
function cloneItem(it) {
  const ex = getEx(it.ex);
  return { uid: uid(), ex: it.ex, rest: it.rest || db.settings.rest, memo: '', sets: copySets(it, ex.type) };
}
const getRoutine = id => db.routines.find(r => r.id === id);
function ctxItems(ctx) {
  if (ctx.kind === 'w') return getW(ctx.date, true).items;
  const r = getRoutine(ctx.id); return r ? r.items : [];
}

/* ---------- 화면 겹치기(뒤로가기 버튼 지원) ---------- */
const layers = [];
let afterPop = [];
function pushLayer(el, onClose) {
  el.style.zIndex = 100 + layers.length * 2;
  document.body.appendChild(el);
  layers.push({ el, onClose });
  history.pushState({ depth: layers.length }, '');
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  return el;
}
function back() { history.back(); }
function closeTop(cb) { if (cb) afterPop.push(cb); history.back(); }
window.addEventListener('popstate', () => {
  const L = layers.pop();
  if (L) { try { L.onClose && L.onClose(); } finally { L.el.remove(); } }
  const cbs = afterPop; afterPop = [];
  cbs.forEach(f => f());
});
history.replaceState(null, '');

function actionSheet(title, options) {
  const el = h(`<div class="sheet-wrap"><div class="sheet">${title ? `<h3>${esc(title)}</h3>` : ''}
    ${options.map((o, k) => `<button class="sheet-item ${o.danger ? 'danger' : ''}" data-k="${k}">${esc(o.label)}</button>`).join('')}
    <button class="sheet-item cancel" data-k="-1">취소</button></div></div>`);
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (e.target === el || b) { const k = b ? +b.dataset.k : -1; closeTop(k >= 0 ? options[k].fn : null); }
  });
  pushLayer(el);
}
function formSheet(title, bodyHtml, onOk, okLabel = '저장', extra = null) {
  const el = h(`<form class="sheet-wrap" novalidate><div class="sheet form"><h3>${esc(title)}</h3>${bodyHtml}
    <div class="row2">${extra ? `<button type="button" class="btn ghost danger-t" data-k="extra">${esc(extra.label)}</button>` : `<button type="button" class="btn ghost" data-k="cancel">취소</button>`}
    <button type="submit" class="btn primary">${esc(okLabel)}</button></div></div></form>`);
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (e.target === el || (b && b.dataset.k === 'cancel')) back();
    else if (b && b.dataset.k === 'extra') closeTop(extra.fn);
  });
  el.addEventListener('submit', e => { e.preventDefault(); if (onOk(el) !== false) back(); });
  pushLayer(el);
  const f = $('input:not([type=date]),select', el); if (f) setTimeout(() => f.focus(), 250);
  return el;
}

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- 메인 화면(탭) ---------- */
const S = { tab: 'home', y: new Date().getFullYear(), m: new Date().getMonth(), sel: today() };
const WS = { period: 'month', off: 0 };
const TAB_LABEL = { home: ['cal', '달력'], routines: ['list', '내 루틴'], weight: ['scale', '몸무게'], settings: ['gear', '설정'] };
function renderTabs() {
  for (const b of $$('#tabs button')) {
    const [ic, label] = TAB_LABEL[b.dataset.tab];
    b.innerHTML = I[ic] + `<span>${label}</span>`;
    b.classList.toggle('on', b.dataset.tab === S.tab);
  }
}
function renderMain() {
  renderTabs();
  const main = $('#main');
  main.innerHTML = { home: homeHtml, routines: routinesHtml, weight: weightHtml, settings: settingsHtml }[S.tab]();
}

function homeHtml() {
  const first = new Date(S.y, S.m, 1), dim = new Date(S.y, S.m + 1, 0).getDate();
  const start = new Date(S.y, S.m, 1 - first.getDay());
  const rows = Math.ceil((first.getDay() + dim) / 7);
  const td = today();
  let cells = '', monthDays = 0;
  for (let k = 0; k < rows * 7; k++) {
    const d = new Date(start); d.setDate(start.getDate() + k);
    const key = ymd(d), w = db.workouts[key], inM = d.getMonth() === S.m;
    let mk = '';
    if (hasDone(w)) { mk = 'done'; if (inM) monthDays++; } else if (w && w.rest) mk = 'rest'; else if (w && w.items.length) mk = 'plan';
    cells += `<button class="day ${inM ? '' : 'out'} ${key === S.sel ? 'sel' : ''} ${key === td ? 'today' : ''} ${d.getDay() === 0 ? 'sun' : ''} ${d.getDay() === 6 ? 'sat' : ''}" data-act="pickday" data-d="${key}">
      <span class="dn">${d.getDate()}</span><i class="mk ${mk}"></i>${db.weights[key] != null ? '<i class="wdot"></i>' : ''}</button>`;
  }
  const w = db.workouts[S.sel], wt = db.weights[S.sel];
  let panel;
  if (w && w.items.length) {
    const lines = w.items.map(it => {
      const ex = getEx(it.ex), v = vol(it), done = it.sets.filter(completed).length;
      return `<li>${thumb(ex)}<span class="nm">${esc(ex.name)}<small>${ex.part} · ${done}/${it.sets.length}세트 · ${volText(v)}</small></span></li>`;
    }).join('');
    const running = w.start && !w.end;
    const tot = w.items.reduce((a, it) => a + (getEx(it.ex).type === 'w' ? vol(it).a : 0), 0);
    panel = `<ul class="daylist">${lines}</ul>
      <p class="muted small">${[w.items.some(it => getEx(it.ex).type === 'w') ? '전체 볼륨 ' + fmtNum(tot) + 'kg' : '', w.start && w.end ? '운동 시간 ' + hms((w.end - w.start) / 1000) : ''].filter(Boolean).join(' · ')}</p>
      <button class="btn primary block" data-act="openw">${running ? '운동 이어하기 (진행 중)' : '운동 기록 열기'}</button>`;
  } else if (w && w.rest) {
    panel = `<div class="restday">${I.moon}<span>쉬어가는 날</span></div><button class="link" data-act="unrest">쉬는 날 취소</button>`;
  } else {
    panel = `<button class="btn primary block big" data-act="plan">운동 계획하기</button><button class="link" data-act="rest">하루 쉬어가기</button>`;
  }
  return `<header class="top cal-top">
      <button class="icon" data-act="prevm" aria-label="이전 달">${I.left}</button>
      <h1>${S.y}년 ${S.m + 1}월</h1>
      <button class="icon" data-act="nextm" aria-label="다음 달">${I.right}</button>
      <button class="mini" data-act="todaym">오늘</button>
    </header>
    <div class="card cal">
      <div class="wk">${WD.map((x, i) => `<span class="${i === 0 ? 'sun' : i === 6 ? 'sat' : ''}">${x}</span>`).join('')}</div>
      <div class="grid">${cells}</div>
      <p class="legend"><i class="mk done"></i>운동 <i class="mk rest"></i>쉼 <i class="wdot"></i>몸무게 <span class="sp"></span>이번 달 운동 ${monthDays}일</p>
    </div>
    <section class="card daypanel">
      <h2>${dateTitle(S.sel)}</h2>
      ${panel}
      <button class="wrow" data-act="wedit" data-d="${S.sel}">${I.scale}<span>몸무게</span><b>${wt != null ? wt + ' kg' : ''}</b><span class="muted">${wt != null ? '수정' : '+ 기록 (선택)'}</span></button>
    </section>`;
}

function routinesHtml() {
  const list = db.routines.map(r => `<button class="card rtcard" data-act="openrt" data-id="${r.id}">
      <b>${esc(r.name)}</b><small>${r.items.length}개 종목${r.items.length ? ' · ' + esc(r.items.map(it => getEx(it.ex).name).join(', ')) : ''}</small>${I.right}</button>`).join('');
  return `<header class="top"><h1>내 루틴</h1></header>
    ${list || `<div class="empty">${I.list}<p>자주 하는 운동 조합을 루틴으로 저장해 두면<br>버튼 한 번으로 그대로 불러올 수 있어요.</p><p class="muted small">운동 기록 화면 오른쪽 위 ⋮ → 「루틴으로 저장」으로도 만들 수 있어요.</p></div>`}
    <button class="btn primary block" data-act="newrt">${I.plus} 새 루틴 만들기</button>`;
}

/* ---------- 몸무게 ---------- */
function weightRange() {
  const now = new Date(); let a, b, ticks = [];
  if (WS.period === 'week') {
    b = new Date(now.getFullYear(), now.getMonth(), now.getDate() + WS.off * 7); a = new Date(b); a.setDate(b.getDate() - 6);
    for (let i = 0; i < 7; i++) { const d = new Date(a); d.setDate(a.getDate() + i); ticks.push([d, WD[d.getDay()]]); }
    return { a, b, ticks, label: `${md(ymd(a))} ~ ${md(ymd(b))}` };
  }
  if (WS.period === 'month') {
    a = new Date(now.getFullYear(), now.getMonth() + WS.off, 1); b = new Date(a.getFullYear(), a.getMonth() + 1, 0);
    for (const dd of [1, 8, 15, 22, 29]) if (dd <= b.getDate()) ticks.push([new Date(a.getFullYear(), a.getMonth(), dd), String(dd)]);
    return { a, b, ticks, label: `${a.getFullYear()}년 ${a.getMonth() + 1}월` };
  }
  if (WS.period === 'half') {
    b = new Date(now.getFullYear(), now.getMonth() + 1 + WS.off * 6, 0); a = new Date(b.getFullYear(), b.getMonth() - 5, 1);
    for (let i = 0; i < 6; i++) { const d = new Date(a.getFullYear(), a.getMonth() + i, 1); ticks.push([d, (d.getMonth() + 1) + '월']); }
    return { a, b, ticks, label: `${a.getFullYear()}.${a.getMonth() + 1} ~ ${b.getFullYear()}.${b.getMonth() + 1}` };
  }
  a = new Date(now.getFullYear() + WS.off, 0, 1); b = new Date(a.getFullYear(), 11, 31);
  for (const mm of [0, 2, 4, 6, 8, 10]) ticks.push([new Date(a.getFullYear(), mm, 1), (mm + 1) + '월']);
  return { a, b, ticks, label: `${a.getFullYear()}년` };
}
function weightChart(pts, rg) {
  const W = 340, H = 190, L = 10, R = 44, T = 12, B = 26;
  if (!pts.length) return `<div class="nochart">이 기간에는 기록이 없어요</div>`;
  const vals = pts.map(p => p[1]);
  let lo = Math.floor((Math.min(...vals) - 0.3) * 2) / 2, hi = Math.ceil((Math.max(...vals) + 0.3) * 2) / 2;
  if (hi - lo < 1.5) { const m = (hi + lo) / 2; lo = Math.floor((m - 0.75) * 2) / 2; hi = lo + 1.5; }
  const t0 = rg.a.getTime(), t1 = rg.b.getTime() + 86400000 - 1;
  const x = t => L + (W - L - R) * (t - t0) / (t1 - t0);
  const y = v => T + (H - T - B) * (hi - v) / (hi - lo);
  const step = (hi - lo) / 3;
  let g = '';
  for (let i = 0; i <= 3; i++) { const v = lo + step * i; g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${W - R + 6}" y="${y(v) + 4}" class="yl">${fmtNum(Math.round(v * 10) / 10)}</text>`; }
  for (const [d, lab] of rg.ticks) { const xx = x(d.getTime() + 43200000); g += `<line x1="${xx}" x2="${xx}" y1="${T}" y2="${H - B}" class="vl"/><text x="${xx}" y="${H - 6}" class="xl">${lab}</text>`; }
  const P = pts.map(([d, v]) => [x(parseYmd(d).getTime() + 43200000), y(v)]);
  return `<svg viewBox="0 0 ${W} ${H}" class="wchart" role="img" aria-label="몸무게 그래프">${g}
    <polyline points="${P.map(p => p.join(',')).join(' ')}" class="ln"/>${P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" class="pt"/>`).join('')}</svg>`;
}
function weightHtml() {
  const all = Object.entries(db.weights).sort((a, b) => a[0] < b[0] ? -1 : 1);
  const last = all[all.length - 1], prev = all[all.length - 2];
  const rg = weightRange();
  const pts = all.filter(([d]) => d >= ymd(rg.a) && d <= ymd(rg.b));
  const vals = pts.map(p => p[1]);
  const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  const per = [['week', '주'], ['month', '월'], ['half', '6개월'], ['year', '년']];
  const recent = all.slice().reverse().slice(0, 40);
  return `<header class="top"><h1>몸무게</h1></header>
    <section class="card">
      <div class="wnow"><div><b>${last ? last[1] + ' kg' : '기록 없음'}</b><small class="muted">${last ? (prev ? `지난 기록 대비 ${last[1] - prev[1] > 0 ? '+' : ''}${fmtNum(Math.round((last[1] - prev[1]) * 10) / 10)} kg` : shortDate(last[0])) : '기록은 선택이에요. 원할 때만 적으면 돼요.'}</small></div></div>
      <div class="seg">${per.map(([k, l]) => `<button data-act="wperiod" data-p="${k}" class="${WS.period === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <div class="wnav"><span class="muted">평균</span><span class="sp"></span><button class="icon" data-act="wprev" aria-label="이전">${I.left}</button><span class="wlab">${rg.label}</span><button class="icon" data-act="wnext" aria-label="다음" ${WS.off >= 0 ? 'disabled' : ''}>${I.right}</button></div>
      <div class="wavg">${avg != null ? fmtNum(Math.round(avg * 10) / 10) : '-'}<small> kg</small></div>
      ${weightChart(pts, rg)}
      <div class="minmax"><div><small>최소</small><b>${vals.length ? Math.min(...vals) + ' kg' : '-'}</b></div><div><small>최대</small><b>${vals.length ? Math.max(...vals) + ' kg' : '-'}</b></div></div>
    </section>
    <section class="card">
      <h2>모든 기록</h2>
      ${recent.length ? `<ul class="wlist">${recent.map(([d, v], i) => { const p = recent[i + 1]; const df = p ? Math.round((v - p[1]) * 10) / 10 : 0; return `<li><button data-act="wedit" data-d="${d}"><span>${shortDate(d)}</span><b>${v} kg</b><small class="${df > 0 ? 'up' : df < 0 ? 'down' : ''}">${df ? (df > 0 ? '+' : '') + df : ''}</small></button></li>`; }).join('')}</ul>` : '<p class="muted small">아직 기록이 없어요.</p>'}
    </section>
    <div class="fab-space"></div>
    <button class="btn primary fab" data-act="wedit" data-d="${today()}">${I.plus} 몸무게 추가</button>`;
}
function openWeightEdit(date) {
  const has = db.weights[date] != null;
  formSheet('몸무게 기록',
    `<label class="fld">날짜<input type="date" name="d" value="${date}" max="${today()}"></label>
     <label class="fld">몸무게 (kg)<input name="k" inputmode="decimal" autocomplete="off" value="${has ? db.weights[date] : ''}" placeholder="예: 74.5"></label>`,
    el => {
      const d = el.d.value, k = num(el.k.value);
      if (!d || !(k > 20 && k < 400)) { toast('날짜와 몸무게를 확인해 주세요'); return false; }
      if (d !== date && has) delete db.weights[date];
      db.weights[d] = Math.round(k * 10) / 10; save(); renderMain(); toast('몸무게를 저장했어요');
    }, '저장', has ? { label: '삭제', fn: () => { delete db.weights[date]; save(); renderMain(); toast('삭제했어요'); } } : null);
}

/* ---------- 설정 ---------- */
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (S.tab === 'settings') renderMain(); });
function settingsHtml() {
  const st = db.settings;
  const days = Object.values(db.workouts).filter(hasDone).length;
  const sw = (k, label, sub = '') => `<label class="srow2"><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" class="switch" data-set="${k}" ${st[k] ? 'checked' : ''}></label>`;
  const since = st.lastBackup ? Math.round((parseYmd(today()) - parseYmd(st.lastBackup)) / 86400000) : null;
  const canShare = !!(navigator.canShare && window.File && navigator.canShare({ files: [new File(['{}'], 'a.json', { type: 'application/json' })] }));
  return `<header class="top"><h1>설정</h1></header>
    ${installEvt ? `<button class="btn primary block" data-act="install">${I.plus} 홈 화면에 앱으로 설치</button>` : ''}
    <section class="card set">
      <h2>휴식 타이머</h2>
      <label class="srow2"><span>새 종목 기본 휴식 시간</span><select data-set="rest">${REST_OPTS.map(s => `<option value="${s}" ${st.rest === s ? 'selected' : ''}>${restLabel(s)}</option>`).join('')}</select></label>
      ${sw('autoRest', '세트 완료 시 자동 시작')}
      ${sw('vibrate', '진동')}
      ${sw('sound', '소리', '무음 모드에서는 울리지 않아요')}
      ${sw('notify', '알림', '앱을 내려놓았을 때 휴식 끝을 알려줘요')}
      ${sw('awake', '운동 중 화면 켜두기', '켜두면 타이머가 가장 정확해요')}
      <button class="btn ghost block" data-act="testalarm">${I.timer} 5초 타이머로 진동·알림 시험</button>
    </section>
    <section class="card set">
      <h2>기록 보관</h2>
      <p class="muted small">기록은 이 폰 안에만 저장돼요. 폰을 바꾸거나 브라우저 데이터를 지우면 사라지니, 가끔 백업 파일을 저장해 두세요.</p>
      <p class="small">운동한 날 ${days}일 · 몸무게 ${Object.keys(db.weights).length}개 · 루틴 ${db.routines.length}개<br>마지막 백업: ${st.lastBackup ? `${st.lastBackup} (${since === 0 ? '오늘' : since + '일 전'})` : '없음'}</p>
      ${canShare ? `<button class="btn primary block" data-act="share">백업 파일 보내기 (카톡·드라이브 등)</button>` : ''}
      <button class="btn ghost block" data-act="export">백업 파일 저장 (다운로드 폴더)</button>
      <button class="btn ghost block" data-act="import">백업 파일 불러오기</button>
      <button class="link danger-t" data-act="wipe">모든 기록 지우기</button>
    </section>
    <section class="card set">
      <h2>정보</h2>
      <p class="muted small">내 운동일지 v${APP_VERSION} · 개인용<br>기본 운동 ${BASE_EXERCISES.length}종의 그림은 인터넷 없이도 볼 수 있어요.<br>인공지능으로 만든 그림과 공개 삽화(Open Exercise Illustrations, CC0)를 사용했어요. 실제 기구와 자세는 다를 수 있어요.</p>
    </section>`;
}
function backupBlob() { return new Blob([JSON.stringify(db)], { type: 'application/json' }); }
const backupName = () => `운동일지_백업_${today().replaceAll('-', '')}.json`;
function markBackup() { db.settings.lastBackup = today(); save(); renderMain(); }

/* ---------- 운동 기록 / 루틴 편집 화면 ---------- */
function openWorkout(date, withPicker) {
  getW(date, true); save();
  const el = h(`<div class="page wpage"><header class="bar"><button class="icon" data-act="back" aria-label="뒤로">${I.back}</button><h2>${dateTitle(date)}</h2><button class="icon" data-act="wmenu" aria-label="메뉴">${I.more}</button></header>
    <div class="page-body"></div><footer class="foot"></footer></div>`);
  el._ctx = { kind: 'w', date };
  pushLayer(el, () => { cleanupW(date); if (!$$('.wpage').some(p => p !== el)) releaseWake(); renderMain(); });
  renderEditor(el);
  const w = getW(date); if (w.start && !w.end) requestWake();
  if (withPicker) openPicker(el);
}
function openRoutine(id, withPicker) {
  const r = getRoutine(id); if (!r) return;
  const el = h(`<div class="page rpage"><header class="bar"><button class="icon" data-act="back" aria-label="뒤로">${I.back}</button><h2 class="rtname">${esc(r.name)}</h2><button class="icon" data-act="rtmenu" aria-label="메뉴">${I.more}</button></header>
    <div class="page-body"></div><footer class="foot"></footer></div>`);
  el._ctx = { kind: 'r', id };
  pushLayer(el, () => renderMain());
  renderEditor(el);
  if (withPicker) openPicker(el);
}
function cardHtml(it, i, ctx) {
  const ex = getEx(it.ex), cols = COLS[ex.type], isW = ctx.kind === 'w';
  const prev = isW ? lastRecord(it.ex, ctx.date) : null;
  const pm = isW ? lastMemo(it.ex, ctx.date) : null;
  const rows = it.sets.map((s, si) => {
    const ps = prev ? (prev.item.sets[si] || prev.item.sets[prev.item.sets.length - 1]) : null;
    return `<div class="srow ${s.done ? 'done' : ''}"><span class="sn">${si + 1}</span>
      ${cols.map(([f]) => `<input class="cell" inputmode="${f === 'kg' || f === 'km' ? 'decimal' : 'numeric'}" enterkeyhint="next" autocomplete="off" data-i="${i}" data-s="${si}" data-f="${f}" value="${esc(s[f] ?? '')}" placeholder="${esc(ps && ps[f] != null ? ps[f] : '')}" aria-label="${si + 1}세트 ${f}">`).join('')}
      ${isW ? `<button class="chk" data-act="done" data-i="${i}" data-s="${si}" aria-label="${si + 1}세트 완료">${I.check}</button>` : ''}</div>`;
  }).join('');
  return `<section class="card ex" data-i="${i}">
    <div class="ex-head">
      <button class="ex-name" data-act="info" data-ex="${esc(ex.id)}">${thumb(ex)}<span><span class="no">${i + 1}</span> <span class="part">${esc(ex.part)}</span> | ${esc(ex.name)}</span></button>
      <button class="icon" data-act="exmenu" data-i="${i}" aria-label="종목 메뉴">${I.more}</button>
    </div>
    <div class="ex-sub"><span class="v" data-i="${i}"></span><span class="dotsep">|</span><button class="restbtn" data-act="setrest" data-i="${i}">${I.timer}${restLabel(it.rest)}</button></div>
    ${isW ? `<div class="memo">${pm ? `<div class="pm">${esc(shortDate(pm.date))}<span>${esc(pm.memo)}</span></div>` : ''}<textarea class="memo-in" data-i="${i}" rows="1" placeholder="메모 (예: 다음엔 20kg 가능)">${esc(it.memo)}</textarea></div>` : ''}
    ${prev ? `<div class="ex-tools"><button class="pill" data-act="loadlast" data-i="${i}">${I.redo}지난 기록 불러오기 <small>${md(prev.date)} · ${esc(prev.item.sets.map(s => setText(s, ex.type)).join(', '))}</small></button></div>` : ''}
    <div class="sets ${isW ? '' : 'nochk'}" style="--n:${cols.length}">
      <div class="srow head"><span>세트</span>${cols.map(c => `<span>${c[1]}</span>`).join('')}${isW ? '<span>완료</span>' : ''}</div>
      ${rows}
    </div>
    <div class="set-btns"><button data-act="delset" data-i="${i}">${I.minus}세트삭제</button><button class="add" data-act="addset" data-i="${i}">${I.plus}세트추가</button></div>
  </section>`;
}
function renderEditor(page) {
  const ctx = page._ctx, isW = ctx.kind === 'w', items = ctxItems(ctx);
  const body = $('.page-body', page);
  let top = '';
  if (isW) top = `<div class="card sum"><span>전체 볼륨 <small>· 완료한 세트만</small></span><b class="v-total"></b></div>`;
  else top = `<p class="muted small rt-help">루틴에 저장한 무게·횟수는 「오늘 운동에 넣기」를 누르면 그대로 들어가요.</p>`;
  body.innerHTML = top + (items.length
    ? items.map((it, i) => cardHtml(it, i, ctx)).join('')
    : `<div class="empty">${I.dumbbell}<p>아직 운동이 없어요.<br>아래 「운동 추가」를 눌러 종목을 골라주세요.</p></div>`)
    + `<button class="btn ghost block addex" data-act="pick">${I.plus} 운동 추가</button>`;
  updateVolumes(page);
  renderFoot(page);
  for (const t of $$('.memo-in', body)) autoGrow(t);
}
function updateVolumes(page) {
  const ctx = page._ctx, isW = ctx.kind === 'w', items = ctxItems(ctx);
  let tot = 0, dif = 0, anyW = false;
  items.forEach((it, i) => {
    const v = vol(it, !isW), prev = isW && it.sets.some(completed) ? lastRecord(it.ex, ctx.date) : null;
    const pv = prev ? vol(prev.item) : null;
    const el = $(`.v[data-i="${i}"]`, page);
    const unit = v.t === 'w' ? 'kg' : v.t === 'r' ? '회' : '';
    if (el) el.innerHTML = `${v.t === 'w' ? '종목 볼륨' : '합계'} ${volText(v)}${pv && unit ? diffHtml(Math.round((v.a - pv.a) * 100) / 100, unit) : ''}`;
    if (v.t === 'w') { anyW = true; tot += v.a; if (pv) dif += v.a - pv.a; }
  });
  const t = $('.v-total', page);
  if (t) { t.innerHTML = `${fmtNum(tot)}kg${diffHtml(Math.round(dif * 100) / 100, 'kg')}`; t.parentElement.hidden = !anyW; }
}
function renderFoot(page) {
  const ctx = page._ctx, foot = $('.foot', page);
  if (ctx.kind === 'r') {
    foot.innerHTML = `<button class="btn ghost" data-act="pick">운동 추가</button><button class="btn primary grow" data-act="rapply">오늘 운동에 넣기</button>`;
    return;
  }
  const w = getW(ctx.date, true);
  if (!w.start) foot.innerHTML = `<button class="btn ghost" data-act="pick">운동 추가</button><button class="btn primary grow" data-act="wstart">운동 시작</button>`;
  else if (!w.end) foot.innerHTML = `<div class="tboxes"><button class="tbox" data-act="topen"><b data-rest>00:00</b><small>휴식 타이머</small></button><span class="tbox"><b data-elapsed="${ctx.date}">00:00</b><small>운동 시간</small></span></div><button class="btn primary grow" data-act="wfinish">운동 완료</button>`;
  else foot.innerHTML = `<button class="btn ghost" data-act="pick">운동 추가</button><button class="btn grow soft" data-act="wresume">운동 시간 ${hms((w.end - w.start) / 1000)} · 이어하기</button>`;
  tick();
}
function autoGrow(t) { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 160) + 'px'; }
function nextInfo(page, items, i, s) {
  const find = (ii, ss) => {
    const it = items[ii]; if (!it) return null;
    for (let k = ss; k < it.sets.length; k++) if (!it.sets[k].done) return [ii, k];
    return null;
  };
  let pos = find(i, s + 1);
  for (let ii = i + 1; !pos && ii < items.length; ii++) pos = find(ii, 0);
  for (let ii = 0; !pos && ii < i; ii++) pos = find(ii, 0);
  if (!pos) return null;
  const [ni, ns] = pos, ex = getEx(items[ni].ex);
  const vals = $$(`.cell[data-i="${ni}"][data-s="${ns}"]`, page).map(inp => [inp.dataset.f, inp.value || inp.placeholder]);
  const o = Object.fromEntries(vals);
  return { title: `${ex.part} | ${ex.name}`, detail: `${ns + 1}세트 · ` + (ex.type === 'w' ? `${o.kg || '-'}kg × ${o.reps || '-'}회` : ex.type === 'r' ? `${o.reps || '-'}회` : ex.type === 't' ? `${o.sec || '-'}초` : `${o.min || '-'}분`) };
}

/* ---------- 종목 고르기 ---------- */
function openPicker(page) {
  const ctx = page._ctx, isW = ctx.kind === 'w';
  const st = { tab: 'ex', q: '', part: '전체', sort: 'basic', sel: [] };
  const counts = {};
  for (const w of Object.values(db.workouts)) for (const it of w.items) if (it.sets.some(s => s.done)) counts[it.ex] = (counts[it.ex] || 0) + 1;
  const chips = ['전체', '★ 즐겨찾기', ...PARTS, '내 종목'];
  const el = h(`<div class="page picker">
    <header class="bar"><button class="icon" data-k="close" aria-label="닫기">${I.back}</button><h2>운동 추가</h2><span class="icon"></span></header>
    ${isW ? `<div class="tabs2">${[['ex', '종목 선택'], ['rt', '내 루틴'], ['past', '지난 운동']].map(([k, l]) => `<button data-k="tab" data-t="${k}" class="${k === 'ex' ? 'on' : ''}">${l}</button>`).join('')}</div>` : ''}
    <div class="pk-top">
      <div class="search">${I.search}<input type="search" class="pkq" placeholder="운동 이름 검색 (예: 벤치, 스쿼트)" enterkeyhint="search" autocomplete="off"></div>
      <div class="chips">${chips.map(c => `<button data-k="part" data-p="${c}" class="${c === '전체' ? 'on' : ''}">${c}</button>`).join('')}</div>
      <div class="pk-sort"><span class="muted small pk-count"></span><button data-k="sort" class="small">기본순</button></div>
    </div>
    <div class="pk-body"></div>
    <footer class="foot pk-foot"></footer></div>`);
  const body = $('.pk-body', el), foot = $('.pk-foot', el), top = $('.pk-top', el);
  function list() {
    let arr = exList();
    if (st.part === '★ 즐겨찾기') arr = arr.filter(e => db.favs.includes(e.id));
    else if (st.part === '내 종목') arr = arr.filter(e => e.custom);
    else if (st.part !== '전체') arr = arr.filter(e => e.part === st.part);
    const q = st.q.replace(/\s/g, '').toLowerCase();
    if (q) arr = arr.filter(e => (e.name + (e.en || '')).replace(/\s/g, '').toLowerCase().includes(q));
    arr = arr.slice().sort((a, b) => Number(b.img === 1) - Number(a.img === 1)); // 기존 21종목 우선
    if (st.sort === 'count') arr = arr.slice().sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0));
    $('.pk-count', el).textContent = `${arr.length}개`;
    body.innerHTML = arr.length ? arr.map(e => {
      const si = st.sel.indexOf(e.id), fav = db.favs.includes(e.id);
      return `<div class="exrow ${si >= 0 ? 'sel' : ''}" data-k="toggle" data-id="${esc(e.id)}">
        <span class="cbox">${si >= 0 ? si + 1 : ''}</span>${thumb(e)}
        <span class="nm">${esc(e.name)}<small>${esc(e.part)} · ${esc(e.tool)}${counts[e.id] ? ` · ${counts[e.id]}회 기록` : ''}</small></span>
        <button class="icon star ${fav ? 'on' : ''}" data-k="fav" data-id="${esc(e.id)}" aria-label="즐겨찾기">${I.star}</button>
        <button class="icon" data-k="info" data-id="${esc(e.id)}" aria-label="종목 정보">${I.info}</button></div>`;
    }).join('') : `<div class="empty small"><p>찾는 종목이 없어요.<br>아래 <b>+</b> 버튼으로 직접 만들 수 있어요.</p></div>`;
    foot.innerHTML = `<button class="btn ghost sq" data-k="newex" aria-label="새 종목 만들기">${I.plus}</button><button class="btn primary grow" data-k="add" ${st.sel.length ? '' : 'disabled'}>${st.sel.length ? st.sel.length + '개 추가' : '운동을 선택해 주세요'}</button>`;
  }
  function others() {
    let html = '';
    if (st.tab === 'rt') {
      html = db.routines.length ? db.routines.map(r => `<button class="rtrow" data-k="useRt" data-id="${r.id}"><b>${esc(r.name)}</b><small>${esc(r.items.map(it => getEx(it.ex).name).join(', ') || '비어 있음')}</small></button>`).join('')
        : `<div class="empty small"><p>저장된 루틴이 없어요.<br>「내 루틴」 탭에서 만들거나, 운동 기록 화면 ⋮ → 「루틴으로 저장」을 눌러주세요.</p></div>`;
    } else {
      const ds = Object.keys(db.workouts).filter(d => d !== ctx.date && db.workouts[d].items.length).sort().reverse().slice(0, 120);
      html = ds.length ? ds.map(d => `<button class="rtrow" data-k="usePast" data-d="${d}"><b>${shortDate(d)}</b><small>${esc(db.workouts[d].items.map(it => getEx(it.ex).name).join(', '))}</small></button>`).join('')
        : `<div class="empty small"><p>지난 운동 기록이 없어요.</p></div>`;
    }
    body.innerHTML = `<p class="muted small pk-help">누르면 무게·횟수까지 그대로 불러와요.</p>` + html;
    foot.innerHTML = '';
  }
  function render() {
    top.hidden = st.tab !== 'ex'; foot.hidden = st.tab !== 'ex';
    $$('.tabs2 button', el).forEach(b => b.classList.toggle('on', b.dataset.t === st.tab));
    if (st.tab === 'ex') list(); else others();
    body.scrollTop = 0;
  }
  function addItems(newItems) {
    const items = ctxItems(ctx); items.push(...newItems);
    if (isW) getW(ctx.date).rest = false;
    save(); renderEditor(page); closeTop(() => toast(`${newItems.length}개 종목을 추가했어요`));
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'close') back();
    else if (k === 'tab') { st.tab = b.dataset.t; render(); }
    else if (k === 'part') { st.part = b.dataset.p; $$('.chips button', el).forEach(c => c.classList.toggle('on', c === b)); list(); body.scrollTop = 0; }
    else if (k === 'sort') { st.sort = st.sort === 'basic' ? 'count' : 'basic'; b.textContent = st.sort === 'basic' ? '기본순' : '많이 한 순'; list(); }
    else if (k === 'toggle') { const id = b.dataset.id, i = st.sel.indexOf(id); if (i >= 0) st.sel.splice(i, 1); else st.sel.push(id); list(); }
    else if (k === 'fav') { const id = b.dataset.id, i = db.favs.indexOf(id); if (i >= 0) db.favs.splice(i, 1); else db.favs.push(id); save(); list(); }
    else if (k === 'info') openInfo(b.dataset.id, () => { st.sel = st.sel.filter(id => exList().some(x => x.id === id)); list(); });
    else if (k === 'add') addItems(st.sel.map(id => makeItem(id, ctx)));
    else if (k === 'newex') openNewEx(st.part, ex => { st.sel.push(ex.id); st.part = '내 종목'; $$('.chips button', el).forEach(c => c.classList.toggle('on', c.dataset.p === '내 종목')); list(); });
    else if (k === 'useRt') { const r = getRoutine(b.dataset.id); if (r && r.items.length) addItems(r.items.map(cloneItem)); else toast('비어 있는 루틴이에요'); }
    else if (k === 'usePast') addItems(db.workouts[b.dataset.d].items.map(cloneItem));
  });
  $('.pkq', el).addEventListener('input', e => { st.q = e.target.value; list(); });
  pushLayer(el);
  render();
}
function openNewEx(part, done) {
  const p = PARTS.includes(part) ? part : '가슴';
  formSheet('새 종목 만들기',
    `<label class="fld">종목 이름<input name="n" autocomplete="off" placeholder="예: 벤치프레스 머신" maxlength="40"></label>
     <label class="fld">부위<select name="p">${PARTS.map(x => `<option ${x === p ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
     <label class="fld">도구<select name="t">${TOOLS.map(x => `<option>${x}</option>`).join('')}</select></label>
     <label class="fld">기록 방식<select name="y">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}" ${p === '유산소' && k === 'c' ? 'selected' : ''}>${v}</option>`).join('')}</select></label>`,
    el => {
      const name = el.n.value.trim();
      if (!name) { toast('종목 이름을 적어주세요'); return false; }
      const ex = { id: 'c' + uid(), name, part: el.p.value, tool: el.t.value, type: el.y.value, img: 0, custom: true };
      db.customEx.push(ex); save(); toast('새 종목을 만들었어요'); done(ex);
    }, '만들기');
}
function openInfo(exId, onChange) {
  const ex = getEx(exId);
  const hist = [];
  for (const d of Object.keys(db.workouts).sort().reverse()) {
    const it = completedItem(db.workouts[d], exId);
    if (it) hist.push([d, it]);
    if (hist.length >= 6) break;
  }
  let best = 0;
  if (ex.type === 'w') for (const w of Object.values(db.workouts)) for (const it of w.items) if (it.ex === exId) for (const s of it.sets) if (completed(s)) best = Math.max(best, num(s.kg));
  const el = h(`<div class="sheet-wrap"><div class="sheet info">
    <div class="ph" ${ex.img ? '' : 'hidden'}>${ex.img ? `<img src="${artURL(ex, true)}" alt="${esc(ex.name)} 동작">` : ''}</div>
    <h3>${esc(ex.name)}</h3>
    <p class="muted small">${esc(ex.part)} · ${esc(ex.tool)}${ex.en ? ' · ' + esc(ex.en) : ''}</p>
    ${best ? `<p class="best">내 최고 무게 <b>${fmtNum(best)}kg</b></p>` : ''}
    ${hist.length ? `<h4>최근 기록</h4><ul class="hist">${hist.map(([d, it]) => `<li><span>${shortDate(d)}</span><span>${esc(it.sets.filter(setHasValue).map(s => setText(s, ex.type)).join(', '))}</span></li>`).join('')}</ul>` : '<p class="muted small">아직 이 종목 기록이 없어요.</p>'}
    ${ex.custom ? '<button class="sheet-item danger" data-k="delex">내 종목 삭제</button>' : ''}
    <button class="sheet-item cancel" data-k="close">닫기</button></div></div>`);
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (e.target === el || (b && b.dataset.k === 'close')) back();
    else if (b && b.dataset.k === 'delex') {
      if (!confirm(`「${ex.name}」 종목을 삭제할까요?\n지난 기록에서는 「삭제된 종목」으로 보여요.`)) return;
      db.customEx = db.customEx.filter(x => x.id !== exId); db.favs = db.favs.filter(x => x !== exId); save();
      closeTop(() => { onChange && onChange(); toast('삭제했어요'); });
    }
  });
  pushLayer(el);
}

/* ---------- 휴식 타이머 ---------- */
let timer = (() => { try { const t = JSON.parse(localStorage.getItem(TIMER_KEY)); return t && t.end > Date.now() - 5000 ? t : null; } catch (e) { return null; } })();
let alarmTO = null;
function saveTimer() { if (timer) localStorage.setItem(TIMER_KEY, JSON.stringify(timer)); else localStorage.removeItem(TIMER_KEY); }
const remain = () => timer ? Math.max(0, (timer.end - Date.now()) / 1000) : 0;
function schedule() { clearTimeout(alarmTO); if (timer) alarmTO = setTimeout(tick, Math.max(0, timer.end - Date.now()) + 30); }
function startRest(sec, next) {
  timer = { end: Date.now() + sec * 1000, total: sec, next, fired: false, cheer: pick(CHEERS) };
  saveTimer(); schedule(); openTimerModal();
}
function openTimerModal() {
  if (!timer) return;
  const ex = $('#timerModal');
  if (ex) { fillTimerModal(ex); return; }
  const el = h(`<div class="modal-wrap" id="timerModal"><div class="modal timer">
    <h3>휴식 타이머</h3><p class="cheer"></p>
    <div class="big" data-rest>00:00</div>
    <div class="tbar"><i></i></div>
    <div class="total"></div>
    <div class="next"></div>
    <div class="adj"><button data-k="-10">-10초</button><button data-k="10">+10초</button></div>
    <div class="mfoot"><button class="danger-t" data-k="skip">건너뛰기</button><button data-k="close">닫기</button></div></div></div>`);
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (e.target === el || (b && b.dataset.k === 'close')) return back();
    if (!b || !timer) return;
    if (b.dataset.k === 'skip') { timer = null; saveTimer(); clearTimeout(alarmTO); back(); tick(); return; }
    const d = +b.dataset.k;
    timer.end = Math.max(Date.now(), timer.end + d * 1000); timer.total = Math.max(0, timer.total + d);
    saveTimer(); schedule(); fillTimerModal(el); tick();
  });
  fillTimerModal(el);
  pushLayer(el);
  tick();
}
function fillTimerModal(el) {
  if (!timer) return;
  $('.cheer', el).textContent = timer.cheer;
  $('.total', el).textContent = '설정 ' + mmss(timer.total);
  $('.next', el).innerHTML = timer.next ? `<small>다음 세트</small><b>${esc(timer.next.title)}</b><span>${esc(timer.next.detail)}</span>` : '<small>다음 세트</small><b>남은 세트가 없어요</b>';
}
let audioCtx = null;
function unlockAudio() {
  try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === 'suspended') audioCtx.resume(); } catch (e) { /* 소리 미지원 */ }
}
function beep() {
  if (!db.settings.sound || !audioCtx) return;
  try {
    const t0 = audioCtx.currentTime;
    [0, 0.3, 0.6, 1.1].forEach((dt, k) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine'; o.frequency.value = k === 3 ? 1320 : 880; o.connect(g); g.connect(audioCtx.destination);
      g.gain.setValueAtTime(0.0001, t0 + dt); g.gain.exponentialRampToValueAtTime(0.5, t0 + dt + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + (k === 3 ? 0.5 : 0.22));
      o.start(t0 + dt); o.stop(t0 + dt + 0.55);
    });
  } catch (e) { /* 무시 */ }
}
function notify(body) {
  if (!db.settings.notify || !('Notification' in window) || Notification.permission !== 'granted' || !navigator.serviceWorker) return;
  navigator.serviceWorker.ready.then(r => r.showNotification('휴식 끝! 다음 세트 시작', {
    body, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', vibrate: [400, 150, 400, 150, 700], tag: 'rest', renotify: true, requireInteraction: false,
  })).catch(() => {});
}
function fireAlarm() {
  const next = timer.next; timer = null; saveTimer();
  if (db.settings.vibrate && navigator.vibrate) navigator.vibrate([400, 150, 400, 150, 700]);
  beep();
  if (document.hidden) notify(next ? `${next.title} · ${next.detail}` : '다음 세트를 시작하세요');
  toast('휴식 끝! ' + (next ? next.title : '다음 세트 시작'));
  const top = layers[layers.length - 1];
  if (top && top.el.id === 'timerModal') back();
}
function tick() {
  const r = remain();
  for (const e of $$('[data-rest]')) e.textContent = mmss(Math.ceil(r));
  const bar = $('#timerModal .tbar i'); if (bar && timer) bar.style.width = (timer.total ? 100 * r / timer.total : 0) + '%';
  for (const e of $$('[data-elapsed]')) { const w = db.workouts[e.dataset.elapsed]; if (w && w.start) e.textContent = hms(((w.end || Date.now()) - w.start) / 1000); }
  if (timer && !timer.fired && r <= 0) fireAlarm();
}
setInterval(tick, 250);

let wakeLock = null;
async function requestWake() {
  if (!db.settings.awake || !('wakeLock' in navigator) || document.hidden) return;
  try { if (!wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); } } catch (e) { /* 미지원 */ }
}
function releaseWake() { if (wakeLock) wakeLock.release().catch(() => {}); wakeLock = null; }
const workoutRunning = () => $$('.wpage').some(p => { const w = db.workouts[p._ctx.date]; return w && w.start && !w.end; });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { tick(); if (workoutRunning()) requestWake(); } });

async function askNotifyOnce() {
  if (db.settings.askedNotif || !('Notification' in window)) return;
  db.settings.askedNotif = true; save();
  if (Notification.permission === 'default') {
    try { const p = await Notification.requestPermission(); if (p === 'granted') { db.settings.notify = true; save(); } } catch (e) { /* 무시 */ }
  } else if (Notification.permission === 'granted') { db.settings.notify = true; save(); }
}

/* ---------- 버튼 동작 ---------- */
const pageOf = t => t.closest('.page');
const itemOf = t => { const p = pageOf(t); return ctxItems(p._ctx)[+t.dataset.i]; };
const ACT = {
  tab: t => { S.tab = t.dataset.tab; renderMain(); window.scrollTo(0, 0); },
  prevm: () => { S.m--; if (S.m < 0) { S.m = 11; S.y--; } renderMain(); },
  nextm: () => { S.m++; if (S.m > 11) { S.m = 0; S.y++; } renderMain(); },
  todaym: () => { const d = new Date(); S.y = d.getFullYear(); S.m = d.getMonth(); S.sel = today(); renderMain(); },
  pickday: t => { S.sel = t.dataset.d; const d = parseYmd(S.sel); if (d.getMonth() !== S.m) { S.y = d.getFullYear(); S.m = d.getMonth(); } renderMain(); },
  plan: () => openWorkout(S.sel, true),
  openw: () => openWorkout(S.sel, false),
  rest: () => { getW(S.sel, true).rest = true; save(); renderMain(); },
  unrest: () => { const w = getW(S.sel); if (w) { w.rest = false; cleanupW(S.sel); } save(); renderMain(); },
  wedit: t => openWeightEdit(t.dataset.d),
  wperiod: t => { WS.period = t.dataset.p; WS.off = 0; renderMain(); },
  wprev: () => { WS.off--; renderMain(); },
  wnext: () => { if (WS.off < 0) WS.off++; renderMain(); },
  newrt: () => formSheet('새 루틴 만들기', `<label class="fld">루틴 이름<input name="n" autocomplete="off" maxlength="30" placeholder="예: 가슴·삼두 데이"></label>`, el => {
    const name = el.n.value.trim(); if (!name) { toast('이름을 적어주세요'); return false; }
    const r = { id: 'r' + uid(), name, items: [] }; db.routines.push(r); save(); renderMain();
    afterPop.push(() => openRoutine(r.id, true));
  }, '만들기'),
  openrt: t => openRoutine(t.dataset.id, false),
  back: () => back(),
  pick: t => openPicker(pageOf(t)),
  wstart: t => {
    const p = pageOf(t), w = getW(p._ctx.date, true);
    if (!w.items.length) { toast('먼저 운동을 추가해 주세요'); return; }
    w.start = Date.now(); w.end = null; save(); unlockAudio(); askNotifyOnce(); requestWake(); renderFoot(p);
  },
  wfinish: t => {
    const p = pageOf(t), w = getW(p._ctx.date);
    w.end = Date.now(); save(); timer = null; saveTimer(); releaseWake(); renderEditor(p);
    toast(`수고하셨어요! 운동 시간 ${hms((w.end - w.start) / 1000)}`);
  },
  wresume: t => { const p = pageOf(t), w = getW(p._ctx.date); w.start = Date.now() - (w.end - w.start); w.end = null; save(); requestWake(); renderFoot(p); },
  topen: () => { if (timer) openTimerModal(); else startRest(db.settings.rest, null); },
  wmenu: t => {
    const p = pageOf(t), date = p._ctx.date, w = getW(date, true);
    actionSheet(dateTitle(date), [
      { label: '이 운동을 루틴으로 저장', fn: () => {
        if (!w.items.length) return toast('저장할 운동이 없어요');
        formSheet('루틴으로 저장', `<label class="fld">루틴 이름<input name="n" autocomplete="off" maxlength="30" value="${esc(w.items.map(it => getEx(it.ex).part).filter((x, i, a) => a.indexOf(x) === i).join('·'))} 루틴"></label>
          <p class="muted small">오늘 적은 무게·횟수가 함께 저장돼요.</p>`, el => {
          const name = el.n.value.trim(); if (!name) { toast('이름을 적어주세요'); return false; }
          db.routines.push({ id: 'r' + uid(), name, items: w.items.map(it => { const c = cloneItem(it); c.sets.forEach((s, si) => { for (const [f] of COLS[getEx(it.ex).type]) if (s[f] === '') { const inp = $(`.cell[data-i="${w.items.indexOf(it)}"][data-s="${si}"][data-f="${f}"]`, p); if (inp && inp.placeholder) s[f] = inp.placeholder; } }); return c; }) });
          save(); toast(`「${name}」 루틴을 저장했어요`);
        });
      } },
      { label: '완료 표시 모두 해제', fn: () => { w.items.forEach(it => it.sets.forEach(s => { s.done = false; })); save(); renderEditor(p); } },
      { label: '이 날 기록 전체 삭제', danger: true, fn: () => {
        if (!confirm(`${dateTitle(date)} 운동 기록을 모두 삭제할까요?`)) return;
        delete db.workouts[date]; save(); back();
      } },
    ]);
  },
  rtmenu: t => {
    const p = pageOf(t), r = getRoutine(p._ctx.id);
    actionSheet(r.name, [
      { label: '이름 바꾸기', fn: () => formSheet('루틴 이름 바꾸기', `<label class="fld">루틴 이름<input name="n" maxlength="30" autocomplete="off" value="${esc(r.name)}"></label>`, el => {
        const n = el.n.value.trim(); if (!n) return false; r.name = n; save(); $('.rtname', p).textContent = n;
      }) },
      { label: '루틴 삭제', danger: true, fn: () => { if (!confirm(`「${r.name}」 루틴을 삭제할까요?`)) return; db.routines = db.routines.filter(x => x !== r); save(); back(); } },
    ]);
  },
  rapply: t => {
    const p = pageOf(t), r = getRoutine(p._ctx.id);
    if (!r.items.length) return toast('루틴에 운동을 먼저 추가해 주세요');
    const d = today(), w = getW(d, true);
    w.items.push(...r.items.map(cloneItem)); w.rest = false; save();
    S.sel = d; S.tab = 'home';
    closeTop(() => { openWorkout(d, false); toast(`「${r.name}」을 오늘 운동에 넣었어요`); });
  },
  done: t => {
    const p = pageOf(t), ctx = p._ctx, items = ctxItems(ctx), i = +t.dataset.i, si = +t.dataset.s, it = items[i], s = it.sets[si];
    unlockAudio();
    if (s.done) { s.done = false; save(); renderEditor(p); return; }
    for (const inp of $$(`.cell[data-i="${i}"][data-s="${si}"]`, p)) if (inp.value === '' && inp.placeholder !== '') s[inp.dataset.f] = inp.placeholder;
    if (!setHasValue(s)) { toast('숫자를 먼저 입력해 주세요'); return; }
    s.done = true;
    const w = getW(ctx.date);
    if (!w.start || w.end) { if (w.end) w.start = Date.now() - (w.end - w.start); else w.start = Date.now(); w.end = null; requestWake(); askNotifyOnce(); }
    save(); renderEditor(p);
    const nx = nextInfo(p, items, i, si);
    if (!nx) { timer = null; saveTimer(); toast('모든 세트 완료! 「운동 완료」를 눌러주세요'); return; }
    if (db.settings.autoRest) startRest(it.rest || db.settings.rest, nx);
  },
  addset: t => { const p = pageOf(t), it = itemOf(t), ex = getEx(it.ex), last = it.sets[it.sets.length - 1]; const s = newSet(ex.type); if (last) for (const k in s) if (k !== 'done') s[k] = last[k] ?? ''; it.sets.push(s); save(); renderEditor(p); },
  delset: t => { const p = pageOf(t), it = itemOf(t); if (it.sets.length <= 1) return toast('세트는 1개 이상 있어야 해요. 종목을 지우려면 ⋮ 메뉴를 눌러주세요'); it.sets.pop(); save(); renderEditor(p); },
  setrest: t => openRestPicker(pageOf(t), itemOf(t)),
  loadlast: t => {
    const p = pageOf(t), it = itemOf(t), prev = lastRecord(it.ex, p._ctx.date);
    if (!prev) return;
    if (it.sets.some(s => s.done) && !confirm('이미 완료한 세트가 있어요. 지난 기록으로 바꿀까요?')) return;
    it.sets = copySets(prev.item, getEx(it.ex).type); save(); renderEditor(p); toast(`${md(prev.date)} 기록을 불러왔어요`);
  },
  exmenu: t => {
    const p = pageOf(t), items = ctxItems(p._ctx), i = +t.dataset.i, it = items[i], ex = getEx(it.ex);
    const opts = [
      { label: '휴식 시간 변경', fn: () => openRestPicker(p, it) },
      { label: '지난 기록 보기', fn: () => openInfo(ex.id) },
    ];
    if (i > 0) opts.push({ label: '위로 이동', fn: () => { items.splice(i - 1, 0, items.splice(i, 1)[0]); save(); renderEditor(p); } });
    if (i < items.length - 1) opts.push({ label: '아래로 이동', fn: () => { items.splice(i + 1, 0, items.splice(i, 1)[0]); save(); renderEditor(p); } });
    opts.push({ label: '종목 삭제', danger: true, fn: () => { if (it.sets.some(setHasValue) && !confirm(`「${ex.name}」을 삭제할까요?`)) return; items.splice(i, 1); save(); renderEditor(p); } });
    actionSheet(ex.name, opts);
  },
  info: t => openInfo(t.dataset.ex),
  install: async () => { if (!installEvt) return; installEvt.prompt(); try { await installEvt.userChoice; } catch (e) { /* 무시 */ } installEvt = null; renderMain(); },
  testalarm: async () => {
    unlockAudio();
    if (db.settings.notify && 'Notification' in window && Notification.permission === 'default') await Notification.requestPermission();
    startRest(5, { title: '시험용 타이머', detail: '5초 뒤 진동·소리가 울려요' });
  },
  share: async () => {
    const file = new File([backupBlob()], backupName(), { type: 'application/json' });
    try { await navigator.share({ files: [file], title: '운동일지 백업' }); markBackup(); } catch (e) { if (e.name !== 'AbortError') toast('공유하지 못했어요. 「백업 파일 저장」을 써주세요'); }
  },
  export: () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(backupBlob()); a.download = backupName();
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    markBackup(); toast('백업 파일을 저장했어요 (다운로드 폴더)');
  },
  import: () => $('#importFile').click(),
  wipe: () => {
    if (!confirm('모든 운동·몸무게·루틴 기록을 지울까요?\n되돌릴 수 없어요. 먼저 백업을 권해요.')) return;
    if (!confirm('정말 모두 지울까요?')) return;
    const keep = db.settings; db = blank(); db.settings = Object.assign(keep, { lastBackup: '' }); save(); renderMain(); toast('모두 지웠어요');
  },
};
function openRestPicker(page, it) {
  const el = h(`<div class="sheet-wrap"><div class="sheet"><h3>휴식 시간</h3><p class="muted small">${esc(getEx(it.ex).name)}</p>
    <div class="restgrid">${REST_OPTS.map(s => `<button data-s="${s}" class="${it.rest === s ? 'on' : ''}">${restLabel(s)}</button>`).join('')}</div>
    <label class="chkrow"><input type="checkbox" class="asdef"> 새 종목 기본값으로도 저장</label>
    <button class="sheet-item cancel" data-s="0">취소</button></div></div>`);
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-s]');
    if (e.target === el || (b && b.dataset.s === '0')) return back();
    if (!b) return;
    it.rest = +b.dataset.s; if ($('.asdef', el).checked) db.settings.rest = it.rest;
    save(); renderEditor(page); back();
  });
  pushLayer(el);
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const f = ACT[t.dataset.act]; if (f) { e.preventDefault(); f(t, e); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.classList.contains('cell')) {
    const p = pageOf(t), it = ctxItems(p._ctx)[+t.dataset.i];
    it.sets[+t.dataset.s][t.dataset.f] = t.value.trim().replace(',', '.');
    saveSoon(); updateVolumes(p);
  } else if (t.classList.contains('memo-in')) {
    const p = pageOf(t); ctxItems(p._ctx)[+t.dataset.i].memo = t.value; autoGrow(t); saveSoon();
  }
});
let saveTO = null;
function saveSoon() { clearTimeout(saveTO); saveTO = setTimeout(save, 300); }
window.addEventListener('pagehide', () => { clearTimeout(saveTO); save(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(saveTO); save(); } });
document.addEventListener('focusin', e => { if (e.target.classList.contains('cell')) setTimeout(() => e.target.select(), 0); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.classList.contains('cell')) return;
  e.preventDefault();
  const cells = $$('.cell', pageOf(e.target)), k = cells.indexOf(e.target);
  if (cells[k + 1]) cells[k + 1].focus(); else e.target.blur();
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.set) {
    const k = t.dataset.set;
    if (t.type === 'checkbox') {
      db.settings[k] = t.checked;
      if (k === 'notify' && t.checked) {
        if (!('Notification' in window)) { db.settings.notify = false; t.checked = false; toast('이 브라우저는 알림을 지원하지 않아요'); }
        else Notification.requestPermission().then(p => { if (p !== 'granted') { db.settings.notify = false; t.checked = false; save(); toast('알림이 차단돼 있어요. 폰 설정 → 앱 → 크롬 → 알림에서 허용해 주세요'); } });
      }
    } else db.settings[k] = +t.value;
    save();
  }
});
$('#importFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!d || typeof d.workouts !== 'object' || !d.version) throw new Error('형식');
    const n = Object.keys(d.workouts).length;
    if (!confirm(`백업 파일(운동 ${n}일 기록)로 지금 기록을 바꿀까요?`)) return;
    db = normalize(d); save(); renderMain(); toast('백업을 불러왔어요');
  } catch (err) { toast('백업 파일을 읽지 못했어요'); }
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
renderMain();
if (timer) schedule();
