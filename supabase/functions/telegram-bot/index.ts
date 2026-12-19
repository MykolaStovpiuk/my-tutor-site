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
const BTN = { sched: '📅 Мій розклад', move: '🔁 Перенести урок', cab: '📚 Кабінет', today: '📅 Сьогодні', tomorrow: '📅 Завтра', reqs: '📨 Запити' };
const studentKb = { keyboard: [[{ text: BTN.sched }, { text: BTN.move }], [{ text: BTN.cab }]], resize_keyboard: true, is_persistent: true };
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
async function onCallback(cq: Any) {
  const chatId = cq.message?.chat?.id;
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
  await send(chatId, 'Оберіть кнопку внизу 👇', null, studentKb);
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
        { command: 'stop', description: 'Вимкнути сповіщення' }] });
      return;
    }
    case 'task_new': {
      const p = await profile(ev.student_id);
      if (!p?.telegram_chat_id || !p.active) return;
      await send(p.telegram_chat_id, `📝 <b>Нове завдання</b> від викладача:\n«${esc(ev.title)}»`, cabinetBtn);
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
    case 'daily': {
      const { data: students } = await sb.from('profiles').select('id, full_name, telegram_chat_id')
        .eq('role', 'student').eq('active', true).not('telegram_chat_id', 'is', null);
      const today = kyivToday(), tomorrow = addDays(today, 1);
      const crm = await crmData(tomorrow, tomorrow).catch(() => ({ students: {}, lessons: [] as Any[] }));
      const tLessons = genLessons(crm.students, crm.lessons, tomorrow, tomorrow)
        .filter((l) => l.status === 'planned');
      const tomorrowOf = (pid: string) => tLessons.filter((l) => crm.students[l.studentId]?.profileId === pid);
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
        if (!parts.length) continue;
        const onlyLesson = !words && !tasks;
        await send(s.telegram_chat_id, onlyLesson
          ? `Привіт${firstName(s.full_name) ? ', ' + esc(firstName(s.full_name)) : ''}! 👋\n\n${parts.join('\n')}\n\nЯкщо не зможеш — перенеси урок у кабінеті.`
          : `Привіт${firstName(s.full_name) ? ', ' + esc(firstName(s.full_name)) : ''}! 👋 Що на тебе чекає:\n\n${parts.join('\n')}\n\n10 хвилин — і готово 💪`, cabinetBtn);
      }
      // викладачу — план на завтра
      const tChats = await teacherChats();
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
