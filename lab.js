/* lab.js — shared code for every page:
   saving progress on this device, the step bar, Back/Next buttons,
   quiz questions, and drawing helpers (test tubes, bottles, swatches). */
const Lab = (() => {
  const KEY = 'macromolecule-lab-v1';   // the name progress is saved under in this browser
  const STEPS = [
    { id: 'safety',     file: 'index.html',      label: 'Safety' },
    { id: 'background', file: 'background.html', label: 'Background' },
    { id: 'predict',    file: 'predict.html',    label: 'Predict' },
    { id: 'partA',      file: 'part-a.html',     label: 'Part A' },
    { id: 'partB',      file: 'part-b.html',     label: 'Part B' },
    { id: 'analysis',   file: 'analysis.html',   label: 'Analysis' },
    { id: 'report',     file: 'report.html',     label: 'Report' }
  ];
  let state = null;
  let current = null;

  /* ---------- Saving ---------- */
  function blank() {
    return {
      done: {}, predictions: {}, partA: {}, answers: {}, cer: '',
      partB: { A: { runs: {}, claims: {} }, B: { runs: {}, claims: {} }, C: { runs: {}, claims: {} } }
    };
  }
  function load() {
    if (state) return state;
    state = blank();
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        Object.assign(state, saved);
        MYSTERY_ORDER.forEach(k => {
          state.partB[k] = Object.assign({ runs: {}, claims: {} }, state.partB[k] || {});
        });
      }
    } catch (e) { /* storage blocked: keep working without saving */ }
    return state;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function reset() {
    state = blank();
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  }

  /* ---------- Steps ---------- */
  const indexOf = id => STEPS.findIndex(s => s.id === id);
  function isUnlocked(id) {
    const s = load();
    return STEPS.slice(0, indexOf(id)).every(st => s.done[st.id]);
  }
  function firstIncomplete() {
    const s = load();
    return STEPS.find(st => st.id !== 'report' && !s.done[st.id]) || STEPS[STEPS.length - 1];
  }
  function hasProgress() {
    const s = load();
    return Object.keys(s.done).length > 0 || Object.keys(s.predictions).length > 0;
  }

  function renderHeader() {
    const el = document.getElementById('lab-header');
    if (!el) return;
    const s = load();
    const doneCount = STEPS.filter(st => s.done[st.id]).length;
    const pct = Math.round((doneCount / (STEPS.length - 1)) * 100);
    el.innerHTML = `
      <div class="wrap hdr-inner">
        <a class="brand" href="index.html">Macromolecule Lab</a>
        <nav aria-label="Lab steps">
          <ol class="steps">
            ${STEPS.map((st, i) => {
              const isCur = st.id === current;
              const cls = [isCur ? 'current' : '', s.done[st.id] ? 'done' : '', isUnlocked(st.id) ? '' : 'locked'].join(' ');
              const inner = `<span class="num">${s.done[st.id] ? '✓' : i + 1}</span><span class="lbl">${st.label}</span>`;
              if (isCur) return `<li class="${cls}"><span aria-current="step">${inner}</span></li>`;
              if (isUnlocked(st.id)) return `<li class="${cls}"><a href="${st.file}">${inner}</a></li>`;
              return `<li class="${cls}"><span title="Finish earlier steps first">${inner}</span></li>`;
            }).join('')}
          </ol>
        </nav>
      </div>
      <div class="progress" role="progressbar" aria-label="Lab progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(pct, 100)}"><span style="width:${Math.min(pct, 100)}%"></span></div>`;
  }

  function renderFooter() {
    const el = document.getElementById('lab-footer');
    if (!el) return;
    const i = indexOf(current);
    const prev = STEPS[i - 1], next = STEPS[i + 1];
    el.innerHTML = `
      ${prev ? `<a class="btn ghost" href="${prev.file}">← ${prev.label}</a>` : '<span></span>'}
      <span class="nav-hint" id="nav-hint" aria-live="polite"></span>
      ${next ? `<a class="btn primary" id="next-btn" href="${next.file}">Next: ${next.label} →</a>` : ''}`;
    el.addEventListener('click', e => {
      const b = e.target.closest('#next-btn');
      if (b && b.getAttribute('aria-disabled') === 'true') {
        e.preventDefault();
        document.getElementById('nav-hint').textContent = 'Finish this step to unlock the next one.';
      }
    });
    updateNext();
  }
  function updateNext() {
    const b = document.getElementById('next-btn');
    if (!b) return;
    const ok = !!load().done[current];
    b.setAttribute('aria-disabled', String(!ok));
    b.classList.toggle('disabled', !ok);
    if (ok) { const h = document.getElementById('nav-hint'); if (h) h.textContent = ''; }
  }

  /* Mark a step finished, then refresh the step bar and Next button. */
  function complete(id) {
    const s = load();
    if (!s.done[id]) { s.done[id] = true; save(); }
    renderHeader();
    updateNext();
  }

  /* Every page calls Lab.start('stepId', function(state){ ...page code... }) */
  function start(id, init) {
    current = id;
    load();
    renderHeader();
    renderFooter();
    if (!isUnlocked(id)) {
      const f = firstIncomplete();
      document.getElementById('main').innerHTML = `
        <section class="panel locked-panel">
          <p class="eyebrow">Not unlocked yet</p>
          <h1>Finish the earlier steps first</h1>
          <p>This part of the lab opens after you complete <strong>${f.label}</strong>.</p>
          <a class="btn primary" href="${f.file}">Go to ${f.label}</a>
        </section>`;
      return;
    }
    init(load());
  }

  /* ---------- Small helpers ---------- */
  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function fbBox(type, title, body, extra) {
    return `<div class="fb fb-${type}"><p class="fb-title">${title}</p>${body ? `<div class="fb-body">${body}</div>` : ''}${extra || ''}</div>`;
  }
  function swatch(key) {
    const look = tubeLook(key);
    const bg = look.layer ? `linear-gradient(${look.layer} 45%, ${look.fill} 45%)` : look.fill;
    return `<span class="sw" style="background:${bg}" aria-hidden="true"></span>`;
  }

  /* A test tube drawing. look = {fill, layer?}. from = previous fill, so the color can fade in. */
  let tubeCount = 0;
  function tubeSVG(look, label, opts) {
    opts = opts || {};
    const id = 'tc' + (++tubeCount);
    const top = 72;
    const start = opts.from && opts.from !== look.fill ? opts.from : look.fill;
    return `<svg class="tube-svg${opts.small ? ' small' : ''}" viewBox="0 0 60 190" role="img" aria-label="${esc(label)}">
      <defs><clipPath id="${id}"><path d="M15 10 V152 a15 15 0 0 0 30 0 V10 Z"/></clipPath></defs>
      <g clip-path="url(#${id})">
        <rect class="liq" x="0" y="${top}" width="60" height="130" fill="${start}" data-to="${look.fill}"/>
        ${look.layer ? `<rect class="liq" x="0" y="${top}" width="60" height="22" fill="${look.layer}"/>` : ''}
        <ellipse cx="30" cy="${top}" rx="15" ry="2.4" fill="#ffffff" opacity=".35"/>
        <rect x="18" y="12" width="5" height="148" rx="2.5" fill="#ffffff" opacity=".5"/>
      </g>
      <path d="M15 8 V152 a15 15 0 0 0 30 0 V8" fill="none" stroke="#6f7d8b" stroke-width="2.5"/>
      <path d="M11 8 H49" stroke="#6f7d8b" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  }
  /* After drawing tubes, call this so color changes fade in instead of jumping. */
  function animateTubes(root) {
    const els = (root || document).querySelectorAll('.liq[data-to]');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      els.forEach(el => { el.style.fill = el.dataset.to; });
    }));
  }

  function bottleSVG(color) {
    return `<svg class="bottle-svg" viewBox="0 0 48 72" aria-hidden="true">
      <rect x="19" y="1" width="10" height="13" rx="3" fill="#33363d"/>
      <rect x="15.5" y="12" width="17" height="8" rx="2" fill="#4a4e57"/>
      <path d="M10 27 Q10 20 17 20 H31 Q38 20 38 27 V64 Q38 70 32 70 H16 Q10 70 10 64 Z" fill="#eef4f8" stroke="#8796a3" stroke-width="1.5"/>
      <path d="M11.5 33 H36.5 V64 Q36.5 68.5 32 68.5 H16 Q11.5 68.5 11.5 64 Z" fill="${color}"/>
      <rect x="13.5" y="39" width="21" height="13" rx="1.5" fill="#ffffff" opacity=".93"/>
      <rect x="16" y="43" width="16" height="1.8" fill="#8796a3"/>
      <rect x="16" y="47" width="10" height="1.8" fill="#8796a3"/>
    </svg>`;
  }

  /* Answer choices appear in a random order for each student. The order is picked once
     and saved, so it stays the same if the student leaves and comes back.
     The correct answer is spread evenly across positions (A, B, C, D), so it never
     piles up in one spot. In data.js, the order you write the options in doesn't matter. */
  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }
  function optionOrder(s, q) {
    if (!s.order) s.order = {};
    let order = s.order[q.id];
    if (!order || order.length !== q.options.length) {
      const n = q.options.length;
      const correct = q.options.findIndex(o => o.correct);
      // Draw the correct answer's position from a shuffled "deck" of positions.
      if (!s.posDeck || !s.posDeck.length) s.posDeck = shuffle([...Array(n).keys()]);
      const spot = Math.min(s.posDeck.pop(), n - 1);
      order = shuffle([...Array(n).keys()].filter(i => i !== correct));
      order.splice(spot, 0, correct);
      s.order[q.id] = order;
      save();
    }
    return order;
  }

  /* ---------- Multiple-choice question with misconception feedback ----------
     q = {id, prompt, options:[{text, correct?, fb}]}.  Answers save in state.answers[q.id]. */
  function mcq(el, q, onCorrect) {
    const s = load();
    const rec = s.answers[q.id] || { attempts: 0 };
    const resolve = v => (typeof v === 'function' ? v(s) : v);
    const order = optionOrder(s, q);
    el.innerHTML = `
      <fieldset class="mcq">
        <legend>${resolve(q.prompt)}</legend>
        <div class="mc-options">
          ${order.map(i => `
            <label class="mc-opt">
              <input type="radio" name="${q.id}" value="${i}" ${rec.choice === i ? 'checked' : ''} ${rec.correct ? 'disabled' : ''}>
              <span>${esc(q.options[i].text)}</span>
            </label>`).join('')}
        </div>
        ${rec.correct ? '' : '<button class="btn" type="button">Check answer</button>'}
        <div class="mc-fb" aria-live="polite"></div>
      </fieldset>`;
    const fbEl = el.querySelector('.mc-fb');
    if (rec.correct) fbEl.innerHTML = fbBox('ok', 'Correct', resolve(q.options[rec.choice].fb));
    const btn = el.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const picked = el.querySelector('input:checked');
      if (!picked) { fbEl.innerHTML = fbBox('warn', 'Choose an answer first', ''); return; }
      const i = Number(picked.value);
      const o = q.options[i];
      rec.attempts = (rec.attempts || 0) + 1;
      rec.choice = i;
      if (o.correct) { rec.correct = true; rec.firstTry = rec.attempts === 1; }
      s.answers[q.id] = rec;
      save();
      if (o.correct) { mcq(el, q, onCorrect); if (onCorrect) onCorrect(); }
      else fbEl.innerHTML = fbBox('warn', 'Not quite. Here\'s what to rethink:', resolve(o.fb) + '<p class="fb-try">Choose another answer and check again.</p>');
    });
  }

  return {
    STEPS, load, save, reset, start, complete, isUnlocked, firstIncomplete, hasProgress,
    esc, fbBox, swatch, tubeSVG, animateTubes, bottleSVG, mcq
  };
})();
