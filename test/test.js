const assert = require('assert');
const { parseDigialm } = require('../parser');
const { EXAMS, detectExam } = require('../public/exams');
const { evaluate, tally } = require('../public/score');
const { info, questions } = parseDigialm(require('./sample'));
const exam = id => EXAMS.find(e => e.id === id);
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

// parsing
assert.strictEqual(questions.length, 100);
assert.strictEqual(info.length, 2);
assert.strictEqual(new Set(questions.map(q => q.section)).size, 4);
// 65 correct, 20 wrong, 15 skipped under every scheme without section rules
for (const e of EXAMS.filter(e => !e.rules && !e.gate)) {
  const t = tally(evaluate(questions, e));
  assert.deepStrictEqual([t.right, t.wrong, t.skip], [65, 20, 15]);
  near(t.score, 65 * e.plus - 20 * e.minus);
}
// section rules
const q = (section, chosen) => ({ section, chosen, correct: ['1'], status: chosen ? 'Answered' : 'Not Answered' });
const mts = tally(evaluate([q('Numerical and Mathematical Ability', '2'), q('General Awareness', '2'), q('Reasoning Ability and Problem Solving', '1')], exam('mts')));
near(mts.score, 2);
const cgl = evaluate([q('Mathematical Abilities', '1'), q('Computer Knowledge Module', '1')], exam('cgl2'));
near(tally(cgl.filter(x => !x.qualifying)).score, 3);
assert.strictEqual(cgl[1].qualifying, true);
// marked for review
const review = [{ ...q('A', '1'), status: 'Marked For Review' }];
assert.strictEqual(evaluate(review, exam('cgl1'), false)[0].result, 'skip');
assert.strictEqual(evaluate(review, exam('cgl1'), true)[0].result, 'right');
// auto-detect
const cases = {
  'Combined Graduate Level Examination 2026 Tier I': 'cgl1', 'Combined Graduate Level Examination 2026 Tier-II': 'cgl2',
  'CHSL Tier 1': 'chsl1', 'Multi Tasking (Non-Technical) Staff': 'mts', 'RRB NTPC CBT-1': 'ntpc1', 'NTPC 2nd Stage CBT': 'ntpc2',
  'RRC Level 1': 'groupd', 'RRB Junior Engineer CBT 2': 'rrbje2', 'SSC Junior Engineer Paper I': 'sscje1', 'Constable (GD) in CAPFs': 'gd',
  'RPF Constable': 'rpf', 'Selection Post Phase XIV': 'selpost', 'DSSSB TGT Computer Science': 'dsssb',
  'Combined Graduate Level Examination': null, 'Junior Engineer': null, 'Some Other Exam': null
};
for (const [text, id] of Object.entries(cases)) assert.strictEqual(detectExam(text), id, text);
// detailed analysis
global.tally = tally;
const A = require('../public/analysis');
const qs = evaluate(questions, exam('cgl1'));
const b = A.breakdown(qs);
assert.deepStrictEqual(b, { gained: 130, wrong: 40, skipped: 30, unchecked: 0, negative: 10 });
assert.deepStrictEqual(A.whatIf(qs).map(r => r[1]), [120, 130, 125, 170]);
assert.strictEqual(A.sectionStats(qs).reduce((s, x) => s + x.score, 0), 120);
assert.strictEqual(A.blocks(qs).reduce((s, x) => s + x.score, 0), 120);
assert.strictEqual(A.optionPattern(qs).reduce((s, o) => s + o.picked, 0), 85);
const more = { 'SSC Scientific Assistant IMD Paper II': 'imd2', 'IB ACIO Tier I': 'ibacio', 'Delhi Police Head Constable': 'dphc',
  'Constable (Executive) in Delhi Police': 'dpc', 'RRB Technician Grade III': 'rrbtech', 'RPF Sub Inspector': 'rpfsi',
  'Sub-Inspector in Delhi Police and CAPFs Paper I': 'cpo1' };
for (const [text, id] of Object.entries(more)) assert.strictEqual(detectExam(text), id, text);
// answer key (NTA style sheet without marked answers)
const { applyKey } = require('../public/score');
const row = (k, v) => `<tr><td>${k} :</td><td class="bold">${v}</td></tr>`;
const nta = (id, chosen) => `<div class="question-pnl"><table class="menu-tbl">${row('Question Type', 'MCQ')}${row('Question ID', id)}${[1, 2, 3, 4].map(n => row(`Option ${n} ID`, id * 10 + n)).join('')}${row('Status', chosen ? 'Answered' : 'Not Answered')}${row('Chosen Option', chosen || '--')}</table></div>`;
const sheet = parseDigialm(nta(501, 2) + nta(502, 4) + nta(503, 0) + nta(504, 1)).questions;
assert.deepStrictEqual(sheet[0].optionIds, { 1: '5011', 2: '5012', 3: '5013', 4: '5014' });
const k = applyKey(sheet, '501 5012\n502,5021\n503 5031\n504 DROP');
assert.strictEqual(k.matched, 4);
const net = evaluate(k.questions, exam('ugcnet'));
assert.deepStrictEqual(net.map(x => x.result), ['right', 'wrong', 'skip', 'check']);
near(tally(net).score, 2);
// GATE marks, MSQ, NAT ranges, MTA
const g = (section, extra) => ({ section, chosen: 'A', correct: [], status: 'Answered', numeric: false, type: 'MCQ', ...extra });
const paper = [...Array(10)].map(() => g('General Aptitude')).concat([...Array(55)].map(() => g('Computer Science')));
paper.forEach((x, i) => { x.no = i + 1; x.id = String(9000 + i); });
const marks = evaluate(paper, exam('gate'));
near(tally(marks).max, 100); near(marks[0].minus, 1 / 3); near(marks[64].minus, 2 / 3);
const gk = applyKey([g('General Aptitude', { no: 1, chosen: 'B' }), g('X', { no: 2, type: 'MSQ', chosen: 'C,A' }), g('X', { no: 3, type: 'NAT', numeric: true, chosen: '13.5' }), g('X', { no: 4, chosen: null }), g('X', { no: 5, type: 'NAT', numeric: true, chosen: '20' })], '1 A\n2 A,C\n3 12 to 14\n4 MTA\n5 12:14');
assert.deepStrictEqual(evaluate(gk.questions, exam('gate')).map(x => x.result), ['wrong', 'right', 'right', 'right', 'wrong']);
near(evaluate([g('X', { numeric: true, chosen: '4', correct: ['5'] })], exam('cat'))[0].marks, 0);
for (const [text, id] of Object.entries({ 'UGC NET June 2026': 'ugcnet', 'GATE 2027 CS': 'gate', 'CUET (PG) 2026': 'cuetpg', 'Junior Hindi Translator': 'jht', 'Delhi Gate Centre': null })) assert.strictEqual(detectExam(text), id, text);
assert.strictEqual(new Set(EXAMS.map(e => e.id)).size, EXAMS.length);
// question text, options and images
assert.strictEqual(questions[0].body.text, 'Demo question 1: which option is correct?');
assert.deepStrictEqual(questions[0].options.map(o => o.label + o.text), [1, 2, 3, 4].map(n => `${n}Demo option ${n}`));
const pic = '<!-- saved from url=(0040)https://cdn3.digialm.com/per/a/x.html --><div class="question-pnl"><table class="questionRowTbl"><tr><td>Q.1</td><td><img src="/per/q.jpg"></td></tr><tr><td>Ans</td><td class="rightAns">1. <img src="o.png"><img src="tick.png"></td></tr><tr><td></td><td class="wrngAns">2. <img src="https://evil.example/t.png"></td></tr></table></div>';
const p = parseDigialm(pic).questions[0];
assert.deepStrictEqual(p.body.images, ['https://cdn3.digialm.com/per/q.jpg']);
assert.deepStrictEqual(p.options[0].images, ['https://cdn3.digialm.com/per/a/o.png']);
assert.deepStrictEqual([p.options[1].images.length, p.options[1].missing], [0, 1]);
console.log('All tests passed ✅');
