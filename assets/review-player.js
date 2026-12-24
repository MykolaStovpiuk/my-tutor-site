/* ==================================================================
   ВІКНО «ПОВТОРЕННЯ УРОКУ» (дані — assets/lesson-reviews.js)
   openLessonReview(review, { storeKey, onSave }) — відкриває повторення
   поверх сторінки. storeKey — щоб запам'ятати найкращий результат
   у цьому браузері (необов'язково). onSave(result) — викликається
   один раз за спробу: коли все виконано або коли учень закрив вікно,
   відповівши хоча б на одне питання. result = { answers, score,
   total, open_count, completed }.
   Типи питань: 'choice', 'gap', 'open' (відкрите — перевіряє викладач)
   і 'voice' (голосова відповідь; opts.uploadVoice(blob) → шлях у сховищі).
================================================================== */
function rvMark(s){
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
}
function rvNorm(s){
  return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:]/g, '').trim().replace(/\s+/g, ' ');
}
function rvTotal(review){
  return review.sections.reduce((a, s) => a + s.items.filter(it => it.type !== 'open' && it.type !== 'voice' && it.type !== 'translate').length, 0);
}
function rvCount(review){
  return review.sections.reduce((a, s) => a + s.items.length, 0);
}
function rvBestGet(key){
  try{ const v = localStorage.getItem('lessonReview:' + key); return v == null ? null : +v; }catch(e){ return null; }
}
function rvBestSet(key, val){
  try{
    const prev = rvBestGet(key);
    if(prev == null || val > prev) localStorage.setItem('lessonReview:' + key, String(val));
  }catch(e){}
}

/* Стабільно перемішати варіанти відповідей (порядок однаковий при кожному відкритті) */
function rvShuffleOptions(review){
  const hash = str => { let h = 2166136261; for(const ch of String(str)){ h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  return { ...review, sections: (review.sections || []).map(sec => ({ ...sec, items: sec.items.map(it => {
    if(it.type !== 'choice' || !Array.isArray(it.options) || it.options.length < 2) return it;
    let h = hash(it.q + '|' + it.options.join('|'));
    const rnd = () => { h = (Math.imul(h, 1103515245) + 12345) >>> 0; return h / 4294967296; };
    const idx = it.options.map((_, i) => i);
    for(let i = idx.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return { ...it, options: idx.map(i => it.options[i]), answer: idx.indexOf(it.answer) };
  }) })) };
}

function openLessonReview(review, opts = {}){
  review = rvShuffleOptions(review);
  const storeKey = opts.storeKey || null;
  const total = rvTotal(review);
  const count = rvCount(review);
  const openCount = count - total;
  let answered = {}, correct = 0, record = {}, saved = false;

  function save(completed){
    if(saved || !opts.onSave) return;
    const ids = Object.keys(record);
    if(!ids.length) return;
    saved = true;
    const answers = [];
    review.sections.forEach((s, si) => s.items.forEach((it, ii) => {
      const r = record[si + '-' + ii];
      if(r) answers.push(r);
    }));
    try{
      // бали рахуємо з відповідей: переклад, що збігся з варіантом викладача, теж зараховується
      const sc = answers.filter(r => r.ok === true).length;
      const tt = answers.filter(r => r.ok === true || r.ok === false).length;
      opts.onSave({ answers, score: sc, total: Math.max(tt, total), open_count: answers.filter(r => r.ok !== true && r.ok !== false).length || openCount, completed });
    }catch(e){ console.error(e); }
  }

  const ov = document.createElement('div');
  ov.className = 'rv-overlay';
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  document.body.appendChild(ov);
  const prevOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  function close(){
    save(false);
    ov.remove();
    document.body.style.overflow = prevOverflow;
    document.removeEventListener('keydown', onKey);
    if(opts.onClose) opts.onClose();
  }
  function onKey(e){ if(e.key === 'Escape') close(); }
  document.addEventListener('keydown', onKey);

  const qHtml = (q, id) => {
    const parts = rvMark(q).split('___');
    if(parts.length < 2) return rvMark(q);
    return parts[0] + `<span class="rv-blank" data-blank="${id}">_____</span>` + parts.slice(1).join('_____');
  };

  function itemHtml(it, id, n){
    if(it.type === 'choice'){
      return `
        <div class="rv-item" data-item="${id}">
          <div class="rv-q"><span class="rv-n">${n}</span><span>${qHtml(it.q, id)}</span></div>
          <div class="rv-opts">${it.options.map((o, i) => `<button class="rv-opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>
          <div class="rv-explain" hidden></div>
        </div>`;
    }
    if(it.type === 'translate'){
      return `
        <div class="rv-item" data-item="${id}">
          <div class="rv-q"><span class="rv-n">${n}</span><span>🔤 <b>${rvMark(it.q)}</b></span></div>
          <form class="rv-open">
            <textarea rows="2" aria-label="Переклад" placeholder="Твій переклад…"></textarea>
            <button class="btn small" type="submit">Перевірити</button>
          </form>
          <div class="rv-explain" hidden></div>
        </div>`;
    }
    if(it.type === 'voice'){
      return `
        <div class="rv-item" data-item="${id}">
          <div class="rv-q"><span class="rv-n">${n}</span><span>🎙 ${rvMark(it.q)}</span></div>
          <div class="rv-voice">
            <button class="btn small" type="button" data-rec>🎙 Записати відповідь</button>
            <span class="rv-rec-time" hidden>0:00</span>
            <audio controls hidden></audio>
            <button class="btn small btn-review" type="button" data-send hidden>Надіслати</button>
            <button class="link-btn small" type="button" data-redo hidden>Перезаписати</button>
          </div>
          <div class="rv-explain" hidden></div>
        </div>`;
    }
    if(it.type === 'open'){
      return `
        <div class="rv-item" data-item="${id}">
          <div class="rv-q"><span class="rv-n">${n}</span><span>${rvMark(it.q)}</span></div>
          <form class="rv-open">
            <textarea rows="3" aria-label="Відповідь" placeholder="Напиши відповідь англійською…"></textarea>
            <button class="btn small" type="submit">Надіслати</button>
          </form>
          <div class="rv-explain" hidden></div>
        </div>`;
    }
    return `
      <div class="rv-item" data-item="${id}">
        <div class="rv-q"><span class="rv-n">${n}</span><span>${qHtml(it.q, id)}${it.hint ? ` <span class="muted">(${esc(it.hint)})</span>` : ''}</span></div>
        <form class="rv-gap">
          <input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Відповідь">
          <button class="btn small" type="submit">Перевірити</button>
        </form>
        <div class="rv-explain" hidden></div>
      </div>`;
  }

  /* ---------- Інтерактивне пояснення: слайди, схема, картки ---------- */
  const slidesMode = !!(review.rulesOpen && review.rules && review.rules.length);
  let slide = 0, slidesDone = false;

  function gridHtml(g){
    if(!g || !g.rows || !g.rows.length) return '';
    return `
      <div class="sl-grid-wrap">
        <table class="sl-grid">
          ${g.head && g.head.length ? `<tr>${g.head.map((h, i) => `<th ${i === 0 ? 'class="corner"' : ''}>${rvMark(h)}</th>`).join('')}</tr>` : ''}
          ${g.rows.map((row, ri) => `<tr>${row.map((cell, ci) => ci === 0
            ? `<th class="rowh">${rvMark(cell.word)}</th>`
            : `<td><button type="button" class="sl-cell" data-cell="${ri}-${ci}">${rvMark(cell.word)}</button></td>`).join('')}</tr>`).join('')}
        </table>
        <div class="sl-grid-ex" aria-live="polite">👆 Натисни на слово в таблиці</div>
      </div>`;
  }
  function cardsHtml(cards){
    if(!cards || !cards.length) return '';
    return `
      <div class="sl-cards-title">Натисни на картку 👇</div>
      <div class="sl-cards">
        ${cards.map((c, i) => `
          <button type="button" class="sl-flash" data-flash="${i}" aria-expanded="false">
            <span class="sl-front">${rvMark(c.front)}</span>
            <span class="sl-back">${rvMark(c.back)}</span>
          </button>`).join('')}
      </div>`;
  }
  function slideHtml(){
    const r = review.rules[slide];
    const last = slide === review.rules.length - 1;
    return `
      <div class="sl-dots">${review.rules.map((_, i) => `<button type="button" class="sl-dot ${i === slide ? 'on' : i < slide ? 'seen' : ''}" data-goto="${i}" aria-label="Слайд ${i + 1}"></button>`).join('')}</div>
      <div class="sl-card">
        <div class="sl-num">${slide + 1} / ${review.rules.length}</div>
        <h3 class="sl-title">${rvMark(r.title)}</h3>
        ${r.text ? `<p class="sl-text">${rvMark(r.text)}</p>` : ''}
        ${gridHtml(r.grid)}
        ${r.examples && r.examples.length ? `<ul class="sl-ex">${r.examples.map(e => `<li>${rvMark(e)}</li>`).join('')}</ul>` : ''}
        ${cardsHtml(r.cards)}
      </div>
      <div class="sl-nav">
        <button type="button" class="btn secondary small" data-prev ${slide === 0 ? 'disabled' : ''}>← Назад</button>
        <button type="button" class="btn ${last ? 'btn-review' : ''}" data-next>${last ? (slidesDone ? 'До вправ ↓' : 'Зрозуміло, до вправ ✏️') : 'Далі →'}</button>
      </div>
      ${!slidesDone && !last ? '<div style="text-align:center;margin-top:8px;"><button type="button" class="link-btn small" data-skip>Пропустити пояснення</button></div>' : ''}`;
  }
  function renderSlide(){
    const box = ov.querySelector('#slBox');
    if(!box) return;
    box.innerHTML = slideHtml();
    const r = review.rules[slide];
    box.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => { slide = +b.dataset.goto; renderSlide(); });
    const prev = box.querySelector('[data-prev]');
    if(prev) prev.onclick = () => { if(slide > 0){ slide--; renderSlide(); } };
    box.querySelector('[data-next]').onclick = () => {
      if(slide < review.rules.length - 1){ slide++; renderSlide(); box.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
      else showExercises();
    };
    const skip = box.querySelector('[data-skip]');
    if(skip) skip.onclick = showExercises;
    box.querySelectorAll('[data-cell]').forEach(b => b.onclick = () => {
      const [ri, ci] = b.dataset.cell.split('-').map(Number);
      const cell = r.grid.rows[ri][ci];
      box.querySelectorAll('.sl-cell').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      const ex = box.querySelector('.sl-grid-ex');
      const rowH = r.grid.rows[ri][0].word, colH = r.grid.head && r.grid.head[ci] ? r.grid.head[ci] : '';
      ex.innerHTML = `<b>${rvMark(cell.word)}</b>${rowH || colH ? ` <span class="muted">(${[rowH, colH].filter(Boolean).map(rvMark).join(' + ')})</span>` : ''}${cell.example ? `<div class="sl-grid-sent">${rvMark(cell.example)}</div>` : ''}`;
    });
    box.querySelectorAll('[data-flash]').forEach(b => b.onclick = () => {
      const on = b.classList.toggle('flipped');
      b.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  }
  function showExercises(){
    slidesDone = true;
    const ex = ov.querySelector('#rvEx');
    ex.hidden = false;
    ov.querySelector('#rvScore').hidden = false;
    renderSlide();
    ex.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function render(){
    answered = {}; correct = 0; record = {}; saved = false;
    const best = storeKey ? rvBestGet(storeKey) : null;
    let n = 0;
    ov.innerHTML = `
      <div class="rv-sheet">
        <div class="rv-top">
          <div>
            <div class="rv-kicker">${esc(review.kicker || 'Повторення уроку')}</div>
            <h2 class="rv-title">${esc(review.title)}</h2>
          </div>
          <button class="pill-btn" data-close>✕ Закрити</button>
        </div>
        <div class="rv-score" id="rvScore" ${slidesMode && !slidesDone ? 'hidden' : ''}></div>

        ${slidesMode ? `
        <h3 class="rv-h">${esc(review.rulesTitle || 'Пояснення')}</h3>
        ${review.intro ? `<p class="rv-intro">${rvMark(review.intro)}</p>` : ''}
        <div class="sl" id="slBox"></div>
        <div id="rvEx" ${slidesDone ? '' : 'hidden'}>
        <h3 class="rv-h" style="margin-top:28px;">Тепер вправи ✏️</h3>` : review.rules && review.rules.length ? `
        <h3 class="rv-h">${review.rulesTitle ? esc(review.rulesTitle) : review.kicker ? 'Коротко про граматику' : 'Коротко про урок'}</h3>
        <div class="rv-rules">
          ${review.rules.map(r => `
            <details class="rv-rule" ${review.rulesOpen ? 'open' : ''}>
              <summary>${rvMark(r.title)}</summary>
              ${r.text ? `<p>${rvMark(r.text)}</p>` : ''}
              ${r.examples && r.examples.length ? `<ul>${r.examples.map(e => `<li>${rvMark(e)}</li>`).join('')}</ul>` : ''}
            </details>`).join('')}
        </div>` : ''}
        ${!slidesMode && review.intro ? `<p class="rv-intro" style="margin-top:14px;">${rvMark(review.intro)}</p>` : ''}

        ${review.sections.map((s, si) => `
          <h3 class="rv-h">${esc(s.title)}</h3>
          ${s.intro ? `<p class="rv-intro">${rvMark(s.intro)}</p>` : ''}
          <div class="rv-items">${s.items.map((it, ii) => itemHtml(it, si + '-' + ii, ++n)).join('')}</div>`).join('')}

        ${review.speaking ? `
          <h3 class="rv-h">Говоримо 🗣</h3>
          <div class="rv-speak">
            ${review.speaking.intro ? `<p class="rv-intro">${rvMark(review.speaking.intro)}</p>` : ''}
            <ol>${review.speaking.questions.map(q => `<li>${rvMark(q)}</li>`).join('')}</ol>
            ${review.speaking.phrases && review.speaking.phrases.length ? `
              <div class="rv-phrases-title">Корисні фрази</div>
              <div class="rv-phrases">${review.speaking.phrases.map(p => `<span>${rvMark(p)}</span>`).join('')}</div>` : ''}
          </div>` : ''}

        <div class="rv-bottom">
          <button class="btn secondary" data-restart>Пройти ще раз</button>
          <button class="btn" data-close>Готово</button>
        </div>
        ${best != null ? `<p class="small muted" style="text-align:center;margin:10px 0 0;">Твій найкращий результат: ${best} з ${total}</p>` : ''}
        ${slidesMode ? '</div>' : ''}
      </div>`;

    ov.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
    ov.querySelector('[data-restart]').onclick = () => { save(false); render(); ov.scrollTop = 0; };
    ov.querySelectorAll('.rv-item').forEach(bindItem);
    updateScore();
    if(slidesMode) renderSlide();
    ov.scrollTop = 0;
    if(slidesMode && slidesDone){
      const ex = ov.querySelector('#rvEx');
      if(ex) ov.scrollTop = ex.offsetTop - 60;
    }
  }

  function itemById(id){
    const [si, ii] = id.split('-').map(Number);
    return review.sections[si].items[ii];
  }

  function finish(el, it, ok, shown, given){
    const id = el.dataset.item;
    answered[id] = true;
    if(ok) correct++;
    const [si] = id.split('-').map(Number);
    record[id] = {
      n: +el.querySelector('.rv-n').textContent,
      section: review.sections[si].title || '',
      type: it.type, q: it.q, given: given,
      expected: shown, ok: ok,
      explain: it.explain || ''
    };
    if(it.type === 'choice') record[id].options = it.options.slice();
    if(it.type === 'gap') record[id].accept = it.answer.slice();
    el.classList.add(ok ? 'ok' : 'bad');
    const blank = el.querySelector('[data-blank]');
    if(blank){ blank.textContent = shown; blank.classList.add(ok ? 'ok' : 'bad'); }
    const ex = el.querySelector('.rv-explain');
    ex.innerHTML = (ok ? '<b class="rv-good">Правильно!</b> ' : '<b class="rv-wrong">Не зовсім.</b> ') + rvMark(it.explain || '');
    ex.hidden = false;
    updateScore();
  }

  function bindItem(el){
    const it = itemById(el.dataset.item);
    if(it.type === 'open'){ bindOpen(el, it); return; }
    if(it.type === 'voice'){ bindVoice(el, it); return; }
    if(it.type === 'translate'){ bindTranslate(el, it); return; }
    if(it.type === 'choice'){
      el.querySelectorAll('.rv-opt').forEach(b => b.onclick = () => {
        if(answered[el.dataset.item]) return;
        const i = +b.dataset.i;
        const ok = i === it.answer;
        el.querySelectorAll('.rv-opt').forEach(x => x.disabled = true);
        b.classList.add(ok ? 'correct' : 'wrong');
        if(!ok) el.querySelector(`.rv-opt[data-i="${it.answer}"]`).classList.add('correct');
        finish(el, it, ok, it.options[it.answer], it.options[i]);
      });
    } else {
      const form = el.querySelector('form');
      const input = form.querySelector('input');
      form.onsubmit = (e) => {
        e.preventDefault();
        if(answered[el.dataset.item]) return;
        const val = rvNorm(input.value);
        if(!val){ input.focus(); return; }
        const ok = it.answer.map(rvNorm).includes(val);
        input.disabled = true; form.querySelector('button').disabled = true;
        input.classList.add(ok ? 'correct' : 'wrong');
        finish(el, it, ok, it.answer[0], input.value.trim());
      };
    }
  }
  function bindOpen(el, it){
    const form = el.querySelector('form');
    const ta = form.querySelector('textarea');
    form.onsubmit = (e) => {
      e.preventDefault();
      if(answered[el.dataset.item]) return;
      const val = ta.value.trim();
      if(!val){ ta.focus(); return; }
      ta.disabled = true; form.querySelector('button').disabled = true;
      const id = el.dataset.item;
      const [si] = id.split('-').map(Number);
      answered[id] = true;
      record[id] = {
        n: +el.querySelector('.rv-n').textContent,
        section: review.sections[si].title || '',
        type: 'open', q: it.q, given: val, expected: it.sample || '', ok: null
      };
      el.classList.add('sent');
      const ex = el.querySelector('.rv-explain');
      ex.innerHTML = '<b class="rv-good">Надіслано ✓</b> Цю відповідь перевірить викладач.' + (it.sample ? ` Приклад: ${rvMark(it.sample)}` : '');
      ex.hidden = false;
      updateScore();
    };
  }

  function bindTranslate(el, it){
    const form = el.querySelector('form');
    const ta = form.querySelector('textarea');
    form.onsubmit = (e) => {
      e.preventDefault();
      if(answered[el.dataset.item]) return;
      const val = ta.value.trim();
      if(!val){ ta.focus(); return; }
      ta.disabled = true; form.querySelector('button').disabled = true;
      const id = el.dataset.item;
      const [si] = id.split('-').map(Number);
      const acc = it.answer || [];
      const ok = acc.some(a => rvNorm(a) === rvNorm(val)) ? true : null;   // не збіглося — вирішує викладач
      answered[id] = true;
      record[id] = { n: +el.querySelector('.rv-n').textContent, section: review.sections[si].title || '',
                     type: 'translate', q: it.q, given: val, expected: acc[0] || '', accept: acc.slice(), ok };
      el.classList.add(ok ? 'correct' : 'sent');
      const ex = el.querySelector('.rv-explain');
      ex.innerHTML = ok ? '<b class="rv-good">Правильно! ✓</b>'
        : `<b class="rv-good">Записано ✓</b> Викладач перевірить твій переклад.${acc.length ? ` Варіант викладача: <b>${esc(acc[0])}</b>` : ''}`;
      ex.hidden = false;
      updateScore();
    };
  }

  function bindVoice(el, it){
    const box = el.querySelector('.rv-voice');
    const recBtn = box.querySelector('[data-rec]'), sendBtn = box.querySelector('[data-send]'), redoBtn = box.querySelector('[data-redo]');
    const audio = box.querySelector('audio'), timer = box.querySelector('.rv-rec-time');
    const ex = el.querySelector('.rv-explain');
    let rec = null, chunks = [], blob = null, t0 = 0, tick = null, stream = null;
    const stopStream = () => { if(stream){ stream.getTracks().forEach(t => t.stop()); stream = null; } };
    if(!navigator.mediaDevices || !window.MediaRecorder){
      recBtn.disabled = true;
      ex.innerHTML = 'Цей браузер не вміє записувати звук. Відкрий сторінку в Chrome або Safari, або відповідай голосом у Telegram-боті.';
      ex.hidden = false; return;
    }
    recBtn.onclick = async () => {
      if(answered[el.dataset.item]) return;
      if(rec && rec.state === 'recording'){ rec.stop(); return; }
      try{ stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
      catch(e){ ex.innerHTML = 'Немає доступу до мікрофона. Дозволь мікрофон у налаштуваннях браузера.'; ex.hidden = false; return; }
      const mime = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus', ''].find(m => !m || MediaRecorder.isTypeSupported(m));
      rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      chunks = [];
      rec.ondataavailable = e => { if(e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        clearInterval(tick); stopStream();
        blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
        audio.src = URL.createObjectURL(blob); audio.hidden = false;
        recBtn.textContent = '🎙 Записати відповідь'; recBtn.hidden = true; timer.hidden = true;
        sendBtn.hidden = false; redoBtn.hidden = false;
      };
      rec.start();
      t0 = Date.now(); timer.hidden = false; timer.textContent = '0:00';
      tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); timer.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if(s >= 300) rec.stop(); }, 500);
      recBtn.textContent = '⏹ Зупинити';
      ex.hidden = true;
    };
    redoBtn.onclick = () => { blob = null; audio.hidden = true; audio.removeAttribute('src'); sendBtn.hidden = true; redoBtn.hidden = true; recBtn.hidden = false; };
    sendBtn.onclick = async () => {
      if(!blob || answered[el.dataset.item]) return;
      sendBtn.disabled = true; redoBtn.hidden = true; sendBtn.textContent = 'Надсилаю…';
      let path = '';
      try{
        if(opts.uploadVoice) path = await opts.uploadVoice(blob);
        else path = 'preview';
      }catch(e){
        console.error(e);
        sendBtn.disabled = false; sendBtn.textContent = 'Надіслати'; redoBtn.hidden = false;
        ex.innerHTML = 'Не вдалося надіслати запис. Перевір інтернет і спробуй ще раз.'; ex.hidden = false; return;
      }
      const id = el.dataset.item;
      const [si] = id.split('-').map(Number);
      answered[id] = true;
      record[id] = { n: +el.querySelector('.rv-n').textContent, section: review.sections[si].title || '',
                     type: 'voice', q: it.q, given: path, expected: it.sample || '', ok: null };
      sendBtn.hidden = true;
      el.classList.add('sent');
      ex.innerHTML = '<b class="rv-good">Надіслано ✓</b> Викладач послухає твою відповідь.' + (it.sample ? ` Варіант викладача: <b>${esc(it.sample)}</b>` : '') + (opts.uploadVoice ? '' : ' <span class="muted">(попередній перегляд — запис нікуди не зберігається)</span>');
      ex.hidden = false;
      updateScore();
    };
  }

  function updateScore(){
    const done = Object.keys(answered).length;
    const box = ov.querySelector('#rvScore');
    const pct = Math.round(done / count * 100);
    let msg = `Виконано ${done} з ${count}${total ? ` · правильно: <b>${correct}</b>` : ''}`;
    if(done === count){
      const r = total ? correct / total : 1;
      msg = total
        ? `Готово! Правильно <b>${correct} з ${total}</b> — ${r >= 0.9 ? 'чудово! 🎉' : r >= 0.7 ? 'добре, ще трохи практики 💪' : (review.rules && review.rules.length ? 'переглянь правила вгорі й спробуй ще раз 🙂' : 'спробуй ще раз 🙂')}`
        : 'Готово! Відповіді надіслано викладачу ✓';
      if(total && openCount) msg += `<div class="small muted">Відкриті відповіді (${openCount}) перевірить викладач.</div>`;
      if(opts.onSave) msg += `<div class="small muted">Результат збережено — викладач його побачить.</div>`;
      if(storeKey) rvBestSet(storeKey, correct);
      save(true);
    }
    box.innerHTML = `<div>${msg}</div><div class="progress"><div style="width:${pct}%"></div></div>`;
  }

  render();
}
