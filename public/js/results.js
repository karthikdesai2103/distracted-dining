(function () {
  const { el } = UI, Q = window.SURVEY.questions, $ = s => document.querySelector(s);
  const names = Object.fromEntries(window.SUMMARY.GROUPS.map(g => [g.id, g.label]));
  const pct = v => v === null || v === undefined ? 'Too few answers' : v + '%';
  let data, chosen = 'all';
  const label = id => id === 'all' ? 'all groups' : names[id].toLowerCase();

  function bar(value, top, colour) {
    const fill = el('i', {}); fill.style.width = value === null ? '0' : `calc((100% - 56px) * ${value / Math.max(top, 1)})`; fill.style.background = colour;
    if (value === null) fill.style.display = 'none';
    return el('span', { class: 'bar' }, fill, el('b', {}, pct(value)));
  }
  const PURPLE = '#8A3FA0', AMBER = '#D98A00', PALE = '#B9A8BE';
  function rows(list, colour) {
    const top = Math.max(...list.map(r => r[1] || 0));
    return el('ul', { class: 'bars' }, list.map(([name, v, strong]) => el('li', { class: strong ? 'strong' : '' }, el('span', {}, name), bar(v, top, colour ? colour(strong) : PURPLE))));
  }
  function draw() {
    const all = [Object.assign({ id: 'all' }, data.everyone)].concat(data.groups);
    const g = all.find(x => x.id === chosen);
    $('#tabs').replaceChildren(...all.map(x => el('button', { type: 'button', 'aria-pressed': String(x.id === chosen), onclick: () => { chosen = x.id; draw(); $('#tabs [aria-pressed=true]').focus(); } }, x.id === 'all' ? 'Everyone' : names[x.id])));
    document.querySelectorAll('[data-who]').forEach(n => { n.textContent = label(chosen); });
    $('#k-n').textContent = g.n;
    [['out', 'phoneOut'], ['quick', 'quick'], ['full', 'notices']].forEach(([id, k]) => { const n = $('#k-' + id); n.textContent = pct(g[k]); n.classList.toggle('few', g[k] === null); });
    $('#c-often').replaceChildren(rows(Q.often.options.map((o, i) => [o[1], g.often[i]])));
    $('#c-uses').replaceChildren(rows(Q.uses.options.filter(o => o[0] !== 'not_used').map((o, i) => [o[1], g.uses[i]]).sort((a, b) => b[1] - a[1])));
    const groups = data.groups;
    $('#c-groups').replaceChildren(groups.length ? rows(groups.map(x => [names[x.id], x.phoneOut, x.id === chosen]), strong => chosen === 'all' || strong ? PURPLE : PALE) : el('p', {}, 'No group has enough answers yet.'));
    $('#c-full').replaceChildren(el('ul', { class: 'bars pairs' }, all.map(x => el('li', { class: x.id === chosen ? 'strong' : '' }, el('span', {}, x.id === 'all' ? 'Everyone' : names[x.id]),
      el('span', {}, bar(x.noticesAway, 100, PURPLE), bar(x.noticesOut, 100, AMBER))))));
    $('#table tbody').replaceChildren(...all.map(x => el('tr', {}, el('th', { scope: 'row' }, x.id === 'all' ? 'Everyone' : names[x.id]), [x.n, pct(x.phoneOut), pct(x.quick), pct(x.notices)].map(v => el('td', {}, String(v))))));
    $('#hidden-note').textContent = data.someHidden
      ? 'Groups with fewer than 10 answers are not shown, to protect privacy.' + (data.totalLeavesOutHidden ? ' They are left out of the “Everyone” figures too.' : '')
      : 'A group appears once it has at least 10 answers.';
    $('#updated').textContent = 'Updated ' + new Date(data.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) + '.';
  }
  function empty(title, text) { $('#no-results h2').textContent = title; $('#no-results p').textContent = text; $('#no-results').hidden = false; }
  UI.practiceNote('Practice copy. Any figures here come from made-up or practice answers in this browser, not from real people.');
  Store.summary().then(s => {
    $('#loading').hidden = true;
    if (!s || !s.everyone) return empty('No results yet', 'Totals appear here once at least 10 people have taken part and the study team has added up their answers.');
    data = s; $('#results').hidden = false; draw();
  }).catch(() => { $('#loading').hidden = true; empty('The results could not load', 'Please check your connection and reload the page.'); });
})();
