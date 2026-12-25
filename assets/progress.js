/* ==================================================================
   ШКАЛА ПРОГРЕСУ ПО ПІДРУЧНИКУ
   Рахує пройдені уроки (status = 'done') за назвою «A2 Lesson 3B»
   і показує сітку юнітів. Список уроків рівня береться з
   LESSON_REVIEWS і WORD_SETS (якщо вони підключені на сторінці).
================================================================== */
function prLevelOf(s){
  const m = String(s || '').toUpperCase().match(/(?:^|[^A-Z0-9])([ABC][12]\+?)(?![0-9])/);
  return m ? m[1] : null;
}
function prParseTitle(title, fallbackLevel){
  const t = String(title || '').toUpperCase();
  const m = t.match(/(?:^|[^A-Z0-9])(\d{1,2})([A-E])(?![A-Z0-9])/);
  if(!m) return null;
  const level = prLevelOf(t) || prLevelOf(fallbackLevel);
  return level ? { level, unit: +m[1], letter: m[2], code: (+m[1]) + m[2] } : null;
}
function prCourseCodes(level){
  const codes = new Set();
  const add = arr => (arr || []).forEach(x => {
    if(String(x.level).toUpperCase() !== level) return;
    const m = String(x.lesson).toUpperCase().match(/^(\d{1,2})([A-E])$/);
    if(m) codes.add((+m[1]) + m[2]);
  });
  if(typeof LESSON_REVIEWS !== 'undefined') add(LESSON_REVIEWS);
  if(typeof WORD_SETS !== 'undefined') add(WORD_SETS);
  return codes;
}
function courseProgress(lessons, level){
  const codes = prCourseCodes(level);
  const doneSet = new Set();
  lessons.filter(l => l.status === 'done').forEach(l => {
    const p = prParseTitle(l.title, level);
    if(p && p.level === level) { doneSet.add(p.code); codes.add(p.code); }
  });
  if(!codes.size) return null;
  const units = Math.max(...[...codes].map(c => parseInt(c, 10)));
  const letters = [...new Set([...codes].map(c => c.replace(/^\d+/, '')))].sort();
  const rows = [];
  for(let u = 1; u <= units; u++){
    const cells = letters.map(L => ({ code: u + L, done: doneSet.has(u + L) }));
    rows.push({ unit: u, cells, complete: cells.every(c => c.done) });
  }
  const total = units * letters.length;
  const done = rows.reduce((a, r) => a + r.cells.filter(c => c.done).length, 0);
  let next = null;
  for(const r of rows){ const c = r.cells.find(c => !c.done); if(c){ next = c.code; break; } }
  return { level, rows, total, done, next, pct: Math.round(done / total * 100) };
}
/* Рівні для показу: рівень учня першим, далі рівні, з яких є пройдені уроки */
function progressLevels(lessons, studentLevel){
  const lv = [];
  // у полі «Рівень» може бути кілька рівнів: «A1, A2» — усі показуються як активні
  for(const m of String(studentLevel || '').toUpperCase().matchAll(/(?:^|[^A-Z0-9])([ABC][12]\+?)(?![0-9])/g))
    if(!lv.includes(m[1])) lv.push(m[1]);
  lessons.filter(l => l.status === 'done').forEach(l => {
    const p = prParseTitle(l.title, studentLevel);
    if(p && !lv.includes(p.level)) lv.push(p.level);
  });
  return lv.map(L => courseProgress(lessons, L)).filter(Boolean);
}
function progressHtml(p, opts = {}){
  const clickable = !!opts.clickable;
  return `
    <div class="cp">
      <div class="cp-head">
        <div class="cp-title">Speakout ${esc(p.level)}</div>
        <div class="cp-count"><b>${p.done}</b> з ${p.total} уроків · ${p.pct}%</div>
      </div>
      <div class="progress cp-bar"><div style="width:${p.pct}%"></div></div>
      <div class="cp-grid">
        ${p.rows.map(r => `
          <div class="cp-row ${r.complete ? 'complete' : ''}">
            <div class="cp-unit">Unit ${r.unit}${r.complete ? ' ✓' : ''}</div>
            ${r.cells.map(c => `<${clickable && !c.done ? 'button type="button"' : 'span'} class="cp-cell ${c.done ? 'done' : ''} ${c.code === p.next ? 'next' : ''}" ${clickable && !c.done ? `data-cp-mark="${esc(p.level)} Lesson ${c.code}" title="Відмітити ${esc(p.level)} Lesson ${c.code}"` : `title="${c.done ? 'Пройдено' : c.code === p.next ? 'Наступний урок' : 'Попереду'}"`}>${c.code}</${clickable && !c.done ? 'button' : 'span'}>`).join('')}
          </div>`).join('')}
      </div>
      ${p.next ? `<div class="cp-next">${opts.nextLabel || 'Наступний урок'}: <b>${esc(p.level)} · ${p.next}</b></div>` : `<div class="cp-next">🎉 Курс ${esc(p.level)} пройдено повністю!</div>`}
    </div>`;
}
