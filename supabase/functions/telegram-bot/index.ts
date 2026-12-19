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

async function send(chatId: number | string, text: string, button?: { text: string; url: string }) {
  const res = await tg('sendMessage', {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    ...(button ? { reply_markup: { inline_keyboard: [[button]] } } : {}),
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

async function profile(id: string) {
  const { data } = await sb.from('profiles').select('id, full_name, telegram_chat_id, active').eq('id', id).single();
  return data as { id: string; full_name: string; telegram_chat_id: number | null; active: boolean } | null;
}
async function teacherChats(): Promise<number[]> {
  const { data } = await sb.from('profiles').select('telegram_chat_id').eq('role', 'teacher').not('telegram_chat_id', 'is', null);
  return (data || []).map((r: { telegram_chat_id: number }) => r.telegram_chat_id);
}

/* ---------------- Повідомлення від Telegram ---------------- */
async function onTelegram(update: any) {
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
      ? `Готово, ${esc(firstName(p?.full_name ?? ''))}! ✅\n\nСюди приходитимуть сповіщення, коли учні виконують завдання.\n\n/stop — вимкнути сповіщення.`
      : `Готово, ${esc(firstName(p?.full_name ?? ''))}! ✅\n\nЯ писатиму, коли:\n📝 викладач дасть нове завдання\n💬 залишить коментар до твоєї роботи\n📚 будуть слова на повторення (щодня о 18:00)\n\n/stop — вимкнути сповіщення.`);
    return;
  }
  if (text === '/stop') {
    await sb.from('profiles').update({ telegram_chat_id: null, telegram_linked_at: null }).eq('telegram_chat_id', chatId);
    await send(chatId, 'Сповіщення вимкнено. Щоб увімкнути знову — кабінет → Профіль → Підключити Telegram.');
    return;
  }
  await send(chatId, 'Я надсилаю сповіщення з кабінету 🙂 Усі завдання — на сайті.', cabinetBtn);
}

/* ---------------- Події з бази ---------------- */
async function onEvent(ev: any) {
  switch (ev.type) {
    case 'setup': {
      const c = await cfg();
      const me = await tg('getMe', {});
      if (me.ok) await sb.from('bot_config').update({ bot_username: me.result.username }).eq('id', 1);
      await tg('setWebhook', { url: c.function_url, secret_token: c.hook_secret, allowed_updates: ['message'] });
      await tg('setMyCommands', { commands: [{ command: 'start', description: 'Почати' }, { command: 'stop', description: 'Вимкнути сповіщення' }] });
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
    case 'daily': {
      const { data: students } = await sb.from('profiles').select('id, full_name, telegram_chat_id')
        .eq('role', 'student').eq('active', true).not('telegram_chat_id', 'is', null);
      const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Kyiv' });
      for (const s of students || []) {
        const [{ count: words }, { count: tasks }] = await Promise.all([
          sb.from('cabinet_words').select('id', { count: 'exact', head: true }).eq('student_id', s.id).lte('due', today),
          sb.from('cabinet_tasks').select('id', { count: 'exact', head: true }).eq('student_id', s.id).eq('done', false),
        ]);
        const parts: string[] = [];
        if (words) parts.push(`📚 ${words} ${plural(words, 'слово', 'слова', 'слів')} на повторення`);
        if (tasks) parts.push(`📝 ${tasks} ${plural(tasks, 'невиконане завдання', 'невиконані завдання', 'невиконаних завдань')}`);
        if (!parts.length) continue;
        await send(s.telegram_chat_id, `Привіт${firstName(s.full_name) ? ', ' + esc(firstName(s.full_name)) : ''}! 👋 Сьогодні на тебе чекають:\n\n${parts.join('\n')}\n\n10 хвилин — і готово 💪`, cabinetBtn);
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
