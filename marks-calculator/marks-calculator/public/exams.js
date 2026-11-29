/* Exam marking schemes. Verify against the latest official notification; edit here to update.
   plus / minus = marks per correct / wrong answer. questions = expected total (used for a warning only).
   rules = section overrides, matched on the section name in the response sheet. */
const THIRD = 1 / 3;
const qualifyingComputer = [{ match: /computer/i, qualifying: true }];
const EXAMS = [
  { id: 'cgl1', group: 'SSC', name: 'SSC CGL Tier 1', plus: 2, minus: .5, questions: 100 },
  { id: 'cgl2', group: 'SSC', name: 'SSC CGL Tier 2 (Paper I)', plus: 3, minus: 1, questions: 150, rules: qualifyingComputer },
  { id: 'chsl1', group: 'SSC', name: 'SSC CHSL Tier 1', plus: 2, minus: .5, questions: 100 },
  { id: 'chsl2', group: 'SSC', name: 'SSC CHSL Tier 2', plus: 3, minus: 1, questions: 135, rules: qualifyingComputer },
  { id: 'mts', group: 'SSC', name: 'SSC MTS (Session 1 + 2)', plus: 3, minus: 1, questions: 90,
    rules: [{ match: /numerical|mathematic|reasoning|problem/i, minus: 0 }] },
  { id: 'gd', group: 'SSC', name: 'SSC GD Constable', plus: 2, minus: .25, questions: 80 },
  { id: 'cpo1', group: 'SSC', name: 'SSC CPO Paper I', plus: 1, minus: .25 },
  { id: 'cpo2', group: 'SSC', name: 'SSC CPO Paper II', plus: 2, minus: .5 },
  { id: 'sscje1', group: 'SSC', name: 'SSC JE Paper 1', plus: 1, minus: .25, questions: 200 },
  { id: 'sscje2', group: 'SSC', name: 'SSC JE Paper 2', plus: 3, minus: 1, questions: 100 },
  { id: 'selpost', group: 'SSC', name: 'SSC Selection Post', plus: 2, minus: .5, questions: 100 },
  { id: 'steno', group: 'SSC', name: 'SSC Stenographer', plus: 1, minus: .25, questions: 200 },
  { id: 'imd1', group: 'SSC', name: 'SSC Scientific Assistant (IMD) Paper 1', plus: 1, minus: .25, questions: 200 },
  { id: 'imd2', group: 'SSC', name: 'SSC Scientific Assistant (IMD) Paper 2', plus: 3, minus: 1, questions: 100 },
  { id: 'jht', group: 'SSC', name: 'SSC JHT Paper 1', plus: 1, minus: .25, questions: 200 },
  { id: 'ntpc1', group: 'Railway', name: 'RRB NTPC CBT 1', plus: 1, minus: THIRD, questions: 100 },
  { id: 'ntpc2', group: 'Railway', name: 'RRB NTPC CBT 2', plus: 1, minus: THIRD, questions: 120 },
  { id: 'groupd', group: 'Railway', name: 'RRB Group D', plus: 1, minus: THIRD, questions: 100 },
  { id: 'alp1', group: 'Railway', name: 'RRB ALP CBT 1', plus: 1, minus: THIRD, questions: 75 },
  { id: 'alp2', group: 'Railway', name: 'RRB ALP CBT 2', plus: 1, minus: THIRD,
    rules: [{ match: /part[\s-]*b\b/i, qualifying: true }] },
  { id: 'rrbje1', group: 'Railway', name: 'RRB JE CBT 1', plus: 1, minus: THIRD, questions: 100 },
  { id: 'rrbje2', group: 'Railway', name: 'RRB JE CBT 2', plus: 1, minus: THIRD, questions: 150 },
  { id: 'rpf', group: 'Railway', name: 'RPF Constable', plus: 1, minus: THIRD, questions: 120 },
  { id: 'rpfsi', group: 'Railway', name: 'RPF Sub-Inspector', plus: 1, minus: THIRD, questions: 120,
    note: 'Sources differ on negative marking. Please verify.' },
  { id: 'rrbtech', group: 'Railway', name: 'RRB Technician', plus: 1, minus: THIRD },
  { id: 'rrbpara', group: 'Railway', name: 'RRB Paramedical', plus: 1, minus: THIRD, questions: 100 },
  { id: 'dpc', group: 'Police and Intelligence', name: 'Delhi Police Constable', plus: 1, minus: .25, questions: 100 },
  { id: 'dphc', group: 'Police and Intelligence', name: 'Delhi Police Head Constable', plus: 1, minus: .5, questions: 100,
    note: 'Negative marking can differ by post. Please verify.' },
  { id: 'ibacio', group: 'Police and Intelligence', name: 'IB ACIO Tier 1', plus: 1, minus: .25, questions: 100 },
  { id: 'dsssb', group: 'Teaching', name: 'DSSSB TGT (One Tier)', plus: 1, minus: .25, questions: 200 },
  { id: 'ugcnet', group: 'UGC NET', name: 'UGC NET (Paper 1 + 2)', plus: 2, minus: 0, questions: 150, needsKey: true },
  { id: 'gate', group: 'GATE', name: 'GATE (single paper, 100 marks)', plus: 1, minus: THIRD, questions: 65, gate: true, needsKey: true },
  { id: 'cuetug', group: 'Entrance', name: 'CUET UG (one paper)', plus: 5, minus: 1, questions: 50, needsKey: true },
  { id: 'cuetpg', group: 'Entrance', name: 'CUET PG (one paper)', plus: 4, minus: 1, questions: 75, needsKey: true },
  { id: 'jee', group: 'Entrance', name: 'JEE Main Paper 1', plus: 4, minus: 1, questions: 75, needsKey: true,
    note: 'Numerical questions also carry negative marking. Please verify.' },
  { id: 'cat', group: 'Entrance', name: 'CAT', plus: 3, minus: 1, numericMinus: 0, questions: 68 },
  ...[[1, .25], [1, THIRD], [1, 0], [2, .5], [2, 0], [3, 1], [4, 1], [5, 1]].map(([p, m], i) => ({
    id: 't' + i, group: 'Other', name: `Any exam: +${p} / ${m === 0 ? 'no negative' : '−' + (m === THIRD ? '1/3' : m)}`, plus: p, minus: m }))
];

/* Auto-detect from the candidate-details table. Returns null when unsure, so the user chooses. */
function detectExam(text) {
  const t = text.toLowerCase();
  const has = r => r.test(t);
  const one = has(/\b(tier|cbt|paper|stage)[\s\-:]*(i|1)\b|\b1st stage/);
  const two = has(/\b(tier|cbt|paper|stage)[\s\-:]*(ii|2)\b|\b2nd stage/);
  const stage = (a, b) => (one === two ? null : one ? a : b);
  if (has(/junior hindi translator|\bjht\b/)) return 'jht';
  if (has(/ugc[\s\-]*net\b/)) return 'ugcnet';
  if (has(/\bgate[\s\-]*20\d\d|graduate aptitude test/)) return 'gate';
  if (has(/cuet[\s\-(]*pg\b/)) return 'cuetpg';
  if (has(/cuet[\s\-(]*ug\b/)) return 'cuetug';
  if (has(/jee[\s\-(]*main/)) return 'jee';
  if (has(/common admission test|\bcat[\s\-]*20\d\d/)) return 'cat';
  if (has(/paramedical/) && has(/\brrb\b|railway/)) return 'rrbpara';
  if (has(/combined graduate level|\bcgl/)) return stage('cgl1', 'cgl2');
  if (has(/higher secondary|\bchsl/)) return stage('chsl1', 'chsl2');
  if (has(/multi[\s-]*tasking|\bmts\b/)) return 'mts';
  if (has(/selection post/)) return 'selpost';
  if (has(/scientific assistant/) && has(/\bimd\b|meteorolog/)) return stage('imd1', 'imd2');
  if (has(/\bacio\b|assistant central intelligence/)) return two ? null : 'ibacio';
  if (has(/delhi police/) && has(/head constable/)) return 'dphc';
  if (has(/constable/) && has(/delhi police/) && !has(/\bgd\b|sub[\s-]*inspector|driver/)) return 'dpc';
  if (has(/technician/) && has(/\brrb\b|railway/)) return 'rrbtech';
  if (has(/stenographer/)) return 'steno';
  if (has(/\brpf\b|railway protection/)) return has(/constable/) ? 'rpf' : has(/sub[\s-]*inspector|\bsi\b/) ? 'rpfsi' : null;
  if (has(/\bntpc\b|non[\s-]*technical popular/)) return stage('ntpc1', 'ntpc2');
  if (has(/assistant loco|\balp\b/)) return stage('alp1', 'alp2');
  if (has(/group[\s-]*d\b.*(rrb|rrc|railway)|(rrb|rrc|railway).*group[\s-]*d\b|rrc.*level[\s-]*1\b/)) return 'groupd';
  if (has(/junior engineer|\bje\b/)) {
    if (has(/\bssc\b|staff selection/)) return stage('sscje1', 'sscje2');
    if (has(/\brrb\b|railway/)) return stage('rrbje1', 'rrbje2');
    return null;
  }
  if (has(/constable.*\(?\bgd\b|\bgd constable|general duty/)) return 'gd';
  if (has(/\bcpo\b|sub[\s-]*inspector.*(delhi police|capf)/)) return stage('cpo1', 'cpo2');
  if (has(/\btgt\b|trained graduate teacher/) && has(/dsssb|delhi/)) return 'dsssb';
  return null;
}
if (typeof module !== 'undefined') module.exports = { EXAMS, detectExam };
