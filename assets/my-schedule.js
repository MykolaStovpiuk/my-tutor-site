/* ==================================================================
   РОЗКЛАД УЧНЯ В КАБІНЕТІ + ЗАПИТИ НА ПЕРЕНЕСЕННЯ
   Дані: rpc my_schedule() (supabase/schedule-sync.sql).
   Логіка уроків — та сама, що на сторінці «Розклад і оплати».
================================================================== */
const SCH_WD = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'нд'];
const SCH_WD_FULL = ['понеділок', 'вівторок', 'середа', 'четвер', 'пʼятниця', 'субота', 'неділя'];
const SCH_MGEN = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
const schPad = n => String(n).padStart(2, '0');
const schIsoWd = ds => { const [y, m, d] = ds.split('-').map(Number); const w = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); return w === 0 ? 7 : w; };
const schAddDays = (ds, n) => { const [y, m, d] = ds.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
const schToday = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Kyiv' });
const schFmtDay = ds => { const [, m, d] = ds.split('-').map(Number); return `${SCH_WD[schIsoWd(ds) - 1]}, ${d} ${SCH_MGEN[m - 1]}`; };
const schFmt = (ds, t) => `${schFmtDay(ds)}, ${t}`;

function schSlotsOn(s, d){ let sl = s.slots || [], best = ''; for(const c of (s.schedule || [])) if(c.from && c.from <= d && c.from >= best){ best = c.from; sl = c.slots || []; } return sl; }
const schPausedOn = (s, d) => (s.pauses || []).some(p => p.from && p.from <= d && (!p.to || d <= p.to));

function schLessons(data, from, to){
  const s = data.student, sid = s.id, map = new Map();
  for(let ds = from; ds <= to; ds = schAddDays(ds, 1)){
    if(s.start && ds < s.start) continue;
    if(s.end && ds > s.end) continue;
    if(schPausedOn(s, ds)) continue;
    for(const sl of schSlotsOn(s, ds)){
      if(!sl.time || schIsoWd(ds) !== Number(sl.wd)) continue;
      const id = `r_${sid}_${ds}_${String(sl.time).replace(':', '')}`;
      map.set(id, { id, date: ds, time: sl.time, kind: 'regular', status: 'planned' });
    }
  }
  for(const l of data.lessons || []) if(l.date >= from && l.date <= to) map.set(l.id, { ...(map.get(l.id) || {}), ...l });
  return [...map.values()].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
}

/* Мілісекунди до уроку (час — київський) */
function schMsUntil(ds, t){
  const [y, m, d] = ds.split('-').map(Number), [hh, mm] = t.split(':').map(Number);
  // різниця між київським і UTC часом на цю дату
  const probe = new Date(Date.UTC(y, m - 1, d, hh, mm));
  const kyiv = new Date(probe.toLocaleString('en-US', { timeZone: 'Europe/Kyiv' }));
  const utc = new Date(probe.toLocaleString('en-US', { timeZone: 'UTC' }));
  return probe.getTime() - (kyiv - utc) - Date.now();
}

function renderMySchedule(c, data, ui, rerender){
  const today = schToday(), to = schAddDays(today, 13);
  const s = data.student;
  const list = schLessons(data, today, to);
  const minH = data.min_hours || 1;
  const pending = (data.requests || []).filter(r => r.status === 'pending');
  const recent = (data.requests || []).filter(r => r.status !== 'pending').slice(0, 5);
  const pendingFor = id => pending.find(r => r.lesson_id === id);
  const slots = schSlotsOn(s, today).slice().sort((a, b) => a.wd - b.wd || a.time.localeCompare(b.time));
  const nextChange = (s.schedule || []).filter(x => x.from > today).sort((a, b) => a.from.localeCompare(b.from))[0];

  const lessonRow = l => {
    const moved = l.status === 'moved', cancelled = l.status === 'cancelled' || l.status === 'cancelled_paid';
    const req = pendingFor(l.id);
    const canAsk = l.status === 'planned' && !req && schMsUntil(l.date, l.time) >= minH * 3600e3;
    const tooLate = l.status === 'planned' && !req && !canAsk && schMsUntil(l.date, l.time) > 0;
    const tag = l.kind === 'makeup' ? `<span class="sch-tag">перенесений урок${l.originDate ? ` з ${schFmtDay(l.originDate)}` : ''}</span>`
      : l.kind === 'extra' ? '<span class="sch-tag">додатковий</span>' : '';
    let state = '';
    if(moved) state = `<span class="sch-state moved">→ перенесено на ${l.movedTo ? schFmt(l.movedTo.date, l.movedTo.time) : '—'}</span>`;
    else if(cancelled) state = '<span class="sch-state cancelled">скасовано</span>';
    else if(l.status === 'done') state = '<span class="sch-state done">проведено ✓</span>';
    else if(req) state = `<span class="sch-state pending">⏳ ${req.kind === 'move' ? `запит: перенести на ${schFmt(req.new_date, req.new_time)}` : 'запит: скасувати'}</span>`;
    const open = ui.open === l.id;
    return `
      <div class="sch-row ${moved || cancelled ? 'off' : ''} ${l.date === today ? 'today' : ''}">
        <div class="sch-when"><b>${schFmtDay(l.date)}</b><span>${esc(l.time)}</span></div>
        <div class="sch-info">${l.date === today ? '<span class="sch-tag today">сьогодні</span>' : ''}${tag}${state}</div>
        <div class="sch-act">
          ${canAsk ? `<button class="btn secondary small" data-sch-open="${esc(l.id)}">${open ? 'Закрити' : 'Перенести'}</button>` : ''}
          ${req ? `<button class="link-btn small" data-sch-withdraw="${req.id}">Відкликати запит</button>` : ''}
          ${tooLate ? `<span class="small muted">до уроку менше ${minH} год — напиши викладачу</span>` : ''}
        </div>
        ${open ? schFormHtml(l) : ''}
      </div>`;
  };

  c.innerHTML = `
    <div class="card" style="margin-bottom:14px;">
      <h3 style="font-size:1.1rem;margin-bottom:6px;">Мій розклад</h3>
      ${schPausedOn(s, today) ? '<div class="info-box">⏸ Зараз пауза в заняттях.</div>' :
        `<div class="sch-slots">${slots.length ? slots.map(x => `<span class="sch-slot"><b>${SCH_WD_FULL[x.wd - 1]}</b> ${esc(x.time)}</span>`).join('') : '<span class="muted">без сталого розкладу</span>'}</div>`}
      ${nextChange ? `<div class="small muted" style="margin-top:8px;">З ${schFmtDay(nextChange.from)}: ${nextChange.slots.map(x => `${SCH_WD[x.wd - 1]} ${x.time}`).join(' · ')}</div>` : ''}
    </div>
    <h3 class="sch-h">Найближчі 2 тижні</h3>
    <div class="sch-list">${list.length ? list.map(lessonRow).join('') : '<div class="empty"><p>Найближчим часом уроків немає.</p></div>'}</div>
    <p class="small muted" style="margin:10px 0 0;">Перенести урок можна не пізніше ніж за ${minH} год до початку. Викладач підтвердить запит — і урок зʼявиться в новий час. Якщо підключено Telegram, бот напише про рішення.</p>
    ${recent.length ? `<h3 class="sch-h" style="margin-top:22px;">Останні запити</h3>
      <div class="sch-list">${recent.map(r => `
        <div class="sch-row off"><div class="sch-info">${r.kind === 'move' ? `Перенести ${schFmt(r.lesson_date, r.lesson_time)} → ${schFmt(r.new_date, r.new_time)}` : `Скасувати ${schFmt(r.lesson_date, r.lesson_time)}`}
          <span class="sch-state ${r.status === 'approved' ? 'done' : 'cancelled'}">${r.status === 'approved' ? 'підтверджено ✓' : r.status === 'withdrawn' ? 'відкликано' : r.decision === 'outdated' ? 'урок уже змінено' : 'відхилено'}</span></div></div>`).join('')}</div>` : ''}`;

  c.querySelectorAll('[data-sch-open]').forEach(b => b.onclick = () => { ui.open = ui.open === b.dataset.schOpen ? null : b.dataset.schOpen; rerender(); });
  c.querySelectorAll('[data-sch-withdraw]').forEach(b => b.onclick = async () => {
    if(!confirm('Відкликати запит?')) return;
    const { error } = await sb.rpc('withdraw_lesson_request', { p_id: +b.dataset.schWithdraw });
    if(error){ toast('Не вдалося'); return; }
    toast('Запит відкликано');
    await ui.reload();
  });
  const f = c.querySelector('[data-sch-form]');
  if(f){
    const l = list.find(x => x.id === f.dataset.schForm);
    const kindSel = () => f.querySelector('input[name=kind]:checked').value;
    const sync = () => { f.querySelector('.sch-new').hidden = kindSel() !== 'move'; };
    f.querySelectorAll('input[name=kind]').forEach(r => r.onchange = sync); sync();
    f.onsubmit = async (e) => {
      e.preventDefault();
      const kind = kindSel(), msg = f.querySelector('.form-msg');
      const nd = f.nd.value, nt = f.nt.value;
      if(kind === 'move' && (!nd || !nt)){ msg.className = 'form-msg err'; msg.textContent = 'Вкажи нову дату й час.'; return; }
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
      const { error } = await sb.rpc('request_lesson_change', {
        p_lesson_id: l.id, p_kind: kind, p_new_date: kind === 'move' ? nd : null, p_new_time: kind === 'move' ? nt : null, p_note: f.note.value.trim() });
      btn.disabled = false;
      if(error){ msg.className = 'form-msg err'; msg.textContent = (error.message || 'Не вдалося надіслати').replace(/^.*?: /, ''); return; }
      ui.open = null;
      toast('Запит надіслано викладачу ✓');
      await ui.reload();
    };
  }
}

function schFormHtml(l){
  return `
    <form class="sch-form" data-sch-form="${esc(l.id)}">
      <div class="sch-kinds">
        <label><input type="radio" name="kind" value="move" checked> Перенести на інший час</label>
        <label><input type="radio" name="kind" value="cancel"> Не зможу прийти</label>
      </div>
      <div class="row sch-new">
        <div class="field" style="flex:1;"><label>Нова дата</label><input type="date" name="nd" min="${schToday()}" max="${schAddDays(schToday(), 60)}" value="${esc(l.date)}"></div>
        <div class="field" style="flex:1;"><label>Час</label><input type="time" name="nt" step="300" value="${esc(l.time)}"></div>
      </div>
      <div class="field"><label>Коментар для викладача (необовʼязково)</label><input name="note" maxlength="300" placeholder="Наприклад: можу в будь-який час після 18:00"></div>
      <button class="btn small" type="submit">Надіслати запит</button>
      <div class="form-msg"></div>
    </form>`;
}
