// Turns individual answers into the totals shown on the public dashboard,
// and into the spreadsheet researchers download. No browser or database code here.
(function () {
  const S = typeof module !== 'undefined' ? require('./survey-questions.js') : window.SURVEY;
  const MIN = 10; // Never publish a figure based on fewer people than this.
  const GROUPS = [
    { id: 'students', label: 'Students', of: ['medical', 'student'] },
    { id: 'working', label: 'Working adults', of: ['working'] },
    { id: 'carers', label: 'Parents and carers', of: ['carer'] },
    { id: 'older', label: 'Older adults', of: ['older'] },
    { id: 'other', label: 'Everyone else', of: ['other'] }
  ];
  const eligible = r => r.group === 'medical'; // Everyone saved has already passed the three checks.
  const round1 = x => Math.round(x * 10) / 10;

  // One person's score, or null if the answers are incomplete.
  function score(r, id) {
    const s = S.scores[id], top = S.scales.find(x => x.id === s.scale).answers.length, given = r[s.scale] || [];
    const v = s.items.map(i => { const a = given[i - 1]; return (s.flip || []).includes(i) ? top + 1 - a : a; });
    if (v.some(x => !(x >= 1 && x <= top))) return null;
    const sum = v.reduce((p, q) => p + q, 0);
    return s.total ? sum : sum / v.length;
  }
  // True or false for men and women, null for others because the cut-offs were only set for those two.
  function highPhone(r) {
    const limit = S.scores.phone.cutoff[r.gender], v = score(r, 'phone');
    return limit === undefined || v === null ? null : v >= limit;
  }
  const phoneOut = r => r.mealPhone === 'most' || r.mealPhone === 'every';
  const share = (rows, test) => rows.length < MIN ? null : Math.round(100 * rows.filter(test).length / rows.length);
  function mean(rows, id) {
    const v = rows.map(r => score(r, id)).filter(x => x !== null);
    return v.length < MIN ? null : round1(v.reduce((p, q) => p + q, 0) / v.length);
  }
  const TRAITS = ['fullness', 'slowness', 'awareness', 'focus'];
  const traits = rows => Object.fromEntries(TRAITS.map(t => [t, mean(rows, t)]));

  function figures(rows) {
    const rated = rows.filter(r => highPhone(r) !== null);
    const out = Object.assign({ n: rows.length, highPhone: share(rated, highPhone) }, traits(rows), {
      agree: S.scales[0].items.map((_, i) => share(rows, r => r.sas[i] >= 4)),
      low: traits(rated.filter(r => !highPhone(r))), high: traits(rated.filter(highPhone))
    });
    if (S.questions.mealPhone) {
      const said = rows.filter(r => r.mealPhone);
      out.mealPhone = S.questions.mealPhone.options.map(o => share(said, r => r.mealPhone === o[0]));
      out.phoneOut = share(said, phoneOut);
    }
    return out;
  }

  function summarise(all) {
    const rows = all;
    const split = GROUPS.map(g => ({ g, rows: rows.filter(r => g.of.includes(r.group)) }));
    const small = split.filter(x => x.rows.length && x.rows.length < MIN);
    const shown = split.filter(x => x.rows.length >= MIN);
    const left = small.reduce((n, x) => n + x.rows.length, 0);
    // If only a few people sit in hidden groups, subtracting would reveal them, so leave them out of the total too.
    const base = left && left < MIN ? shown.flatMap(x => x.rows) : rows;
    return {
      everyone: base.length >= MIN ? figures(base) : null,
      groups: shown.map(x => Object.assign({ id: x.g.id }, figures(x.rows))),
      someHidden: small.length > 0,
      totalLeavesOutHidden: left > 0 && left < MIN
    };
  }

  const KEYS = Object.keys(S.questions), SCALES = S.scales.map(x => x.id);
  const sameKey = r => JSON.stringify(KEYS.concat(SCALES).map(k => r[k]));
  function repeats(all) {
    const seen = {};
    all.forEach(r => { const k = sameKey(r); seen[k] = (seen[k] || 0) + 1; });
    return all.map(r => seen[sameKey(r)] > 1);
  }

  // A leading apostrophe stops a spreadsheet treating a value as a formula.
  const cell = v => { let t = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
  const sheet = lines => '\ufeff' + lines.map(l => l.map(cell).join(',')).join('\r\n');

  function toCsv(all) {
    const head = ['code', 'submitted', 'version'].concat(KEYS, S.scales.flatMap(x => x.items.map((_, i) => x.id + '_' + (i + 1))),
      ['sas_total', 'sas_at_or_above_cutoff', 'aebq_fullness_3_items', 'aebq_slowness', 'meq_awareness', 'meq_focus_reversed', 'counts_toward_study', 'identical_to_another']);
    const rep = repeats(all), yes = b => b === null ? '' : b ? 'yes' : 'no';
    const lines = all.map((r, i) => [r.id, r.submitted, r.version].concat(KEYS.map(k => r[k]), S.scales.flatMap(x => x.items.map((_, j) => (r[x.id] || [])[j])),
      [score(r, 'phone'), yes(highPhone(r))], TRAITS.map(t => { const v = score(r, t); return v === null ? '' : Math.round(v * 100) / 100; }), [yes(eligible(r)), yes(rep[i])]));
    return sheet([head].concat(lines));
  }
  const peopleCsv = people => sheet([['code', 'submitted', 'name', 'email']].concat(people.map(p => [p.id, p.submitted, p.name, p.email])));

  function made_up(count) { // Invented answers for trying out the practice copy.
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const pick = (list, w) => { let x = rnd() * w.reduce((a, b) => a + b, 0); return list[w.findIndex(v => (x -= v) < 0)]; };
    const near = (mid, top) => Math.max(1, Math.min(top, Math.round(mid + (rnd() + rnd() - 1) * 2)));
    return Array.from({ length: count }, () => {
      const g = pick(['medical', 'student', 'working', 'carer', 'older', 'other'], [30, 14, 26, 17, 10, 3]), young = g === 'medical' || g === 'student', old = g === 'older';
      const tie = (young ? 3.5 : old ? 2.2 : 3) + (rnd() - .5) * 2; // how attached this person is to their phone
      const r = { practice: true, consent: true, version: 'practice', submitted: '', group: g, age: young ? 18 + Math.floor(rnd() * 6) : old ? 60 + Math.floor(rnd() * 20) : 25 + Math.floor(rnd() * 33), gender: pick(['male', 'female', 'other'], [47, 50, 3]) };
      if (g === 'medical') { r.year = pick(['1', '2', '3', '4'], [1, 1, 1, 1]); r.residence = pick(['hosteler', 'day_scholar'], [6, 4]); }
      if (S.questions.mealPhone) r.mealPhone = ['never', 'some', 'half', 'most', 'every'][near(tie, 5) - 1];
      r.sas = Array.from({ length: 10 }, () => near(tie, 6));
      const slow = 4.4 - tie * .5;
      r.aebq = [slow, slow, slow, 6 - slow, slow, slow, slow].map(m => near(m, 5));
      r.meq = [0, 0, 0, 0, 0, 0, 0, 1, 1, 1].map(f => near(f ? 1.2 + tie * .35 : 3.6 - tie * .3, 4));
      return r;
    });
  }

  const api = { MIN, GROUPS, summarise, eligible, score, highPhone, repeats, toCsv, peopleCsv, madeUp: made_up };
  if (typeof module !== 'undefined') module.exports = api; else window.SUMMARY = api;
})();
