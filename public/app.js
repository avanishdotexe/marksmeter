const $ = id => document.getElementById(id);
let data = null, mode = 'url', isDemo = false, summary = '', shownData = null, card = null, cardData = null, autoExam = '';

const fmt = n => String(Math.round(n * 100) / 100);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const num = v => { const [a, b] = v.trim().split('/'); return a === '' ? NaN : b === undefined ? Number(a) : a / b; };
const minusText = m => m === 0 ? 'no negative marking' : Math.abs(m - 1 / 3) < 1e-9 ? '−1/3' : '−' + fmt(m);
const say = text => { $('msg').textContent = text; };

// Teaching icon: a girl pointing at a blackboard
const TEACHER = '<svg viewBox="0 0 64 48" aria-hidden="true">'
  + '<rect x="21" y="3" width="41" height="31" rx="3" fill="#a9713f"/><rect x="24" y="6" width="35" height="25" rx="1" fill="#1f6f50"/>'
  + '<path d="M36 13h17M36 19h12M36 25h15" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
  + '<path d="M3 18C3 3 25 3 25 18v11H3z" fill="#4a2c1d"/><circle cx="14" cy="17" r="8" fill="#f2b98f"/>'
  + '<path d="M5 17c0-12 18-12 18 0-5 0-10-2-12-5-1 3-3 5-6 5z" fill="#4a2c1d"/>'
  + '<circle cx="11" cy="18" r="1.1" fill="#2b1a12"/><circle cx="17" cy="18" r="1.1" fill="#2b1a12"/><path d="M11.5 21.5q2.5 2 5 0" fill="none" stroke="#a3452f" stroke-width="1.2" stroke-linecap="round"/>'
  + '<path d="M3 47c0-25 22-25 22 0z" fill="#db2777"/><path d="M21 34l13-9" stroke="#f2b98f" stroke-width="4" stroke-linecap="round"/>'
  + '</svg>';

// Exam picker: category buttons open that category's exams
const GROUPS = [['SSC', '🏛️'], ['Railway', '🚆'], ['Police and Intelligence', '🛡️'], ['Teaching', TEACHER], ['UGC NET', '🎓'], ['GATE', '⚙️'], ['Entrance', '📚'], ['Other', '🧮']];
const customExam = { id: 'custom', group: 'Other', name: 'Enter my own marks' };
$('exam').append(new Option('Auto-detect', 'auto'), ...[...EXAMS, customExam].map(e => new Option(e.name, e.id)));
let openGroup = 'auto';
function pick(id) { $('exam').value = id; paintPicker(); $('exam').onchange(); }
function paintPicker() {
  const id = $('exam').value;
  $('cats').replaceChildren(...[['auto', '✨', 'Auto-detect'], ...GROUPS.map(([g, i]) => [g, i, g])].map(([g, icon, label], n) => {
    const b = el('button', `cat c${n % 8 + 1}${openGroup === g ? ' on' : ''}`); b.type = 'button'; b.dataset.g = g; b.setAttribute('aria-pressed', openGroup === g);
    const pic = el('span', '', icon);
    if (icon === TEACHER) pic.innerHTML = TEACHER; // fixed drawing defined above
    b.append(pic, el('b', '', label));
    b.onclick = () => { openGroup = g; if (g === 'auto') pick('auto'); else paintPicker(); };
    return b;
  }));
  const query = $('search').value.trim().toLowerCase();
  const list = [...EXAMS, customExam].filter(e => query ? query.split(/\s+/).every(w => `${e.group} ${e.name}`.toLowerCase().includes(w)) : e.group === openGroup);
  $('cats').hidden = !!query;
  $('examList').hidden = !list.length && !query;
  $('examList').replaceChildren(...list.map(e => {
    const b = el('button', 'exam' + (e.id === id ? ' on' : ''), e.name); b.type = 'button'; b.dataset.id = e.id; b.onclick = () => pick(e.id); return b;
  }));
  if (query && !list.length) $('examList').append(el('p', 'hint', 'No exam found. Clear the search and choose "Other" to use your own marks.'));
}
$('search').oninput = paintPicker;
$('search').onkeydown = e => { if (e.key === 'Enter') e.preventDefault(); };
$('examCount').textContent = EXAMS.filter(e => e.group !== 'Other').length;
function showView(view) {
  $('report').dataset.view = view;
  [...$('views').children].forEach(b => { const on = b.dataset.view === view; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
}
[...$('views').children].forEach(b => { b.onclick = () => showView(b.dataset.view); });
showView('overview');
function currentScheme() {
  let id = $('exam').value;
  if (id === 'custom') {
    const plus = num($('plus').value), minus = num($('minus').value);
    return plus > 0 && minus >= 0 ? { name: 'Custom marking', plus, minus } : null;
  }
  if (id === 'auto') id = data && detectExam(data.info.map(r => r.join(' ')).join(' | '));
  return EXAMS.find(e => e.id === id) || null;
}
function describe() {
  const id = $('exam').value, s = id === 'custom' ? null : currentScheme();
  const noAnswers = data && !data.questions.some(q => q.correct.length);
  $('keyBox').hidden = !(s?.needsKey || noAnswers || $('key').value.trim());
  $('custom').hidden = id !== 'custom';
  if (id === 'custom') $('scheme').textContent = 'Enter the marks from your exam notification (fractions like 1/3 work).';
  else if (!s) $('scheme').textContent = id === 'auto' ? 'We will try to identify the exam from your sheet. You can also pick a category above.' : 'Pick your exam.';
  else {
    let t = `${id === 'auto' ? 'Detected: ' + s.name + '. ' : ''}Correct +${fmt(s.plus)}, wrong ${minusText(s.minus)}.`;
    if (s.gate) t = 'GATE: 1 and 2 mark questions by position. Wrong MCQ −1/3 of its marks; no negative for MSQ and NAT.';
    if (s.id === 'mts') t += ' Session 1 has no negative marking.';
    if (s.id === 'cgl2' || s.id === 'chsl2') t += ' Computer section is qualifying only.';
    if (s.id === 'alp2') t += ' Part B is qualifying only.';
    if (s.note) t += ' ' + s.note;
    $('scheme').textContent = t;
  }
}

function render() {
  describe();
  const s = currentScheme();
  if (!s) {
    $('result').hidden = true;
    say($('exam').value === 'custom' ? 'Please enter valid marks.' : 'We could not identify your exam. Please select it in step 2.');
    return false;
  }
  const keyed = $('key').value.trim() ? applyKey(data.questions, $('key').value) : { questions: data.questions, matched: null };
  if (!keyed.questions.some(q => q.correct.length)) {
    $('result').hidden = true;
    say(keyed.matched === 0 ? 'The answer key did not match any question. Check the question IDs or numbers.' : 'This sheet does not show correct answers. Paste the official answer key in step 2, then calculate again.');
    return false;
  }
  say('');
  const qs = evaluate(keyed.questions, s);
  const merit = qs.filter(q => !q.qualifying), t = tally(merit);
  $('examName').textContent = s.name;
  $('scheme2').textContent = s.gate ? 'GATE marking: 1 and 2 mark questions; negative only on MCQ.' : `Marking used: correct +${fmt(s.plus)}, wrong ${minusText(s.minus)}${s.rules ? ' (section rules applied)' : ''}.`;
  $('score').textContent = fmt(t.score);
  $('max').textContent = 'out of ' + fmt(t.max);
  const pct = t.max ? 100 * t.score / t.max : 0;
  $('verdict').textContent = `${fmt(pct)}% marks · ${pct >= 75 ? '🏆 Excellent attempt' : pct >= 60 ? '🌟 Good score' : pct >= 40 ? '👍 Fair, room to grow' : '💪 Keep practising'}`;
  $('ring').style.setProperty('--val', Math.max(0, Math.min(100, t.max ? 100 * t.score / t.max : 0)));
  $('stats').replaceChildren(...[
    ['Correct', t.right, 'c6', '✅'], ['Wrong', t.wrong, 'c8', '❌'], ['Skipped', t.skip, 'c7', '⏭️'],
    ['Accuracy', fmt(t.accuracy) + '%', 'c1', '🎯'], ['Marks gained', fmt(t.gained), 'c3', '➕'], ['Negative marks', fmt(t.lost), 'c2', '➖']
  ].map(([k, v, c, icon]) => { const d = el('div', 'stat ' + c); d.append(el('i', '', icon), el('b', '', v), el('span', '', k)); return d; }));

  const warnings = [];
  if (keyed.matched !== null && keyed.matched < qs.length) warnings.push(`The answer key matched ${keyed.matched} of ${qs.length} questions.`);
  const maxAll = tally(qs).max;
  if (s.gate && maxAll !== 100) warnings.push(`This sheet adds up to ${maxAll} marks instead of 100, so the GATE question order may differ. Verify the marks.`);
  const unchecked = qs.filter(q => q.result === 'check').length;
  if (s.questions && s.questions !== qs.length) warnings.push(`${s.name} is expected to have ${s.questions} questions, but this sheet has ${qs.length}. Please check that the correct exam is selected.`);
  if (unchecked) warnings.push(`${unchecked} attempted question(s) could not be checked automatically (dropped or unusual format). They are not included in the score.`);
  $('warn').hidden = !warnings.length;
  $('warn').textContent = '⚠️ ' + warnings.join(' ');

  const stats = sectionStats(qs);
  renderAnalysis(qs, stats, t, s);
  const labels = { all: 'All', right: 'Correct', wrong: 'Wrong', skip: 'Skipped', check: 'To check' };
  const show = f => {
    [...$('filters').children].forEach(b => b.classList.toggle('on', b.dataset.f === f));
    $('answers').replaceChildren(...qs.filter(q => f === 'all' || q.result === f).map(questionCard));
    $('grid').replaceChildren(...qs.filter(q => f === 'all' || q.result === f).map(q => {
      const c = el('div', 'q ' + q.result);
      c.append(el('b', '', `Q${q.no} (${q.marks > 0 ? '+' : ''}${fmt(q.marks)})`), el('span', '', `Yours: ${q.chosen ?? '—'}`), el('span', '', `Correct: ${q.correct.join(', ') || '?'}`));
      c.title = `${q.section} | Question ID ${q.id}`;
      return c;
    }));
  };
  $('filters').replaceChildren(...Object.entries(labels).map(([f, label]) => {
    const n = f === 'all' ? qs.length : qs.filter(q => q.result === f).length;
    const b = el('button', '', `${label} (${n})`); b.type = 'button'; b.dataset.f = f; b.hidden = f === 'check' && !n; b.onclick = () => show(f); return b;
  }));
  show('all');

  summary = [`${s.name}${isDemo ? ' (demo data)' : ''}`, `Score: ${fmt(t.score)} / ${fmt(t.max)}`,
    `Correct ${t.right} | Wrong ${t.wrong} | Skipped ${t.skip} | Accuracy ${fmt(t.accuracy)}%`,
    ...stats.map(x => `${x.name}: ${fmt(x.score)} / ${fmt(x.max)}${x.qualifying ? ' (qualifying)' : ''}`)].join('\n');
  const ranked = stats.filter(x => !x.qualifying && x.max).sort((a, b) => b.percent - a.percent);
  card = { total: t.total, exam: s.name, score: t.score, max: t.max, right: t.right, wrong: t.wrong, skip: t.skip, accuracy: t.accuracy, gained: t.gained, lost: t.lost,
    sections: stats, demo: isDemo, best: ranked.length > 1 ? ranked[0].name : '', weak: ranked.length > 1 ? ranked.at(-1).name : '',
    marking: $('scheme2').textContent.replace(/^[^:]*:\s*/, ''), date: new Date().toLocaleDateString('en-IN', { dateStyle: 'medium' }) };
  const detail = pattern => data.info.find(([k]) => pattern.test(k.trim()))?.[1] || '';
  if (data !== cardData) { cardData = data; $('cardName').value = detail(/^(candidate|participant|student)(['’]s)?\s*name$/i).slice(0, 40); $('cardExam').value = ''; autoExam = ''; }
  // generic marking patterns have no real exam name, so take it from the sheet
  const generic = !s.id || s.group === 'Other';
  const examName = (generic ? detail(/^(exam(ination)?(\s*name)?|subject|post\s*name)$/i) : s.name).slice(0, 60);
  if ($('cardExam').value === autoExam) $('cardExam').value = examName;
  autoExam = examName;
  paintCard();
  $('imageMsg').textContent = '';
  say2('');
  $('demoTag').hidden = !isDemo;
  if (data !== shownData) { shownData = data; showView('overview'); }
  $('result').hidden = false;
  return true;
}

function setMode(m) {
  mode = m; say('');
  $('urlBox').hidden = m !== 'url'; $('drop').hidden = m !== 'file';
  $('tabUrl').classList.toggle('on', m === 'url'); $('tabFile').classList.toggle('on', m === 'file');
}
$('tabUrl').onclick = () => setMode('url');
$('tabFile').onclick = () => setMode('file');
$('paste').onclick = async () => {
  try { $('url').value = (await navigator.clipboard.readText()).trim(); }
  catch { $('url').focus(); say('Could not read the clipboard. Long-press the box and choose Paste.'); }
};
const showFile = () => { $('fileName').textContent = $('file').files[0]?.name || 'Tap to choose, or drop your saved .html file here'; };
$('file').onchange = showFile;
['dragover', 'drop'].forEach(n => $('drop').addEventListener(n, e => {
  e.preventDefault();
  if (n === 'drop' && e.dataTransfer.files.length) { $('file').files = e.dataTransfer.files; showFile(); }
}));
['exam', 'plus', 'minus', 'key'].forEach(id => $(id).onchange = () => { if (data) render(); else describe(); });

async function analyze(getBody, demo) {
  $('go').disabled = $('demo').disabled = true; $('go').textContent = 'Calculating… please wait';
  say(''); $('result').hidden = true; data = null;
  try {
    await serverReady();
    const r = await fetch(apiUrl('/api/analyze'), { method: 'POST', body: JSON.stringify(await getBody()) });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error);
    data = j; isDemo = demo;
    if (render()) $('result').scrollIntoView({ behavior: 'smooth' });
  } catch (err) { say(err instanceof TypeError || err instanceof SyntaxError ? 'Could not reach the server. Please try again.' : err.message); }
  finally { $('go').disabled = $('demo').disabled = false; $('go').textContent = 'Calculate my score'; }
}
$('form').onsubmit = e => {
  e.preventDefault();
  const url = $('url').value.trim(), file = $('file').files[0];
  if (mode === 'url' ? !url : !file) return say(mode === 'url' ? 'Please paste your response sheet link.' : 'Please choose your saved HTML file.');
  analyze(async () => mode === 'url' ? { url } : { html: await file.text() }, false);
};
$('demo').onclick = () => {
  $('key').value = ''; openGroup = 'auto'; pick('auto');
  analyze(async () => ({ html: await (await fetch('/demo.html')).text() }), true);
};
async function saveHtml() {
  $('filters').firstChild.click();
  const copy = $('report').cloneNode(true);
  copy.querySelectorAll('[data-nosave]').forEach(n => n.remove());
  if (!$('withInfo').checked) copy.querySelector('#infoBox')?.remove();
  copy.querySelectorAll('details').forEach(d => { d.open = true; });
  const css = [...document.styleSheets].map(sh => { try { return [...sh.cssRules].map(r => r.cssText).join('\n'); } catch { return ''; } }).join('\n');
  const title = $('examName').textContent;
  const head = document.createElement('title'); head.textContent = title + ' - ScoreMeter report';
  const page = `<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${head.outerHTML}<style>${css}</style></head><body><header><h1>📊 ScoreMeter report</h1><p>Saved on ${new Date().toLocaleDateString('en-IN', { dateStyle: 'medium' })}</p></header><main class="saved"><div id="report">${copy.innerHTML}</div><footer>Created by <b>Avanish Maurya</b></footer></main></body></html>`;
  const name = `scoremeter-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}${isDemo ? '-demo' : ''}.html`;
  try { await saveFile(name, page); say2('Report saved. Open the file in any browser.'); }
  catch (e) { say2(e?.code === 'declined' ? 'Saving was cancelled.' : 'Could not save the report here. Please try again in a browser.'); }
}
// PDF report: the browser's own "Save as PDF" keeps text sharp and includes the question images
async function savePdf() {
  if (typeof window.print !== 'function') return say2('This browser cannot create a PDF. Open the website in Chrome.');
  $('save').disabled = true; say2('Preparing your report…');
  $('filters').firstChild.click();
  const images = [...$('result').querySelectorAll('img')];
  images.forEach(i => { i.loading = 'eager'; });
  const loaded = Promise.all(images.map(i => i.complete || new Promise(done => { i.addEventListener('load', done, { once: true }); i.addEventListener('error', done, { once: true }); })));
  await Promise.race([loaded, new Promise(done => setTimeout(done, 20000))]);
  const old = document.title;
  document.title = `ScoreMeter report - ${$('examName').textContent}${isDemo ? ' (demo)' : ''}`;
  addEventListener('afterprint', () => { document.title = old; }, { once: true });
  $('save').disabled = false; say2('');
  window.print();
}
addEventListener('beforeprint', () => {
  document.body.classList.toggle('noinfo', !$('withInfo').checked);
  $('infoBox').open = true;
});
// the claude.ai preview cannot print, so it saves the report as a web page there
if (window.claude?.use) {
  $('saveTitle').textContent = 'Save your complete analysis';
  $('save').textContent = '💾 Save full report';
  $('saveHint').hidden = true;
}
$('save').onclick = window.claude?.use ? saveHtml : savePdf;
function openQuestion(i) {
  $('filters').firstChild.click();
  showView('questions');
  const q = $('answers').children[i];
  q.scrollIntoView({ behavior: 'smooth', block: 'center' });
  q.classList.add('flash'); setTimeout(() => q.classList.remove('flash'), 1800);
}
const say2 = text => { $('saveMsg').textContent = text; };
let downloads = null;
if (window.claude?.use) {
  $('save').hidden = $('saveImage').hidden = true;
  window.claude.use('downloads').then(d => {
    downloads = d; $('save').hidden = $('saveImage').hidden = !d;
    if (!d) say2('Saving is not available in this view.');
  });
}
async function saveFile(filename, text) {
  if (downloads) return downloads.save({ filename, data: text });
  const a = el('a'); a.href = URL.createObjectURL(text instanceof Blob ? text : new Blob([text], { type: 'text/html' })); a.download = filename;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
function paintCard() { if (card) drawCard($('shot'), { ...card, name: $('cardName').value.trim() || 'Your Name', exam: $('cardExam').value.trim() || 'Exam Name' }); }
$('cardName').oninput = paintCard;
$('cardExam').oninput = paintCard;
$('cardName').onkeydown = $('cardExam').onkeydown = e => { if (e.key === 'Enter') e.preventDefault(); };
$('saveImage').onclick = () => {
  const note = text => { $('imageMsg').textContent = text; };
  const empty = ['cardName', 'cardExam'].find(id => !$(id).value.trim());
  if (empty) { $(empty).focus(); return note(empty === 'cardName' ? 'Please type your name first.' : 'Please type your exam name first.'); }
  $('shot').toBlob(async blob => {
    if (!blob) return note('Could not create the image.');
    try { await saveFile(`scoremeter-scorecard${isDemo ? '-demo' : ''}.png`, blob); note('Scorecard saved.'); }
    catch (e) { note(e?.code === 'declined' ? 'Saving was cancelled.' : 'Could not save here. Try again in a browser.'); }
  }, 'image/png');
};
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(summary); $('copy').textContent = '✔ Copied'; }
  catch { $('copy').textContent = 'Copy not available'; }
  setTimeout(() => { $('copy').textContent = '📋 Copy summary'; }, 2000);
};
$('again').onclick = () => {
  $('form').reset(); $('cardName').value = $('cardExam').value = ''; card = cardData = null; autoExam = ''; openGroup = 'auto'; showView('overview'); paintPicker(); say2(''); data = null; $('result').hidden = true; showFile(); setMode('url'); describe(); scrollTo({ top: 0, behavior: 'smooth' });
};
paintPicker();
describe();
