/* ==================================================================
   ІНТЕРАКТИВНІ ЗАВДАННЯ І РЕЗУЛЬТАТИ
   Спільне для cabinet.html (учень) і teacher.html (викладач).
   Потрібні: cabinet-common.js (esc, sb), review-player.js (rvMark).

   Формат тексту вправ (викладач вписує в завдання):
     # Назва вправи                      — новий розділ
     > Підказка до вправи                 — пояснення під назвою
     She ___ (go) to school. = goes       — вписати відповідь
     They ___ TV. = are watching | 're watching   — кілька правильних
     I ___ tea. {drink* | drinks | drinking}       — вибір, * = правильна
     tomorrow / call / I / will / you = I will call you tomorrow
     ? Write 3 sentences about your weekend.       — відкрите питання
     @ Tell me about your last holiday.           — голосова відповідь (запис на сайті або в Telegram-боті)
     @ Скажи англійською: Я вже був у Лондоні. = I've already been to London.
                                                  — після « = » варіант викладача: учень бачить його після запису
     ~ Я вже був у Лондоні. = I have already been to London. | I've already been to London.
                                                  — переклад: збіг з варіантом зараховується сам,
                                                    інше перевіряє викладач (варіанти після = необовʼязкові)
     … // пояснення                       — показується після відповіді
   Пояснення перед вправами (необов'язково):
     !! Заголовок правила                 — новий блок пояснення
     ! Текст пояснення                    — **жирний**, *курсив*
     !- This is my phone.                 — приклад
     !? This is my phone. = Це мій телефон — картка «натисни й дізнайся»
     !| | одне | багато                   — схема-таблиця: перший рядок — заголовки,
     !| поруч | this = This is my pen. | these = These are my keys.
        (клітинка «слово = приклад»: учень натискає й бачить приклад)
   Кожен блок !! — окремий слайд.
================================================================== */

const TASK_RULES_HELP = `!! this / these — те, що поруч
! **this** — одна річ, **these** — кілька речей.
!- *This* is my phone.
!- *These* are my keys.
!! Схема
!| | одне | багато
!| поруч 👇 | this = This is my phone. | these = These are my keys.
!| далеко 👉 | that = That is our school. | those = Those birds are beautiful.
!! Перевір себе
!? This / These ___ books are mine. = These — books, багато → these
!? Look at that / those car! = that — одна машина, далеко`;

const TASK_FORMAT_HELP = `# Put the verbs in the correct form
She ___ (go) to school every day. = goes
They ___ TV right now. = are watching | 're watching

# Choose the correct option
I ___ coffee every morning. {drink* | drinks | drinking} // I → drink без -s

# Put the words in the correct order
tomorrow / call / I / you / will = I will call you tomorrow

# Writing
? Write 3 sentences about your last weekend.

# Translate into English
~ Я вже був у Лондоні. = I have already been to London. | I've already been to London.

# Speaking
@ Tell me about your plans for the weekend.`;

/* Текст → { sections:[...] } або { error } */
function parseTaskText(text){
  const sections = [];
  const rules = [];
  const errors = [];
  let cur = null, rule = null;
  const ensure = () => { if(!cur){ cur = { title: 'Exercise', intro: '', items: [] }; sections.push(cur); } return cur; };
  String(text || '').split('\n').forEach((raw, idx) => {
    const line = raw.trim();
    if(!line) return;
    const ln = idx + 1;
    if(line.startsWith('!!')){
      rule = { title: line.replace(/^!!\s*/, '').trim() || 'Правило', text: '', examples: [] };
      rules.push(rule);
      return;
    }
    const newRule = () => { if(!rule){ rule = { title: 'Правило', text: '', examples: [] }; rules.push(rule); } return rule; };
    if(line.startsWith('!?')){
      const t = line.replace(/^!\?\s*/, '');
      const i = t.indexOf(' = ');
      if(i < 0){ errors.push(`Рядок ${ln}: у картці потрібно « = » між лицевою і зворотною стороною (напр. !? This is my pen. = Це моя ручка)`); return; }
      const r = newRule();
      (r.cards = r.cards || []).push({ front: t.slice(0, i).trim(), back: t.slice(i + 3).trim() });
      return;
    }
    if(line.startsWith('!|')){
      const cells = line.replace(/^!\|/, '').split('|').map(c => c.trim());
      const r = newRule();
      r.grid = r.grid || { head: null, rows: [] };
      if(!r.grid.head){ r.grid.head = cells; return; }
      r.grid.rows.push(cells.map(c => {
        const i = c.indexOf(' = ');
        return i < 0 ? { word: c, example: '' } : { word: c.slice(0, i).trim(), example: c.slice(i + 3).trim() };
      }));
      return;
    }
    if(line.startsWith('!-')){
      if(!rule){ rule = { title: 'Правило', text: '', examples: [] }; rules.push(rule); }
      rule.examples.push(line.replace(/^!-\s*/, ''));
      return;
    }
    if(line.startsWith('!')){
      if(!rule){ rule = { title: 'Правило', text: '', examples: [] }; rules.push(rule); }
      rule.text = (rule.text ? rule.text + ' ' : '') + line.replace(/^!\s*/, '');
      return;
    }
    if(line.startsWith('#')){
      cur = { title: line.replace(/^#+\s*/, '').trim() || 'Exercise', intro: '', items: [] };
      sections.push(cur);
      return;
    }
    if(line.startsWith('>')){
      const s = ensure();
      s.intro = (s.intro ? s.intro + ' ' : '') + line.replace(/^>\s*/, '');
      return;
    }
    // пояснення після //
    let body = line, explain = '';
    const ei = line.indexOf(' //');
    if(ei >= 0){ body = line.slice(0, ei).trim(); explain = line.slice(ei + 3).trim(); }

    if(body.startsWith('~')){
      const t = body.replace(/^~\s*/, '');
      const i = t.indexOf(' = ');
      const q = (i >= 0 ? t.slice(0, i) : t).trim();
      if(!q){ errors.push(`Рядок ${ln}: після ~ напишіть фразу для перекладу.`); return; }
      const answer = i >= 0 ? t.slice(i + 3).split('|').map(a => a.trim()).filter(Boolean) : [];
      ensure().items.push({ type: 'translate', q, answer });
      return;
    }
    if(body.startsWith('@')){
      const t = body.replace(/^@\s*/, '');
      const i = t.indexOf(' = ');
      const q = (i >= 0 ? t.slice(0, i) : t).trim();
      if(!q){ errors.push(`Рядок ${ln}: після @ напишіть питання для голосової відповіді.`); return; }
      ensure().items.push({ type: 'voice', q, sample: i >= 0 ? t.slice(i + 3).trim() : '' });
      return;
    }
    if(body.startsWith('?')){
      const q = body.replace(/^\?\s*/, '');
      const si = q.indexOf(' = ');
      ensure().items.push({ type: 'open', q: si >= 0 ? q.slice(0, si).trim() : q, sample: si >= 0 ? q.slice(si + 3).trim() : '' });
      return;
    }
    const ch = body.match(/^(.*?)\{([^{}]+)\}\s*$/);
    if(ch){
      const opts = ch[2].split('|').map(o => o.trim()).filter(Boolean);
      const answer = opts.findIndex(o => /\*$/.test(o));
      if(opts.length < 2 || answer < 0){
        errors.push(`Рядок ${ln}: у фігурних дужках потрібні щонайменше 2 варіанти, правильний позначте * (напр. {drink* | drinks})`);
        return;
      }
      ensure().items.push({
        type: 'choice', q: ch[1].trim() || 'Choose the correct option.',
        options: opts.map(o => o.replace(/\*$/, '').trim()), answer,
        explain: explain || ''
      });
      return;
    }
    const eq = body.lastIndexOf(' = ');
    if(eq < 0){
      errors.push(`Рядок ${ln}: не знайдено відповіді. Додайте « = відповідь», варіанти у {…} або почніть рядок з «?» для відкритого питання.`);
      return;
    }
    const q = body.slice(0, eq).trim();
    const answers = body.slice(eq + 3).split('|').map(a => a.trim()).filter(Boolean);
    if(!q || !answers.length){ errors.push(`Рядок ${ln}: порожнє питання або відповідь.`); return; }
    ensure().items.push({ type: 'gap', q, answer: answers, explain: explain || ('Правильно: **' + answers[0] + '**') });
  });
  const items = sections.reduce((a, s) => a + s.items.length, 0);
  if(!errors.length && !items) errors.push('Немає жодного питання.');
  return errors.length ? { error: errors.join('\n') } : { rules, sections: sections.filter(s => s.items.length) };
}

/* Завдання → об'єкт для openLessonReview */
function taskToReview(task){
  let c = task.content || {};
  // завдання, збережені без пояснень: відновлюємо їх із вихідного тексту
  if(!c.rules && c.source){
    const p = parseTaskText(c.source);
    if(!p.error) c = { ...c, rules: p.rules };
  }
  return { kicker: 'Завдання', title: task.title, intro: task.description || '', rules: c.rules || [],
           rulesTitle: 'Спочатку пояснення 📖', rulesOpen: true, sections: c.sections || [] };
}

function attemptPct(a){
  return a.total ? Math.round(a.score / a.total * 100) : null;
}
function pctClass(p){
  return p == null ? '' : p >= 85 ? 'good' : p >= 60 ? 'mid' : 'low';
}
function fmtDateTime(iso){
  if(!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('uk-UA', { day: 'numeric', month: 'short' }) + ', ' +
         d.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
}
function scoreBadge(a){
  const p = attemptPct(a);
  const parts = [];
  if(a.total) parts.push(`${a.score}/${a.total} · ${p}%`);
  if(a.open_count) parts.push(`${a.open_count} відкр.`);
  if(!a.completed) parts.push('не завершено');
  return `<span class="score-badge ${pctClass(p)}">${esc(parts.join(' · ') || '—')}</span>`;
}

/* Питання з підставленою відповіддю учня замість ___ */
/* Автоматична розшифровка голосової відповіді + помилки (лише для викладача) */
function voiceAiHtml(r, i){
  if(r.transcript == null) return '';
  let h = `<div class="ans-exp">🗣 ${r.transcript ? '«' + esc(r.transcript) + '»' : '<i class="muted">не вдалося розпізнати</i>'}</div>`;
  const ai = r.ai;
  if(ai){
    if(ai.mistakes && ai.mistakes.length){
      h += ai.mistakes.map(m => `<div class="ans-exp">✏️ <s>${esc(m.wrong)}</s> → <b>${esc(m.right)}</b>${m.note ? ' <span class="muted">— ' + esc(m.note) + '</span>' : ''}</div>`).join('');
      if(ai.better) h += `<div class="ans-exp">Краще: <b>${esc(ai.better)}</b></div>`;
    } else {
      h += `<div class="ans-exp">✅ помилок не знайдено</div>`;
    }
    if(ai.comment) h += `<div class="ans-exp muted">💡 ${esc(ai.comment)}</div>`;
  }
  const btn = ai ? ` <button class="mini-btn" type="button" data-ai-comment="${i}" style="margin-left:6px;">📋 Вставити в коментар</button>` : '';
  return h + `<div class="muted small" style="margin-top:4px;">розшифровано автоматично — варто перевірити${btn}</div>`;
}

/* Текст для коментаря учню з автоматичних підказок */
function aiCommentText(r, n, withQuestion){
  const ai = r.ai || {};
  const lines = [];
  if(withQuestion) lines.push(`${n}. ${r.q}`);
  if(ai.mistakes && ai.mistakes.length){
    ai.mistakes.forEach(m => lines.push(`✏️ ${m.wrong} → ${m.right}${m.note ? ' (' + m.note + ')' : ''}`));
    if(ai.better) lines.push(`Краще: ${ai.better}`);
  } else {
    lines.push('✅ Граматичних помилок не знайшов — молодець!');
  }
  return lines.join('\n');
}

function answerLineHtml(r, opts = {}){
  const given = r.given ? esc(r.given) : '<i class="muted">без відповіді</i>';
  const cls = r.ok === true ? 'ok' : r.ok === false ? 'bad' : 'open';
  if(r.type === 'open'){
    return `<div class="ans-q">${rvMark(r.q)}</div><div class="ans-open">${given}</div>`;
  }
  if(r.type === 'translate'){
    return `<div class="ans-q">🔤 <b>${rvMark(r.q)}</b></div><div class="ans-open">${given}</div>`;
  }
  if(r.type === 'voice'){
    return `<div class="ans-q">🎙 ${rvMark(r.q)}</div><div class="ans-open">${r.given && r.given !== 'preview'
      ? `<audio controls preload="none" data-voice="${esc(r.given)}"></audio>` : '<i class="muted">без запису</i>'}</div>${opts.teacher ? voiceAiHtml(r, opts.i) : ''}`;
  }
  const parts = rvMark(r.q).split('___');
  const q = parts.length > 1
    ? parts[0] + `<span class="ans-fill ${cls}">${given}</span>` + parts.slice(1).join('___')
    : rvMark(r.q) + ` → <span class="ans-fill ${cls}">${given}</span>`;
  return `<div class="ans-q">${q}</div>`;
}

/* Детальний список відповідей однієї спроби.
   editable = викладач (кнопки «зарахувати» / «не зарахувати») */
function attemptDetailHtml(a, opts = {}){
  const editable = !!opts.editable;
  let lastSection = null;
  const rows = (a.answers || []).map((r, i) => {
    const head = r.section && r.section !== lastSection ? `<div class="ans-section">${esc(r.section)}</div>` : '';
    lastSection = r.section;
    const mark = r.ok === true ? '✓' : r.ok === false ? '✗' : '?';
    const cls = r.ok === true ? 'ok' : r.ok === false ? 'bad' : 'open';
    const expected = r.ok !== true && r.expected
      ? `<div class="ans-exp">${r.type === 'open' ? 'Приклад' : (r.type === 'translate' || r.type === 'voice') ? 'Варіант викладача' : 'Правильно'}: <b>${esc(r.expected)}</b></div>` : '';
    const btns = editable ? `
      <div class="ans-btns">
        ${r.ok !== true ? `<button class="mini-btn ok" data-mark="${i}:1" title="Зарахувати">✓</button>` : ''}
        ${r.ok !== false ? `<button class="mini-btn bad" data-mark="${i}:0" title="Не зарахувати">✗</button>` : ''}
      </div>` : '';
    return `${head}
      <div class="ans-row ${cls}">
        <span class="ans-mark">${mark}</span>
        <div class="ans-body"><span class="rv-n">${r.n || i + 1}</span>${answerLineHtml(r, { teacher: editable, i })}${expected}</div>
        ${btns}
      </div>`;
  }).join('');
  return `<div class="ans-list">${rows || '<div class="muted small">Відповідей немає.</div>'}</div>`;
}

/* Перерахунок балів після того, як викладач зарахував/не зарахував відповідь */
function recountAttempt(a){
  const auto = a.answers.filter(r => r.ok !== null && r.ok !== undefined);
  a.score = auto.filter(r => r.ok).length;
  a.total = auto.length;
  a.open_count = a.answers.filter(r => r.ok === null || r.ok === undefined).length;
}

/* Прогрес: зведення + стовпчики останніх спроб */
function progressSummaryHtml(attempts, opts = {}){
  const done = attempts.filter(a => a.completed && a.total);
  if(!attempts.length) return '';
  const avg = done.length ? Math.round(done.reduce((s, a) => s + a.score / a.total, 0) / done.length * 100) : null;
  const week = Date.now() - 7 * 864e5;
  const recent = attempts.filter(a => new Date(a.created_at).getTime() >= week).length;
  // перша половина vs друга половина — тенденція
  let trend = '';
  if(done.length >= 4){
    const chron = done.slice().sort((x, y) => x.created_at.localeCompare(y.created_at));
    const h = Math.floor(chron.length / 2);
    const avgOf = arr => arr.reduce((s, a) => s + a.score / a.total, 0) / arr.length * 100;
    const diff = Math.round(avgOf(chron.slice(h)) - avgOf(chron.slice(0, h)));
    trend = diff > 2 ? `<span class="trend up">↑ +${diff}%</span>` : diff < -2 ? `<span class="trend down">↓ ${diff}%</span>` : `<span class="trend">≈ стабільно</span>`;
  }
  const bars = done.slice().sort((x, y) => x.created_at.localeCompare(y.created_at)).slice(-14);
  return `
    <div class="card prog-card">
      <div class="stats" style="margin-top:0;">
        <div class="stat"><div class="num">${done.length}</div><div class="lbl">${opts.student ? 'виконано' : 'виконаних спроб'}</div></div>
        <div class="stat"><div class="num">${avg == null ? '—' : avg + '%'}</div><div class="lbl">середній результат ${trend}</div></div>
        <div class="stat"><div class="num">${recent}</div><div class="lbl">за останні 7 днів</div></div>
      </div>
      ${bars.length >= 2 ? `
        <div class="bars" aria-label="Результати останніх спроб">
          ${bars.map(a => { const p = attemptPct(a); return `
            <div class="bar-col" title="${esc(a.title)} — ${p}% (${esc(fmtDateTime(a.created_at))})">
              <div class="bar-val">${p}</div>
              <div class="bar ${pctClass(p)}" style="height:${Math.max(4, p)}%"></div>
            </div>`; }).join('')}
        </div>
        <div class="small muted" style="text-align:center;margin-top:4px;">останні ${bars.length} результатів, % правильних</div>` : ''}
    </div>`;
}

/* Найчастіші помилки (для викладача) */
function commonMistakesHtml(attempts){
  const bad = openMistakes(attempts);
  if(!bad.length) return '';
  const last = bad.slice(0, 12);
  return `
    <details class="card" style="margin-bottom:14px;">
      <summary>Невиправлені помилки учня (${bad.length})</summary>
      <div class="small muted" style="margin-top:6px;">Помилка зникає, коли учень відповість правильно — у «Моїх помилках» або повторно в завданні.${bad.length > last.length ? ` Показано ${last.length} найновіших.` : ''}</div>
      <div class="ans-list">
        ${last.map(({ r, a, times }) => `
          <div class="ans-row bad">
            <span class="ans-mark">✗</span>
            <div class="ans-body">${answerLineHtml(r)}
              <div class="ans-exp">Правильно: <b>${esc(r.expected || '')}</b> · <span class="muted">${esc(a.title)}${times > 1 ? ` · помилявся ${times} р.` : ''}</span></div></div>
          </div>`).join('')}
      </div>
    </details>`;
}

/* Зберегти спробу учня (викликається з onSave плеєра) */
async function saveAttempt(studentId, meta, result){
  const row = {
    student_id: studentId,
    task_id: meta.task_id || null,
    review_key: meta.review_key || null,
    title: meta.title || '',
    answers: result.answers,
    score: result.score,
    total: result.total,
    open_count: result.open_count,
    completed: result.completed
  };
  const { data, error } = await sb.from('cabinet_attempts').insert(row).select().single();
  if(error){ console.error(error); if(meta.task_id) toast('Не вдалося зберегти результат'); return null; }
  return data;
}

/* ==================================================================
   МОЇ ПОМИЛКИ
   Збираємо відповіді з усіх спроб. Питання вважається помилкою,
   якщо ОСТАННЯ відповідь на нього була неправильна. Коли учень
   відповідає правильно (у «Роботі над помилками» або повторно
   в завданні) — помилка зникає зі списку.
================================================================== */
const MISTAKES_KEY = 'mistakes';
const MISTAKES_PER_SESSION = 15;

function mistakeKey(r){ return (r.q || '').trim() + '|' + (r.expected || '').trim().toLowerCase(); }

/* attempts — у будь-якому порядку. Повертає [{ r, a, times }] — від найновіших */
function openMistakes(attempts){
  const chron = attempts.slice().sort((x, y) => String(x.created_at).localeCompare(String(y.created_at)));
  const latest = new Map();
  chron.forEach(a => (a.answers || []).forEach(r => {
    if(r.ok !== true && r.ok !== false) return;          // відкриті питання не рахуємо
    if(!r.q || !r.expected) return;
    const k = mistakeKey(r);
    const prev = latest.get(k);
    const rich = (r.options || r.accept) ? r : (prev && prev.rich) || r;  // запис з варіантами відповіді
    latest.set(k, { r, a, rich, times: (prev ? prev.times : 0) + (r.ok ? 0 : 1) });
  }));
  return [...latest.values()].filter(x => x.r.ok === false).reverse();
}

/* Помилки → об'єкт для openLessonReview */
function mistakesToReview(list){
  const pick = list.slice(0, MISTAKES_PER_SESSION);
  const bySource = new Map();
  pick.forEach(({ rich, a }) => {
    const src = a.review_key === MISTAKES_KEY ? (rich.section || 'Помилки') : (a.title || 'Завдання');
    if(!bySource.has(src)) bySource.set(src, []);
    let item;
    const idx = rich.options ? rich.options.findIndex(o => o.trim().toLowerCase() === rich.expected.trim().toLowerCase()) : -1;
    if(rich.type === 'choice' && idx >= 0){
      item = { type: 'choice', q: rich.q, options: rich.options.slice(), answer: idx, explain: rich.explain || '' };
    } else {
      item = { type: 'gap', q: rich.q, answer: (rich.accept && rich.accept.length ? rich.accept : [rich.expected]),
               explain: rich.explain || ('Правильно: **' + rich.expected + '**') };
    }
    bySource.get(src).push(item);
  });
  return {
    kicker: 'Робота над помилками',
    title: 'Мої помилки 🔁',
    intro: 'Тут питання, на які ти раніше відповів неправильно. Відповіси правильно — і помилка зникне зі списку.',
    rules: [],
    sections: [...bySource.entries()].map(([title, items]) => ({ title, items }))
  };
}


/* ==================================================================
   ГОЛОСОВІ ВІДПОВІДІ: завантаження і програвання
================================================================== */
const VOICE_BUCKET = 'voice-answers';
async function uploadVoiceAnswer(userId, blob){
  const ext = /mp4|aac|m4a/.test(blob.type) ? 'm4a' : /ogg/.test(blob.type) ? 'ogg' : 'webm';
  const path = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from(VOICE_BUCKET).upload(path, blob, { contentType: blob.type || 'audio/webm' });
  if(error) throw error;
  return path;
}
/* Підставляє тимчасові посилання на записи в усі <audio data-voice> */
async function hydrateVoice(container){
  const els = [...(container || document).querySelectorAll('audio[data-voice]:not([src])')];
  for(const a of els){
    const { data, error } = await sb.storage.from(VOICE_BUCKET).createSignedUrl(a.dataset.voice, 3600);
    if(!error && data) a.src = data.signedUrl;
    else a.outerHTML = '<span class="small muted">запис недоступний</span>';
  }
}
