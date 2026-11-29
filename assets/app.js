/* =========================================================
   Kompas Hidup — Logika aplikasi
   - Autentikasi lokal (email + kata sandi)
   - Router sederhana berbasis hash
   - Kuis pilihan hidup + tanggapan
   - Pemetaan nilai & riwayat
   ========================================================= */
(function () {
  'use strict';

  const { TRAITS, CATEGORIES, QUESTIONS, QUOTES } = window.KH;
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Utilitas ---------- */
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const randHex = (n = 16) => {
    const a = new Uint8Array(n);
    (window.crypto || window.msCrypto).getRandomValues(a);
    return Array.from(a, (b) => b.toString(16).padStart(2, '0')).join('');
  };
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const catById = (id) => CATEGORIES.find((c) => c.id === id);
  const qById = (id) => QUESTIONS.find((q) => q.id === id);
  const fmtDate = (iso) => new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

  async function hashPassword(password, salt) {
    const input = salt + '::' + password;
    if (window.crypto && window.crypto.subtle) {
      try {
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
        return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
      } catch (e) { /* jatuh ke fallback */ }
    }
    // Fallback sederhana bila SubtleCrypto tidak tersedia (mis. konteks non-aman).
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < input.length; i++) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = (h1 ^ (h1 >>> 16)) >>> 0; h2 = (h2 ^ (h2 >>> 16)) >>> 0;
    return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
  }
  const uid = () => 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  /* ---------- Penyimpanan lokal ---------- */
  const KEYS = { users: 'kh_users', session: 'kh_session', theme: 'kh_theme' };
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const getUsers = () => read(KEYS.users, []);
  const saveUsers = (u) => write(KEYS.users, u);
  const dataKey = (email) => 'kh_data_' + email.toLowerCase();
  const getUserData = (email) => read(dataKey(email), { history: [], settings: { shuffle: true }, first: null, last: null });
  const saveUserData = (email, d) => write(dataKey(email), d);

  let current = null; // pengguna yang sedang masuk

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------- Kirim data pendaftaran ke Google Sheet ---------- */
  async function sendToSheet(payload) {
    const cfg = window.KH_CONFIG || {};
    const url = (cfg.sheetWebhookUrl || '').trim();
    if (!url) return; // belum dikonfigurasi — lewati dengan aman
    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors', // hindari preflight CORS; kirim lalu lupakan
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ ...payload, secret: cfg.sheetSecret || '' }),
      });
    } catch (e) { /* jangan pernah mengganggu alur pendaftaran */ }
  }

  /* ---------- Penyimpanan pendaftar (publik, tanpa setup) ---------- */
  // Layanan menyisipkan halaman HTML setelah JSON, jadi ambil objek JSON
  // pertama yang kurungnya seimbang.
  function looseJson(text) {
    const start = String(text).search(/[{[]/);
    if (start < 0) return null;
    const open = text[start];
    const close = open === '{' ? '}' : ']';
    let depth = 0, inStr = false, esc = false;
    for (let i = start; i < text.length; i++) {
      const ch = text[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === '\\') esc = true;
        else if (ch === '"') inStr = false;
        continue;
      }
      if (ch === '"') { inStr = true; continue; }
      if (ch === open) depth++;
      else if (ch === close) {
        depth--;
        if (depth === 0) {
          try { return JSON.parse(text.slice(start, i + 1)); } catch (e) { return null; }
        }
      }
    }
    return null;
  }

  const publicStoreCfg = () => (window.KH_CONFIG && window.KH_CONFIG.publicStore) || {};

  async function publicStoreRead() {
    const ps = publicStoreCfg();
    if (!ps.apiBase || !ps.binId) return null;
    const res = await fetch(`${ps.apiBase}/${ps.binId}`, { cache: 'no-store' });
    return looseJson(await res.text());
  }

  async function publicStoreAppend(rec) {
    const ps = publicStoreCfg();
    if (!ps.enabled || !ps.apiBase || !ps.binId) return;
    try {
      const cur = await publicStoreRead();
      const data = (cur && typeof cur === 'object' && !Array.isArray(cur))
        ? cur : { app: 'kompas-hidup', records: [] };
      if (!Array.isArray(data.records)) data.records = [];
      data.records.push(rec);
      await fetch(`${ps.apiBase}/${ps.binId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    } catch (e) { /* jangan pernah mengganggu alur pendaftaran */ }
  }

  // Kirim ke Google Sheet (bila dikonfigurasi) + simpan ke penyimpanan publik.
  function recordRegistration(payload) {
    sendToSheet(payload);
    publicStoreAppend({ n: payload.name, e: payload.email, t: payload.at, s: payload.src || '' });
  }

  /* ---------- Unduh data pendaftar sebagai Excel (.csv) ---------- */
  const csvCell = (v) => {
    const s = String(v == null ? '' : v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };

  async function exportRegistrations() {
    if (!current) return;
    const ps = publicStoreCfg();
    if (!ps.enabled) { toast('Penyimpanan pendaftar belum diaktifkan.'); return; }
    toast('Menyiapkan data pendaftar…');
    let data = null;
    try { data = await publicStoreRead(); } catch (e) { /* offline */ }
    const records = (data && Array.isArray(data.records)) ? data.records : [];
    if (!records.length) { toast('Belum ada data pendaftar.'); return; }
    const rows = [['No', 'Nama', 'Email', 'Waktu terdaftar', 'Sumber']];
    records.forEach((r, i) => {
      rows.push([i + 1, r.n, r.e, r.t ? new Date(r.t).toLocaleString('id-ID') : '', r.s]);
    });
    const csv = rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pendaftar-kompas-hidup-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    toast(records.length + ' data pendaftar diunduh.');
  }

  /* ---------- Tema ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    const btn = $('#themeToggle');
    if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
    localStorage.setItem(KEYS.theme, t);
  }
  function toggleTheme() {
    const now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(now);
  }

  /* ---------- Navigasi (router) ---------- */
  const VIEWS = ['landing', 'auth', 'dash', 'quiz', 'result'];
  function show(view) {
    VIEWS.forEach((v) => {
      const el = $('#view-' + v);
      if (el) el.classList.toggle('active', v === view);
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function route() {
    const hash = location.hash.replace(/^#\/?/, '');
    const go = (v) => show(v);

    if (hash === 'masuk') return go('auth');
    if (hash === 'dasbor') {
      if (!current) { location.hash = '#/masuk'; return; }
      renderDash(); return go('dash');
    }
    if (hash === 'kuis') {
      if (!current) { location.hash = '#/masuk'; return; }
      if (!state.quiz) { location.hash = '#/dasbor'; return; }
      renderQuiz(); return go('quiz');
    }
    if (hash === 'hasil') {
      if (!current) { location.hash = '#/masuk'; return; }
      if (!state.results) { location.hash = '#/dasbor'; return; }
      renderResult(); return go('result');
    }
    return go('landing');
  }

  /* ---------- Topbar ---------- */
  function renderNav() {
    const box = $('#navAuth');
    if (current) {
      const initials = current.name.trim().split(/\s+/).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
      box.innerHTML = `
        <a class="nav-link hide-sm" href="#/dasbor">Dasbor</a>
        <a class="nav-link hide-sm" href="#/kuis" data-start-mix>Mulai Kuis</a>
        <div class="nav-user">
          <span class="avatar" aria-hidden="true">${escapeHtml(initials)}</span>
          <button class="btn btn-ghost btn-sm" id="logoutBtn">Keluar</button>
        </div>`;
      $('#logoutBtn').addEventListener('click', logout);
      $$('[data-start-mix]', box).forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); startQuiz('campuran'); }));
    } else {
      box.innerHTML = `
        <a class="nav-link hide-sm" href="#how">Cara Kerja</a>
        <a class="nav-link hide-sm" href="#kategori">Kategori</a>
        <button class="btn btn-primary btn-sm" id="navLogin" type="button">Masuk / Daftar</button>`;
      $('#navLogin').addEventListener('click', () => { location.hash = '#/masuk'; });
    }
  }

  function setUser(user) {
    current = user;
    renderNav();
  }

  function logout() {
    localStorage.removeItem(KEYS.session);
    setUser(null);
    state.quiz = null; state.results = null;
    toast('Kamu telah keluar.');
    location.hash = '#/';
  }

  /* ---------- Autentikasi ---------- */
  let authMode = 'login';

  function setAuthMode(mode) {
    authMode = mode;
    $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.mode === mode));
    $('#fieldName').style.display = mode === 'register' ? '' : 'none';
    $('#authName').required = mode === 'register';
    $('#authSubmitText').textContent = mode === 'register' ? 'Buat Akun' : 'Masuk';
    $('#authTitle').textContent = mode === 'register' ? 'Buat akun baru' : 'Selamat datang kembali';
    $('#authSub').textContent = mode === 'register'
      ? 'Gratis dan tanpa iklan. Buat akun untuk menyimpan progres refleksimu.'
      : 'Masuk untuk melanjutkan perjalanan refleksimu.';
    hideMsg();
  }

  function showMsg(text, type) {
    const m = $('#authMsg');
    m.textContent = text;
    m.className = 'form-msg show ' + (type || 'error');
  }
  function hideMsg() { const m = $('#authMsg'); m.className = 'form-msg'; }

  async function onAuthSubmit(e) {
    e.preventDefault();
    const name = $('#authName').value.trim();
    const email = $('#authEmail').value.trim().toLowerCase();
    const pass = $('#authPass').value;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showMsg('Alamat email tidak valid.');
    if (pass.length < 6) return showMsg('Kata sandi minimal 6 karakter.');

    const users = getUsers();

    if (authMode === 'register') {
      if (name.length < 2) return showMsg('Nama minimal 2 karakter.');
      if (users.some((u) => u.email === email)) return showMsg('Email ini sudah terdaftar. Silakan masuk.');
      const salt = randHex(8);
      const hash = await hashPassword(pass, salt);
      const user = { id: uid(), name, email, salt, hash, created: new Date().toISOString() };
      users.push(user); saveUsers(users);
      const data = getUserData(email);
      data.first = data.first || new Date().toISOString();
      data.last = new Date().toISOString();
      saveUserData(email, data);
      recordRegistration({ type: 'register', name: user.name, email: user.email, at: user.created, src: location.host });
      finishAuth(user, 'Akun berhasil dibuat. Selamat datang!');
    } else {
      const user = users.find((u) => u.email === email);
      if (!user) return showMsg('Email belum terdaftar. Coba daftar dulu.');
      const hash = await hashPassword(pass, user.salt);
      if (hash !== user.hash) return showMsg('Kata sandi salah. Coba lagi.');
      const data = getUserData(email);
      data.last = new Date().toISOString();
      saveUserData(email, data);
      if (window.KH_CONFIG && window.KH_CONFIG.sendOnLogin) {
        sendToSheet({ type: 'login', name: user.name, email: user.email, at: data.last, src: location.host });
      }
      finishAuth(user, 'Berhasil masuk. Selamat kembali!');
    }
  }

  function finishAuth(user, msg) {
    localStorage.setItem(KEYS.session, user.id);
    setUser(user);
    const d = getUserData(user.email);
    d.last = new Date().toISOString();
    saveUserData(user.email, d);
    $('#authForm').reset();
    toast(msg);
    location.hash = '#/dasbor';
  }

  /* ---------- Dasbor ---------- */
  function aggregate(history) {
    const totals = {}; let questions = 0;
    history.forEach((h) => {
      questions += h.answers.length;
      Object.entries(h.traitTotals || {}).forEach(([k, v]) => { totals[k] = (totals[k] || 0) + v; });
    });
    const days = new Set(history.map((h) => h.at.slice(0, 10))).size;
    const top = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
    return { totals, questions, sessions: history.length, days, topTrait: top ? top[0] : null };
  }

  function renderDash() {
    const data = getUserData(current.email);
    const agg = aggregate(data.history);

    $('#dashName').textContent = current.name.split(/\s+/)[0];
    $('#statSessions').textContent = agg.sessions;
    $('#statQuestions').textContent = agg.questions;
    $('#statDays').textContent = agg.days;
    $('#statTrait').textContent = agg.topTrait ? TRAITS[agg.topTrait].label : '—';

    const qi = new Date().getDate() % QUOTES.length;
    $('#quoteText').textContent = QUOTES[qi];

    // Kategori
    $('#catStartGrid').innerHTML = CATEGORIES.map((c) => `
      <button class="cat-card" data-cat="${c.id}">
        <span class="cat-emoji" aria-hidden="true">${c.icon}</span>
        <span class="cat-name">${c.label}</span>
        <span class="cat-blurb">${c.blurb}</span>
        <span class="cat-count">${QUESTIONS.filter((q) => q.cat === c.id).length} skenario</span>
      </button>`).join('');
    $$('#catStartGrid .cat-card').forEach((b) => b.addEventListener('click', () => startQuiz(b.dataset.cat)));

    // Riwayat
    const list = $('#historyList');
    if (!data.history.length) {
      list.innerHTML = '<p class="history-empty">Belum ada sesi. Mulai kuis pertamamu untuk melihat riwayat di sini.</p>';
    } else {
      list.innerHTML = data.history.slice(0, 12).map((h) => {
        const c = h.category === 'campuran' ? { icon: '🧩', label: 'Campuran' } : catById(h.category);
        const top = Object.entries(h.traitTotals || {}).sort((a, b) => b[1] - a[1])[0];
        return `
          <div class="history-item">
            <span class="history-icon" aria-hidden="true">${c ? c.icon : '🧭'}</span>
            <span class="history-meta">
              <span class="history-title">${c ? c.label : 'Sesi'} · ${top ? TRAITS[top[0]].label : '-'}</span>
              <span class="history-date">${fmtDate(h.at)} · ${h.answers.length} pertanyaan</span>
            </span>
          </div>`;
      }).join('');
    }
  }

  /* ---------- Kuis ---------- */
  const state = { quiz: null, results: null };

  function startQuiz(categoryId, count) {
    if (!current) { location.hash = '#/masuk'; return; }
    const catData = getUserData(current.email);
    const doShuffle = catData.settings?.shuffle !== false;

    let pool, label;
    if (categoryId === 'campuran') {
      pool = shuffle(QUESTIONS).slice(0, count || 8);
      label = 'Campuran';
    } else {
      const c = catById(categoryId);
      if (!c) return;
      pool = QUESTIONS.filter((q) => q.cat === categoryId);
      if (doShuffle) pool = shuffle(pool);
      label = c.label;
    }

    state.quiz = { categoryId, label, questions: pool, index: 0, answers: new Array(pool.length).fill(null) };
    state.results = null;
    if (location.hash === '#/kuis') renderQuiz(); else location.hash = '#/kuis';
  }

  function optionTraits(opt) {
    return Object.entries(opt.traits || {}).filter(([, v]) => v > 0);
  }

  function responseHTML(opt) {
    const chips = optionTraits(opt).map(([k, v]) => {
      const t = TRAITS[k];
      return `<span class="chip" style="border-color:${t.color}55"><span aria-hidden="true">${t.icon}</span>${t.label}<span class="plus">+${v}</span></span>`;
    }).join('');
    return `
      <div class="response show">
        <span class="response-badge">💬 Tanggapan</span>
        <p class="response-text">${escapeHtml(opt.response)}</p>
        ${chips ? `<div class="trait-chips">${chips}</div>` : ''}
      </div>`;
  }

  function renderQuiz() {
    const q = state.quiz;
    if (!q) { location.hash = '#/dasbor'; return; }
    const item = q.questions[q.index];
    const cat = catById(item.cat);
    const answered = q.answers[q.index];

    $('#quizCat').innerHTML = `<span aria-hidden="true">${q.categoryId === 'campuran' ? '🧩' : cat.icon}</span> ${q.label}`;
    $('#quizCount').textContent = `Soal ${q.index + 1} dari ${q.questions.length}`;
    $('#progressFill').style.width = ((q.index + (answered !== null ? 1 : 0)) / q.questions.length * 100) + '%';

    const options = item.options.map((opt, i) => {
      const sel = answered === i ? ' selected' : '';
      return `
        <button class="option pickable${sel}" data-i="${i}" type="button">
          <span class="option-letter">${LETTERS[i]}</span>
          <span class="option-text">${escapeHtml(opt.text)}</span>
        </button>`;
    }).join('');

    $('#quizCard').innerHTML = `
      <span class="q-tag">${cat.label}</span>
      <h2 class="q-title">${escapeHtml(item.title)}</h2>
      <p class="q-scenario">${escapeHtml(item.scenario)}</p>
      <div class="options" role="group" aria-label="Pilihan jawaban">${options}</div>
      <div id="responseSlot">${answered !== null ? responseHTML(item.options[answered]) + insightHTML(item.insight) : ''}</div>
      <div class="quiz-nav">
        <button class="btn btn-ghost" id="quizBack" type="button">${q.index === 0 ? 'Keluar' : '← Sebelumnya'}</button>
        <button class="btn btn-primary" id="quizNext" type="button" ${answered === null ? 'disabled' : ''}>
          ${q.index === q.questions.length - 1 ? 'Lihat Hasil →' : 'Lanjut →'}
        </button>
      </div>`;

    $$('#quizCard .option').forEach((btn) => btn.addEventListener('click', () => pickOption(+btn.dataset.i)));
    $('#quizBack').addEventListener('click', quizBack);
    $('#quizNext').addEventListener('click', quizNext);
  }

  function insightHTML(text) {
    return `<div class="response-insight" style="margin-top:14px"><strong>Catatan:</strong> ${escapeHtml(text)}</div>`;
  }

  function pickOption(i) {
    const q = state.quiz;
    q.answers[q.index] = i;
    const item = q.questions[q.index];
    $$('#quizCard .option').forEach((btn) => {
      btn.classList.toggle('selected', +btn.dataset.i === i);
    });
    $('#responseSlot').innerHTML = responseHTML(item.options[i]) + insightHTML(item.insight);
    $('#quizNext').disabled = false;
  }

  function quizBack() {
    const q = state.quiz;
    if (q.index === 0) { location.hash = '#/dasbor'; return; }
    q.index--; renderQuiz();
  }

  function quizNext() {
    const q = state.quiz;
    if (q.answers[q.index] === null) return;
    if (q.index === q.questions.length - 1) return finishQuiz();
    q.index++; renderQuiz();
  }

  function computeTraitTotals(answers) {
    const totals = {};
    answers.forEach((oi, idx) => {
      const opt = state.quiz.questions[idx].options[oi];
      Object.entries(opt.traits || {}).forEach(([k, v]) => { totals[k] = (totals[k] || 0) + v; });
    });
    return totals;
  }

  function finishQuiz() {
    const q = state.quiz;
    const traitTotals = computeTraitTotals(q.answers);
    const record = {
      id: 'h' + Date.now().toString(36),
      at: new Date().toISOString(),
      category: q.categoryId,
      label: q.label,
      answers: q.answers.map((oi, idx) => ({ qid: q.questions[idx].id, oi })),
      traitTotals,
    };
    const data = getUserData(current.email);
    data.history.unshift(record);
    data.history = data.history.slice(0, 60);
    data.last = record.at;
    saveUserData(current.email, data);
    state.results = record;
    if (location.hash === '#/hasil') renderResult(); else location.hash = '#/hasil';
  }

  /* ---------- Hasil ---------- */
  function renderResult() {
    const r = state.results;
    if (!r) { location.hash = '#/dasbor'; return; }

    const entries = Object.entries(r.traitTotals).sort((a, b) => b[1] - a[1]);
    const max = entries.length ? entries[0][1] : 1;
    const dom = entries.length ? TRAITS[entries[0][0]] : null;

    const bars = Object.keys(TRAITS).map((k) => {
      const val = r.traitTotals[k] || 0;
      const pct = max ? Math.round((val / max) * 100) : 0;
      const t = TRAITS[k];
      return `
        <div class="trait-row">
          <span class="trait-name"><span aria-hidden="true">${t.icon}</span>${t.label}</span>
          <span class="trait-bar"><span class="trait-fill" data-pct="${pct}" style="background:linear-gradient(90deg,${t.color},${t.color}99)"></span></span>
          <span class="trait-val">${val}</span>
        </div>`;
    }).join('');

    const review = r.answers.map((a, i) => {
      const item = qById(a.qid);
      if (!item) return '';
      const opt = item.options[a.oi];
      const cat = catById(item.cat);
      return `
        <details class="review-item">
          <summary><span aria-hidden="true">${cat.icon}</span> ${escapeHtml(item.title)}</summary>
          <div class="review-body">
            <p>${escapeHtml(item.scenario)}</p>
            <p style="margin-top:12px">Pilihanmu: <span class="picked">${escapeHtml(opt.text)}</span></p>
            <p style="margin-top:10px">${escapeHtml(opt.response)}</p>
          </div>
        </details>`;
    }).join('');

    const catLabel = r.category === 'campuran' ? 'Campuran' : (catById(r.category)?.label || 'Sesi');

    $('#resultBody').innerHTML = `
      <div class="result-head">
        <span class="kicker">Peta Refleksimu</span>
        <h1 class="grad">${dom ? dom.label : 'Hasil'} jadi warna dominanmu</h1>
        <p class="result-sub">Sesi <strong>${catLabel}</strong> · ${r.answers.length} pertanyaan · ${fmtDate(r.at)}</p>
      </div>

      ${dom ? `
      <div class="dominant">
        <span class="dominant-icon" aria-hidden="true">${dom.icon}</span>
        <div>
          <h2>${dom.label}</h2>
          <p>${escapeHtml(dom.desc)}</p>
        </div>
      </div>` : ''}

      <div class="card panel" style="margin-top:26px">
        <div class="panel-head"><h3>Enam dimensi nilaimu</h3></div>
        <div class="trait-list">${bars}</div>
      </div>

      <div class="card panel" style="margin-top:18px">
        <div class="panel-head"><h3>Tinjau jawabanmu</h3></div>
        <div class="review">${review}</div>
      </div>

      <div class="actions">
        <button class="btn btn-primary" id="resShare" type="button">🔗 Bagikan hasil</button>
        <button class="btn" id="resDownload" type="button">⬇️ Unduh (.txt)</button>
        <button class="btn" id="resPrint" type="button">🖨️ Cetak</button>
        <button class="btn btn-ghost" id="resAgain" type="button">🔄 Ulangi sesi</button>
        <a class="btn btn-ghost" href="#/dasbor">← Dasbor</a>
      </div>`;

    // animasi bar
    requestAnimationFrame(() => {
      $$('#resultBody .trait-fill').forEach((f) => { f.style.width = f.dataset.pct + '%'; });
    });

    $('#resShare').addEventListener('click', shareResult);
    $('#resDownload').addEventListener('click', () => downloadResult(r, dom));
    $('#resPrint').addEventListener('click', () => window.print());
    $('#resAgain').addEventListener('click', () => startQuiz(r.category));
  }

  function resultText(r, dom) {
    const lines = [];
    lines.push('KOMPAS HIDUP — Hasil Refleksi');
    lines.push('===============================');
    lines.push(`Sesi   : ${r.category === 'campuran' ? 'Campuran' : (catById(r.category)?.label || '-')}`);
    lines.push(`Tanggal: ${fmtDate(r.at)}`);
    if (dom) lines.push(`Dimensi dominan: ${dom.label} ${dom.icon}`);
    lines.push('');
    lines.push('Skor dimensi:');
    Object.entries(r.traitTotals).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => {
      lines.push(`  ${TRAITS[k].label.padEnd(14)} ${v}`);
    });
    lines.push('');
    lines.push('Jawaban:');
    r.answers.forEach((a, i) => {
      const item = qById(a.qid);
      const opt = item.options[a.oi];
      lines.push(`  ${i + 1}. ${item.title}`);
      lines.push(`     → ${opt.text}`);
    });
    lines.push('');
    lines.push('Dibuat dengan Kompas Hidup 🧭');
    return lines.join('\n');
  }

  async function shareResult() {
    const r = state.results;
    const dom = Object.entries(r.traitTotals).sort((a, b) => b[1] - a[1])[0];
    const text = resultText(r, dom ? TRAITS[dom[0]] : null);
    const shareData = {
      title: 'Hasil Refleksi — Kompas Hidup',
      text: `Dimensi dominanku: ${dom ? TRAITS[dom[0]].label : '-'} ${dom ? TRAITS[dom[0]].icon : ''}\n\nAku baru menyelesaikan kuis pilihan hidup di Kompas Hidup.`,
      url: location.origin + location.pathname,
    };
    if (navigator.share) {
      try { await navigator.share(shareData); return; } catch (e) { /* dibatalkan → fallback salin */ }
    }
    try {
      await navigator.clipboard.writeText(text);
      toast('Ringkasan hasil disalin ke papan klip.');
    } catch (e) {
      toast('Tidak bisa menyalin otomatis. Gunakan tombol Unduh.');
    }
  }

  function downloadResult(r, dom) {
    const blob = new Blob([resultText(r, dom)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kompas-hidup-${r.at.slice(0, 10)}.txt`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    toast('Hasil diunduh.');
  }

  /* ---------- Inisialisasi ---------- */
  function bindStatic() {
    $('#authForm').addEventListener('submit', onAuthSubmit);
    $$('.tab').forEach((t) => t.addEventListener('click', () => setAuthMode(t.dataset.mode)));
    $('#themeToggle').addEventListener('click', toggleTheme);
    $('#startMix').addEventListener('click', () => startQuiz('campuran'));
    $('#exportRegs').addEventListener('click', exportRegistrations);
    $('#resetData').addEventListener('click', () => {
      if (!current) return;
      if (!confirm('Hapus semua riwayat refleksimu? Tindakan ini tidak bisa dibatalkan.')) return;
      const d = getUserData(current.email);
      d.history = [];
      saveUserData(current.email, d);
      renderDash();
      toast('Riwayat telah dihapus.');
    });
    // CTA landing
    $$('[data-cta]').forEach((el) => el.addEventListener('click', (e) => {
      e.preventDefault();
      location.hash = current ? '#/kuis' : '#/masuk';
      if (current) startQuiz('campuran');
    }));
    window.addEventListener('hashchange', route);
  }

  function init() {
    // tema
    const savedTheme = localStorage.getItem(KEYS.theme);
    applyTheme(savedTheme || 'dark');

    // pulihkan sesi
    const sid = localStorage.getItem(KEYS.session);
    const user = getUsers().find((u) => u.id === sid) || null;
    setUser(user);

    bindStatic();
    // kategori di landing
    $('#catGrid').innerHTML = CATEGORIES.map((c) => `
      <div class="cat-card">
        <span class="cat-emoji" aria-hidden="true">${c.icon}</span>
        <span class="cat-name">${c.label}</span>
        <span class="cat-blurb">${c.blurb}</span>
      </div>`).join('');

    route();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
