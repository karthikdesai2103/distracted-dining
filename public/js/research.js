(function () {
  const { el } = UI, $ = s => document.querySelector(s), X = window.SUMMARY, S = window.SURVEY;
  let rows = [], people = [], open = false;
  const say = t => { $('#status').textContent = t; };
  function view(name) { ['#signed-out', '#not-allowed', '#tools'].forEach(id => { $(id).hidden = id !== name; }); }
  // Runs a button's job once at a time and reports a failure in words.
  const job = (id, doing, fn) => $(id).addEventListener('click', async e => {
    const b = e.currentTarget; b.disabled = true; say(doing);
    try { say(await fn() || ''); } catch (err) { console.error(err); say('That did not work. Check your connection and try again.'); }
    b.disabled = false; if (!$('#tools').hidden) counts();
  });
  function counts() {
    const list = [['Answers received', rows.length], ['Left a name or email', people.length], [`Count toward the study target of ${S.studyTarget}`, rows.filter(X.eligible).length],
      ['Analysed separately', rows.filter(X.separate).length], ['Identical to another answer', X.repeats(rows).filter(Boolean).length]];
    $('#counts').replaceChildren(...list.map(([t, n]) => el('div', {}, el('dt', {}, t), el('dd', {}, String(n)))));
    $('#open-state').textContent = open ? 'The survey is open.' : 'The survey is closed.';
    $('#toggle').textContent = open ? 'Close the survey' : 'Open the survey';
    const blocked = !open && !Store.practice && !S.ready();
    $('#toggle').disabled = blocked;
    $('#blocked').hidden = !blocked;
  }
  async function load() { [rows, people] = await Promise.all([Store.responses(), Store.participants()]); open = await Store.isOpen(); counts(); }

  job('#sign-in', 'Opening Google sign-in…', () => Store.signIn());
  document.querySelectorAll('[data-sign-out]').forEach(b => b.addEventListener('click', () => Store.signOut()));
  job('#update', 'Adding up the answers…', async () => { await load(); await Store.publish(X.summarise(rows)); return 'The public results page is up to date.'; });
  job('#toggle', 'Saving…', async () => { await Store.setOpen(!open); open = !open; return open ? 'The survey is open.' : 'The survey is closed.'; });
  const download = (id, name, make) => job(id, 'Preparing the spreadsheet…', async () => {
    await load();
    if (window.PREVIEW) return 'Downloads work on the finished website, not in this preview.';
    const url = URL.createObjectURL(new Blob([make()], { type: 'text/csv' }));
    el('a', { href: url, download: name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return 'The spreadsheet has been downloaded. Please store it somewhere only the study team can open.';
  });
  download('#download', 'distracted-dining-answers.csv', () => X.toCsv(rows));
  download('#download-people', 'distracted-dining-participants.csv', () => X.peopleCsv(people));
  if (Store.practice) {
    $('#practice-tools').hidden = false;
    document.querySelectorAll('[data-sign-out]').forEach(b => { b.hidden = true; });
    job('#add', 'Adding made-up answers…', async () => { await Store.addMadeUp(); await load(); return '200 made-up answers added. Press “Update results” to see them on the results page.'; });
    job('#clear', 'Clearing…', async () => { await Store.clear(); await load(); return 'Practice answers and results cleared.'; });
  }
  UI.practiceNote('Practice copy. On the finished website, only people on the study team’s list can open this page’s tools.');
  Promise.resolve(Store.onUser(async u => {
    if (!u) { say(''); return view('#signed-out'); }
    document.querySelectorAll('[data-user]').forEach(n => { n.textContent = u.name; });
    if (!u.allowed) { say(''); return view('#not-allowed'); }
    try { await load(); view('#tools'); say(''); } catch (e) { say('The answers could not load. Check your connection and reload the page.'); }
  })).catch(() => say('Sign-in could not load. Check your connection and reload the page.'));
})();
