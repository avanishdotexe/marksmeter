/* Previous cutoffs and minimum qualifying marks, checked on 1 December 2026.
   Update this file when a new result is declared. Never add a number without a source.
   lists: marks from one declared result. pct: minimum qualifying percentage. none: why there is no number. */
const CUTOFFS_CHECKED = '1 December 2026';
const CUTOFFS = (() => {
  const row = (names, values) => Object.fromEntries(names.map((n, i) => [n, values[i]]).filter(p => p[1] != null));
  const lists = (names, table) => Object.fromEntries(Object.entries(table).map(([k, v]) => [k, row(names, v)]));
  const src = (label, url) => ({ label, url });
  const NORM = 'The cutoff is in normalised marks and your score here is raw, so the real difference can change by several marks.';
  const out = {};

  const SSC8 = ['UR', 'OBC', 'EWS', 'SC', 'ST', 'ESM', 'OH', 'HH', 'VH', 'Other PwBD'];
  out.cgl1 = { year: 'SSC CGL 2025, Tier 1', outOf: 200, listLabel: 'Post list', note: NORM,
    source: src('Coaching sites reporting the SSC result notice', 'https://gsmitra.in/ssc-cgl-cut-off/'),
    lists: lists(SSC8, {
      'Other posts': [136.40215, 130.36617, 127.4163, 115.02843, 106.38576, 92.8204, 100.87394, 68.79973, 72.05369, 40.17527],
      'JSO': [153.46108, 153.46108, 151.58638, 137.29518, 136.40211, null, 125.1613, 104.04315, 134.1585, 91.01367],
      'SI Grade-II': [152.47231, 150.51402, 152.14666, 137.16184, 130.16987, null, 127.48052, 112.62423] }) };
  out.chsl1 = { year: 'SSC CHSL 2025, Tier 1', outOf: 200, listLabel: 'Post', note: NORM,
    source: src('Karmasandhan, citing the SSC notice of 27 February 2026', 'https://www.karmasandhan.com/ssc-chsl-tier-1-cut-off-2025/'),
    lists: lists(SSC8, {
      'LDC / JSA': [144.25858, 143.83055, 141.42492, 125.4025, 115.25399, 68.26439, 112.15049, 75.38893, 82.7293, 55.33338],
      'DEO (Science)': [169.54438, 169.49507, 169.54438, 157.72055, 152.78518, 128.52723, null, 118.61338],
      'DEO (other than Science)': [165.26551, 165.26551, 163.76792, 158.6339, 150.43132, 112.53459, null, 120.21716, null, 108.00288] }) };
  const CAT6 = ['UR', 'OBC', 'EWS', 'SC', 'ST', 'ESM'];
  out.cpo1 = { year: 'SSC CPO 2025, Paper I', outOf: 200, listLabel: 'Male / Female', note: NORM,
    source: src('Physics Wallah (coaching site)', 'https://www.pw.live/news/ssc-cpo-cut-off-2025-26-released-check-category-wise-marks-male-female'),
    lists: lists(CAT6, {
      Male: [119.47517, 115.02519, 114.60115, 88.95164, 89.06234, 40],
      Female: [128.0161, 124.22057, 126.55856, 100.91972, 95.19641, 40] }) };
  out.sscje1 = { year: 'SSC JE 2025, Paper 1', outOf: 200, listLabel: 'Branch', note: NORM,
    source: src('Careers360 Hindi (news report)', 'https://hindinews.careers360.com/ssc-released-junior-engineer-paper-1-result-2025-download-pdf-at-sscgovin-category-wise-cut-off-details-minimum-qualifying-marks'),
    lists: lists(['UR', 'OBC', 'EWS', 'SC', 'ST', 'Other PwD'], {
      'Civil': [127.22748, 124.45815, 117.90628, 109.24462, 106.8521, 40.013],
      'Electrical / Mechanical': [127.3012, 127.3012, 115.36583, 112.05213, 102.86832, 44.18208] }) };
  out.steno = { year: 'SSC Stenographer 2025, CBT', outOf: 200, listLabel: 'Grade', note: NORM,
    source: src('Careers360 (news report)', 'https://news.careers360.com/ssc-stenographer-2025-result-declared-for-group-c-d-31080-qualify-skill-test-cut-offs-out-vacancies-link-debar-rejected-withheld'),
    lists: lists(SSC8, {
      'Grade C': [142.42577, 141.77465, 137.83071, 135.44087, 120.37748, null, 119.93641, 73.62062, 95.27935],
      'Grade D': [132.30789, 129.22305, 125.1331, 117.77426, 105.75225, 40.27012, 107.44537, 40.20009, 80.23427, 51.94828] }) };
  out.jht = { year: 'SSC JHT 2025', outOf: 200, listLabel: 'List',
    note: 'The source does not clearly say that these are Paper 1 marks. Please verify with the SSC result notice.',
    source: src('Physics Wallah (coaching site)', 'https://www.pw.live/ssc/exams/ssc-jht-cut-off'),
    lists: lists(SSC8, { 'Paper 1': [119.25, 105.75, 86.25, 84.25, 42.5, null, 99.75, 41, 40.5, 52.25] }) };

  const CAT5 = ['UR', 'OBC', 'EWS', 'SC', 'ST'];
  out.dpc = { year: 'Delhi Police Constable (Executive) 2025, CBT', outOf: 100, listLabel: 'Male / Female', note: NORM,
    source: src('FreeJobAlert, result of 19 June 2026', 'https://www.freejobalert.com/articles/delhi-police-constable-cut-off-2026-3054837'),
    lists: lists(CAT5, {
      Male: [70.05181, 70.05181, 68.54551, 62.83696, 60.08088],
      Female: [63.52622, 63.05564, 61.55681, 54.60305, 49.06871] }) };
  out.dphc = { year: 'Delhi Police Head Constable (Ministerial) 2025, CBT', outOf: 100, listLabel: 'Male / Female',
    note: NORM + ' These are for the Ministerial post only, not AWO/TPO.',
    source: src('Physics Wallah (coaching site)', 'https://www.pw.live/news/delhi-police-head-constable-ministerial-result-2025-out'),
    lists: lists(['UR', 'OBC', 'EWS', 'SC', 'ST', 'OH'], {
      Male: [82.68883, 82.23493, 82.45562, 75.80478, 75.23629, 54.29567],
      Female: [75.97928, 74.78426, 75.97928, 65.79382, 66.18663, 30.70125] }) };
  out.dpdriver = { year: 'Delhi Police Constable (Driver) 2025, CBT', outOf: 100, listLabel: 'List', note: NORM,
    source: src('Physics Wallah (coaching site)', 'https://www.pw.live/ssc/exams/delhi-police-driver-cut-off'),
    lists: lists(['UR', 'OBC', 'EWS', 'SC', 'ST', 'ESM'], { 'Open': [83.40374, 83.19193, 83.40374, 78.09459, 74.29263, 30] }) };

  // CSIR NET June 2026: published as a percentage of 200 marks
  const marks = values => values.map(v => Math.round(v * 2000) / 1000);
  const csir = (jrf, ap, phd) => lists(['UR', 'EWS', 'OBC', 'SC', 'ST', 'PwD'], { 'JRF': marks(jrf), 'Assistant Professor': marks(ap), 'PhD admission only': marks(phd) });
  Object.entries({
    life: csir([66.5, 59.25, 58, 49.5, 44.75, 30.75], [59.85, 53.325, 52.2, 44.55, 40.275, 27.675], [50.25, 40.5, 42, 36.5, 33, 25]),
    chem: csir([62.25, 56.25, 55, 43.5, 38.5, 27.75], [56.025, 50.625, 49.5, 39.15, 34.65, 25], [46.25, 37.75, 38.5, 30.25, 28.25, 25]),
    phy: csir([45.875, 40.125, 41.25, 34.438, 34.563, 25.625], [41.288, 36.113, 37.125, 30.994, 31.107, 25], [34.938, 33, 33, 25, 25, 25]),
    math: csir([43, 37.625, 37.5, 30.25, 27.375, 25.25], [38.7, 33.863, 33.75, 27.225, 25, 25], [33, 33, 33, 25, 25.5, 25]),
    earth: csir([71.02, 64.7, 65.38, 55.54, 57.61, 33.65], [63.918, 58.23, 58.842, 49.986, 51.849, 30.285], [54.88, 44.99, 48.24, 40.83, 42.81, 25.47])
  }).forEach(([id, table]) => { out['csir' + id] = { year: 'CSIR NET June 2026', outOf: 200, listLabel: 'Award', lists: table,
    note: 'Published as a percentage and shown here as marks out of 200.',
    source: src('Adda247 and KollegeApply (not the official PDF)', 'https://www.adda247.com/teaching-jobs-exam/csir-ugc-net-cut-off-marks/') }; });

  // GATE 2026: [General, OBC-NCL / EWS, SC / ST / PwD]
  const gate = 'AE:25,22.5,16.6 AG:25,22.5,16.6 AR:40,36,26.6 BM:25,22.5,16.6 BT:25.8,23.2,17.2 CE:28.7,25.8,19.1 CH:25,22.5,16.6 CS:30,27,20 CY:25,22.5,16.6 DA:26.4,23.7,17.5 EC:26.4,23.7,17.5 EE:27.7,24.9,18.4 ES:30,27,20 EY:40,36,26.6 GE:25,22.5,16.6 GG-1:39.3,35.3,26.1 GG-2:37.1,33.3,24.7 IN:39.8,35.8,26.5 MA:34.7,31.2,23.1 ME:25.2,22.6,16.7 MN:29.5,26.5,19.6 MT:40,36,26.6 NM:33.7,30.3,22.4 PE:40,36,26.6 PH:25.5,22.9,17 PI:36,32.4,24 ST:30.4,27.3,20.2 TF:31.5,28.3,21 XE:35.2,31.6,23.4 XH-C1:35.7,32.1,23.8 XH-C2:40,36,26.6 XH-C3:37.4,33.6,24.9 XH-C4:38.3,34.4,25.5 XH-C5:39.3,35.3,26.1 XH-C6:40,36,26.6 XL:36.3,32.6,24.1';
  out.gate = { year: 'GATE 2026 qualifying marks', outOf: 100, listLabel: 'Paper', defaultList: 'CS',
    note: 'These are marks needed to qualify, not admission or PSU cutoffs. Papers held in more than one session use normalised marks.',
    source: src('Official: GATE 2026, IIT Guwahati', 'https://gate2026.iitg.ac.in/cut-off.html'),
    lists: Object.fromEntries(gate.split(' ').map(p => { const [code, v] = p.split(':'); return [code, row(['General', 'OBC-NCL / EWS', 'SC / ST / PwD'], v.split(',').map(Number))]; })) };

  // Minimum qualifying percentages. Passing them does not mean selection.
  const min = (ids, pct, source, note) => ids.split(' ').forEach(id => { out[id] = { pct, source, note }; });
  min('cgl2 chsl2 gd cpo2 sscje2 selpost imd1 imd2', { 'UR': 30, 'OBC / EWS': 25, 'Others': 20 },
    src('Usual SSC rule, as reported for SSC JE 2025', 'https://news.careers360.com/ssc-je-final-result-2025-out-at-ssc-gov-in-1701-shortlisted-for-document-verification-statistics-qualifying-marks'),
    'SSC may apply this to each paper or section separately. The merit cutoff is higher and depends on the post or state.');
  const RRB = src('Careers360 (news report). RRB cutoffs differ by zone', 'https://competition.careers360.com/articles/rrb-ntpc-cut-off');
  min('ntpc1 ntpc2 alp1 alp2 rrbje1 rrbje2 rrbtech rrbpara', { 'UR / EWS': 40, 'OBC-NCL': 30, 'SC': 30, 'ST': 25 }, RRB,
    'The merit cutoff differs for every RRB zone and post. Type your zone’s cutoff below to compare.');
  min('groupd', { 'UR / EWS': 40, 'OBC-NCL / SC / ST': 30 }, src('Testbook (coaching site)', 'https://testbook.com/news/rrb-group-d-qualifying-marks-2026/'),
    'The merit cutoff differs for every RRB zone. Type your zone’s cutoff below to compare.');
  min('rpf rpfsi', { 'UR / OBC': 35, 'SC / ST': 30 }, src('Careers360 (news report)', 'https://competition.careers360.com/articles/rpf-constable-cut-off'),
    'The merit cutoff differs by group, category and male or female.');
  min('ibacio', { 'UR': 35, 'OBC / EWS': 34, 'SC / ST': 33 },
    src('Careers360 report on the IB ACIO 2025 notification', 'https://news.careers360.com/ib-acio-2025-application-begins-for-3717-grade-2-executive-post-apply-by-august-10-cut-off-mark-category-wise-exam-patter-tier-1-2'),
    'Shortlisting for Tier 2 usually needs a higher score.');
  min('ibsa', { 'UR / EWS': 30, 'OBC': 28, 'SC / ST': 25 }, src('Testbook (coaching site), 2025 recruitment', 'https://testbook.com/ib-security-assistant/cut-off'),
    'Shortlisting for Tier 2 usually needs a higher score.');
  min('upco', { 'All candidates': 40 }, src('Careers360, earlier recruitment', 'https://news.careers360.com/up-police-recruitement-2025-result-out-computer-operator-grade-a-si-asi-posts-uppbpb-gov-in-qualify-mark-35-pc-physical-test'),
    'The earlier recruitment also needed 35% in each subject. Its paper pattern may differ from the current one.');
  min('dsssbprt dsssb dsssbpgt', { 'UR / EWS': 40, 'OBC (Delhi)': 35, 'SC / ST / PwBD': 30 },
    src('Official: DSSSB FAQ', 'https://dsssb.delhi.gov.in/faqs/692?page=1'),
    'The merit cutoff differs for every post code. Check your post’s advertisement.');
  min('stet1 stet2', { 'General': 50, 'BC': 45.5, 'EBC': 42.5, 'SC / ST / PwD / Female': 40 },
    src('Careers360, Bihar STET 2025 result', 'https://news.careers360.com/bihar-stet-result-2025-out-for-4-42-lakh-candidates-download-on-bsebstet-org-paper-1-2-57-96-percent-qualify-passing-marks'),
    'This is the pass mark of the eligibility test.');
  min('tre4', { 'General': 40, 'BC / EBC': 36.5, 'SC / ST / PwD': 32 },
    src('Careers360 report on an earlier BPSC TRE', 'https://news.careers360.com/bpsc-tre-20-result-date-cut-off-qualifying-marks-tie-breaking-rules-announced-omr-bpsc-bih-nic-in'),
    'Sources differ for some categories. The merit cutoff differs by subject, class level and district.');
  min('ugcnet', { 'General': 40, 'Reserved categories': 35 }, src('Careers360 (news report)', 'https://competition.careers360.com/articles/ugc-net-qualifying-marks'),
    'Passing this does not mean NET or JRF. Those cutoffs are percentile based, differ by subject and are much higher.');

  const none = (ids, why) => ids.split(' ').forEach(id => { out[id] = { none: why }; });
  none('mts', 'SSC MTS cutoffs differ by state or region and age group, so there is no single number.');
  none('dpmts ibmts', 'We could not confirm a reliable previous cutoff for this exam.');
  none('bhelet sailmt iocl pgcildt aaiatc cilmt ntpcae belpe hpclje ongccbt nalco fciag3',
    'These cutoffs change with the discipline, post, zone and recruitment, and we do not have a confirmed figure.');
  none('cuetug cuetpg', 'CUET has no common cutoff. Each university and course sets its own.');
  none('jee cat', 'This exam publishes percentile cutoffs, which cannot be compared directly with marks.');
  return out;
})();

// What to compare with: the chosen list and category, or the minimum percentage turned into marks
function compareCutoff(score, max, id, list, category, own) {
  if (own !== '' && own != null && Number.isFinite(Number(own))) return { kind: 'own', cutoff: Number(own), diff: score - Number(own) };
  const c = CUTOFFS[id];
  if (!c || c.none) return null;
  if (c.pct) {
    const pct = c.pct[category];
    if (pct == null) return null;
    const cutoff = max * pct / 100;
    return { kind: 'min', cutoff, pct, diff: score - cutoff };
  }
  const cutoff = c.lists[list]?.[category];
  if (cutoff == null) return null;
  return { kind: 'merit', cutoff, diff: score - cutoff, mismatch: Math.abs(max - c.outOf) > .01 };
}

if (typeof module !== 'undefined') module.exports = { CUTOFFS, CUTOFFS_CHECKED, compareCutoff };
