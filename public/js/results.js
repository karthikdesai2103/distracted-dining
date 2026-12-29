(function () {
  const { el } = UI, S = window.SURVEY, $ = s => document.querySelector(s);
  const names = Object.fromEntries(window.SUMMARY.GROUPS.map(g => [g.id, g.label]));
  const few = 'Too few answers', none = v => v === null || v === undefined;
  const pct = v => none(v) ? few : v + '%', of = top => v => none(v) ? few : v.toFixed(1);
  let data, chosen = 'all';
  const name = x => x.id === 'all' ? 'Everyone' : names[x.id];
  const PURPLE = '#8A3FA0', AMBER = '#D98A00', PALE = '#B9A8BE';

  // Percentages start at 0. Average scores start at 1, the lowest answer a person can give.
  function bar(v, low, top, colour, show) {
    const fill = el('i', {}); fill.style.background = colour;
    if (none(v)) fill.style.display = 'none'; else fill.style.width = `calc((100% - 56px) * ${(v - low) / Math.max(top - low, 1)})`;
    return el('span', { class: 'bar' }, fill, el('b', {}, show(v)));
  }
  function rows(list, colour) {
    const top = Math.max(...list.map(r => r[1] || 0));
    return el('ul', { class: 'bars' }, list.map(([text, v, strong]) => el('li', { class: strong ? 'strong' : '' }, el('span', {}, text), bar(v, 0, top, colour ? colour(strong) : PURPLE, pct))));
  }
  const pairs = list => el('ul', { class: 'bars pairs' }, list.map(([text, a, b, top]) => el('li', {}, el('span', {}, text), el('span', {}, bar(a, 1, top, PURPLE, of(top)), bar(b, 1, top, AMBER, of(top))))));

  function draw() {
    const all = [Object.assign({ id: 'all' }, data.everyone)].concat(data.groups);
    const g = all.find(x => x.id === chosen);
    $('#tabs').replaceChildren(...all.map(x => el('button', { type: 'button', 'aria-pressed': String(x.id === chosen), onclick: () => { chosen = x.id; draw(); $('#tabs [aria-pressed=true]').focus(); } }, name(x))));
    document.querySelectorAll('[data-who]').forEach(n => { n.textContent = chosen === 'all' ? 'all groups' : names[chosen].toLowerCase(); });
    $('#k-n').textContent = g.n;
    [['phone', pct(g.highPhone)], ['full', of(5)(g.fullness)], ['slow', of(5)(g.slowness)], ['aware', of(4)(g.awareness)]].forEach(([id, t]) => { const n = $('#k-' + id); n.textContent = t; n.classList.toggle('few', t === few); });
    const byGroup = key => data.groups.length ? rows(data.groups.map(x => [name(x), x[key], x.id === chosen]), strong => chosen === 'all' || strong ? PURPLE : PALE) : el('p', {}, 'No group has enough answers yet.');
    $('#c-groups').replaceChildren(byGroup('highPhone'));
    $('#c-agree').replaceChildren(rows(S.scales[0].short.map((t, i) => [t, g.agree[i]]).sort((a, b) => b[1] - a[1])));
    $('#c-eating').replaceChildren(pairs([['Gets full easily', g.low.fullness, g.high.fullness, 5], ['Eats slowly', g.low.slowness, g.high.slowness, 5]]));
    $('#c-mindful').replaceChildren(pairs([['Notices the food', g.low.awareness, g.high.awareness, 4], ['Stays focused', g.low.focus, g.high.focus, 4]]));
    document.querySelectorAll('[data-meal-phone]').forEach(n => { n.hidden = !g.mealPhone; });
    if (g.mealPhone) { $('#c-often').replaceChildren(rows(S.questions.mealPhone.options.map((o, i) => [o[1], g.mealPhone[i]]))); $('#c-out').replaceChildren(byGroup('phoneOut')); }
    $('#table tbody').replaceChildren(...all.map(x => el('tr', {}, el('th', { scope: 'row' }, name(x)), [x.n, pct(x.highPhone), of(5)(x.fullness), of(5)(x.slowness), of(4)(x.awareness), of(4)(x.focus)].map(v => el('td', {}, String(v))))));
    $('#hidden-note').textContent = data.someHidden
      ? 'Groups with fewer than 10 answers are not shown, to protect privacy.' + (data.totalLeavesOutHidden ? ' They are left out of the “Everyone” figures too.' : '')
      : 'A group appears once it has at least 10 answers.';
    $('#updated').textContent = 'Updated ' + new Date(data.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) + '.';
  }
  function empty(title, text) { $('#no-results h2').textContent = title; $('#no-results p').textContent = text; $('#no-results').hidden = false; }
  UI.practiceNote('Practice copy. Any figures here come from made-up or practice answers in this browser, not from real people.');
  Store.summary().then(s => {
    $('#loading').hidden = true;
    if (!s || !s.everyone || !s.everyone.agree) return empty('No results yet', 'Totals appear here once at least 10 people have taken part and the study team has added up their answers.');
    data = s; $('#results').hidden = false; draw();
  }).catch(() => { $('#loading').hidden = true; empty('The results could not load', 'Please check your connection and reload the page.'); });
})();
