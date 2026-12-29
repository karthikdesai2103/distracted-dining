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
    { id: 'other', label: 'Everyone else', of: ['other', undefined, null, ''] }
  ];
  const codes = q => S.questions[q].options.map(o => o[0]);
  const EXCLUDE = ['eating_disorder', 'medicine', 'fasting'];
  const separate = r => (r.health || []).some(h => EXCLUDE.includes(h));
  const eligible = r => r.group === 'medical' && r.phone === 'yes' && (r.health || []).includes('none') && r.consent === true;
  const phoneOut = r => r.often === 'most' || r.often === 'every';
  const notices = r => r.fullness === 'often' || r.fullness === 'always';
  const share = (rows, test) => rows.length < MIN ? null : Math.round(100 * rows.filter(test).length / rows.length);

  function figures(rows) {
    const has = k => rows.filter(r => codes(k).includes(r[k]));
    const often = has('often');
    const users = rows.filter(r => r.often !== 'never' && (r.uses || []).length && !r.uses.includes('not_used'));
    const both = often.filter(r => codes('fullness').includes(r.fullness));
    return {
      n: rows.length,
      phoneOut: share(often, phoneOut),
      quick: share(has('length'), r => r.length === 'under_10'),
      notices: share(has('fullness'), notices),
      often: codes('often').map(c => share(often, r => r.often === c)),
      uses: codes('uses').filter(c => c !== 'not_used').map(c => share(users, r => r.uses.includes(c))),
      noticesAway: share(both.filter(r => !phoneOut(r)), notices),
      noticesOut: share(both.filter(phoneOut), notices)
    };
  }

  function summarise(all) {
    const rows = all.filter(r => !separate(r));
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

  const KEYS = Object.keys(S.questions);
  const sameKey = r => JSON.stringify(KEYS.map(k => [].concat(r[k] || []).slice().sort()).concat([(r.items || []).slice().sort()]));
  function repeats(all) {
    const seen = {};
    all.forEach(r => { const k = sameKey(r); seen[k] = (seen[k] || 0) + 1; });
    return all.map(r => seen[sameKey(r)] > 1);
  }

  // A leading apostrophe stops a spreadsheet treating a value as a formula.
  const cell = v => { let t = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
  const sheet = lines => '\ufeff' + lines.map(l => l.map(cell).join(',')).join('\r\n');

  function toCsv(all) {
    const items = S.scales.flatMap(s => s.items.map(i => i[0]));
    const head = ['code', 'submitted', 'version'].concat(KEYS, items, ['study_eligible', 'analysed_separately', 'identical_to_another']);
    const rep = repeats(all);
    const yes = b => b ? 'yes' : 'no';
    const lines = all.map((r, i) => {
      const scale = Object.fromEntries((r.items || []).map(x => x.split(':')));
      return [r.id, r.submitted, r.version].concat(KEYS.map(k => [].concat(r[k] || []).join('; ')), items.map(k => scale[k]), [yes(eligible(r)), yes(separate(r)), yes(rep[i])]);
    });
    return sheet([head].concat(lines));
  }
  const peopleCsv = people => sheet([['code', 'submitted', 'name', 'email']].concat(people.map(p => [p.id, p.submitted, p.name, p.email])));

  function made_up(count) { // Invented answers for trying out the practice copy.
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const pick = (k, w) => { let x = rnd() * w.reduce((a, b) => a + b, 0); return codes(k)[w.findIndex(v => (x -= v) < 0)]; };
    const mix = { medical: 28, student: 14, working: 28, carer: 17, older: 10, other: 3 };
    return Array.from({ length: count }, () => {
      const g = pick('group', Object.values(mix)), young = g === 'medical' || g === 'student', old = g === 'older';
      const often = pick('often', young ? [5, 18, 20, 35, 22] : old ? [35, 35, 15, 10, 5] : [10, 27, 22, 26, 15]);
      const out = often === 'most' || often === 'every';
      const uses = often === 'never' ? ['not_used'] : ['video', 'social', 'messages', 'work', 'reading'].filter((c, i) => rnd() < [.55, .5, .5, .3, .25][i]);
      const h = rnd();
      return { practice: true, consent: true, version: 'practice', submitted: '', group: g, age: young ? '18_24' : old ? '60_up' : pick('age', [0, 50, 45, 5]),
        company: pick('company', [25, 35, 25, 15]), phone: rnd() < .96 ? 'yes' : 'no', health: h < .04 ? ['medicine'] : h < .07 ? ['fasting'] : h < .1 ? ['no_answer'] : ['none'],
        often, uses, length: pick('length', out ? [42, 38, 15, 5] : [22, 43, 25, 10]), fullness: pick('fullness', out ? [22, 38, 28, 12] : [10, 26, 38, 26]) };
    });
  }

  const api = { MIN, GROUPS, summarise, eligible, separate, repeats, toCsv, peopleCsv, madeUp: made_up };
  if (typeof module !== 'undefined') module.exports = api; else window.SUMMARY = api;
})();
