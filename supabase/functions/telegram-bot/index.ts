// =====================================================================
//  TELEGRAM-БОТ кабінету (Supabase Edge Function «telegram-bot»)
//  Отримує:
//   • повідомлення від Telegram (/start КОД — підключення, /stop — відключення)
//   • події з бази (нове завдання, коментар, виконане завдання, щоденне нагадування)
//  Секрет TELEGRAM_BOT_TOKEN додається в Supabase → Edge Functions → Secrets.
//  SUPABASE_URL і SUPABASE_SERVICE_ROLE_KEY Supabase дає функції сам.
//  У налаштуваннях функції вимкніть «Verify JWT» (Telegram надсилає запити без нього).
// =====================================================================
import { createClient } from 'npm:@supabase/supabase-js@2';

const TOKEN = Deno.env.get('TELEGRAM_BOT_TOKEN') ?? '';
const SITE = 'https://mykolastovpiuk.github.io/my-tutor-site/';
const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
  auth: { persistSession: false },
});

type Cfg = { function_url: string; hook_secret: string; bot_username: string | null };
let cfgCache: Cfg | null = null;
async function cfg(): Promise<Cfg> {
  if (cfgCache) return cfgCache;
  const { data, error } = await sb.from('bot_config').select('*').eq('id', 1).single();
  if (error || !data) throw new Error('bot_config не знайдено — запустіть telegram-setup.sql');
  cfgCache = data as Cfg;
  return cfgCache;
}

const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function tg(method: string, payload: Record<string, unknown>) {
  const r = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const j = await r.json().catch(() => ({}));
  if (!j.ok) console.error(method, j);
  return j;
}

async function send(chatId: number | string, text: string, button?: { text: string; url: string } | null, markup?: Record<string, unknown>) {
  const res = await tg('sendMessage', {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    ...(markup ? { reply_markup: markup } : button ? { reply_markup: { inline_keyboard: [[button]] } } : {}),
  });
  // учень заблокував бота → відключаємо, щоб не писати даремно
  if (!res.ok && res.error_code === 403) {
    await sb.from('profiles').update({ telegram_chat_id: null }).eq('telegram_chat_id', chatId);
  }
  return res;
}

const cabinetBtn = { text: 'Відкрити кабінет', url: SITE + 'cabinet.html' };
const firstName = (n: string | null) => (n || '').trim().split(/\s+/)[0] || '';
const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
};

/* ---------------- Розклад (та сама логіка, що на сторінці «Розклад і оплати») ---------------- */
const WD = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'нд'];
const MGEN = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
const isoWd = (ds: string) => { const [y, m, d] = ds.split('-').map(Number); const w = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); return w === 0 ? 7 : w; };
const addDays = (ds: string, n: number) => { const [y, m, d] = ds.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
const kyivToday = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Kyiv' });
const fmtDay = (ds: string) => { const [, m, d] = ds.split('-').map(Number); return `${WD[isoWd(ds) - 1]}, ${d} ${MGEN[m - 1]}`; };
const fmtWhen = (ds: string, t: string) => `${fmtDay(ds)}, ${t}`;
// deno-lint-ignore no-explicit-any
type Any = any;
function slotsOn(s: Any, d: string) { let sl = s.slots || [], best = ''; for (const c of (s.schedule || [])) if (c.from && c.from <= d && c.from >= best) { best = c.from; sl = c.slots || []; } return sl; }
const pausedOn = (s: Any, d: string) => (s.pauses || []).some((p: Any) => p.from && p.from <= d && (!p.to || d <= p.to));
const regId = (sid: string, d: string, t: string) => `r_${sid}_${d}_${String(t).replace(':', '')}`;
async function crmData(from: string, to: string, studentId?: string) {
  let qs = sb.from('crm_students').select('id,data');
  if (studentId) qs = qs.eq('id', studentId);
  let ql = sb.from('crm_lessons').select('id,data').gte('data->>date', from).lte('data->>date', to);
  if (studentId) ql = ql.eq('data->>studentId', studentId);
  const [{ data: st }, { data: le }] = await Promise.all([qs, ql]);
  return { students: Object.fromEntries((st || []).map((r: Any) => [r.id, r.data])), lessons: le || [] };
}
function genLessons(students: Record<string, Any>, overrides: Any[], from: string, to: string) {
  const map = new Map<string, Any>();
  for (const [sid, s] of Object.entries(students)) {
    for (let ds = from; ds <= to; ds = addDays(ds, 1)) {
      if (s.start && ds < s.start) continue;
      if (s.end && ds > s.end) continue;
      if (pausedOn(s, ds)) continue;
      for (const sl of slotsOn(s, ds)) {
        if (!sl.time || isoWd(ds) !== Number(sl.wd)) continue;
        const id = regId(sid, ds, sl.time);
        map.set(id, { id, studentId: sid, date: ds, time: sl.time, kind: 'regular', status: 'planned' });
      }
    }
  }
  for (const o of overrides) if (o.data.date >= from && o.data.date <= to) map.set(o.id, { ...(map.get(o.id) || {}), ...o.data, id: o.id });
  return [...map.values()].filter((l) => students[l.studentId]).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
}
const fmtSlots = (a: Any[]) => (a || []).slice().sort((x, y) => x.wd - y.wd || x.time.localeCompare(y.time)).map((x) => `${WD[x.wd - 1]} ${x.time}`).join(' · ');
function lessonLine(l: Any, withName = '') {
  const who = withName ? ` — ${esc(withName)}` : '';
  const tag = l.kind === 'makeup' ? ' <i>(перенесений урок)</i>' : l.kind === 'extra' ? ' <i>(додатковий)</i>' : '';
  if (l.status === 'moved') return `• <s>${fmtWhen(l.date, l.time)}</s>${who} → перенесено на ${l.movedTo ? fmtWhen(l.movedTo.date, l.movedTo.time) : '—'}`;
  if (l.status === 'cancelled' || l.status === 'cancelled_paid') return `• <s>${fmtWhen(l.date, l.time)}</s>${who} ❌ скасовано`;
  if (l.status === 'done') return `• ${fmtWhen(l.date, l.time)}${who} ✔️ проведено`;
  return `• <b>${fmtWhen(l.date, l.time)}</b>${who}${tag}`;
}
async function crmStudentOf(profileId: string) {
  const { data } = await sb.from('crm_students').select('id,data').eq('data->>profileId', profileId).order('id').limit(1);
  return data && data[0] ? data[0] as { id: string; data: Any } : null;
}

async function studentSchedule(profileId: string) {
  const crm = await crmStudentOf(profileId);
  if (!crm) return 'Твій розклад ще не підключено до кабінету. Напиши викладачу 🙂';
  const from = kyivToday(), to = addDays(from, 13);
  const { students, lessons } = await crmData(from, to, crm.id);
  const list = genLessons(students, lessons, from, to);
  const s = crm.data;
  const paused = pausedOn(s, from);
  let text = `📅 <b>Твій розклад</b>\n`;
  text += paused ? `⏸ Зараз пауза в заняттях\n` : `Постійно: ${fmtSlots(slotsOn(s, from)) || 'без сталого розкладу'}\n`;
  text += `\n<b>Найближчі 2 тижні:</b>\n${list.length ? list.map((l) => lessonLine(l)).join('\n') : 'уроків немає'}`;
  const { data: reqs } = await sb.from('lesson_requests').select('*').eq('profile_id', profileId).eq('status', 'pending');
  if (reqs && reqs.length) text += `\n\n⏳ <b>Чекають підтвердження:</b>\n` + reqs.map(requestLine).join('\n');
  return text;
}
function requestLine(r: Any) {
  return r.kind === 'move'
    ? `• перенести ${fmtWhen(r.lesson_date, r.lesson_time)} → ${fmtWhen(r.new_date, r.new_time)}`
    : `• скасувати ${fmtWhen(r.lesson_date, r.lesson_time)}`;
}
async function teacherDay(ds: string) {
  const { students, lessons } = await crmData(ds, ds);
  const list = genLessons(students, lessons, ds, ds);
  const head = `📅 <b>${ds === kyivToday() ? 'Сьогодні' : 'Завтра'}, ${fmtDay(ds)}</b>`;
  if (!list.length) return `${head}\nУроків немає 🎉`;
  const active = list.filter((l) => l.status !== 'moved' && l.status !== 'cancelled' && l.status !== 'cancelled_paid');
  return `${head} — ${active.length} ${plural(active.length, 'урок', 'уроки', 'уроків')}\n\n` +
    list.map((l) => {
      const n = esc(students[l.studentId]?.name || '?');
      if (l.status === 'moved') return `<s>${l.time} ${n}</s> → ${l.movedTo ? fmtWhen(l.movedTo.date, l.movedTo.time) : ''}`;
      if (l.status === 'cancelled' || l.status === 'cancelled_paid') return `<s>${l.time} ${n}</s> ❌`;
      return `<b>${l.time}</b> ${n}${l.kind === 'makeup' ? ' <i>(відпрацювання)</i>' : l.kind === 'extra' ? ' <i>(дод.)</i>' : ''}${l.status === 'done' ? ' ✔️' : ''}`;
    }).join('\n');
}

/* ---------------- Кнопки ---------------- */
const BTN = { sched: '📅 Мій розклад', move: '🔁 Перенести урок', cab: '🏠 Кабінет', speak: '✍️ Завдання в чаті', rand: '🎲 Питання', words: '📚 Слова', test: '📝 Тест', chat: '💬 Розмова', today: '📅 Сьогодні', tomorrow: '📅 Завтра', reqs: '📨 Запити' };
const OLD_BTN_CAB = '📚 Кабінет';   // стара назва кнопки — у когось ще може бути стара клавіатура
const studentKb = { keyboard: [[{ text: BTN.sched }, { text: BTN.move }], [{ text: BTN.speak }, { text: BTN.rand }], [{ text: BTN.words }, { text: BTN.test }], [{ text: BTN.chat }, { text: BTN.cab }]], resize_keyboard: true, is_persistent: true };
const teacherKb = { keyboard: [[{ text: BTN.today }, { text: BTN.tomorrow }], [{ text: BTN.reqs }]], resize_keyboard: true, is_persistent: true };
const scheduleBtn = { text: 'Перенести урок у кабінеті', url: SITE + 'cabinet.html#schedule' };

function requestButtons(r: Any) {
  return r.kind === 'move'
    ? [[{ text: '✅ Перенести', callback_data: `rq:${r.id}:a` }, { text: '❌ Відхилити', callback_data: `rq:${r.id}:d` }]]
    : [[{ text: '🚫 Скасувати', callback_data: `rq:${r.id}:c` }, { text: '💰 Скасувати з оплатою', callback_data: `rq:${r.id}:p` }],
       [{ text: '❌ Відхилити', callback_data: `rq:${r.id}:d` }]];
}
async function requestText(r: Any) {
  const p = await profile(r.profile_id);
  const who = `<b>${esc(p?.full_name || 'Учень')}</b>`;
  let t = r.kind === 'move'
    ? `🔁 ${who} просить перенести урок\n${fmtWhen(r.lesson_date, r.lesson_time)} → <b>${fmtWhen(r.new_date, r.new_time)}</b>`
    : `🚫 ${who} не зможе прийти на урок\n<b>${fmtWhen(r.lesson_date, r.lesson_time)}</b>`;
  if (r.note) t += `\n💬 ${esc(r.note)}`;
  return t;
}
async function isTeacherChat(chatId: number) {
  const { data } = await sb.from('profiles').select('id').eq('role', 'teacher').eq('telegram_chat_id', chatId).limit(1);
  return !!(data && data.length);
}

async function profile(id: string) {
  const { data } = await sb.from('profiles').select('id, full_name, telegram_chat_id, active').eq('id', id).single();
  return data as { id: string; full_name: string; telegram_chat_id: number | null; active: boolean } | null;
}
async function teacherChats(): Promise<number[]> {
  const { data } = await sb.from('profiles').select('telegram_chat_id').eq('role', 'teacher').not('telegram_chat_id', 'is', null);
  return (data || []).map((r: { telegram_chat_id: number }) => r.telegram_chat_id);
}

/* ---------------- 📝 Розшифровка голосових + помилки (Groq) ---------------- */
const GROQ_KEY = Deno.env.get('GROQ_API_KEY') ?? '';
const GROQ_STT_MODEL = Deno.env.get('GROQ_STT_MODEL') || 'whisper-large-v3';
const GROQ_TEXT_MODEL = Deno.env.get('GROQ_TEXT_MODEL') || 'openai/gpt-oss-120b';

async function groqTranscribe(path: string): Promise<string | null> {
  const { data: blob, error } = await sb.storage.from('voice-answers').download(path);
  if (error || !blob) { console.error('download', path, error); return null; }
  const fd = new FormData();
  // Telegram дає .oga/.opus — для Groq це має бути .ogg (формат той самий)
  let fname = path.split('/').pop() || 'voice.ogg';
  fname = fname.replace(/\.(oga|opus)$/i, '.ogg');
  if (!/\.(flac|mp3|mp4|mpeg|mpga|m4a|ogg|wav|webm)$/i.test(fname)) fname += '.ogg';
  const type = /\.ogg$/i.test(fname) ? 'audio/ogg' : (blob.type || 'application/octet-stream');
  fd.append('file', new File([blob], fname, { type }));
  fd.append('model', GROQ_STT_MODEL);
  fd.append('language', 'en');
  fd.append('temperature', '0');
  fd.append('response_format', 'json');
  // підказка, щоб модель не «виправляла» помилки учня
  fd.append('prompt', 'Umm, so... I go there yesterday and, uh, we was very happy. Transcribe exactly as spoken, with mistakes.');
  const r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
    method: 'POST', headers: { Authorization: `Bearer ${GROQ_KEY}` }, body: fd });
  if (!r.ok) { console.error('groq stt', r.status, await r.text()); return null; }
  const j = await r.json();
  return String(j.text || '').trim();
}

type AiFeedback = { mistakes: { wrong: string; right: string; note: string }[]; better: string; comment: string };

async function groqFeedback(level: string, items: { n: number; q: string; transcript: string }[]): Promise<Record<number, AiFeedback>> {
  const system =
    `You help an English teacher check students' spoken answers. Student level: ${level || 'unknown'}.\n` +
    'You get each question and an automatic transcript of the student\'s spoken answer.\n' +
    'Find real language mistakes: grammar, tenses, word choice, word order, prepositions, articles, collocations.\n' +
    'Ignore filler words (um, uh), self-corrections, punctuation, capital letters and obvious transcription noise. ' +
    'Do not change correct but simple language. Max 5 most important mistakes per answer.\n' +
    '"note" — in Ukrainian, very short (max 8 words). ' +
    '"better" — the whole answer in English with minimal corrections. ' +
    '"comment" — one short sentence in Ukrainian for the teacher: does it answer the question, fluency, vocabulary range.\n' +
    'If the transcript is empty or not English, return no mistakes and say so in comment.\n' +
    'Return only JSON: {"items":[{"n":1,"mistakes":[{"wrong":"","right":"","note":""}],"better":"","comment":""}]}';
  const user = items.map((i) => `#${i.n}\nQuestion: ${i.q}\nTranscript: ${i.transcript || '(empty)'}`).join('\n\n');
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${GROQ_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: GROQ_TEXT_MODEL, temperature: 0.2, max_completion_tokens: 4000,
      response_format: { type: 'json_object' },
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }),
  });
  if (!r.ok) { console.error('groq text', r.status, await r.text()); return {}; }
  const j = await r.json();
  const out: Record<number, AiFeedback> = {};
  try {
    const parsed = JSON.parse(j.choices?.[0]?.message?.content || '{}');
    for (const it of parsed.items || []) {
      out[Number(it.n)] = {
        mistakes: (it.mistakes || []).filter((m: Any) => m && m.wrong && m.right)
          .map((m: Any) => ({ wrong: String(m.wrong), right: String(m.right), note: String(m.note || '') })).slice(0, 5),
        better: String(it.better || ''),
        comment: String(it.comment || ''),
      };
    }
  } catch (e) { console.error('groq json', e); }
  return out;
}

function chunkMessages(parts: string[], limit = 3800): string[] {
  const out: string[] = [];
  let cur = '';
  for (const p of parts) {
    if (cur && (cur + '\n\n' + p).length > limit) { out.push(cur); cur = ''; }
    cur = cur ? cur + '\n\n' + p : p;
  }
  if (cur) out.push(cur);
  return out;
}

async function transcribeAttempt(attemptId: number, notify = true) {
  if (!GROQ_KEY) return;
  const { data: a } = await sb.from('cabinet_attempts').select('*').eq('id', attemptId).maybeSingle();
  if (!a) return;
  const answers: Any[] = Array.isArray(a.answers) ? a.answers : [];
  const todo = answers.map((r, i) => ({ r, i }))
    .filter(({ r }) => r.type === 'voice' && r.given && r.given !== 'preview' && !r.transcript);
  if (!todo.length) return;

  for (const t of todo) t.r.transcript = (await groqTranscribe(t.r.given)) ?? '';
  const { data: p } = await sb.from('profiles').select('full_name, level').eq('id', a.student_id).maybeSingle();
  const items = todo.filter((t) => t.r.transcript).map((t) => ({ n: t.i + 1, q: String(t.r.q || ''), transcript: t.r.transcript }));
  const fb = items.length ? await groqFeedback(p?.level || '', items) : {};
  for (const t of todo) if (fb[t.i + 1]) t.r.ai = fb[t.i + 1];

  // перечитуємо й оновлюємо лише голосові відповіді (раптом викладач щось уже змінив)
  const { data: fresh } = await sb.from('cabinet_attempts').select('answers').eq('id', attemptId).maybeSingle();
  const merged: Any[] = Array.isArray(fresh?.answers) ? fresh.answers : answers;
  for (const t of todo) if (merged[t.i]) { merged[t.i].transcript = t.r.transcript; if (t.r.ai) merged[t.i].ai = t.r.ai; }
  await sb.from('cabinet_attempts').update({ answers: merged }).eq('id', attemptId);

  if (!notify) return;
  const chats = await teacherChats();
  if (!chats.length) return;
  const parts = todo.map(({ r, i }) => {
    let s = `❓ <b>${i + 1}.</b> ${esc(r.q)}\n🗣 ${r.transcript ? '«' + esc(r.transcript) + '»' : '<i>не вдалося розпізнати</i>'}`;
    const ai: AiFeedback | undefined = r.ai;
    if (ai?.mistakes.length) s += '\n' + ai.mistakes.map((m) => `✏️ <s>${esc(m.wrong)}</s> → <b>${esc(m.right)}</b>${m.note ? ' — ' + esc(m.note) : ''}`).join('\n');
    else if (ai) s += '\n✅ помилок не знайдено';
    if (ai?.comment) s += `\n💡 <i>${esc(ai.comment)}</i>`;
    return s;
  });
  const head = `📝 <b>${esc(p?.full_name || 'Учень')}</b> · «${esc(a.title)}» — розшифровка\n<i>(автоматично, варто перевірити)</i>`;
  const msgs = chunkMessages([head, ...parts]);
  for (const chat of chats) {
    for (let k = 0; k < msgs.length; k++) {
      await send(chat, msgs[k], k === msgs.length - 1 ? { text: 'Переглянути відповіді', url: SITE + 'teacher.html#' + a.student_id } : undefined);
    }
  }
}

// Довга робота: відповідаємо одразу, а розшифровуємо у фоні
function runInBackground(p: Promise<unknown>) {
  const er = (globalThis as Any).EdgeRuntime;
  const safe = p.catch((e) => console.error('background', e));
  if (er?.waitUntil) er.waitUntil(safe);
  return er?.waitUntil ? Promise.resolve() : safe;
}

/* ---------------- ⏰ Нагадування про урок за годину ---------------- */
function kyivNowMinutes(): { date: string; min: number } {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit', hour12: false })
    .formatToParts(new Date());
  const h = Number(p.find((x) => x.type === 'hour')?.value || 0) % 24;
  const m = Number(p.find((x) => x.type === 'minute')?.value || 0);
  return { date: kyivToday(), min: h * 60 + m };
}
const REMIND_BEFORE_MIN = 60;

async function remindLessons() {
  const now = kyivNowMinutes();
  const tomorrow = addDays(now.date, 1);
  const { students, lessons } = await crmData(now.date, tomorrow);
  const list = genLessons(students, lessons, now.date, tomorrow);
  for (const l of list) {
    if (l.status && l.status !== 'planned') continue;
    if (!l.time) continue;
    const [h, m] = String(l.time).split(':').map(Number);
    const left = (l.date === now.date ? 0 : 1440) + h * 60 + m - now.min;
    if (left <= 0 || left > REMIND_BEFORE_MIN) continue;
    const s = students[l.studentId];
    if (!s?.profileId) continue;
    const p = await profile(s.profileId);
    if (!p?.telegram_chat_id || p.active === false) continue;
    // запам'ятовуємо, щоб не надіслати двічі (якщо урок перенесуть — ключ зміниться)
    const { error } = await sb.from('bot_reminders_sent').insert({ id: `${l.id}|${l.date}|${l.time}` });
    if (error) continue;   // уже надсилали
    const when = l.date === now.date ? `сьогодні о <b>${esc(l.time)}</b>` : `завтра о <b>${esc(l.time)}</b>`;
    const mins = left >= 55 ? 'через годину' : `через ${left} хв`;
    const link = String(s.lessonLink || '').trim();
    await send(p.telegram_chat_id,
      `⏰ Нагадування: урок ${when} — ${mins}.\nПідготуй навушники й зайди трохи раніше 😉`,
      /^https?:\/\//.test(link) ? { text: '▶️ Відкрити урок', url: link } : null);
  }
}

/* ---------------- 📝 Тест по юніту (10 випадкових питань з повторення юніту на сайті) ---------------- */
const REVIEW_FILES = ['lesson-reviews.js', 'a1-lesson-reviews.js', 'b1plus-lesson-reviews.js', 'b2-lesson-reviews.js',
  'a2-unit-reviews.js', 'b1-unit-reviews.js', 'b1plus-unit-reviews.js'];
const TEST_SIZE = 10;
let reviewsCache: { at: number; list: Any[]; findLessonReview: (t: string, lv: string) => Any } | null = null;

// Вправи беремо прямо з файлів сайту — нічого не треба дублювати
async function loadReviews() {
  if (reviewsCache && Date.now() - reviewsCache.at < 3600_000) return reviewsCache;
  const srcs = await Promise.all(REVIEW_FILES.map((f) =>
    fetch(SITE + 'assets/' + f + '?t=' + Date.now()).then((r) => (r.ok ? r.text() : '')).catch(() => '')));
  const body = srcs.join('\n;\n') + '\n;return { list: LESSON_REVIEWS, findLessonReview };';
  const res = new Function('window', 'document', body)({}, undefined);
  reviewsCache = { at: Date.now(), list: res.list, findLessonReview: res.findLessonReview };
  return reviewsCache;
}
function mdToHtml(s: string) {
  return esc(String(s || '')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
}
function testNorm(s: string) {
  return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:]/g, '').trim().replace(/\s+/g, ' ');
}

// Юніт = повторення юніту (R1…R8) або, якщо його немає (напр. B2), — уроки nA–nD разом
function unitReview(R: { list: Any[] }, level: string, n: number): Any | null {
  const r = R.list.find((x: Any) => x.level === level && x.lesson === 'R' + n);
  if (r) return r;
  const parts = R.list.filter((x: Any) => x.level === level && new RegExp('^' + n + '[A-E]$').test(x.lesson));
  if (!parts.length) return null;
  return { level, lesson: 'R' + n, title: `${level} · Unit ${n} Review`,
    sections: parts.flatMap((p: Any) => p.sections.map((s: Any) => ({ ...s, title: `${p.lesson} · ${s.title || ''}` }))) };
}

async function availableUnits(profileId: string, level: string) {
  const R = await loadReviews();
  const { data: ls } = await sb.from('cabinet_lessons').select('title').eq('student_id', profileId).eq('status', 'done');
  const units = new Map<string, { level: string; n: number }>();
  for (const l of ls || []) {
    const r = R.findLessonReview(l.title, level);
    const m = r && String(r.lesson).match(/^(\d{1,2})D$/i);
    if (!m) continue;
    const n = Number(m[1]);
    if (unitReview(R, r.level, n)) units.set(r.level + ':' + n, { level: r.level, n });
  }
  return [...units.values()].sort((a, b) => a.level.localeCompare(b.level) || a.n - b.n);
}

async function testMenu(chatId: number, profileId: string, level: string) {
  let units: { level: string; n: number }[] = [];
  try { units = await availableUnits(profileId, level); } catch (e) { console.error('reviews', e); }
  if (!units.length) {
    await send(chatId, '📝 Тести по юнітах з\'являться, коли ти пройдеш останній урок юніту (наприклад, <b>1D</b>) 🙂', null, studentKb);
    return;
  }
  const { data: att } = await sb.from('cabinet_attempts').select('review_key, score, total')
    .eq('student_id', profileId).like('review_key', 'unit:%').order('created_at', { ascending: false }).limit(200);
  const best = new Map<string, string>();
  for (const a of att || []) {
    const k = String(a.review_key);
    const cur = best.get(k);
    const pct = a.total ? a.score / a.total : 0;
    if (!cur || pct > Number(cur.split('|')[0])) best.set(k, `${pct}|${a.score}/${a.total}`);
  }
  const btns = units.map((u) => {
    const b = best.get(`unit:${u.level}R${u.n}`);
    return { text: `${u.level} · Unit ${u.n}${b ? ' · ' + b.split('|')[1] : ''}`, callback_data: `tu:${u.level}:${u.n}` };
  });
  const rows: Any[] = [];
  for (let i = 0; i < btns.length; i += 2) rows.push(btns.slice(i, i + 2));
  await send(chatId, `📝 <b>Тест по юніту</b>\n\nОбери юніт — буде ${TEST_SIZE} випадкових питань з лексики й граматики (≈5 хвилин).`, null, { inline_keyboard: rows });
}

async function startTest(chatId: number, profileId: string, level: string, n: number) {
  const R = await loadReviews();
  const r = unitReview(R, level, n);
  if (!r) { await send(chatId, 'Не знайшов цей юніт 😕'); return; }
  const all: Any[] = [];
  for (const s of r.sections) for (const it of s.items || [])
    if (it.type === 'choice' || it.type === 'gap') all.push({ ...it, section: s.title || '' });
  const items = shuffle(all).slice(0, TEST_SIZE);
  if (!items.length) { await send(chatId, 'У цьому юніті поки немає вправ 😕'); return; }
  const extra = { key: `unit:${level}R${n}`, title: r.title, items, i: 0, answers: [] as Any[] };
  await sb.from('bot_sessions').upsert({ chat_id: chatId, profile_id: profileId, task_id: null, kind: 'test', extra,
    step: 0, answers: [], updated_at: new Date().toISOString() });
  await send(chatId, `📝 <b>${esc(r.title)}</b>\n${items.length} питань. /skip — пропустити питання, /cancel — вийти.`);
  await askTest(chatId, extra);
}

async function askTest(chatId: number, x: Any) {
  const it = x.items[x.i];
  const head = `📝 <b>${x.i + 1}/${x.items.length}</b>\n\n${mdToHtml(it.q)}`;
  if (it.type === 'choice') {
    const long = it.options.some((o: string) => o.length > 18);
    const btns = it.options.map((o: string, k: number) => ({ text: short(o, 60), callback_data: `tq:${x.i}:${k}` }));
    const rows: Any[] = [];
    for (let k = 0; k < btns.length; k += long ? 1 : 2) rows.push(btns.slice(k, k + (long ? 1 : 2)));
    await send(chatId, head, null, { inline_keyboard: rows });
  } else {
    await send(chatId, `${head}${it.hint ? `\n<i>(${esc(it.hint)})</i>` : ''}\n\nНапиши відповідь повідомленням 👇`);
  }
}

// Записує відповідь (у форматі сайту — щоб працювала «Робота над помилками») і йде далі
async function answerTest(chatId: number, sess: Any, given: string, msgIdToEdit?: number) {
  const x = sess.extra;
  const it = x.items[x.i];
  let ok: boolean, shown: string;
  if (it.type === 'choice') { shown = it.options[it.answer]; ok = given !== '' && testNorm(given) === testNorm(shown); }
  else { shown = it.answer[0]; ok = given !== '' && it.answer.map(testNorm).includes(testNorm(given)); }
  const rec: Any = { n: x.i + 1, section: it.section, type: it.type, q: it.q, given, expected: shown, ok, explain: it.explain || '' };
  if (it.type === 'choice') rec.options = it.options.slice();
  else rec.accept = it.answer.slice();
  x.answers.push(rec);
  x.i++;
  await sb.from('bot_sessions').update({ extra: x, updated_at: new Date().toISOString() }).eq('chat_id', chatId);

  const verdict = ok ? '✅ Правильно!' : `❌ ${given ? `<s>${esc(given)}</s> → ` : ''}<b>${esc(shown)}</b>`;
  const explain = it.explain ? `\n💡 ${mdToHtml(it.explain)}` : '';
  if (msgIdToEdit) {
    await tg('editMessageText', { chat_id: chatId, message_id: msgIdToEdit, parse_mode: 'HTML',
      text: `📝 <b>${x.i}/${x.items.length}</b>\n\n${mdToHtml(it.q)}\n\n${verdict}${explain}` });
  } else {
    await send(chatId, `${verdict}${explain}`);
  }
  if (x.i < x.items.length) { await askTest(chatId, x); return; }
  await finishTest(chatId, sess.profile_id, x);
}

async function finishTest(chatId: number, profileId: string, x: Any) {
  await sb.from('bot_sessions').delete().eq('chat_id', chatId);
  const score = x.answers.filter((a: Any) => a.ok).length, total = x.answers.length;
  // completed = true → тригер сам повідомить викладача
  const { error } = await sb.from('cabinet_attempts').insert({ student_id: profileId, task_id: null, review_key: x.key,
    title: `${x.title} (тест у боті)`, answers: x.answers, score, total, open_count: 0, completed: true });
  if (error) console.error(error);
  const pct = total ? score / total : 0;
  const mood = pct >= 0.9 ? '🏆 Чудово!' : pct >= 0.7 ? '💪 Добре!' : pct >= 0.5 ? '🙂 Непогано, але є над чим попрацювати.' : '📖 Варто ще раз повторити правила юніту.';
  const wrong = x.answers.filter((a: Any) => !a.ok);
  const list = wrong.length
    ? '\n\n<b>Помилки:</b>\n' + wrong.map((a: Any) => `• ${mdToHtml(a.q)} → <b>${esc(a.expected)}</b>`).join('\n') +
      '\n\nЦі питання з\'являться в «Роботі над помилками» в кабінеті.'
    : '';
  const [lv, rn] = String(x.key).replace('unit:', '').split('R');
  await send(chatId, `🏁 <b>${score} з ${total}</b> — ${mood}${list}`, null, { inline_keyboard: [
    [{ text: '🔁 Ще раз (інші питання)', callback_data: `tu:${lv}:${rn}` }],
    [{ text: '📝 Інший юніт', callback_data: 'tm' }, cabinetBtn]] });
}

async function onTestCallback(cq: Any, chatId: number) {
  await tg('answerCallbackQuery', { callback_query_id: cq.id });
  const { data: me } = await sb.from('profiles').select('id, level').eq('telegram_chat_id', chatId).limit(1);
  const user = me && me[0];
  if (!user) return;
  const data = String(cq.data);
  if (data === 'tm') { await testMenu(chatId, user.id, user.level); return; }
  const u = data.match(/^tu:([^:]+):(\d+)$/);
  if (u) {
    const { data: sess } = await sb.from('bot_sessions').select('kind').eq('chat_id', chatId).maybeSingle();
    if (sess && sess.kind !== 'test' && sess.kind !== 'random' && sess.kind !== 'word') {
      await send(chatId, 'Спершу заверши завдання в чаті або напиши /cancel 🙂'); return;
    }
    await tg('editMessageReplyMarkup', { chat_id: chatId, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [] } });
    await startTest(chatId, user.id, u[1], Number(u[2]));
    return;
  }
  const q = data.match(/^tq:(\d+):(\d+)$/);
  if (!q) return;
  const { data: sess } = await sb.from('bot_sessions').select('*').eq('chat_id', chatId).maybeSingle();
  if (!sess || sess.kind !== 'test' || sess.extra?.i !== Number(q[1])) return;   // стара кнопка
  const it = sess.extra.items[sess.extra.i];
  await answerTest(chatId, sess, String(it.options?.[Number(q[2])] ?? ''), cq.message.message_id);
}

/* ---------------- 🎤 Вимова: учень вимовляє слово, розшифровка перевіряє ---------------- */
const SAY_ROUND = 5;
const sayKb = (extra: Any[] = []) => ({ inline_keyboard: [...extra, [{ text: '⏭ Далі', callback_data: 'sy:skip' }, { text: '⏹ Досить', callback_data: 'sy:stop' }]] });

async function sttTelegramVoice(msg: Any, hint = ''): Promise<string | null> {
  const media = msg.voice || msg.audio || msg.video_note;
  const f = await tg('getFile', { file_id: media.file_id });
  if (!f.ok) return null;
  const bin = await fetch(`https://api.telegram.org/file/bot${TOKEN}/${f.result.file_path}`).then((r) => r.arrayBuffer());
  const fd = new FormData();
  fd.append('file', new File([bin], msg.video_note ? 'say.mp4' : 'say.ogg', { type: msg.video_note ? 'video/mp4' : 'audio/ogg' }));
  fd.append('model', GROQ_STT_MODEL);
  fd.append('language', 'en');
  fd.append('temperature', '0');
  fd.append('response_format', 'json');
  if (hint) fd.append('prompt', hint);
  const r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
    method: 'POST', headers: { Authorization: `Bearer ${GROQ_KEY}` }, body: fd });
  if (!r.ok) { console.error('groq say', r.status, await r.text()); return null; }
  return String((await r.json()).text || '').trim();
}

async function startSay(chatId: number, profileId: string) {
  if (!GROQ_KEY) { await send(chatId, 'Тренування вимови зараз недоступне 😕'); return; }
  const { data: rows } = await sb.from('cabinet_words').select('id, en, box').eq('student_id', profileId).limit(500);
  const pool = (rows || []).filter((w: Any) => mainEn(w.en));
  if (!pool.length) { await send(chatId, 'Поки немає слів для тренування 🙂', null, studentKb); return; }
  // спершу слова, які учень уже трохи знає
  const known = shuffle(pool.filter((w: Any) => (w.box || 0) >= 1));
  const ids = [...known, ...shuffle(pool.filter((w: Any) => !(w.box >= 1)))].slice(0, SAY_ROUND).map((w: Any) => w.id);
  const extra = { ids, i: 0, tries: 0, ok: 0 };
  await sb.from('bot_sessions').upsert({ chat_id: chatId, profile_id: profileId, task_id: null, kind: 'say', extra,
    step: 0, answers: [], updated_at: new Date().toISOString() });
  await send(chatId, '🎤 <b>Вимова</b>\nЯ покажу слово — скажи його голосовим повідомленням. Я перевірю, чи воно звучить зрозуміло 🙂\n<i>Послухати правильну вимову можна в кабінеті — кнопка 🔊 біля слова.</i>');
  await askSay(chatId, extra);
}

async function askSay(chatId: number, x: Any) {
  const { data: w } = await sb.from('cabinet_words').select('en, ua').eq('id', x.ids[x.i]).maybeSingle();
  await send(chatId, `🎤 <b>${x.i + 1}/${x.ids.length}</b>\n\nСкажи: <b>${esc(mainEn(w?.en || ''))}</b>\n<i>${esc(w?.ua || '')}</i>`, null, sayKb());
}

async function nextSay(chatId: number, sess: Any, x: Any) {
  x.i++; x.tries = 0;
  if (x.i >= x.ids.length) {
    await sb.from('bot_sessions').delete().eq('chat_id', chatId);
    const mood = x.ok === x.ids.length ? '🏆 Чудово!' : x.ok >= x.ids.length / 2 ? '👏 Добре!' : '💪 Тренуємося далі!';
    await send(chatId, `🏁 Чітко вимовлено: <b>${x.ok} з ${x.ids.length}</b> — ${mood}`, null,
      { inline_keyboard: [[{ text: '🎤 Ще 5 слів', callback_data: 'sy:go' }, { text: '📚 Повторити слова', callback_data: 'wd:go' }]] });
    return;
  }
  await sb.from('bot_sessions').update({ extra: x, updated_at: new Date().toISOString() }).eq('chat_id', chatId);
  await askSay(chatId, x);
}

async function onSayVoice(chatId: number, msg: Any, sess: Any) {
  const x = sess.extra;
  const { data: w } = await sb.from('cabinet_words').select('en').eq('id', x.ids[x.i]).maybeSingle();
  const target = normEn(mainEn(w?.en || ''));
  await tg('sendChatAction', { chat_id: chatId, action: 'typing' });
  // підказка: слова, які можуть прозвучати (ціль + інші слова учня), щоб модель не «вигадувала» фрази
  const { data: others } = await sb.from('cabinet_words').select('en').in('id', x.ids);
  const hint = 'Single English words or short phrases: ' + shuffle((others || []).map((o: Any) => mainEn(o.en))).join(', ') + '.';
  const heard = await sttTelegramVoice(msg, hint);
  if (heard === null) { await send(chatId, 'Не вдалося розпізнати запис 😕 Спробуй ще раз.'); return; }
  const h = normEn(heard);
  // типові «галюцинації» на тихому/короткому записі — просимо повторити, спробу не рахуємо
  if (!h || /^(thank you|thanks|thank you for watching|you|bye|okay|ok)$/.test(h)) {
    await send(chatId, '🙉 Не розчув. Запиши трохи довше й голосніше — скажи слово чітко, можна двічі.', null, sayKb());
    return;
  }
  const hit = !!target && (h === target || (' ' + h + ' ').includes(' ' + target + ' '));
  if (hit) {
    x.ok++;
    await send(chatId, `✅ Чітко! Я почув «${esc(heard)}»`);
    await nextSay(chatId, sess, x);
    return;
  }
  x.tries++;
  if (x.tries < 2) {
    await sb.from('bot_sessions').update({ extra: x, updated_at: new Date().toISOString() }).eq('chat_id', chatId);
    await send(chatId, `🤔 Я почув: «${esc(heard || '…')}». Спробуй ще раз — повільніше й чіткіше.`, null, sayKb());
    return;
  }
  await send(chatId, `Я почув «${esc(heard || '…')}». Нічого страшного — послухай вимову в кабінеті (🔊) і повернемося до цього слова пізніше.`);
  await nextSay(chatId, sess, x);
}

async function onSayCallback(cq: Any, chatId: number) {
  await tg('answerCallbackQuery', { callback_query_id: cq.id });
  const { data: me } = await sb.from('profiles').select('id').eq('telegram_chat_id', chatId).limit(1);
  const user = me && me[0];
  if (!user) return;
  await tg('editMessageReplyMarkup', { chat_id: chatId, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [] } });
  const data = String(cq.data);
  const { data: sess } = await sb.from('bot_sessions').select('*').eq('chat_id', chatId).maybeSingle();
  if (data === 'sy:go') {
    if (sess && !['say', 'random', 'word', 'test'].includes(sess.kind)) { await send(chatId, 'Спершу заверши завдання в чаті або напиши /cancel 🙂'); return; }
    await startSay(chatId, user.id);
    return;
  }
  if (!sess || sess.kind !== 'say') return;
  if (data === 'sy:stop') {
    await sb.from('bot_sessions').delete().eq('chat_id', chatId);
    await send(chatId, `Добре! Чітко вимовлено: ${sess.extra.ok} 👍`, null, studentKb);
    return;
  }
  if (data === 'sy:skip') await nextSay(chatId, sess, sess.extra);
}

/* ---------------- 💬 AI-співрозмовник ---------------- */
const CHAT_TURNS = 8;   // скільки реплік учня в одній розмові
const CHAT_TOPICS: { key: string; label: string; en: string }[] = [
  { key: 'daily', label: '☕ Повсякденне життя', en: 'daily life and routines' },
  { key: 'travel', label: '✈️ Подорожі', en: 'travel and holidays' },
  { key: 'food', label: '🍝 Їжа', en: 'food, cooking and restaurants' },
  { key: 'work', label: '💼 Робота й навчання', en: 'work, studies and career' },
  { key: 'films', label: '🎬 Фільми й музика', en: 'films, series, books and music' },
  { key: 'plans', label: '🌟 Плани й мрії', en: 'plans, goals and dreams' },
];
const chatEndKb = { inline_keyboard: [[{ text: '⏹ Завершити розмову', callback_data: 'ch:end' }]] };

async function groqChat(messages: Any[], jsonMode = false, maxTokens = 800): Promise<string | null> {
  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${GROQ_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: GROQ_TEXT_MODEL, temperature: jsonMode ? 0.2 : 0.7, max_completion_tokens: maxTokens,
        ...(jsonMode ? { response_format: { type: 'json_object' } } : {}), messages }),
    });
    if (!r.ok) { console.error('groq chat', r.status, await r.text()); return null; }
    const j = await r.json();
    return String(j.choices?.[0]?.message?.content || '').trim();
  } catch (e) { console.error('groq chat', e); return null; }
}

function chatSystem(level: string, topic: string) {
  return `You are a friendly English conversation partner for a Ukrainian learner (level ${level || 'B1'}). Topic: ${topic}.\n` +
    'Rules: reply ONLY in English; 1–3 short sentences, then ONE simple follow-up question to keep the conversation going. ' +
    `Use vocabulary and grammar suitable for level ${level || 'B1'} (for A1–A2: very simple words, present/past simple). ` +
    'Be warm and curious, share a little about "yourself" sometimes. Do not list corrections during the conversation; ' +
    'if the student makes a mistake, you may naturally repeat the correct form in your reply. ' +
    'If the student writes in Ukrainian, answer in simple English and encourage them to try in English. No emojis overload (max 1).';
}

async function chatMenu(chatId: number) {
  if (!GROQ_KEY) { await send(chatId, 'Розмова з AI зараз недоступна 😕'); return; }
  const rows: Any[] = [];
  for (let i = 0; i < CHAT_TOPICS.length; i += 2)
    rows.push(CHAT_TOPICS.slice(i, i + 2).map((t) => ({ text: t.label, callback_data: `ch:t:${t.key}` })));
  rows.push([{ text: '🎲 Будь-яка тема', callback_data: 'ch:t:any' }, { text: '✍️ Своя тема', callback_data: 'ch:own' }]);
  await send(chatId, `💬 <b>Розмова англійською</b>\n\nПоговори з AI на обрану тему: ${CHAT_TURNS} твоїх реплік, текстом або голосовими 🎙. ` +
    'У кінці — твої помилки і корисні фрази. Викладач теж побачить розмову.\n\nОбери тему 👇', null, { inline_keyboard: rows });
}

async function startChat(chatId: number, profileId: string, level: string, topic: string) {
  await tg('sendChatAction', { chat_id: chatId, action: 'typing' });
  const history = [{ role: 'user', content: `(Start the conversation about: ${topic}. Greet me briefly and ask your first question.)` }];
  const first = await groqChat([{ role: 'system', content: chatSystem(level, topic) }, ...history]);
  if (!first) { await send(chatId, 'Не вдалося почати розмову 😕 Спробуй трохи пізніше.'); return; }
  const extra = { topic, level, n: 0, history: [{ role: 'assistant', content: first }] };
  await sb.from('bot_sessions').upsert({ chat_id: chatId, profile_id: profileId, task_id: null, kind: 'chat', extra,
    step: 0, answers: [], updated_at: new Date().toISOString() });
  await send(chatId, `💬 <i>Тема: ${esc(topic)}</i>\n\n${esc(first)}`, null, chatEndKb);
}

async function onChatMessage(chatId: number, sess: Any, text: string) {
  const x = sess.extra;
  x.history.push({ role: 'user', content: text.slice(0, 1000) });
  x.n++;
  if (x.n >= CHAT_TURNS) { await finishChat(chatId, sess.profile_id, x); return; }
  await tg('sendChatAction', { chat_id: chatId, action: 'typing' });
  const reply = await groqChat([{ role: 'system', content: chatSystem(x.level, x.topic) }, ...x.history.slice(-16)]);
  if (!reply) { x.history.pop(); x.n--; await send(chatId, 'Не вдалося відповісти 😕 Спробуй надіслати ще раз.'); return; }
  x.history.push({ role: 'assistant', content: reply });
  await sb.from('bot_sessions').update({ extra: x, updated_at: new Date().toISOString() }).eq('chat_id', chatId);
  const left = CHAT_TURNS - x.n;
  await send(chatId, `${esc(reply)}${left <= 2 ? `\n\n<i>(ще ${left} ${plural(left, 'репліка', 'репліки', 'реплік')})</i>` : ''}`, null, chatEndKb);
}

async function onChatVoice(chatId: number, msg: Any, sess: Any) {
  await tg('sendChatAction', { chat_id: chatId, action: 'typing' });
  const heard = await sttTelegramVoice(msg);
  if (!heard) { await send(chatId, 'Не вдалося розпізнати запис 😕 Спробуй ще раз або напиши текстом.'); return; }
  await send(chatId, `🗣 <i>${esc(heard)}</i>`);
  await onChatMessage(chatId, sess, heard);
}

async function finishChat(chatId: number, profileId: string, x: Any) {
  await sb.from('bot_sessions').delete().eq('chat_id', chatId);
  const studentLines = x.history.filter((m: Any) => m.role === 'user').map((m: Any) => m.content);
  if (!studentLines.length) { await send(chatId, 'Розмову завершено 👋', null, studentKb); return; }
  await tg('sendChatAction', { chat_id: chatId, action: 'typing' });
  const dialog = x.history.map((m: Any) => `${m.role === 'user' ? 'Student' : 'Partner'}: ${m.content}`).join('\n');
  const raw = await groqChat([{ role: 'system', content:
    `You are an English teacher. Student level: ${x.level || 'B1'}. Analyse ONLY the student's lines in this conversation.\n` +
    'Return JSON: {"mistakes":[{"wrong":"","right":"","note":""}],"phrases":[{"en":"","ua":""}],"comment":""}\n' +
    '- mistakes: up to 5 most important real mistakes (grammar, word choice); note in Ukrainian, max 8 words.\n' +
    '- phrases: 3–5 useful natural English phrases on this topic the student could use next time (from the partner\'s lines or better versions of what the student tried to say), with Ukrainian translation.\n' +
    '- comment: 1–2 sentences in Ukrainian, encouraging, about fluency and vocabulary.' },
  { role: 'user', content: dialog }], true, 1500);
  let sum: Any = {};
  try { sum = JSON.parse(raw || '{}'); } catch { sum = {}; }
  const mistakes = (sum.mistakes || []).filter((m: Any) => m?.wrong && m?.right).slice(0, 5);
  const phrases = (sum.phrases || []).filter((p: Any) => p?.en && p?.ua).slice(0, 5);

  // зберігаємо розмову в кабінеті (викладач отримає сповіщення)
  let prevAi = '';
  const answers: Any[] = [];
  for (const m of x.history) {
    if (m.role === 'assistant') { prevAi = m.content; continue; }
    answers.push({ n: answers.length + 1, section: 'Розмова: ' + x.topic, type: 'open', q: prevAi, given: m.content, expected: '', ok: null });
  }
  if (answers.length) answers[answers.length - 1].ai = { mistakes, better: '', comment: String(sum.comment || '') };
  const { error } = await sb.from('cabinet_attempts').insert({ student_id: profileId, task_id: null, review_key: 'chat',
    title: `💬 Розмова: ${x.topic}`, answers, score: 0, total: 0, open_count: 0, completed: true });
  if (error) console.error(error);

  let t = `🏁 <b>Розмову завершено!</b> Твоїх реплік: ${studentLines.length}`;
  if (sum.comment) t += `\n\n💡 ${esc(sum.comment)}`;
  t += mistakes.length
    ? '\n\n<b>Над чим попрацювати:</b>\n' + mistakes.map((m: Any) => `✏️ <s>${esc(m.wrong)}</s> → <b>${esc(m.right)}</b>${m.note ? ' — ' + esc(m.note) : ''}`).join('\n')
    : '\n\n✅ Серйозних помилок не знайшов — молодець!';
  if (phrases.length) t += '\n\n<b>Корисні фрази:</b>\n' + phrases.map((p: Any) => `• <b>${esc(p.en)}</b> — ${esc(p.ua)}`).join('\n');
  const kb: Any[] = [];
  if (phrases.length) {
    await sb.from('bot_sessions').upsert({ chat_id: chatId, profile_id: profileId, task_id: null, kind: 'chatdone',
      extra: { phrases }, step: 0, answers: [], updated_at: new Date().toISOString() });
    kb.push([{ text: '➕ Додати фрази в мої слова', callback_data: 'ch:add' }]);
  }
  kb.push([{ text: '💬 Ще розмова', callback_data: 'ch:menu' }]);
  await send(chatId, t.slice(0, 4000), null, { inline_keyboard: kb });
}

async function onChatCallback(cq: Any, chatId: number) {
  await tg('answerCallbackQuery', { callback_query_id: cq.id });
  const { data: me } = await sb.from('profiles').select('id, level').eq('telegram_chat_id', chatId).limit(1);
  const user = me && me[0];
  if (!user) return;
  const data = String(cq.data);
  const hide = () => tg('editMessageReplyMarkup', { chat_id: chatId, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [] } });
  const { data: sess } = await sb.from('bot_sessions').select('*').eq('chat_id', chatId).maybeSingle();
  const busy = sess && !['random', 'word', 'test', 'say', 'chat', 'chatdone', 'chatown'].includes(sess.kind);
  if (data === 'ch:menu') { await hide(); if (busy) { await send(chatId, 'Спершу заверши завдання в чаті або напиши /cancel 🙂'); return; } await chatMenu(chatId); return; }
  if (data === 'ch:own') {
    await hide();
    if (busy) { await send(chatId, 'Спершу заверши завдання в чаті або напиши /cancel 🙂'); return; }
    await sb.from('bot_sessions').upsert({ chat_id: chatId, profile_id: user.id, task_id: null, kind: 'chatown', extra: null,
      step: 0, answers: [], updated_at: new Date().toISOString() });
    await send(chatId, '✍️ Напиши тему для розмови одним повідомленням (українською або англійською).');
    return;
  }
  const t = data.match(/^ch:t:(\w+)$/);
  if (t) {
    await hide();
    if (busy) { await send(chatId, 'Спершу заверши завдання в чаті або напиши /cancel 🙂'); return; }
    const topic = t[1] === 'any' ? pick(CHAT_TOPICS).en : (CHAT_TOPICS.find((x) => x.key === t[1])?.en || 'anything');
    await startChat(chatId, user.id, user.level, topic);
    return;
  }
  if (data === 'ch:end') {
    await hide();
    if (sess?.kind === 'chat') await finishChat(chatId, user.id, sess.extra);
    return;
  }
  if (data === 'ch:add') {
    await hide();
    if (sess?.kind !== 'chatdone') return;
    await sb.from('bot_sessions').delete().eq('chat_id', chatId);
    await addWords(chatId, user.id, (sess.extra?.phrases || []).map((p: Any) => ({ en: String(p.en).slice(0, 100), ua: String(p.ua).slice(0, 150) })));
  }
}

/* ---------------- Повідомлення від Telegram ---------------- */
/* ---------------- Голосові відповіді ---------------- */
// Питання, на які можна відповісти в чаті: голосом (@), перекладом (~) або текстом (?)
const CHAT_TYPES = ['voice', 'translate', 'open', 'choice', 'gap'];
function voiceItems(task: Any) {
  const out: Any[] = [];
  let n = 0;
  for (const sec of (task?.content?.sections || [])) for (const it of (sec.items || [])) {
    n++;
    if (CHAT_TYPES.includes(it.type)) out.push({ n, section: sec.title || '', intro: sec.intro || '', q: it.q, type: it.type,
      answer: it.answer ?? [], options: it.options || [], explain: it.explain || '', sample: it.sample || '' });
  }
  return { items: out, total: n };
}
const norm = (x: string) => String(x || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:]/g, '').trim().replace(/\s+/g, ' ');
const stripMd = (s: string) => String(s || '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1');
async function askVoice(chatId: number, task: Any, step: number) {
  const { items } = voiceItems(task);
  const it = items[step];
  const prev = items[step - 1];
  const secHead = it.section && (!prev || prev.section !== it.section)
    ? `📌 <b>${esc(it.section)}</b>${it.intro ? `\n<i>${mdToHtml(it.intro)}</i>` : ''}\n\n` : '';
  const head = `${secHead}<b>${esc(task.title)}</b> · ${step + 1} з ${items.length}`;
  const tail = `\n/skip — пропустити, /cancel — вийти`;
  if (it.type === 'choice') {
    const long = it.options.some((o: string) => o.length > 18);
    const btns = it.options.map((o: string, k: number) => ({ text: short(o, 60), callback_data: `vc:${task.id}:${step}:${k}` }));
    const rows: Any[] = [];
    for (let k = 0; k < btns.length; k += long ? 1 : 2) rows.push(btns.slice(k, k + (long ? 1 : 2)));
    await send(chatId, `🔘 ${head}\n\n${mdToHtml(it.q)}\n\nОбери варіант 👇${tail}`, null, { inline_keyboard: rows });
  } else if (it.type === 'gap')
    await send(chatId, `🧩 ${head}\n\n${mdToHtml(it.q)}\n\nНапиши відповідь <b>повідомленням</b>.${tail}`);
  else if (it.type === 'translate')
    await send(chatId, `🔤 ${head}\n\nПереклади:\n<b>${esc(stripMd(it.q))}</b>\n\nНапиши переклад <b>повідомленням</b>.${tail}`);
  else if (it.type === 'open')
    await send(chatId, `✍️ ${head}\n\n<b>${esc(stripMd(it.q))}</b>\n\nНапиши відповідь <b>повідомленням</b>.${tail}`);
  else
    await send(chatId, `🎙 ${head}\n\n<b>${esc(stripMd(it.q))}</b>\n\nВідповідай <b>голосовим повідомленням</b> (затисни мікрофон).${tail}`);
}
async function startVoice(chatId: number, profileId: string, taskId: number) {
  const { data: task } = await sb.from('cabinet_tasks').select('*').eq('id', taskId).single();
  if (!task || task.student_id !== profileId) { await send(chatId, 'Завдання не знайдено.'); return; }
  const { items } = voiceItems(task);
  if (!items.length) { await send(chatId, 'Це завдання виконується на сайті 🙂', cabinetBtn); return; }
  await sb.from('bot_sessions').upsert({ chat_id: chatId, profile_id: profileId, task_id: taskId, kind: 'task', extra: null, step: 0, answers: [], updated_at: new Date().toISOString() });
  const rules: Any[] = task.content?.rules || [];
  if (rules.length) {
    // речення-підказки для інтерактиву на сайті («натисни на клітинку…») у чаті не потрібні
    const noSiteHints = (t: string) => String(t || '').split(/(?<=[.!?])\s+/)
      .filter((x) => !/натисн|клікн|клітин|перегорн|наведи|свайп/i.test(x)).join(' ');
    const parts = rules.map((r: Any) => `📘 <b>${esc(r.title || 'Правило')}</b>${r.text ? `\n${mdToHtml(noSiteHints(r.text))}` : ''}` +
      (r.examples?.length ? '\n' + r.examples.map((e: string) => `• ${mdToHtml(e)}`).join('\n') : ''));
    const msgs = chunkMessages([`<b>${esc(task.title)}</b>\nСпершу коротко про правило 👇`, ...parts]);
    for (const m of msgs) await send(chatId, m);
  }
  await askVoice(chatId, task, 0);
}
async function finishVoice(chatId: number, sess: Any, task: Any) {
  const { items, total } = voiceItems(task);
  const answers = sess.answers || [];
  await sb.from('bot_sessions').delete().eq('chat_id', chatId);
  if (!answers.length) { await send(chatId, `Гаразд, завершили без відповідей. Повернутися можна кнопкою «${BTN.speak}».`, null, studentKb); return; }
  const completed = total === items.length && answers.length === items.length;
  const score = answers.filter((r: Any) => r.ok === true).length;
  const graded = answers.filter((r: Any) => r.ok === true || r.ok === false).length;
  const open = answers.filter((r: Any) => r.ok !== true && r.ok !== false).length;
  await sb.from('cabinet_attempts').insert({ student_id: sess.profile_id, task_id: task.id, title: task.title, answers,
    score, total: graded || score, open_count: open, completed });
  if (completed && !task.done) await sb.from('cabinet_tasks').update({ done: true, done_at: new Date().toISOString() }).eq('id', task.id);
  if (!completed) {   // повне завдання сповіщає викладача саме (тригер), неповне — повідомляємо тут
    const p = await profile(sess.profile_id);
    for (const chat of await teacherChats())
      await send(chat, `✍️ <b>${esc(p?.full_name || 'Учень')}</b> надіслав(ла) відповіді (${answers.length}) до «${esc(task.title)}»`,
        { text: 'Переглянути', url: SITE + 'teacher.html#' + sess.profile_id });
  }
  await send(chatId, `Дякую! 🎉 ${answers.length} ${plural(answers.length, 'відповідь', 'відповіді', 'відповідей')} надіслано викладачу.${graded ? `\nПравильно: ${score} з ${graded} ✅` : ''}${open ? `\nЩе ${open} перевірить викладач — я напишу, коли буде коментар.` : ''}${total > items.length ? '\nІнші вправи цього завдання — у кабінеті на сайті.' : ''}`, null, studentKb);
}
// Завантажує голосове з Telegram у сховище voice-answers. Повертає шлях або null.
async function saveVoiceFile(chatId: number, msg: Any, profileId: string, tag: string): Promise<string | null> {
  const media = msg.voice || msg.audio || msg.video_note;
  const f = await tg('getFile', { file_id: media.file_id });
  if (!f.ok) { await send(chatId, 'Не вдалося отримати запис 😕 Спробуй надіслати ще раз.'); return null; }
  const bin = await fetch(`https://api.telegram.org/file/bot${TOKEN}/${f.result.file_path}`).then((r) => r.arrayBuffer());
  let ext = msg.video_note ? 'mp4' : (String(f.result.file_path).split('.').pop() || 'ogg');
  if (/^(oga|opus)$/i.test(ext)) ext = 'ogg';
  const type = msg.video_note ? 'video/mp4' : (media.mime_type || 'audio/ogg');
  const path = `${profileId}/tg-${tag}-${Date.now()}.${ext}`;
  const { error } = await sb.storage.from('voice-answers').upload(path, new Uint8Array(bin), { contentType: type });
  if (error) { console.error(error); await send(chatId, 'Не вдалося зберегти запис 😕 Спробуй ще раз.'); return null; }
  return path;
}
async function onVoiceMessage(chatId: number, msg: Any, sess: Any) {
  const { data: task } = await sb.from('cabinet_tasks').select('*').eq('id', sess.task_id).single();
  if (!task) { await sb.from('bot_sessions').delete().eq('chat_id', chatId); return; }
  const { items } = voiceItems(task);
  const it = items[sess.step];
  if (!it) { await finishVoice(chatId, sess, task); return; }
  if (it.type !== 'voice') { await send(chatId, 'Тут потрібна відповідь <b>текстом</b> ✍️ Напиши її повідомленням.\n/skip — пропустити, /cancel — вийти'); return; }
  const path = await saveVoiceFile(chatId, msg, sess.profile_id, `${task.id}-${sess.step + 1}`);
  if (!path) return;
  const answers = [...(sess.answers || []), { n: it.n, section: it.section, type: 'voice', q: it.q, given: path, expected: it.sample || '', ok: null }];
  await nextVoice(chatId, { ...sess, answers }, task, `✅ Записано.${it.sample ? `\nВаріант викладача: <b>${esc(it.sample)}</b>` : ''}`);
}
async function onTextAnswer(chatId: number, text: string, sess: Any) {
  const { data: task } = await sb.from('cabinet_tasks').select('*').eq('id', sess.task_id).single();
  if (!task) { await sb.from('bot_sessions').delete().eq('chat_id', chatId); return; }
  const { items } = voiceItems(task);
  const it = items[sess.step];
  if (!it) { await finishVoice(chatId, sess, task); return; }
  if (it.type === 'voice') {
    await send(chatId, 'Це питання — для <b>голосової</b> відповіді 🎙 Затисни мікрофон унизу.\n/skip — пропустити, /cancel — вийти');
    return;
  }
  if (it.type === 'choice') { await send(chatId, 'Обери варіант кнопкою під питанням 👆'); return; }
  let ok: boolean | null = null, note = '✅ Записано.';
  if (it.type === 'gap') {
    const acc: string[] = Array.isArray(it.answer) ? it.answer : [String(it.answer)];
    ok = acc.some((a) => norm(a) === norm(text));
    const ex = it.explain ? `\n💡 ${mdToHtml(it.explain)}` : '';
    note = ok ? `✅ Правильно!${ex}` : `❌ <s>${esc(text)}</s> → <b>${esc(acc[0] || '')}</b>${ex}`;
    const answers = [...(sess.answers || []), { n: it.n, section: it.section, type: 'gap', q: it.q, given: text.slice(0, 500),
      expected: acc[0] || '', accept: acc, ok, explain: it.explain || '' }];
    await nextVoice(chatId, { ...sess, answers }, task, note);
    return;
  }
  if (it.type === 'translate') {
    ok = it.answer.some((a: string) => norm(a) === norm(text)) ? true : null;
    note = ok ? '✅ Правильно!' : `📨 Записано — викладач перевірить.${it.answer[0] ? `\nВаріант викладача: <b>${esc(it.answer[0])}</b>` : ''}`;
  }
  const answers = [...(sess.answers || []), { n: it.n, section: it.section, type: it.type, q: it.q, given: text.slice(0, 2000),
    expected: it.type === 'translate' ? (it.answer[0] || '') : (it.sample || ''), ...(it.type === 'translate' ? { accept: it.answer } : {}), ok }];
  await nextVoice(chatId, { ...sess, answers }, task, note);
}
async function onChoiceAnswer(cq: Any, chatId: number, taskId: number, step: number, k: number) {
  await tg('answerCallbackQuery', { callback_query_id: cq.id });
  const { data: sess } = await sb.from('bot_sessions').select('*').eq('chat_id', chatId).maybeSingle();
  if (!sess || sess.kind !== 'task' || sess.task_id !== taskId || sess.step !== step) return;   // стара кнопка
  const { data: task } = await sb.from('cabinet_tasks').select('*').eq('id', taskId).single();
  if (!task) return;
  const it = voiceItems(task).items[step];
  if (!it || it.type !== 'choice') return;
  const given = it.options[k] ?? '', right = it.options[it.answer] ?? '';
  const ok = k === it.answer;
  const ex = it.explain ? `\n💡 ${mdToHtml(it.explain)}` : '';
  await tg('editMessageText', { chat_id: chatId, message_id: cq.message.message_id, parse_mode: 'HTML',
    text: `🔘 <b>${esc(task.title)}</b> · ${step + 1}\n\n${mdToHtml(it.q)}\n\n${ok ? '✅ Правильно!' : `❌ <s>${esc(given)}</s> → <b>${esc(right)}</b>`}${ex}` });
  const answers = [...(sess.answers || []), { n: it.n, section: it.section, type: 'choice', q: it.q, given, expected: right,
    options: it.options.slice(), ok, explain: it.explain || '' }];
  await nextVoice(chatId, { ...sess, answers }, task, '');
}
async function nextVoice(chatId: number, sess: Any, task: Any, note: string) {
  const { items } = voiceItems(task);
  const step = sess.step + 1;
  if (step >= items.length) { await finishVoice(chatId, sess, task); return; }
  await sb.from('bot_sessions').update({ step, answers: sess.answers, updated_at: new Date().toISOString() }).eq('chat_id', chatId);
  if (note) await send(chatId, note);
  await askVoice(chatId, task, step);
}
async function openChatTasks(profileId: string) {
  const { data } = await sb.from('cabinet_tasks').select('*').eq('student_id', profileId).eq('done', false).order('created_at', { ascending: false });
  return (data || []).filter((t: Any) => voiceItems(t).items.length);
}
// Значок за вмістом завдання: 🎙 лише голосові, ✍️ змішані / граматика
function taskIcon(t: Any) {
  const types = new Set(voiceItems(t).items.map((i: Any) => i.type));
  return types.size === 1 && types.has('voice') ? '🎙' : '✍️';
}
async function openVoiceTask(profileId: string) {
  const { data } = await sb.from('cabinet_tasks').select('*').eq('student_id', profileId).eq('done', false).order('created_at', { ascending: false });
  return (data || []).find((t: Any) => voiceItems(t).items.length) || null;
}

/* ---------------- 🎲 Випадкові питання ---------------- */
// Загальні питання для розмови на різні теми, за рівнями.
const RANDOM_QUESTIONS: Record<string, string[]> = {
  A2: [
    'What do you usually do on Saturday mornings?',
    'Describe your bedroom. What do you like about it?',
    'What did you have for breakfast today?',
    'Tell me about your best friend. How did you meet?',
    'What is your favourite season? Why?',
    'What do you do in the evenings after work or school?',
    'Describe your hometown. What can tourists do there?',
    'What was the last film you watched? Did you like it?',
    'What is your favourite food? Can you cook it?',
    'Tell me about your last holiday. Where did you go?',
    'What do you like doing when the weather is bad?',
    'Who is the most interesting person in your family? Why?',
    'What do you usually buy at the supermarket?',
    'How do you get to work or school? How long does it take?',
    'What did you do last weekend?',
    'What are you going to do next weekend?',
    'Do you have a pet? Would you like one? Why?',
    'What is your favourite place in your city? Why?',
    'What sports do you like watching or playing?',
    'What did you want to be when you were a child?',
    'Describe a typical day in your life.',
    'What music do you like? Who is your favourite singer?',
    'What do you usually do on your birthday?',
    'What is the best present you have ever got?',
    'What clothes do you like wearing at the weekend?',
    'What apps do you use every day? Why?',
    'What do you like and don\'t like about your job or studies?',
    'Describe your favourite café or restaurant.',
    'What do you do to relax?',
    'What was your favourite subject at school? Why?',
    'Which country would you like to visit? Why?',
    'What is the weather like today? What do you like doing in this weather?',
    'What can you cook well? How do you make it?',
    'What was the last thing that made you laugh?',
    'What do you usually do in the morning before work or school?',
  ],
  B1: [
    'What is something you have always wanted to learn? Why haven\'t you started yet?',
    'Describe a person who has had a big influence on your life.',
    'What would you do if you had a whole free month?',
    'Tell me about a time when something went wrong on a trip.',
    'Do you prefer living in a city or in the countryside? Why?',
    'What is the best piece of advice you have ever received?',
    'How has your life changed in the last five years?',
    'What do you think makes a good friend?',
    'Describe a book, film or series that you would recommend. Why?',
    'What are the advantages and disadvantages of working from home?',
    'What is a habit you would like to change? How could you do it?',
    'Tell me about a memorable meal you have had.',
    'If you could live in any period of history, which would you choose?',
    'How do you usually make important decisions?',
    'What is something people often misunderstand about you?',
    'Describe your perfect weekend from morning to night.',
    'What do you spend too much money on? What do you save money for?',
    'How important is social media in your life? Could you live without it?',
    'Tell me about a time you were really proud of yourself.',
    'What skills will be most important in the future? Why?',
    'What would you change about your city if you were the mayor?',
    'Do you think it is better to have many friends or a few close friends?',
    'Tell me about a tradition in your family or your country.',
    'What is the most difficult thing about learning English for you?',
    'Describe a place where you feel completely relaxed.',
    'Have you ever tried an extreme or unusual activity? Would you like to?',
    'What kind of news do you follow? How do you check if it is true?',
    'What job would you never want to do? Why?',
    'Tell me about a time when you had to be brave.',
    'What makes a good teacher, in your opinion?',
    'How do you deal with stress?',
    'What will your life be like in ten years, do you think?',
    'Which invention has changed our lives the most?',
    'Tell me about a time you got lost or missed something important.',
    'What is something you used to love but don\'t enjoy any more?',
  ],
  B2: [
    'Is it ever acceptable to tell a lie? Give examples.',
    'What do you think is the biggest challenge for your generation?',
    'How has technology changed the way people build relationships?',
    'Talk about a decision you made that turned out better than you expected.',
    'Should schools teach practical life skills instead of some traditional subjects?',
    'What does success mean to you? Has your idea of it changed over time?',
    'Is it better to be a specialist or to know a little about many things?',
    'How do you think remote work will change cities in the future?',
    'Describe a situation where you had to adapt quickly to change.',
    'Do you think people are becoming more or less tolerant? Why?',
    'What role should governments play in protecting the environment?',
    'If you could master any skill overnight, what would it be and how would you use it?',
    'Is talent or hard work more important for achieving great things?',
    'What is a common piece of advice that you disagree with? Why?',
    'How do the media influence what people think is important?',
    'Talk about a book, film or person that changed your opinion about something.',
    'Should people be allowed to work as long as they want, or should there be strict limits?',
    'What are the pros and cons of artificial intelligence in everyday life?',
    'How would you describe your country to someone who has never been there?',
    'What do you think makes a team work well together?',
    'Is it possible to be completely happy? What would it take for you?',
    'How do you think education will look in twenty years?',
    'Talk about a time you disagreed with someone. How did you handle it?',
    'Should famous people be role models? Why or why not?',
    'What is something you wish you had known when you were younger?',
    'How important is it to keep traditions alive in a modern world?',
    'Would you rather have more money or more free time? Justify your choice.',
    'What are the hidden costs of fast fashion or cheap products?',
    'Is travelling abroad still important now that we can see everything online?',
    'Describe a moment when you stepped out of your comfort zone.',
    'Do you think social media makes people more or less lonely?',
    'What would an ideal working week look like for you, and why?',
    'How do you decide whether information you read online is reliable?',
    'What is the most valuable lesson you have learnt from a failure?',
    'If you could change one thing about the world, what would it be?',
  ],
};
function randomBank(level: string | null | undefined): string[] {
  const l = String(level || '').toUpperCase().replace(/\s/g, '');
  if (l.startsWith('A')) return RANDOM_QUESTIONS.A2;
  if (l.startsWith('B2') || l.startsWith('C')) return RANDOM_QUESTIONS.B2;
  return RANDOM_QUESTIONS.B1;
}
const pick = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)];
function shuffle<T>(a: T[]): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
const randomKb = { inline_keyboard: [[{ text: '🔄 Інше питання', callback_data: 'rnd:new' }, { text: '✖️ Не зараз', callback_data: 'rnd:x' }]] };

async function askRandom(chatId: number, profileId: string, level: string | null | undefined, prevQ?: string) {
  const bank = randomBank(level);
  let q = pick(bank);
  for (let i = 0; i < 5 && q === prevQ; i++) q = pick(bank);
  await sb.from('bot_sessions').upsert({ chat_id: chatId, profile_id: profileId, task_id: null, kind: 'random', extra: { q },
    step: 0, answers: [], updated_at: new Date().toISOString() });
  await send(chatId, `🎲 <b>Випадкове питання</b>\n\n<b>${esc(q)}</b>\n\nВідповідай <b>голосовим повідомленням</b> 🎙 (30–60 секунд).`, null, randomKb);
}

async function onRandomVoice(chatId: number, msg: Any, sess: Any) {
  const q = String(sess.extra?.q || '');
  const path = await saveVoiceFile(chatId, msg, sess.profile_id, 'random');
  if (!path) return;
  await sb.from('bot_sessions').delete().eq('chat_id', chatId);
  // completed = true → тригер сам повідомить викладача
  const { error } = await sb.from('cabinet_attempts').insert({
    student_id: sess.profile_id, task_id: null, review_key: 'random', title: '🎲 Випадкове питання',
    answers: [{ n: 1, section: 'Speaking', type: 'voice', q, given: path, expected: '', ok: null }],
    score: 0, total: 0, open_count: 1, completed: true,
  });
  if (error) console.error(error);
  await send(chatId, '✅ Записано! Викладач послухає і залишить коментар.', null,
    { inline_keyboard: [[{ text: '🎲 Ще питання', callback_data: 'rnd:new' }]] });
}

async function onRandomCallback(cq: Any, chatId: number) {
  await tg('answerCallbackQuery', { callback_query_id: cq.id });
  const { data: me } = await sb.from('profiles').select('id, level').eq('telegram_chat_id', chatId).limit(1);
  const user = me && me[0];
  if (!user) return;
  const { data: sess } = await sb.from('bot_sessions').select('*').eq('chat_id', chatId).maybeSingle();
  if (sess && sess.kind !== 'random') { await send(chatId, 'Спершу заверши завдання в чаті або напиши /cancel 🙂'); return; }
  if (cq.data === 'rnd:x') {
    if (sess) await sb.from('bot_sessions').delete().eq('chat_id', chatId);
    await tg('editMessageReplyMarkup', { chat_id: chatId, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [] } });
    await send(chatId, 'Добре, іншим разом 🙂', null, studentKb);
    return;
  }
  // rnd:new — прибираємо кнопки зі старого питання і даємо нове
  await tg('editMessageReplyMarkup', { chat_id: chatId, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [] } });
  await askRandom(chatId, user.id, user.level, sess?.extra?.q);
}

/* ---------------- 📚 Повторення слів (ті самі інтервали, що й на сайті) ---------------- */
const WORD_INTERVALS = [1, 2, 4, 7, 14, 30];
const DAILY_WORDS = 20;   // денна порція слів у боті

async function reviewedToday(profileId: string): Promise<{ words: number; extra: number }> {
  const { data } = await sb.from('bot_daily').select('words, extra').eq('profile_id', profileId).eq('day', kyivToday()).maybeSingle();
  return { words: data?.words ?? 0, extra: data?.extra ?? 0 };
}
async function bumpDaily(profileId: string, field: 'words' | 'extra', by: number) {
  const cur = await reviewedToday(profileId);
  await sb.from('bot_daily').upsert({ profile_id: profileId, day: kyivToday(), ...cur, [field]: cur[field] + by });
}
const WORD_MAX_BOX = WORD_INTERVALS.length - 1;
const short = (s: string, n = 40) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

async function wordOptions(profileId: string, w: Any): Promise<{ id: number; ua: string }[]> {
  const seen = new Set([norm(w.ua)]);
  const out: { id: number; ua: string }[] = [];
  const take = (rows: Any[] | null) => {
    for (const r of shuffle(rows || [])) {
      if (out.length >= 3) break;
      const k = norm(r.ua);
      if (!k || seen.has(k)) continue;
      seen.add(k);
      out.push({ id: r.id, ua: r.ua });
    }
  };
  const { data: mine } = await sb.from('cabinet_words').select('id, ua').eq('student_id', profileId).neq('id', w.id).limit(300);
  take(mine);
  if (out.length < 3) {   // мало своїх слів — добираємо варіанти зі слів інших учнів
    const { data: other } = await sb.from('cabinet_words').select('id, ua').neq('student_id', profileId).order('id', { ascending: false }).limit(150);
    take(other);
  }
  return shuffle([{ id: w.id, ua: w.ua }, ...out]);
}

/* «Драбина»: що далі слово вивчене, то складніше завдання
   box 0–1 → вибрати переклад; box 2–3 → вставити слово в речення; box 4–5 → написати своє речення (AI перевіряє) */
function mainEn(en: string) { return String(en).replace(/\([^)]*\)/g, ' ').split(/[\/,;]/)[0].trim().replace(/\s+/g, ' '); }
function normEn(s: string) {
  return String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:]/g, '').trim().replace(/\s+/g, ' ').replace(/^(a|an|the|to) /, '');
}
function makeGap(w: Any): { before: string; answer: string; after: string } | null {
  if (!w.example) return null;
  const target = mainEn(w.en);
  if (!target) return null;
  const re = new RegExp('(^|[^A-Za-z])(' + target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![A-Za-z])', 'i');
  const m = String(w.example).match(re);
  if (!m || m.index === undefined) return null;
  const start = m.index + m[1].length;
  return { before: w.example.slice(0, start), answer: m[2], after: w.example.slice(start + m[2].length) };
}
type Step = 'quiz' | 'gap' | 'write';
function ladderStep(w: Any): Step {
  const box = w.box || 0;
  if (box >= 4 && GROQ_KEY) return 'write';
  if (box >= 2 && makeGap(w)) return 'gap';
  return 'quiz';
}
function gradeBox(w: Any, correct: boolean, today: string, step: Step) {
  // за невдале речення не скидаємо слово до нуля — лише на рівень «встав у речення»
  const box = correct ? Math.min((w.box || 0) + 1, WORD_MAX_BOX) : (step === 'write' ? 2 : 0);
  const due = correct ? addDays(today, WORD_INTERVALS[box]) : addDays(today, 1);
  return { box, due };
}

// Англійські варіанти для пропуску: спершу слова з того ж уроку, схожі за довжиною
async function gapOptions(profileId: string, w: Any, answer: string): Promise<{ id: number; text: string }[]> {
  const { data: rows } = await sb.from('cabinet_words').select('id, en, lesson_id').eq('student_id', profileId).neq('id', w.id).limit(400);
  const wc = (s: string) => mainEn(s).split(' ').length;
  const target = wc(w.en);
  const all = shuffle(rows || []);
  const near = all.filter((x: Any) => w.lesson_id && x.lesson_id === w.lesson_id);
  const far = all.filter((x: Any) => !near.includes(x));
  const byLen = (a: Any[]) => a.slice().sort((x, y) => Math.abs(wc(x.en) - target) - Math.abs(wc(y.en) - target));
  const seen = new Set([normEn(answer)]);
  const out: { id: number; text: string }[] = [];
  for (const x of [...byLen(near), ...byLen(far)]) {
    if (out.length >= 3) break;
    const t = mainEn(x.en);
    if (!t || seen.has(normEn(t))) continue;
    seen.add(normEn(t));
    out.push({ id: x.id, text: t });
  }
  return shuffle([{ id: w.id, text: answer }, ...out]);
}

async function clearWordSession(chatId: number) {
  await sb.from('bot_sessions').delete().eq('chat_id', chatId).eq('kind', 'word');
}

async function nextWord(chatId: number, profileId: string, force?: { id: number; step: Step }) {
  await clearWordSession(chatId);
  const today = kyivToday();
  const { data: due, count } = await sb.from('cabinet_words').select('id, en, ua, example, box, lesson_id', { count: 'exact' })
    .eq('student_id', profileId).lte('due', today).order('due').limit(30);
  if (!due || !due.length) {
    const { data: nx } = await sb.from('cabinet_words').select('due').eq('student_id', profileId).gt('due', today).order('due').limit(1);
    const next = nx && nx[0] ? `\nНаступні слова — <b>${fmtDay(nx[0].due)}</b>.` : '';
    await send(chatId, `🎉 На сьогодні всі слова повторено!${next}\n\nДодати свої слова: напиши <code>word = переклад</code>`, null,
      { inline_keyboard: [[{ text: '🎤 Потренувати вимову', callback_data: 'sy:go' }]] });
    return;
  }
  const done = await reviewedToday(profileId);
  const limit = DAILY_WORDS + done.extra;
  if (done.words >= limit) {
    await send(chatId, `✅ На сьогодні досить — ти повторив(ла) ${done.words} ${plural(done.words, 'слово', 'слова', 'слів')}! 💪\nРешта почекає до завтра.`,
      null, { inline_keyboard: [[{ text: '➕ Ще 10 слів', callback_data: 'wd:more' }, { text: '🎤 Вимова', callback_data: 'sy:go' }]] });
    return;
  }
  const left = Math.min(count ?? due.length, limit - done.words);
  const tail = `<i>(залишилось на сьогодні: ${left})</i>`;
  const w = (force && due.find((x: Any) => x.id === force.id)) || pick(due);
  let step: Step = force && force.id === w.id ? force.step : ladderStep(w);
  if (step === 'gap' && !makeGap(w)) step = 'quiz';
  const stop = [{ text: '⏹ Досить на сьогодні', callback_data: 'wd:stop' }];

  if (step === 'write') {
    await sb.from('bot_sessions').upsert({ chat_id: chatId, profile_id: profileId, task_id: null, kind: 'word', extra: { word_id: w.id },
      step: 0, answers: [], updated_at: new Date().toISOString() });
    await send(chatId,
      `✍️ Напиши <b>своє речення</b> зі словом\n\n<b>${esc(w.en)}</b> — ${esc(w.ua)}\n\nПросто надішли його повідомленням 👇  ${tail}`,
      null, { inline_keyboard: [[{ text: '⏭ Інше завдання', callback_data: `wd:easy:${w.id}` }], stop] });
    return;
  }
  if (step === 'gap') {
    const g = makeGap(w)!;
    const opts = await gapOptions(profileId, w, g.answer);
    const rows: Any[] = [];
    for (let i = 0; i < opts.length; i += 2)
      rows.push(opts.slice(i, i + 2).map((o) => ({ text: short(o.text), callback_data: `wg:${w.id}:${o.id}` })));
    rows.push(stop);
    await send(chatId, `🧩 Встав слово в речення:\n\n<b>${esc(g.before)}_____${esc(g.after)}</b>\n\n<i>${esc(w.ua)}</i>  ${tail}`,
      null, { inline_keyboard: rows });
    return;
  }
  const opts = await wordOptions(profileId, w);
  const rows: Any[] = [];
  for (let i = 0; i < opts.length; i += 2)
    rows.push(opts.slice(i, i + 2).map((o) => ({ text: short(o.ua), callback_data: `wd:${w.id}:${o.id}` })));
  rows.push(stop);
  await send(chatId, `📚 <b>${esc(w.en)}</b>\n\nОбери переклад 👇  ${tail}`, null, { inline_keyboard: rows });
}

async function onWordCallback(cq: Any, chatId: number) {
  const { data: me } = await sb.from('profiles').select('id').eq('telegram_chat_id', chatId).limit(1);
  const user = me && me[0];
  if (!user) { await tg('answerCallbackQuery', { callback_query_id: cq.id }); return; }
  const data = String(cq.data);
  const hideButtons = () => tg('editMessageReplyMarkup', { chat_id: chatId, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [] } });
  if (data === 'wd:go') { await tg('answerCallbackQuery', { callback_query_id: cq.id }); await nextWord(chatId, user.id); return; }
  if (data === 'wd:more') {
    await tg('answerCallbackQuery', { callback_query_id: cq.id });
    await hideButtons();
    await bumpDaily(user.id, 'extra', 10);
    await nextWord(chatId, user.id);
    return;
  }
  if (data === 'wd:stop') {
    await tg('answerCallbackQuery', { callback_query_id: cq.id });
    await hideButtons();
    await clearWordSession(chatId);
    const { count } = await sb.from('cabinet_words').select('id', { count: 'exact', head: true }).eq('student_id', user.id).lte('due', kyivToday());
    const done = await reviewedToday(user.id);
    const left = Math.min(count || 0, Math.max(0, DAILY_WORDS + done.extra - done.words));
    await send(chatId, `Добре, продовжимо пізніше 👋${left ? `\nЗалишилось на сьогодні: ${left}` : ''}`, null, studentKb);
    return;
  }
  const easy = data.match(/^wd:easy:(\d+)$/);
  if (easy) {   // замість речення — легше завдання з тим самим словом
    await tg('answerCallbackQuery', { callback_query_id: cq.id });
    await hideButtons();
    await nextWord(chatId, user.id, { id: Number(easy[1]), step: 'gap' });
    return;
  }
  const m = data.match(/^(wd|wg):(\d+):(\d+)$/);
  if (!m) { await tg('answerCallbackQuery', { callback_query_id: cq.id }); return; }
  const isGap = m[1] === 'wg';
  const wordId = Number(m[2]), chosenId = Number(m[3]);
  const { data: w } = await sb.from('cabinet_words').select('*').eq('id', wordId).eq('student_id', user.id).maybeSingle();
  const today = kyivToday();
  if (!w) { await tg('answerCallbackQuery', { callback_query_id: cq.id, text: 'Слово не знайдено' }); return; }
  if (w.due > today) { await tg('answerCallbackQuery', { callback_query_id: cq.id, text: 'Це слово вже повторено ✓' }); return; }
  let chosen = isGap ? mainEn(w.en) : w.ua;
  if (chosenId !== wordId) {
    const { data: c } = await sb.from('cabinet_words').select('en, ua').eq('id', chosenId).maybeSingle();
    chosen = isGap ? mainEn(c?.en ?? '') : (c?.ua ?? '');
  }
  const correct = chosenId === wordId || (isGap ? normEn(chosen) === normEn(mainEn(w.en)) : norm(chosen) === norm(w.ua));
  const { box, due } = gradeBox(w, correct, today, isGap ? 'gap' : 'quiz');
  await sb.from('cabinet_words').update({ box, due }).eq('id', w.id);
  await bumpDaily(user.id, 'words', 1);
  await tg('answerCallbackQuery', { callback_query_id: cq.id, text: correct ? '✅ Правильно!' : '❌ Не зовсім' });
  let text: string;
  if (isGap) {
    const g = makeGap(w);
    const full = g ? `${esc(g.before)}<b>${esc(g.answer)}</b>${esc(g.after)}` : esc(w.example);
    text = correct
      ? `✅ ${full}\n<i>${esc(w.en)} — ${esc(w.ua)}</i>`
      : `❌ ${full}\n<s>${esc(chosen)}</s>\n<i>${esc(w.en)} — ${esc(w.ua)}</i>\nПовторимо завтра.`;
  } else {
    const ex = w.example ? `\n<i>${esc(w.example)}</i>` : '';
    text = correct
      ? `✅ <b>${esc(w.en)}</b> — ${esc(w.ua)}${ex}`
      : `❌ <b>${esc(w.en)}</b> — <b>${esc(w.ua)}</b>\n<s>${esc(chosen)}</s>${ex}\nПовторимо завтра.`;
  }
  await tg('editMessageText', { chat_id: chatId, message_id: cq.message.message_id, parse_mode: 'HTML', text });
  await nextWord(chatId, user.id);
}

/* ✍️ Своє речення зі словом — перевірка AI (спільна для бота й сайту) */
type SentenceCheck = { ok: boolean; feedback: string; corrected: string };
async function checkSentence(w: Any, sentence: string, level: string): Promise<SentenceCheck | null> {
  if (!GROQ_KEY) return null;
  const system =
    `You check a sentence written by an English learner (level ${level || 'unknown'}) who must use a given word or phrase.\n` +
    'Decide "ok": true if the target word/phrase (any correct grammatical form) is used with the right meaning and the sentence is ' +
    'understandable, even with small grammar mistakes elsewhere. false if the word is missing, used with a wrong meaning, or the sentence makes no sense.\n' +
    '"feedback": 1–2 short sentences in Ukrainian for the student: praise if good, otherwise explain the problem; mention other mistakes briefly.\n' +
    '"corrected": the student\'s sentence with minimal corrections (same as original if no mistakes).\n' +
    'Return only JSON: {"ok":true,"feedback":"","corrected":""}';
  const user = `Target: ${w.en} (meaning: ${w.ua})\nStudent's sentence: ${sentence}`;
  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${GROQ_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: GROQ_TEXT_MODEL, temperature: 0.1, max_completion_tokens: 1500,
        response_format: { type: 'json_object' },
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }),
    });
    if (!r.ok) { console.error('groq sentence', r.status, await r.text()); return null; }
    const j = await r.json();
    const p = JSON.parse(j.choices?.[0]?.message?.content || '{}');
    return { ok: !!p.ok, feedback: String(p.feedback || ''), corrected: String(p.corrected || '') };
  } catch (e) { console.error('groq sentence', e); return null; }
}

// Перевіряє речення, оновлює слово і зберігає речення для викладача
async function gradeSentence(profileId: string, w: Any, sentence: string, source: 'bot' | 'site') {
  const { data: p } = await sb.from('profiles').select('level').eq('id', profileId).maybeSingle();
  const res = await checkSentence(w, sentence, p?.level || '');
  if (!res) return null;
  const { box, due } = gradeBox(w, res.ok, kyivToday(), 'write');
  await sb.from('cabinet_words').update({ box, due }).eq('id', w.id);
  const { error } = await sb.from('word_sentences').insert({ student_id: profileId, word_id: w.id, en: w.en, ua: w.ua,
    sentence, ok: res.ok, feedback: res.feedback, corrected: res.corrected, source });
  if (error) console.error('word_sentences', error);
  return { ...res, box, due };
}

async function onWordSentence(chatId: number, text: string, sess: Any) {
  const wordId = Number(sess.extra?.word_id);
  const { data: w } = await sb.from('cabinet_words').select('*').eq('id', wordId).eq('student_id', sess.profile_id).maybeSingle();
  await clearWordSession(chatId);
  if (!w) { await nextWord(chatId, sess.profile_id); return; }
  if (text.length > 300) { await send(chatId, 'Задовге речення 🙂 Спробуй коротше (до 300 символів).'); return; }
  await tg('sendChatAction', { chat_id: chatId, action: 'typing' });
  const res = await gradeSentence(sess.profile_id, w, text, 'bot');
  if (!res) {   // AI недоступний — даємо легше завдання з тим самим словом
    await send(chatId, 'Не вдалося перевірити речення 😕 Давай інакше:');
    await nextWord(chatId, sess.profile_id, { id: w.id, step: 'gap' });
    return;
  }
  await bumpDaily(sess.profile_id, 'words', 1);
  const fixed = res.corrected && normEn(res.corrected) !== normEn(text) ? `\n✏️ <i>${esc(res.corrected)}</i>` : '';
  await send(chatId, `${res.ok ? '✅' : '❌'} ${esc(res.feedback)}${fixed}${res.ok ? '' : `\n\n<b>${esc(w.en)}</b> — ${esc(w.ua)}${w.example ? `\n<i>${esc(w.example)}</i>` : ''}`}`);
  await nextWord(chatId, sess.profile_id);
}

/* ---------------- ➕ Учень додає свої слова ---------------- */
const ADD_WORDS_HELP = 'Щоб додати слова, напиши їх так (можна кілька рядків одразу):\n\n<code>get over = пережити\nbreathtaking = захопливий</code>\n\nВони з\'являться в кабінеті й у повторенні 📚';

// «word = переклад», «word — переклад», «word - переклад» (дефіс — лише з пробілами, щоб не ламати well-known)
function parseWordLines(text: string): { en: string; ua: string }[] {
  const out: { en: string; ua: string }[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim().replace(/^(?:[-•*]|\d+[.)])\s+/, '');
    const m = line.match(/^(.+?)\s*=\s*(.+)$/) || line.match(/^(.+?)\s+[—–-]\s+(.+)$/);
    if (!m) continue;
    const en = m[1].trim().slice(0, 100);
    const ua = m[2].trim().slice(0, 150);
    if (en && ua) out.push({ en, ua });
  }
  return out;
}

async function addWords(chatId: number, profileId: string, pairs: { en: string; ua: string }[]) {
  const { data: have } = await sb.from('cabinet_words').select('en').eq('student_id', profileId).limit(5000);
  const known = new Set((have || []).map((r: Any) => norm(r.en)));
  const today = kyivToday();
  const fresh: { en: string; ua: string }[] = [], dup: string[] = [];
  for (const p of pairs) {
    const k = norm(p.en);
    if (known.has(k)) { dup.push(p.en); continue; }
    known.add(k);
    fresh.push(p);
  }
  if (fresh.length) {
    const { error } = await sb.from('cabinet_words').insert(fresh.map((p) => ({
      student_id: profileId, en: p.en, ua: p.ua, example: '', added_by: 'student', due: today, added: today })));
    if (error) { console.error(error); await send(chatId, 'Не вдалося зберегти слова 😕 Спробуй ще раз.'); return; }
  }
  let t = fresh.length
    ? `➕ Додано ${fresh.length} ${plural(fresh.length, 'слово', 'слова', 'слів')}:\n` + fresh.map((p) => `• <b>${esc(p.en)}</b> — ${esc(p.ua)}`).join('\n')
    : 'Нових слів немає.';
  if (dup.length) t += `\n\nУже є у твоєму списку: ${dup.map(esc).join(', ')}`;
  await send(chatId, t, null, fresh.length ? { inline_keyboard: [[{ text: '📚 Повторити зараз', callback_data: 'wd:go' }]] } : studentKb);
}

/* ---------------- Нагадування і розсилка ---------------- */
function remindKb(words: boolean) {
  return { inline_keyboard: [[cabinetBtn], ...(words ? [[{ text: '📚 Повторити слова тут', callback_data: 'wd:go' }]] : [])] };
}
const ANNOUNCE_TEXT = '🆕 <b>У боті нові кнопки!</b>\n\n' +
  '🎲 <b>Питання</b> — випадкове питання на різні теми. Відповідай голосом, а я передам запис викладачу.\n' +
  '📚 <b>Слова</b> — повторюй свої слова прямо тут: обирай правильний переклад.\n' +
  '💬 <b>Розмова</b> — поговори англійською з AI на будь-яку тему, текстом або голосом.\n' +
  '📝 <b>Тест</b> — 10 питань з лексики й граматики пройденого юніту.\n' +
  '➕ <b>Свої слова</b> — просто напиши <code>word = переклад</code> (можна кілька рядків).\n\n' +
  'Кнопки — внизу 👇';

async function onCallback(cq: Any) {
  const chatId = cq.message?.chat?.id;
  if (chatId && /^(wd|wg):/.test(String(cq.data || ''))) { await onWordCallback(cq, chatId); return; }
  if (chatId && /^(tu|tq):|^tm$/.test(String(cq.data || ''))) { await onTestCallback(cq, chatId); return; }
  if (chatId && /^sy:/.test(String(cq.data || ''))) { await onSayCallback(cq, chatId); return; }
  if (chatId && /^ch:/.test(String(cq.data || ''))) { await onChatCallback(cq, chatId); return; }
  if (chatId && String(cq.data || '').startsWith('rnd:')) { await onRandomCallback(cq, chatId); return; }
  const vc = String(cq.data || '').match(/^vc:(\d+):(\d+):(\d+)$/);
  if (vc && chatId) { await onChoiceAnswer(cq, chatId, Number(vc[1]), Number(vc[2]), Number(vc[3])); return; }
  const vt = String(cq.data || '').match(/^vt:(\d+)$/);
  if (vt && chatId) {
    await tg('answerCallbackQuery', { callback_query_id: cq.id });
    const { data: me } = await sb.from('profiles').select('id').eq('telegram_chat_id', chatId).limit(1);
    if (me && me[0]) await startVoice(chatId, me[0].id, Number(vt[1]));
    return;
  }
  const m = String(cq.data || '').match(/^rq:(\d+):([adcp])$/);
  if (!m || !chatId) { await tg('answerCallbackQuery', { callback_query_id: cq.id }); return; }
  if (!(await isTeacherChat(chatId))) { await tg('answerCallbackQuery', { callback_query_id: cq.id, text: 'Лише для викладача' }); return; }
  const decision = { a: 'approve', d: 'decline', c: 'cancel', p: 'cancel_paid' }[m[2] as 'a'];
  const { data, error } = await sb.rpc('apply_lesson_request', { p_id: Number(m[1]), p_decision: decision });
  let note: string;
  if (error) note = '⚠️ Не вдалося: ' + error.message;
  else if (!data?.ok) note = data?.reason === 'lesson_changed' ? '⚠️ Урок уже змінено в розкладі — запит закрито' : 'ℹ️ Цей запит уже вирішено';
  else note = { moved: '✅ Перенесено', cancelled: '🚫 Скасовано', cancelled_paid: '💰 Скасовано з оплатою', declined: '❌ Відхилено' }[data.decision as 'moved'] || '✅ Готово';
  await tg('answerCallbackQuery', { callback_query_id: cq.id, text: note.replace(/<[^>]+>/g, '') });
  await tg('editMessageText', { chat_id: chatId, message_id: cq.message.message_id, parse_mode: 'HTML',
    text: (cq.message.text ? esc(cq.message.text) : '') + `\n\n<b>${note}</b>` });
}

async function onTelegram(update: any) {
  if (update.callback_query) { await onCallback(update.callback_query); return; }
  const msg = update.message;
  if (!msg || !msg.chat || msg.chat.type !== 'private') return;
  const chatId = msg.chat.id;
  const text: string = (msg.text || '').trim();

  if (text.startsWith('/start')) {
    const code = text.split(/\s+/)[1] || '';
    if (!code) {
      await send(chatId,
        'Привіт! 👋 Це бот кабінету англійської.\n\nЩоб отримувати сповіщення, відкрий свій кабінет на сайті → <b>Профіль</b> → <b>Підключити Telegram</b>.',
        cabinetBtn);
      return;
    }
    const { data: row } = await sb.from('telegram_link_codes').select('*').eq('code', code).single();
    if (!row || Date.now() - new Date(row.created_at).getTime() > 24 * 3600e3) {
      await send(chatId, 'Посилання застаріло 😕 Натисни «Підключити Telegram» у кабінеті ще раз.', cabinetBtn);
      return;
    }
    // один чат — один профіль
    await sb.from('profiles').update({ telegram_chat_id: null }).eq('telegram_chat_id', chatId);
    await sb.from('profiles').update({ telegram_chat_id: chatId, telegram_linked_at: new Date().toISOString() }).eq('id', row.user_id);
    await sb.from('telegram_link_codes').delete().eq('user_id', row.user_id);
    const p = await profile(row.user_id);
    const { data: who } = await sb.from('profiles').select('role').eq('id', row.user_id).single();
    const isTeacher = who?.role === 'teacher';
    await send(chatId, isTeacher
      ? `Готово${firstName(p?.full_name ?? '') ? ', ' + esc(firstName(p?.full_name ?? '')) : ''}! ✅\n\nСюди приходитимуть сповіщення, коли учні виконують завдання, і запити на перенесення уроків — з кнопками «Перенести / Відхилити».\n\nКнопки внизу: розклад на сьогодні й завтра, запити.\n/stop — вимкнути сповіщення.`
      : `Готово${firstName(p?.full_name ?? '') ? ', ' + esc(firstName(p?.full_name ?? '')) : ''}! ✅\n\nЯ писатиму, коли:\n📝 викладач дасть нове завдання\n💬 залишить коментар до твоєї роботи\n🔁 урок перенесено або скасовано\n📚 будуть слова на повторення (щодня о 18:00)\n\nКнопки внизу:\n📅 розклад і перенесення уроку\n✍️ завдання від викладача прямо в чаті\n🎲 випадкове питання — відповідай голосом\n📚 повторення слів\n📝 тест по юніту\n💬 розмова англійською з AI\n\nДодати свої слова: напиши <code>word = переклад</code>\n/stop — вимкнути сповіщення.`,
      null, isTeacher ? teacherKb : studentKb);
    return;
  }
  if (text === '/stop') {
    await sb.from('profiles').update({ telegram_chat_id: null, telegram_linked_at: null }).eq('telegram_chat_id', chatId);
    await send(chatId, 'Сповіщення вимкнено. Щоб увімкнути знову — кабінет → Профіль → Підключити Telegram.', null, { remove_keyboard: true });
    return;
  }
  // кнопки
  const { data: me } = await sb.from('profiles').select('id, role, full_name, level').eq('telegram_chat_id', chatId).limit(1);
  const user = me && me[0];
  // голосова сесія
  const { data: sess } = await sb.from('bot_sessions').select('*').eq('chat_id', chatId).maybeSingle();
  const randomSess = sess && sess.kind === 'random' ? sess : null;
  const wordSess = sess && sess.kind === 'word' ? sess : null;
  const testSess = sess && sess.kind === 'test' ? sess : null;
  const saySess = sess && sess.kind === 'say' ? sess : null;
  const chatSess = sess && sess.kind === 'chat' ? sess : null;
  const chatOwn = sess && sess.kind === 'chatown' ? sess : null;
  const taskSess = sess && !['random', 'word', 'test', 'say', 'chat', 'chatdone', 'chatown'].includes(sess.kind) ? sess : null;
  const isFree = (t: string) => !!t && !t.startsWith('/') && !Object.values(BTN).includes(t) && t !== OLD_BTN_CAB;
  if (user && chatOwn && isFree(text)) { await startChat(chatId, user.id, user.level, text.slice(0, 200)); return; }
  if (user && chatSess && (msg.voice || msg.audio || msg.video_note)) { await onChatVoice(chatId, msg, chatSess); return; }
  if (user && chatSess && isFree(text)) { await onChatMessage(chatId, chatSess, text); return; }
  if (user && chatSess && text === '/cancel') { await finishChat(chatId, user.id, chatSess.extra); return; }
  if (user && saySess && (msg.voice || msg.audio || msg.video_note)) { await onSayVoice(chatId, msg, saySess); return; }
  if (user && saySess && text === '/cancel') { await sb.from('bot_sessions').delete().eq('chat_id', chatId); await send(chatId, 'Добре 👍', null, studentKb); return; }
  if (user && saySess && text && !text.startsWith('/') && !Object.values(BTN).includes(text) && text !== OLD_BTN_CAB) {
    await send(chatId, 'Тут потрібно <b>сказати</b> слово голосовим 🎙'); return;
  }
  if (user && testSess && (msg.voice || msg.audio || msg.video_note)) { await send(chatId, 'У тесті відповідай кнопками або текстом ✍️'); return; }
  if (user && testSess && text === '/skip') { await answerTest(chatId, testSess, ''); return; }
  if (user && testSess && text === '/cancel') {
    await sb.from('bot_sessions').delete().eq('chat_id', chatId);
    await send(chatId, 'Тест зупинено. Повернешся, коли буде час 🙂', null, studentKb);
    return;
  }
  if (user && testSess && text && !text.startsWith('/') && !Object.values(BTN).includes(text) && text !== OLD_BTN_CAB) {
    const cur = testSess.extra?.items?.[testSess.extra?.i];
    if (cur && cur.type === 'gap') await answerTest(chatId, testSess, text.trim());
    else await send(chatId, 'Обери варіант кнопкою під питанням 👆');
    return;
  }
  if (user && (msg.voice || msg.audio || msg.video_note)) {
    if (wordSess) { await send(chatId, 'Тут потрібно <b>написати</b> речення текстом ✍️'); return; }
    if (randomSess) await onRandomVoice(chatId, msg, randomSess);
    else if (taskSess) await onVoiceMessage(chatId, msg, taskSess);
    else await send(chatId, `Щоб відповісти на завдання, натисни «${BTN.speak}». Хочеш просто поговорити — натисни «${BTN.rand}» 👇`, null, studentKb);
    return;
  }
  if (user && randomSess && (text === '/skip' || text === '/cancel')) {
    if (text === '/skip') await askRandom(chatId, user.id, user.level, randomSess.extra?.q);
    else { await sb.from('bot_sessions').delete().eq('chat_id', chatId); await send(chatId, 'Добре, іншим разом 🙂', null, studentKb); }
    return;
  }
  if (user && taskSess && (text === '/skip' || text === '/cancel')) {
    const { data: task } = await sb.from('cabinet_tasks').select('*').eq('id', sess.task_id).single();
    if (!task || text === '/cancel') { await finishVoice(chatId, sess, task || { id: sess.task_id, title: '' }); return; }
    const cur = voiceItems(task).items[sess.step];
    const right = cur?.type === 'choice' ? cur.options[cur.answer] : cur?.type === 'gap' ? (Array.isArray(cur.answer) ? cur.answer[0] : cur.answer) : '';
    await nextVoice(chatId, sess, task, `⏭ Пропущено.${right ? ` Правильна відповідь: <b>${esc(right)}</b>` : ''}`);
    return;
  }
  if (user && taskSess && text && !text.startsWith('/') && !Object.values(BTN).includes(text) && text !== OLD_BTN_CAB) {
    await onTextAnswer(chatId, text, taskSess);
    return;
  }
  if (user && wordSess && text && !text.startsWith('/') && !Object.values(BTN).includes(text) && text !== OLD_BTN_CAB) {
    await onWordSentence(chatId, text, wordSess);
    return;
  }
  if (user && wordSess && text === '/cancel') {
    await clearWordSession(chatId);
    await send(chatId, 'Добре, продовжимо пізніше 👋', null, studentKb);
    return;
  }
  if (!user) {
    await send(chatId, 'Спершу підключи бота: кабінет на сайті → <b>Профіль</b> → <b>Підключити Telegram</b>.', cabinetBtn);
    return;
  }
  if (user.role === 'teacher') {
    if (text === BTN.today || text === '/today') { await send(chatId, await teacherDay(kyivToday()), null, teacherKb); return; }
    if (text === BTN.tomorrow || text === '/tomorrow') { await send(chatId, await teacherDay(addDays(kyivToday(), 1)), null, teacherKb); return; }
    if (text === BTN.reqs || text === '/requests') {
      const { data: reqs } = await sb.from('lesson_requests').select('*').eq('status', 'pending').order('created_at');
      if (!reqs || !reqs.length) { await send(chatId, 'Нових запитів на перенесення немає 👌', null, teacherKb); return; }
      for (const r of reqs) await send(chatId, await requestText(r), null, { inline_keyboard: requestButtons(r) });
      return;
    }
    await send(chatId, 'Оберіть кнопку внизу 👇', null, teacherKb);
    return;
  }
  if (text === BTN.sched || text === '/schedule') { await send(chatId, await studentSchedule(user.id), null, studentKb); return; }
  if (text === BTN.move || text === '/move') {
    await send(chatId, `Щоб перенести урок, відкрий кабінет → вкладка <b>«Розклад»</b> → кнопка <b>«Перенести»</b> біля уроку.\nПеренести можна не пізніше ніж за 1 годину до початку — викладач підтвердить запит, і я тобі напишу.`, scheduleBtn);
    return;
  }
  if (text === BTN.cab || text === OLD_BTN_CAB) { await send(chatId, 'Твій кабінет 👇', cabinetBtn); return; }
  if (text === BTN.words || text === '/words') { await nextWord(chatId, user.id); return; }
  if (text === '/add') { await send(chatId, ADD_WORDS_HELP, null, studentKb); return; }
  if (text === BTN.chat || text === '/chat') {
    if (taskSess) { await send(chatId, 'Спершу заверши завдання в чаті або напиши /cancel 🙂'); return; }
    await chatMenu(chatId);
    return;
  }
  if (text === '/say') {
    if (taskSess) { await send(chatId, 'Спершу заверши завдання в чаті або напиши /cancel 🙂'); return; }
    await startSay(chatId, user.id);
    return;
  }
  if (text === BTN.test || text === '/test') {
    if (taskSess) { await send(chatId, 'Спершу заверши завдання в чаті або напиши /cancel 🙂'); return; }
    await testMenu(chatId, user.id, user.level);
    return;
  }
  if (text === BTN.rand || text === '/random') {
    if (taskSess) { await send(chatId, 'Спершу заверши завдання в чаті або напиши /cancel 🙂'); return; }
    await askRandom(chatId, user.id, user.level);
    return;
  }
  if (text === BTN.speak || text === '/speaking' || text === '/tasks') {
    const list = await openChatTasks(user.id);
    if (!list.length) { await send(chatId, 'Зараз немає невиконаних завдань 🙂 Коли викладач їх дасть — я напишу.', null, studentKb); return; }
    if (list.length === 1) { await startVoice(chatId, user.id, list[0].id); return; }
    const rows = list.slice(0, 10).map((t: Any) => [{ text: short(`${taskIcon(t)} ${t.title}`, 60), callback_data: `vt:${t.id}` }]);
    await send(chatId, `📝 У тебе ${list.length} ${plural(list.length, 'невиконане завдання', 'невиконані завдання', 'невиконаних завдань')}. Яке робимо?`,
      null, { inline_keyboard: rows });
    return;
  }
  if (text && !text.startsWith('/')) {
    const pairs = parseWordLines(text);
    if (pairs.length) { await addWords(chatId, user.id, pairs); return; }
    if (randomSess) { await send(chatId, 'На це питання відповідай <b>голосовим повідомленням</b> 🎙\n/skip — інше питання, /cancel — вийти'); return; }
  }
  await send(chatId, `Обери кнопку внизу 👇\n\nЩоб додати свої слова, напиши їх так:\n<code>get over = пережити</code>`, null, studentKb);
}

/* ---------------- Тижневий підсумок ---------------- */
async function weekContext(today: string) {
  const from = addDays(today, -6);
  const crm = await crmData(from, today).catch(() => ({ students: {} as Record<string, Any>, lessons: [] as Any[] }));
  const lessons = genLessons(crm.students, crm.lessons, from, today);
  return { from, today, crm, lessons };
}
function openMistakesCount(attempts: Any[]) {
  const latest = new Map<string, boolean>();
  attempts.slice().sort((a, b) => String(a.created_at).localeCompare(String(b.created_at))).forEach((a) =>
    (a.answers || []).forEach((r: Any) => {
      if (r.ok !== true && r.ok !== false) return;
      if (!r.q || !r.expected) return;
      latest.set(String(r.q).trim() + '|' + String(r.expected).trim().toLowerCase(), r.ok);
    }));
  return [...latest.values()].filter((v) => v === false).length;
}
async function weekStats(pid: string, week: Any) {
  const fromTs = week.from + 'T00:00:00+02:00';
  const [{ data: att }, { count: newWords }, { count: mastered }] = await Promise.all([
    sb.from('cabinet_attempts').select('created_at, completed, score, total, answers, task_id').eq('student_id', pid),
    sb.from('cabinet_words').select('id', { count: 'exact', head: true }).eq('student_id', pid).gte('added', week.from),
    sb.from('cabinet_words').select('id', { count: 'exact', head: true }).eq('student_id', pid).gte('box', 5),
  ]);
  const all = att || [];
  const wk = all.filter((a: Any) => a.created_at >= fromTs && a.completed);
  const scored = wk.filter((a: Any) => a.total);
  const avg = scored.length ? Math.round(scored.reduce((x: number, a: Any) => x + a.score / a.total, 0) / scored.length * 100) : null;
  const voice = wk.reduce((x: number, a: Any) => x + (a.answers || []).filter((r: Any) => r.type === 'voice').length, 0);
  const sids = Object.entries(week.crm.students).filter(([, s]: Any) => s.profileId === pid).map(([id]) => id);
  const lessons = week.lessons.filter((l: Any) => sids.includes(l.studentId) && l.status === 'done').length;
  return { id: pid, done: wk.length, avg, voice, newWords: newWords || 0, mastered: mastered || 0, lessons, mistakes: openMistakesCount(all) };
}
function weekRange(week: Any) {
  const [, m1, d1] = week.from.split('-').map(Number), [, m2, d2] = week.today.split('-').map(Number);
  return m1 === m2 ? `${d1}–${d2} ${MGEN[m2 - 1]}` : `${d1} ${MGEN[m1 - 1]} – ${d2} ${MGEN[m2 - 1]}`;
}
function weekText(name: string, st: Any, week: Any, nextParts: string[]) {
  const fn = firstName(name);
  const lines: string[] = [];
  if (st.lessons) lines.push(`✔️ Уроків: <b>${st.lessons}</b>`);
  if (st.done) lines.push(`📝 Виконано завдань і повторень: <b>${st.done}</b>${st.avg != null ? ` · середній результат <b>${st.avg}%</b>` : ''}`);
  if (st.voice) lines.push(`🎙 Голосових відповідей: <b>${st.voice}</b>`);
  if (st.newWords) lines.push(`📚 Нових слів: <b>${st.newWords}</b>`);
  if (st.mastered) lines.push(`🏆 Вивчено слів усього: <b>${st.mastered}</b>`);
  if (st.mistakes) lines.push(`🔁 Невиправлених помилок: <b>${st.mistakes}</b> — розбери їх у «Моїх помилках»`);
  const cheer = st.done >= 3 || (st.avg != null && st.avg >= 85) ? 'Чудовий тиждень! 🎉'
    : st.done ? 'Гарна робота — так тримати 💪' : 'Цього тижня без практики між уроками. Почнімо наступний з 10 хвилин? 💪';
  let t = `🗓 <b>${fn ? esc(fn) + ', т' : 'Т'}вій тиждень (${weekRange(week)})</b>\n\n${lines.length ? lines.join('\n') + '\n\n' : ''}${cheer}`;
  if (nextParts.length) t += `\n\n<b>Що далі:</b>\n${nextParts.join('\n')}`;
  return t;
}
function teacherWeekText(rows: Any[], week: Any) {
  const lessons = week.lessons.filter((l: Any) => l.status === 'done').length;
  const active = rows.filter((r) => r.done || r.voice).sort((a, b) => b.done - a.done);
  const idle = rows.filter((r) => !r.done && !r.voice);
  let t = `🗓 <b>Підсумок тижня (${weekRange(week)})</b>\n\n✔️ Проведено уроків: <b>${lessons}</b>\n👩‍🎓 Практикувались між уроками: <b>${active.length}</b> з ${rows.length}\n`;
  if (active.length) t += `\n<b>Активні:</b>\n` + active.map((r) =>
    `• ${esc(r.name || '?')} — ${r.done} ${plural(r.done, 'робота', 'роботи', 'робіт')}${r.avg != null ? `, ${r.avg}%` : ''}${r.voice ? `, 🎙${r.voice}` : ''}${r.mistakes ? `, помилок: ${r.mistakes}` : ''}`).join('\n') + '\n';
  if (idle.length) t += `\n<b>Без практики:</b> ${idle.map((r) => esc(firstName(r.name) || '?')).join(', ')}`;
  return t;
}

/* ---------------- Події з бази ---------------- */
async function onEvent(ev: any) {
  switch (ev.type) {
    case 'setup': {
      const c = await cfg();
      const me = await tg('getMe', {});
      if (me.ok) await sb.from('bot_config').update({ bot_username: me.result.username }).eq('id', 1);
      await tg('setWebhook', { url: c.function_url, secret_token: c.hook_secret, allowed_updates: ['message', 'callback_query'] });
      await tg('setMyCommands', { commands: [
        { command: 'schedule', description: 'Мій розклад' },
        { command: 'move', description: 'Перенести урок' },
        { command: 'tasks', description: 'Завдання від викладача' },
        { command: 'random', description: 'Випадкове питання для speaking' },
        { command: 'words', description: 'Повторити слова' },
        { command: 'test', description: 'Тест по юніту' },
        { command: 'say', description: 'Потренувати вимову слів' },
        { command: 'chat', description: 'Розмова англійською з AI' },
        { command: 'add', description: 'Як додати свої слова' },
        { command: 'stop', description: 'Вимкнути сповіщення' }] });
      return;
    }
    case 'task_new': {
      const p = await profile(ev.student_id);
      if (!p?.telegram_chat_id || !p.active) return;
      let voice = false;
      if (ev.task_id) {
        const { data: t } = await sb.from('cabinet_tasks').select('content').eq('id', ev.task_id).single();
        voice = voiceItems(t).items.length > 0;
      }
      await send(p.telegram_chat_id, `📝 <b>Нове завдання</b> від викладача:\n«${esc(ev.title)}»${voice ? '\n\n✍️ На нього можна відповісти прямо в цьому чаті.' : ''}`, null,
        { inline_keyboard: [[cabinetBtn], ...(voice ? [[{ text: '✍️ Відповісти тут', callback_data: `vt:${ev.task_id}` }]] : [])] });
      return;
    }
    case 'comment': {
      const p = await profile(ev.student_id);
      if (!p?.telegram_chat_id) return;
      await send(p.telegram_chat_id, `💬 <b>Коментар викладача</b> до «${esc(ev.title)}»:\n\n${esc(ev.comment)}`, cabinetBtn);
      return;
    }
    case 'attempt': {
      const chats = await teacherChats();
      if (!chats.length) return;
      const p = await profile(ev.student_id);
      const pct = ev.total ? Math.round(ev.score / ev.total * 100) : null;
      const mark = pct == null ? '' : pct >= 85 ? '🟢' : pct >= 60 ? '🟡' : '🔴';
      let text = `✅ <b>${esc(p?.full_name || 'Учень')}</b> виконав(ла) «${esc(ev.title)}»`;
      if (ev.total) text += `\n${mark} ${ev.score}/${ev.total} · ${pct}%`;
      if (ev.open_count) text += `\n✍️ ${ev.open_count} ${plural(ev.open_count, 'відкрита відповідь чекає', 'відкриті відповіді чекають', 'відкритих відповідей чекають')} перевірки`;
      for (const chat of chats) await send(chat, text, { text: 'Переглянути відповіді', url: SITE + 'teacher.html#' + ev.student_id });
      if (GROQ_KEY && ev.id) await runInBackground(transcribeAttempt(Number(ev.id)));
      return;
    }
    case 'transcribe': {   // ручний запуск: select tg_notify('{"type":"transcribe","id":123}')
      if (GROQ_KEY && ev.id) await runInBackground(transcribeAttempt(Number(ev.id)));
      return;
    }
    case 'lesson_request': {
      const { data: r } = await sb.from('lesson_requests').select('*').eq('id', ev.id).single();
      if (!r) return;
      const text = await requestText(r);
      for (const chat of await teacherChats()) await send(chat, text, null, { inline_keyboard: requestButtons(r) });
      return;
    }
    case 'request_withdrawn': {
      const { data: r } = await sb.from('lesson_requests').select('*').eq('id', ev.id).single();
      if (!r) return;
      const p = await profile(r.profile_id);
      for (const chat of await teacherChats())
        await send(chat, `↩️ <b>${esc(p?.full_name || 'Учень')}</b> відкликав(ла) запит: ${requestLine(r).slice(2)}`);
      return;
    }
    case 'request_decided': {
      const { data: r } = await sb.from('lesson_requests').select('*').eq('id', ev.id).single();
      if (!r) return;
      const p = await profile(r.profile_id);
      if (!p?.telegram_chat_id) return;
      const when = fmtWhen(r.lesson_date, r.lesson_time);
      const text = r.decision === 'moved' ? `✅ Викладач підтвердив перенесення:\n<s>${when}</s> → <b>${fmtWhen(r.new_date, r.new_time)}</b>`
        : (r.decision === 'cancelled' || r.decision === 'cancelled_paid') ? `✅ Урок <b>${when}</b> скасовано.`
        : r.decision === 'outdated' ? `ℹ️ Урок ${when} уже змінено в розкладі. Перевір «Мій розклад».`
        : `❌ Викладач не зміг підтвердити ${r.kind === 'move' ? 'перенесення' : 'скасування'} уроку ${when}.\nНапиши викладачу, щоб домовитися.`;
      await send(p.telegram_chat_id, text, null, studentKb);
      return;
    }
    case 'lesson_change': {
      const l = ev.lesson || {};
      const { data: st } = await sb.from('crm_students').select('data').eq('id', l.studentId).single();
      const pid = st?.data?.profileId;
      if (!pid) return;
      const p = await profile(pid);
      if (!p?.telegram_chat_id) return;
      const when = fmtWhen(l.date, l.time);
      const text = ev.change === 'moved' ? `🔁 Урок <s>${when}</s> перенесено на <b>${l.movedTo ? fmtWhen(l.movedTo.date, l.movedTo.time) : '—'}</b>`
        : ev.change === 'cancelled' ? `❌ Урок <b>${when}</b> скасовано`
        : ev.change === 'extra' ? `➕ Додано урок: <b>${when}</b>`
        : `↩️ Урок <b>${when}</b> відбудеться за розкладом`;
      await send(p.telegram_chat_id, text, null, studentKb);
      return;
    }
    case 'announce': {   // select tg_notify('{"type":"announce"}') — розсилка про нові кнопки
      const { data: st } = await sb.from('profiles').select('telegram_chat_id')
        .eq('role', 'student').eq('active', true).not('telegram_chat_id', 'is', null);
      for (const s of st || []) await send(s.telegram_chat_id, ANNOUNCE_TEXT, null, studentKb);
      return;
    }
    case 'weekly': {   // ручний тест: select tg_notify('{"type":"weekly"}')
      await onEvent({ type: 'daily', force_weekly: true });
      return;
    }
    case 'lesson_remind': {   // кожні 5 хвилин (pg_cron)
      await remindLessons();
      return;
    }
    case 'daily': {
      const { data: students } = await sb.from('profiles').select('id, full_name, telegram_chat_id')
        .eq('role', 'student').eq('active', true).not('telegram_chat_id', 'is', null);
      const today = kyivToday(), tomorrow = addDays(today, 1);
      const crm = await crmData(tomorrow, tomorrow).catch(() => ({ students: {}, lessons: [] as Any[] }));
      const tLessons = genLessons(crm.students, crm.lessons, tomorrow, tomorrow)
        .filter((l) => l.status === 'planned');
      const tomorrowOf = (pid: string) => tLessons.filter((l) => crm.students[l.studentId]?.profileId === pid);
      const sunday = isoWd(today) === 7 || ev.force_weekly;
      const week = sunday ? await weekContext(today) : null;
      const weekRows: Any[] = [];
      for (const s of students || []) {
        const [{ count: words }, { count: tasks }] = await Promise.all([
          sb.from('cabinet_words').select('id', { count: 'exact', head: true }).eq('student_id', s.id).lte('due', today),
          sb.from('cabinet_tasks').select('id', { count: 'exact', head: true }).eq('student_id', s.id).eq('done', false),
        ]);
        const parts: string[] = [];
        const tl = tomorrowOf(s.id);
        if (tl.length) parts.push(`📅 Завтра урок о ${tl.map((l) => l.time).join(' і ')}`);
        const wShow = Math.min(words || 0, DAILY_WORDS);
        if (wShow) parts.push(`📚 ${wShow} ${plural(wShow, 'слово', 'слова', 'слів')} на повторення`);
        if (tasks) parts.push(`📝 ${tasks} ${plural(tasks, 'невиконане завдання', 'невиконані завдання', 'невиконаних завдань')}`);
        if (week) {   // неділя — тижневий підсумок замість звичайного нагадування
          const st = await weekStats(s.id, week);
          weekRows.push({ name: s.full_name, ...st });
          await send(s.telegram_chat_id, weekText(s.full_name, st, week, parts), null, remindKb(!!words));
          continue;
        }
        if (!parts.length) continue;
        const onlyLesson = !words && !tasks;
        await send(s.telegram_chat_id, onlyLesson
          ? `Привіт${firstName(s.full_name) ? ', ' + esc(firstName(s.full_name)) : ''}! 👋\n\n${parts.join('\n')}\n\nЯкщо не зможеш — перенеси урок у кабінеті.`
          : `Привіт${firstName(s.full_name) ? ', ' + esc(firstName(s.full_name)) : ''}! 👋 Що на тебе чекає:\n\n${parts.join('\n')}\n\n10 хвилин — і готово 💪`, null, remindKb(!!words));
      }
      // викладачу — тижневий підсумок (у неділю) і план на завтра
      const tChats = await teacherChats();
      if (tChats.length && week) {
        // учні без Telegram теж потрапляють у підсумок викладача
        const { data: all } = await sb.from('profiles').select('id, full_name').eq('role', 'student').eq('active', true);
        const have = new Set(weekRows.map((r) => r.id));
        for (const p of all || []) if (!have.has(p.id)) weekRows.push({ name: p.full_name, ...(await weekStats(p.id, week)) });
        const txt = teacherWeekText(weekRows, week);
        for (const chat of tChats) await send(chat, txt, { text: 'Кабінети учнів', url: SITE + 'teacher.html' });
      }
      if (tChats.length) {
        const plan = await teacherDay(tomorrow);
        for (const chat of tChats) await send(chat, plan, null, teacherKb);
      }
      return;
    }
  }
}

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

// Сайт (кабінет учня) надсилає речення на перевірку. Учня визначаємо за його токеном входу.
async function siteCheckSentence(req: Request, body: Any) {
  const jwt = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const { data: au } = await sb.auth.getUser(jwt);
  const uid = au?.user?.id;
  if (!uid) return json({ error: 'auth' }, 401);
  const sentence = String(body.sentence || '').trim();
  if (sentence.length < 3 || sentence.length > 300) return json({ error: 'length' }, 400);
  const { data: w } = await sb.from('cabinet_words').select('*').eq('id', Number(body.word_id)).eq('student_id', uid).maybeSingle();
  if (!w) return json({ error: 'word' }, 404);
  const res = await gradeSentence(uid, w, sentence, 'site');
  if (!res) return json({ error: 'ai' }, 503);
  return json(res);
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return new Response('ok');
  if (new URL(req.url).searchParams.get('action') === 'check_sentence') {
    const b = await req.json().catch(() => null);
    if (!b) return json({ error: 'bad json' }, 400);
    try { return await siteCheckSentence(req, b); } catch (e) { console.error(e); return json({ error: 'server' }, 500); }
  }
  if (!TOKEN) return new Response('TELEGRAM_BOT_TOKEN is not set', { status: 500 });
  let c: Cfg;
  try { c = await cfg(); } catch (e) { return new Response(String(e), { status: 500 }); }
  const body = await req.json().catch(() => null);
  if (!body) return new Response('bad json', { status: 400 });
  try {
    if (req.headers.get('x-telegram-bot-api-secret-token') === c.hook_secret && body.update_id !== undefined) {
      await onTelegram(body);
    } else if (req.headers.get('x-hook-secret') === c.hook_secret && body.type) {
      await onEvent(body);
    } else {
      return new Response('forbidden', { status: 403 });
    }
  } catch (e) {
    console.error(e);
  }
  return new Response('ok');
});
