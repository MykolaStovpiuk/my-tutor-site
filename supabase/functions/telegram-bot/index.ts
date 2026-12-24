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
const BTN = { sched: '📅 Мій розклад', move: '🔁 Перенести урок', cab: '📚 Кабінет', speak: '✍️ Завдання в чаті', today: '📅 Сьогодні', tomorrow: '📅 Завтра', reqs: '📨 Запити' };
const studentKb = { keyboard: [[{ text: BTN.sched }, { text: BTN.move }], [{ text: BTN.speak }, { text: BTN.cab }]], resize_keyboard: true, is_persistent: true };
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

/* ---------------- Повідомлення від Telegram ---------------- */
/* ---------------- Голосові відповіді ---------------- */
// Питання, на які можна відповісти в чаті: голосом (@), перекладом (~) або текстом (?)
const CHAT_TYPES = ['voice', 'translate', 'open'];
function voiceItems(task: Any) {
  const out: Any[] = [];
  let n = 0;
  for (const sec of (task?.content?.sections || [])) for (const it of (sec.items || [])) {
    n++;
    if (CHAT_TYPES.includes(it.type)) out.push({ n, section: sec.title || '', q: it.q, type: it.type, answer: it.answer || [], sample: it.sample || '' });
  }
  return { items: out, total: n };
}
const norm = (x: string) => String(x || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:]/g, '').trim().replace(/\s+/g, ' ');
const stripMd = (s: string) => String(s || '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1');
async function askVoice(chatId: number, task: Any, step: number) {
  const { items } = voiceItems(task);
  const it = items[step];
  const head = `<b>${esc(task.title)}</b> · ${step + 1} з ${items.length}`;
  const tail = `\n/skip — пропустити, /cancel — вийти`;
  if (it.type === 'translate')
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
  await sb.from('bot_sessions').upsert({ chat_id: chatId, profile_id: profileId, task_id: taskId, step: 0, answers: [], updated_at: new Date().toISOString() });
  await askVoice(chatId, task, 0);
}
async function finishVoice(chatId: number, sess: Any, task: Any) {
  const { items, total } = voiceItems(task);
  const answers = sess.answers || [];
  await sb.from('bot_sessions').delete().eq('chat_id', chatId);
  if (!answers.length) { await send(chatId, `Гаразд, завершили без відповідей. Повернутися можна кнопкою «${BTN.speak}».`, null, studentKb); return; }
  const completed = total === items.length && answers.length === items.length;
  const score = answers.filter((r: Any) => r.ok === true).length;
  const open = answers.filter((r: Any) => r.ok !== true && r.ok !== false).length;
  await sb.from('cabinet_attempts').insert({ student_id: sess.profile_id, task_id: task.id, title: task.title, answers,
    score, total: score, open_count: open, completed });
  if (completed && !task.done) await sb.from('cabinet_tasks').update({ done: true, done_at: new Date().toISOString() }).eq('id', task.id);
  if (!completed) {   // повне завдання сповіщає викладача саме (тригер), неповне — повідомляємо тут
    const p = await profile(sess.profile_id);
    for (const chat of await teacherChats())
      await send(chat, `✍️ <b>${esc(p?.full_name || 'Учень')}</b> надіслав(ла) відповіді (${answers.length}) до «${esc(task.title)}»`,
        { text: 'Переглянути', url: SITE + 'teacher.html#' + sess.profile_id });
  }
  await send(chatId, `Дякую! 🎉 ${answers.length} ${plural(answers.length, 'відповідь', 'відповіді', 'відповідей')} надіслано викладачу.${score ? `\nОдразу правильно: ${score} ✅` : ''}${open ? `\nЩе ${open} перевірить викладач — я напишу, коли буде коментар.` : ''}${total > items.length ? '\nІнші вправи цього завдання — у кабінеті на сайті.' : ''}`, null, studentKb);
}
async function onVoiceMessage(chatId: number, msg: Any, sess: Any) {
  const { data: task } = await sb.from('cabinet_tasks').select('*').eq('id', sess.task_id).single();
  if (!task) { await sb.from('bot_sessions').delete().eq('chat_id', chatId); return; }
  const { items } = voiceItems(task);
  const it = items[sess.step];
  if (!it) { await finishVoice(chatId, sess, task); return; }
  if (it.type !== 'voice') { await send(chatId, 'Тут потрібна відповідь <b>текстом</b> ✍️ Напиши її повідомленням.\n/skip — пропустити, /cancel — вийти'); return; }
  const media = msg.voice || msg.audio || msg.video_note;
  const f = await tg('getFile', { file_id: media.file_id });
  if (!f.ok) { await send(chatId, 'Не вдалося отримати запис 😕 Спробуй надіслати ще раз.'); return; }
  const bin = await fetch(`https://api.telegram.org/file/bot${TOKEN}/${f.result.file_path}`).then((r) => r.arrayBuffer());
  const ext = msg.video_note ? 'mp4' : (String(f.result.file_path).split('.').pop() || 'ogg');
  const type = msg.video_note ? 'video/mp4' : (media.mime_type || 'audio/ogg');
  const path = `${sess.profile_id}/tg-${task.id}-${Date.now()}-${sess.step + 1}.${ext}`;
  const { error } = await sb.storage.from('voice-answers').upload(path, new Uint8Array(bin), { contentType: type });
  if (error) { console.error(error); await send(chatId, 'Не вдалося зберегти запис 😕 Спробуй ще раз.'); return; }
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
  let ok: boolean | null = null, note = '✅ Записано.';
  if (it.type === 'translate') {
    ok = it.answer.some((a: string) => norm(a) === norm(text)) ? true : null;
    note = ok ? '✅ Правильно!' : `📨 Записано — викладач перевірить.${it.answer[0] ? `\nВаріант викладача: <b>${esc(it.answer[0])}</b>` : ''}`;
  }
  const answers = [...(sess.answers || []), { n: it.n, section: it.section, type: it.type, q: it.q, given: text.slice(0, 2000),
    expected: it.type === 'translate' ? (it.answer[0] || '') : (it.sample || ''), ...(it.type === 'translate' ? { accept: it.answer } : {}), ok }];
  await nextVoice(chatId, { ...sess, answers }, task, note);
}
async function nextVoice(chatId: number, sess: Any, task: Any, note: string) {
  const { items } = voiceItems(task);
  const step = sess.step + 1;
  if (step >= items.length) { await finishVoice(chatId, sess, task); return; }
  await sb.from('bot_sessions').update({ step, answers: sess.answers, updated_at: new Date().toISOString() }).eq('chat_id', chatId);
  if (note) await send(chatId, note);
  await askVoice(chatId, task, step);
}
async function openVoiceTask(profileId: string) {
  const { data } = await sb.from('cabinet_tasks').select('*').eq('student_id', profileId).eq('done', false).order('created_at', { ascending: false });
  return (data || []).find((t: Any) => voiceItems(t).items.length) || null;
}

async function onCallback(cq: Any) {
  const chatId = cq.message?.chat?.id;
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
      : `Готово${firstName(p?.full_name ?? '') ? ', ' + esc(firstName(p?.full_name ?? '')) : ''}! ✅\n\nЯ писатиму, коли:\n📝 викладач дасть нове завдання\n💬 залишить коментар до твоєї роботи\n🔁 урок перенесено або скасовано\n📚 будуть слова на повторення (щодня о 18:00)\n\nКнопки внизу: твій розклад і перенесення уроку.\n/stop — вимкнути сповіщення.`,
      null, isTeacher ? teacherKb : studentKb);
    return;
  }
  if (text === '/stop') {
    await sb.from('profiles').update({ telegram_chat_id: null, telegram_linked_at: null }).eq('telegram_chat_id', chatId);
    await send(chatId, 'Сповіщення вимкнено. Щоб увімкнути знову — кабінет → Профіль → Підключити Telegram.', null, { remove_keyboard: true });
    return;
  }
  // кнопки
  const { data: me } = await sb.from('profiles').select('id, role, full_name').eq('telegram_chat_id', chatId).limit(1);
  const user = me && me[0];
  // голосова сесія
  const { data: sess } = await sb.from('bot_sessions').select('*').eq('chat_id', chatId).maybeSingle();
  if (user && (msg.voice || msg.audio || msg.video_note)) {
    if (sess) await onVoiceMessage(chatId, msg, sess);
    else await send(chatId, `Щоб відповісти на завдання, натисни «${BTN.speak}» 👇`, null, studentKb);
    return;
  }
  if (user && sess && (text === '/skip' || text === '/cancel')) {
    const { data: task } = await sb.from('cabinet_tasks').select('*').eq('id', sess.task_id).single();
    if (!task || text === '/cancel') { await finishVoice(chatId, sess, task || { id: sess.task_id, title: '' }); return; }
    await nextVoice(chatId, sess, task, '⏭ Пропущено.');
    return;
  }
  if (user && sess && text && !text.startsWith('/') && !Object.values(BTN).includes(text)) {
    await onTextAnswer(chatId, text, sess);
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
  if (text === BTN.cab) { await send(chatId, 'Твій кабінет 👇', cabinetBtn); return; }
  if (text === BTN.speak || text === '/speaking') {
    const t = await openVoiceTask(user.id);
    if (!t) { await send(chatId, 'Зараз немає завдань, на які можна відповісти в чаті 🙂 Коли викладач їх дасть — я напишу.', null, studentKb); return; }
    await startVoice(chatId, user.id, t.id);
    return;
  }
  await send(chatId, 'Оберіть кнопку внизу 👇', null, studentKb);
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
        { command: 'speaking', description: 'Відповісти на завдання в чаті' },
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
    case 'weekly': {   // ручний тест: select tg_notify('{"type":"weekly"}')
      await onEvent({ type: 'daily', force_weekly: true });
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
        if (words) parts.push(`📚 ${words} ${plural(words, 'слово', 'слова', 'слів')} на повторення`);
        if (tasks) parts.push(`📝 ${tasks} ${plural(tasks, 'невиконане завдання', 'невиконані завдання', 'невиконаних завдань')}`);
        if (week) {   // неділя — тижневий підсумок замість звичайного нагадування
          const st = await weekStats(s.id, week);
          weekRows.push({ name: s.full_name, ...st });
          await send(s.telegram_chat_id, weekText(s.full_name, st, week, parts), cabinetBtn);
          continue;
        }
        if (!parts.length) continue;
        const onlyLesson = !words && !tasks;
        await send(s.telegram_chat_id, onlyLesson
          ? `Привіт${firstName(s.full_name) ? ', ' + esc(firstName(s.full_name)) : ''}! 👋\n\n${parts.join('\n')}\n\nЯкщо не зможеш — перенеси урок у кабінеті.`
          : `Привіт${firstName(s.full_name) ? ', ' + esc(firstName(s.full_name)) : ''}! 👋 Що на тебе чекає:\n\n${parts.join('\n')}\n\n10 хвилин — і готово 💪`, cabinetBtn);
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

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('ok');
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
