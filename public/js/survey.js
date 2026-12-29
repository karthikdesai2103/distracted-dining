(function () {
  const { el } = UI, S = window.SURVEY, $ = s => document.querySelector(s);
  const form = $('#survey'), message = $('#survey-message'), hint = $('#hint'), next = $('#next'), back = $('#back');
  const sections = [...form.querySelectorAll('[data-step]')], marks = [...document.querySelectorAll('.progress li')];
  const last = sections.length - 1;
  let step = 0, sending = false;

  function question(id, q) {
    const type = q.multi ? 'checkbox' : 'radio';
    const inputs = q.options.map(([code, label, alone]) => el('label', { class: 'opt' }, el('input', { type, name: id, value: code, 'data-alone': alone ? 'yes' : null }), el('span', {}, label)));
    const box = el('fieldset', { class: 'q' }, el('legend', {}, q.title), q.hint ? el('p', { class: 'hint' }, q.hint) : null, el('div', { class: 'opts' }, inputs));
    if (q.multi) box.addEventListener('change', e => {
      if (!e.target.checked) return;
      const alone = e.target.dataset.alone;
      box.querySelectorAll('input').forEach(i => { if (i !== e.target && (alone || i.dataset.alone)) i.checked = false; });
    });
    return box;
  }
  function scale(s) {
    const rows = s.items.map(([code, text]) => el('fieldset', { class: 'item' }, el('legend', {}, text),
      el('div', { class: 'opts' }, s.answers.map(([v, label]) => el('label', { class: 'opt' }, el('input', { type: 'radio', name: code, value: v }), el('span', {}, label))))));
    return el('section', { class: 'scale' }, el('h3', {}, s.name), el('p', { class: 'hint' }, s.about),
      rows.length ? rows : el('p', { class: 'todo' }, 'The statements from this questionnaire will appear here once the study team adds them.'));
  }
  Object.entries(S.questions).forEach(([id, q]) => form.querySelector(`[data-fields=${q.step}]`).append(question(id, q)));
  form.querySelector('[data-fields=scales]').append(...S.scales.map(scale));

  const contact = $('#contact');
  if (S.contact === 'none') contact.remove();
  else {
    if (S.contact === 'required') contact.querySelectorAll('input').forEach(i => { i.required = true; });
    contact.querySelectorAll('[data-optional]').forEach(n => { n.hidden = S.contact === 'required'; });
  }
  // Returns the person's details, null if they left them out, or a message if something needs fixing.
  function person() {
    if (S.contact === 'none') return null;
    const name = $('#p-name'), email = $('#p-email'), p = {};
    if (S.contact === 'required' && !name.value.trim()) { name.focus(); return 'Please enter your name.'; }
    if ((S.contact === 'required' && !email.value.trim()) || (email.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim()))) { email.focus(); return 'Please enter an email address like name@example.com.'; }
    if (name.value.trim()) p.name = name.value.trim();
    if (email.value.trim()) p.email = email.value.trim();
    return p.name || p.email ? p : null;
  }

  function show(to, focus) {
    step = to;
    sections.forEach((s, i) => { s.hidden = i !== step; });
    marks.forEach((m, i) => { m.className = i === step ? 'now' : i < step ? 'done' : ''; if (i === step) m.setAttribute('aria-current', 'step'); else m.removeAttribute('aria-current'); });
    $('.steps-nav').hidden = step === last;
    back.hidden = step === 0;
    next.textContent = step === last - 1 ? 'Finish the survey' : 'Continue';
    hint.textContent = `Step ${step + 1} of ${sections.length}`;
    if (focus) { sections[step].querySelector('h2').focus({ preventScroll: true }); $('main').scrollIntoView(); }
  }
  function collect() {
    const a = { consent: true, version: S.version };
    Object.entries(S.questions).forEach(([id, q]) => {
      const v = [...form.querySelectorAll(`input[name="${id}"]:checked`)].map(i => i.value);
      if (v.length) a[id] = q.multi ? v : v[0];
    });
    const items = S.scales.flatMap(s => s.items).map(([c]) => { const i = form.querySelector(`input[name="${c}"]:checked`); return i && c + ':' + i.value; }).filter(Boolean);
    if (items.length) a.items = items;
    return a;
  }
  async function send() {
    const answers = collect();
    if (Object.keys(answers).length < 3) { hint.textContent = 'Please answer at least one question before you finish.'; return; }
    sending = true; next.disabled = back.disabled = true; hint.textContent = 'Sending your answers…';
    try {
      await Store.submit(answers, person());
      Store.local.set('taken', true);
      form.reset(); show(last, true);
    } catch (e) {
      hint.textContent = 'Your answers did not go through. They are still here, so check your connection and press the button again.';
    }
    sending = false; next.disabled = back.disabled = false;
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (sending) return;
    if (step === 0 && !$('#agree').checked) { hint.textContent = 'Please tick the box above to continue.'; $('#agree').focus(); return; }
    if (step === 1 && typeof person() === 'string') { hint.textContent = person(); return; }
    if (step === last - 1) send(); else show(step + 1, true);
  });
  back.addEventListener('click', () => show(step - 1, true));

  function say(title, text, button) {
    message.replaceChildren(el('h2', {}, title), el('p', {}, text), button || null);
    message.hidden = false;
  }
  const begin = () => { message.hidden = true; $('#survey-area').hidden = false; show(0); };
  UI.practiceNote('Practice copy. Your answers stay in this browser and are not sent to anyone.');
  say('One moment', 'Checking whether the survey is open.');
  Store.isOpen().then(open => {
    if (!open) return say('The survey is not open right now', 'Please come back later. Until then, you can try the meal check or read the evidence.');
    if (Store.local.get('taken', false)) return say('This device has already sent answers', 'Please take the survey only once. If you share this device, another person can still take part.', el('button', { type: 'button', class: 'main', onclick: begin }, 'Take it as another person'));
    begin();
  }).catch(() => say('The survey could not load', 'Please check your connection and try again.', el('button', { type: 'button', class: 'main', onclick: () => location.reload() }, 'Try again')));
})();
