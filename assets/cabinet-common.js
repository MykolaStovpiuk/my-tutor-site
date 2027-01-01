/* ==================================================================
   Спільний код для cabinet.html (учень) і teacher.html (викладач)
================================================================== */
const SUPABASE_URL = 'https://lkvactsotpbkwuacepgq.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_7neWEfMeG57I_wYOvrcEuw_Wg-kJSfv';

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/* Інтервальне повторення: днів до наступного повторення на кожному рівні */
const INTERVALS = [1, 2, 4, 7, 14, 30];
const MAX_BOX = INTERVALS.length - 1;

/* ---------- Дрібні помічники ---------- */
function esc(s){
  return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function todayStr(){
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function addDays(dateStr, days){
  const [y,m,d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m-1, d + days);
  return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
}
function fmtDate(dateStr){
  if(!dateStr) return '';
  const [y,m,d] = String(dateStr).slice(0,10).split('-').map(Number);
  return new Date(y, m-1, d).toLocaleDateString('uk-UA', { day:'numeric', month:'long', year:'numeric' });
}
function safeUrl(u){
  u = String(u || '').trim();
  return /^https?:\/\//i.test(u) ? u : '';
}
function shuffled(arr){
  const a = arr.slice();
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i+1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function plural(n, one, few, many){
  const n10 = n % 10, n100 = n % 100;
  if(n10 === 1 && n100 !== 11) return one;
  if(n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
  return many;
}
let toastTimer;
function toast(msg){
  let el = document.getElementById('toast');
  if(!el){ el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* Завантажує всі рядки (Supabase віддає максимум 1000 за раз) */
async function fetchAll(buildQuery){
  const page = 1000;
  let from = 0, all = [];
  while(true){
    const { data, error } = await buildQuery().range(from, from + page - 1);
    if(error) throw error;
    all = all.concat(data);
    if(data.length < page) break;
    from += page;
  }
  return all;
}

/* ---------- Вхід ---------- */
async function getMyProfile(){
  const { data: { session } } = await sb.auth.getSession();
  if(!session) return null;
  const { data, error } = await sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
  if(error){ console.error(error); }
  return data || { id: session.user.id, email: session.user.email, full_name: '', role: 'student' };
}

function renderLogin(container, { title, subtitle, onSuccess }){
  container.innerHTML = `
    <div class="login-box card">
      <h1>${esc(title)}</h1>
      <p>${esc(subtitle)}</p>
      <form id="loginForm">
        <div class="field"><label for="loginEmail">Email</label>
          <input type="email" id="loginEmail" autocomplete="username" required></div>
        <div class="field"><label for="loginPass">Пароль</label>
          <input type="password" id="loginPass" autocomplete="current-password" required></div>
        <button class="btn" type="submit" id="loginBtn">Увійти</button>
        <div class="form-msg err" id="loginMsg"></div>
      </form>
      <p class="small muted" style="margin:16px 0 0;">Забули пароль? Напишіть викладачу — він встановить новий.</p>
    </div>`;
  const form = document.getElementById('loginForm');
  form.onsubmit = async (e) => {
    e.preventDefault();
    const btn = document.getElementById('loginBtn');
    const msg = document.getElementById('loginMsg');
    btn.disabled = true; btn.textContent = 'Вхід…'; msg.textContent = '';
    const { error } = await sb.auth.signInWithPassword({
      email: document.getElementById('loginEmail').value.trim(),
      password: document.getElementById('loginPass').value
    });
    if(error){
      btn.disabled = false; btn.textContent = 'Увійти';
      msg.textContent = /invalid/i.test(error.message)
        ? 'Невірний email або пароль.'
        : (/confirm/i.test(error.message) ? 'Акаунт ще не підтверджено.' : 'Не вдалося увійти: ' + error.message);
      return;
    }
    onSuccess();
  };
}

/* ---------- Тренажер слів ---------- */
async function gradeWord(word, correct){
  const box = correct ? Math.min((word.box || 0) + 1, MAX_BOX) : 0;
  const due = correct ? addDays(todayStr(), INTERVALS[box]) : addDays(todayStr(), 1);
  word.box = box; word.due = due;
  const { error } = await sb.from('cabinet_words').update({ box, due }).eq('id', word.id);
  if(error){ console.error(error); toast('Не вдалося зберегти результат'); }
}

function doneScreen(container, count, onRestart){
  container.innerHTML = `
    <div class="empty">
      <div class="big">Готово! 🎉</div>
      <p>Ти повторив(-ла) ${count} ${plural(count,'слово','слова','слів')}.</p>
      <button class="btn secondary small" id="againBtn">До слів</button>
    </div>`;
  document.getElementById('againBtn').onclick = onRestart;
}

function runCards(container, queue, onDone){
  let idx = 0;
  function show(){
    if(idx >= queue.length){ onDone(queue.length); return; }
    const w = queue[idx];
    container.innerHTML = `
      <div class="progress-text">Слово ${idx+1} із ${queue.length}</div>
      <div class="flip-card" id="flipCard" role="button" tabindex="0" aria-label="Перевернути картку">
        <div class="flip-inner">
          <div class="flip-face flip-front"><div class="word">${esc(w.en)} ${sayBtn(w.en)}</div><div class="hint">натисни, щоб перевірити</div></div>
          <div class="flip-face flip-back"><div class="word">${esc(w.ua)}</div>${w.example ? `<div class="example">${esc(w.example)} ${sayBtn(w.example)}</div>` : ''}</div>
        </div>
      </div>
      <div class="review-actions">
        <button class="hard-btn" id="hardBtn">Складно</button>
        <button class="easy-btn" id="easyBtn">Знаю</button>
      </div>`;
    const card = document.getElementById('flipCard');
    card.onclick = () => card.classList.toggle('flipped');
    card.onkeydown = (e) => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); card.classList.toggle('flipped'); } };
    const hard = document.getElementById('hardBtn'), easy = document.getElementById('easyBtn');
    const grade = async (ok) => { hard.disabled = easy.disabled = true; await gradeWord(w, ok); idx++; show(); };
    hard.onclick = () => grade(false);
    easy.onclick = () => grade(true);
  }
  show();
}

function runQuiz(container, queue, allWords, onDone){
  let idx = 0;
  function show(){
    if(idx >= queue.length){ onDone(queue.length); return; }
    const w = queue[idx];
    const pool = [...new Set(allWords.filter(x => x.id !== w.id && x.ua !== w.ua).map(x => x.ua))];
    const options = shuffled([w.ua, ...shuffled(pool).slice(0,3)]);
    container.innerHTML = `
      <div class="quiz-wrap">
        <div class="progress-text">Питання ${idx+1} із ${queue.length}</div>
        <div class="quiz-word">${esc(w.en)} ${sayBtn(w.en)}</div>
        <div class="quiz-options">${options.map((o,i) => `<button class="quiz-option" data-i="${i}">${esc(o)}</button>`).join('')}</div>
      </div>`;
    container.querySelectorAll('.quiz-option').forEach(btn => {
      btn.onclick = async () => {
        container.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
        const correct = options[btn.dataset.i] === w.ua;
        btn.classList.add(correct ? 'correct' : 'wrong');
        if(!correct) container.querySelectorAll('.quiz-option').forEach(b => { if(options[b.dataset.i] === w.ua) b.classList.add('correct'); });
        await gradeWord(w, correct);
        setTimeout(() => { idx++; show(); }, correct ? 700 : 1300);
      };
    });
  }
  show();
}

function runTyping(container, queue, onDone){
  let idx = 0;
  const norm = s => String(s).toLowerCase().replace(/\([^)]*\)/g,'').replace(/[.,!?;:]/g,'').replace(/ё/g,'е').trim().replace(/\s+/g,' ');
  const accepted = ua => String(ua).split(/[,;/]/).map(norm).filter(Boolean).concat([norm(ua)]);
  function show(){
    if(idx >= queue.length){ onDone(queue.length); return; }
    const w = queue[idx];
    container.innerHTML = `
      <div class="type-wrap">
        <div class="progress-text">Слово ${idx+1} із ${queue.length}</div>
        <div class="type-word">${esc(w.en)} ${sayBtn(w.en)}</div>
        <input type="text" class="type-input" id="typeInput" placeholder="Переклад українською" autocomplete="off" autocapitalize="off">
        <div class="type-feedback" id="typeFeedback"></div>
        <button class="btn" id="typeSubmit">Перевірити</button>
      </div>`;
    const input = document.getElementById('typeInput');
    const fb = document.getElementById('typeFeedback');
    const submit = document.getElementById('typeSubmit');
    input.focus();
    let answered = false;
    async function check(){
      if(answered || !input.value.trim()) return;
      answered = true;
      const correct = accepted(w.ua).includes(norm(input.value));
      input.classList.add(correct ? 'correct' : 'wrong');
      input.disabled = submit.disabled = true;
      fb.className = 'type-feedback ' + (correct ? 'correct' : 'wrong');
      fb.textContent = correct ? 'Правильно!' : `Правильна відповідь: ${w.ua}`;
      await gradeWord(w, correct);
      setTimeout(() => { idx++; show(); }, correct ? 900 : 1800);
    }
    submit.onclick = check;
    input.addEventListener('keydown', e => { if(e.key === 'Enter') check(); });
  }
  show();
}

function runMatch(container, queue, onDone){
  const words = queue.slice(0, 6);
  let selected = null, matched = 0;
  const tiles = shuffled([
    ...words.map(w => ({ id: w.id, label: w.en, w })),
    ...words.map(w => ({ id: w.id, label: w.ua, w }))
  ]);
  container.innerHTML = `
    <div class="progress-text" id="matchProgress">Знайдено пар: 0 із ${words.length}</div>
    <div class="match-grid" id="matchGrid"></div>
    ${queue.length > 6 ? `<p class="small muted" style="text-align:center;margin-top:12px;">Після цього набору залишиться ще ${queue.length - 6} — запусти вправу знову.</p>` : ''}`;
  const grid = document.getElementById('matchGrid');
  tiles.forEach(t => {
    const el = document.createElement('div');
    el.className = 'match-tile';
    el.textContent = t.label;
    el.onclick = async () => {
      if(t.done || el === selected?.el) return;
      if(!selected){ selected = { el, t }; el.classList.add('selected'); return; }
      if(selected.t.id === t.id){
        t.done = selected.t.done = true;
        selected.el.classList.remove('selected');
        selected.el.classList.add('matched'); el.classList.add('matched');
        selected = null; matched++;
        document.getElementById('matchProgress').textContent = `Знайдено пар: ${matched} із ${words.length}`;
        await gradeWord(t.w, true);
        if(matched === words.length) setTimeout(() => onDone(words.length), 500);
      } else {
        const prev = selected; selected = null;
        el.classList.add('shake'); prev.el.classList.add('shake');
        setTimeout(() => { el.classList.remove('shake'); prev.el.classList.remove('shake','selected'); }, 400);
      }
    };
    grid.appendChild(el);
  });
}

/* Англійські варіанти відповіді: «lorry (truck)» → lorry, truck; «a/an/the/to» на початку не обов'язкові */
function normEn(s){
  return String(s).toLowerCase().replace(/[’`]/g,"'").replace(/[.,!?;:]/g,'').trim().replace(/\s+/g,' ').replace(/^(a|an|the|to) /,'');
}
function acceptedEn(en){
  const base = String(en).replace(/\([^)]*\)/g,' ');
  const inner = (String(en).match(/\(([^)]*)\)/g) || []).map(x => x.slice(1,-1));
  return [base, ...inner].flatMap(x => x.split(/[\/,;]/)).map(normEn).filter(Boolean);
}
function mainEn(en){ return String(en).replace(/\([^)]*\)/g,' ').split(/[\/,;]/)[0].trim().replace(/\s+/g,' '); }

/* Знаходить слово в прикладі й робить пропуск. null — якщо слова в прикладі немає */
function makeGap(w){
  if(!w.example) return null;
  const target = mainEn(w.en);
  if(!target) return null;
  const re = new RegExp('(^|[^A-Za-z])(' + target.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + ')(?![A-Za-z])', 'i');
  const m = w.example.match(re);
  if(!m) return null;
  const start = m.index + m[1].length;
  return { before: w.example.slice(0, start), answer: m[2], after: w.example.slice(start + m[2].length) };
}

/* Вправа: українське слово → написати англійською */
function runSpell(container, queue, onDone){
  let idx = 0;
  function show(){
    if(idx >= queue.length){ onDone(queue.length); return; }
    const w = queue[idx];
    const gap = makeGap(w);
    container.innerHTML = `
      <div class="type-wrap">
        <div class="progress-text">Слово ${idx+1} із ${queue.length}</div>
        <div class="type-word">${esc(w.ua)}</div>
        <input type="text" class="type-input" id="typeInput" placeholder="Англійською" autocomplete="off" autocapitalize="off" spellcheck="false">
        <div class="type-feedback" id="typeFeedback"></div>
        <div class="row" style="justify-content:center;">
          <button class="btn secondary" id="hintBtn" type="button">Підказка</button>
          <button class="btn" id="typeSubmit">Перевірити</button>
        </div>
      </div>`;
    const input = document.getElementById('typeInput');
    const fb = document.getElementById('typeFeedback');
    const submit = document.getElementById('typeSubmit');
    const hintBtn = document.getElementById('hintBtn');
    input.focus();
    let answered = false, hinted = 0;
    const answer = mainEn(w.en);
    hintBtn.onclick = () => {
      hinted++;
      const shown = answer.slice(0, hinted);
      fb.className = 'type-feedback';
      fb.textContent = `Починається з: ${shown}${hinted < answer.length ? '…' : ''}`;
      if(hinted >= answer.length) hintBtn.disabled = true;
      input.focus();
    };
    async function check(){
      if(answered || !input.value.trim()) return;
      answered = true;
      const correct = acceptedEn(w.en).includes(normEn(input.value));
      input.classList.add(correct ? 'correct' : 'wrong');
      input.disabled = submit.disabled = hintBtn.disabled = true;
      fb.className = 'type-feedback ' + (correct ? 'correct' : 'wrong');
      fb.innerHTML = (correct ? 'Правильно!' : `Правильна відповідь: <b>${esc(w.en)}</b>`) +
        (w.example ? `<div class="small muted" style="margin-top:6px;"><i>${esc(w.example)}</i> ${sayBtn(w.example)}</div>` : '');
      // з підказкою слово зараховуємо, але не підвищуємо рівень
      await gradeWord(w, correct && hinted === 0);
      setTimeout(() => { idx++; show(); }, correct ? 1400 : 2600);
    }
    submit.onclick = check;
    input.addEventListener('keydown', e => { if(e.key === 'Enter') check(); });
  }
  show();
}

/* Вправа: вибрати слово, яке пасує в речення */
function runGap(container, queue, allWords, onDone){
  const items = queue.map(w => ({ w, gap: makeGap(w) })).filter(x => x.gap);
  if(!items.length){
    container.innerHTML = `<div class="empty"><div class="big">Тут поки немає речень</div><p>Для цієї вправи потрібні слова з прикладами. Спробуй інші вправи.</p></div>`;
    return;
  }
  let idx = 0;
  function show(){
    if(idx >= items.length){ onDone(items.length); return; }
    const { w, gap } = items[idx];
    // спершу варіанти з того ж уроку — так вони схожіші й цікавіші
    const near = allWords.filter(x => x.id !== w.id && x.lesson_id && x.lesson_id === w.lesson_id);
    const far = allWords.filter(x => x.id !== w.id && !near.includes(x));
    // схожі за довжиною (одне слово ↔ одне слово, фраза ↔ фраза), щоб відповідь не вгадувалась
    const wc = s => mainEn(s).split(' ').length;
    const byLen = arr => shuffled(arr).sort((a,b) => Math.abs(wc(a.en) - wc(w.en)) - Math.abs(wc(b.en) - wc(w.en)));
    const pool = [...new Set([...byLen(near), ...byLen(far)].map(x => mainEn(x.en)).filter(e => e && normEn(e) !== normEn(gap.answer)))];
    const options = shuffled([gap.answer, ...pool.slice(0, 3)]);
    container.innerHTML = `
      <div class="quiz-wrap">
        <div class="progress-text">Речення ${idx+1} із ${items.length}</div>
        <div class="gap-sentence">${esc(gap.before)}<span class="gap-blank" id="gapBlank">&nbsp;</span>${esc(gap.after)}</div>
        <div class="gap-hint">${esc(w.ua)}</div>
        <div class="quiz-options">${options.map((o,i) => `<button class="quiz-option" data-i="${i}">${esc(o)}</button>`).join('')}</div>
      </div>`;
    container.querySelectorAll('.quiz-option').forEach(btn => {
      btn.onclick = async () => {
        container.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
        const correct = normEn(options[btn.dataset.i]) === normEn(gap.answer);
        btn.classList.add(correct ? 'correct' : 'wrong');
        if(!correct) container.querySelectorAll('.quiz-option').forEach(b => { if(normEn(options[b.dataset.i]) === normEn(gap.answer)) b.classList.add('correct'); });
        document.getElementById('gapBlank').textContent = gap.answer;
        speak(w.example);
        await gradeWord(w, correct);
        setTimeout(() => { idx++; show(); }, correct ? 1000 : 2000);
      };
    });
  }
  show();
}

/* ================= «ДРАБИНА» =================
   Що краще слово вивчене, то складніше завдання:
   рівень 0–1 → вибрати переклад; 2–3 → вставити в речення; 4–5 → написати своє речення (перевіряє AI). */
const BOT_FUNCTION_URL = SUPABASE_URL + '/functions/v1/TELEGRAM_BOT_TOKEN';
function ladderStep(w){
  const box = w.box || 0;
  if(box >= 4) return 'write';
  if(box >= 2 && makeGap(w)) return 'gap';
  return 'quiz';
}
const LADDER_LABEL = { quiz: '📚 переклад', gap: '🧩 встав у речення', write: '✍️ своє речення' };

function runLadder(container, queue, allWords, onDone){
  let idx = 0;
  const next = () => { idx++; show(); };
  function show(forceStep){
    if(idx >= queue.length){ onDone(queue.length); return; }
    const w = queue[idx];
    let step = forceStep || ladderStep(w);
    if(step === 'gap' && !makeGap(w)) step = 'quiz';
    container.innerHTML = `
      <div class="progress-text">Слово ${idx+1} із ${queue.length} · ${LADDER_LABEL[step]}</div>
      <div id="ladderEx"></div>`;
    const ex = container.querySelector('#ladderEx');
    if(step === 'write'){ writeSentenceStep(ex, w, next, () => show('gap')); return; }
    (step === 'gap' ? runGap : runQuiz)(ex, [w], allWords, next);
    ex.querySelectorAll('.progress-text').forEach(e => e.remove());
  }
  show();
}

function writeSentenceStep(ex, w, onNext, onEasier){
  ex.innerHTML = `
    <div class="quiz-wrap">
      <div class="quiz-word">${esc(w.en)} ${sayBtn(w.en)}</div>
      <div class="gap-hint">${esc(w.ua)}</div>
      <p class="small muted" style="text-align:center;margin:10px 0 8px;">Напиши своє речення з цим словом ✍️</p>
      <div class="field" style="margin-bottom:10px;"><textarea id="sentIn" rows="2" maxlength="300" placeholder="Твоє речення англійською…"></textarea></div>
      <div class="review-actions" id="sentActions">
        <button class="hard-btn" id="easierBtn">Інше завдання</button>
        <button class="easy-btn" id="checkBtn">Перевірити</button>
      </div>
      <div id="sentRes"></div>
    </div>`;
  const input = ex.querySelector('#sentIn'), res = ex.querySelector('#sentRes');
  const checkBtn = ex.querySelector('#checkBtn'), easierBtn = ex.querySelector('#easierBtn');
  input.focus();
  easierBtn.onclick = onEasier;
  const check = async () => {
    const sentence = input.value.trim();
    if(sentence.length < 3){ input.focus(); return; }
    checkBtn.disabled = easierBtn.disabled = input.disabled = true;
    checkBtn.textContent = 'Перевіряю…';
    let r = null;
    try{
      const { data: { session } } = await sb.auth.getSession();
      const resp = await fetch(BOT_FUNCTION_URL + '?action=check_sentence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY, Authorization: 'Bearer ' + (session?.access_token || '') },
        body: JSON.stringify({ word_id: w.id, sentence })
      });
      if(resp.ok) r = await resp.json();
    }catch(e){ console.error(e); }
    if(!r || r.error){
      res.innerHTML = `<div class="info-box" style="margin-top:10px;">Не вдалося перевірити речення 😕 Спробуй інше завдання з цим словом.</div>`;
      checkBtn.style.display = 'none';
      easierBtn.disabled = false;
      return;
    }
    w.box = r.box; w.due = r.due;
    const fixed = r.corrected && normEn(r.corrected) !== normEn(sentence) ? `<div class="ans-exp">✏️ <i>${esc(r.corrected)}</i></div>` : '';
    res.innerHTML = `
      <div class="info-box" style="margin-top:10px;">
        <div><b>${r.ok ? '✅' : '❌'}</b> ${esc(r.feedback)}</div>${fixed}
        ${r.ok ? '' : (w.example ? `<div class="ans-exp muted">Приклад: <i>${esc(w.example)}</i></div>` : '')}
      </div>
      <div class="review-actions"><button class="easy-btn" id="nextBtn">Далі</button></div>`;
    ex.querySelector('#sentActions').style.display = 'none';
    const nb = ex.querySelector('#nextBtn'); nb.focus(); nb.onclick = onNext;
  };
  checkBtn.onclick = check;
  input.addEventListener('keydown', e => { if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); check(); } });
}

/* ================= 🔊 ВИМОВА =================
   Голос браузера (британська англійська, якщо є). Кнопка: sayBtn('word'). */
const CAN_SPEAK = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
let _voice = null;
function pickVoice(){
  if(!CAN_SPEAK) return null;
  const vs = speechSynthesis.getVoices();
  const en = vs.filter(v => /^en[-_]/i.test(v.lang));
  _voice = en.find(v => /en[-_]GB/i.test(v.lang) && /google|natural|online/i.test(v.name))
        || en.find(v => /en[-_]GB/i.test(v.lang))
        || en.find(v => /en[-_]US/i.test(v.lang)) || en[0] || null;
  return _voice;
}
if(CAN_SPEAK){ pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text){
  if(!CAN_SPEAK || !text) return;
  const clean = String(text).replace(/\([^)]*\)/g, ' ').replace(/\bsb\b/g, 'somebody').replace(/\bsth\b/g, 'something').replace(/\s+/g, ' ').trim();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  const v = _voice || pickVoice();
  if(v){ u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
  u.rate = 0.9;
  speechSynthesis.speak(u);
}
function sayBtn(text, extraClass){
  if(!CAN_SPEAK || !text) return '';
  return `<button type="button" class="say-btn${extraClass ? ' ' + extraClass : ''}" data-say="${esc(text)}" title="Послухати" aria-label="Послухати вимову">🔊</button>`;
}
// один обробник на всю сторінку; capture — щоб натискання не перевертало картку
if(typeof document !== 'undefined') document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('[data-say]');
  if(!b) return;
  e.preventDefault(); e.stopPropagation();
  speak(b.dataset.say);
}, true);

function boxDots(box){
  return `<div class="box-dots" title="Рівень ${box} з ${MAX_BOX}">${Array.from({length: MAX_BOX+1}).map((_,i) => `<span class="box-dot ${i<=box?'filled':''}"></span>`).join('')}</div>`;
}

/* ================= TELEGRAM-СПОВІЩЕННЯ =================
   Показується, лише коли в базі вже запущено telegram-setup.sql
   (у профілі є поле telegram_chat_id). */
function telegramReady(me){ return !!me && Object.prototype.hasOwnProperty.call(me, 'telegram_chat_id'); }
function telegramBoxHtml(me, opts = {}){
  if(!telegramReady(me)) return '';
  const on = !!me.telegram_chat_id;
  const what = opts.teacher
    ? 'Бот напише, коли учень виконає завдання чи повторення.'
    : 'Бот напише, коли викладач дасть нове завдання чи залишить коментар, і нагадає про слова на повторення.';
  return `
    <div class="tg-box ${on ? 'on' : ''}" id="tgBox">
      <div class="tg-text">
        <b>🔔 Сповіщення в Telegram${on ? ' — підключено ✓' : ''}</b>
        <div class="small muted">${what}</div>
        <div class="tg-link" hidden></div>
      </div>
      ${on
        ? `<button class="btn secondary small" type="button" data-tg-off>Вимкнути</button>`
        : `<button class="btn small" type="button" data-tg-on>Підключити Telegram</button>`}
    </div>`;
}
function bindTelegram(container, me, rerender){
  const box = container.querySelector('#tgBox');
  if(!box) return;
  const onBtn = box.querySelector('[data-tg-on]');
  if(onBtn) onBtn.onclick = async () => {
    onBtn.disabled = true;
    const { data, error } = await sb.rpc('telegram_new_link_code');
    onBtn.disabled = false;
    if(error || !data){ console.error(error); toast('Не вдалося підключити. Спробуйте пізніше.'); return; }
    if(!data.bot){ toast('Бот ще не налаштований викладачем'); return; }
    const url = `https://t.me/${data.bot}?start=${data.code}`;
    const link = box.querySelector('.tg-link');
    link.hidden = false;
    link.innerHTML = `<a class="btn btn-review small" href="${url}" target="_blank" rel="noopener">Відкрити бота і натиснути «Start» ↗</a>
      <div class="small muted" style="margin-top:6px;">Після цього поверніться сюди і <a href="#" data-tg-check>оновіть статус</a>.</div>`;
    onBtn.hidden = true;
    link.querySelector('[data-tg-check]').onclick = async (e) => {
      e.preventDefault();
      const { data: p } = await sb.from('profiles').select('telegram_chat_id').eq('id', me.id).single();
      if(p && p.telegram_chat_id){ me.telegram_chat_id = p.telegram_chat_id; toast('Telegram підключено ✓'); rerender(); }
      else toast('Ще не підключено — відкрийте бота і натисніть «Start»');
    };
  };
  const offBtn = box.querySelector('[data-tg-off]');
  if(offBtn) offBtn.onclick = async () => {
    if(!confirm('Вимкнути сповіщення в Telegram?')) return;
    const { error } = await sb.rpc('telegram_unlink');
    if(error){ toast('Не вдалося вимкнути'); return; }
    me.telegram_chat_id = null;
    toast('Сповіщення вимкнено');
    rerender();
  };
}
