(function () {
  const { el } = UI, S = window.SURVEY, $ = s => document.querySelector(s);
  const form = $('#survey'), message = $('#survey-message'), hint = $('#hint'), next = $('#next'), back = $('#back');
  const sections = [...form.querySelectorAll('[data-step]')], marks = [...document.querySelectorAll('.progress li')];
  const last = sections.length - 1;
  let step = 0, sending = false;

  const choices = (name, options) => el('div', { class: 'opts' }, options.map(([v, label]) => el('label', { class: 'opt' }, el('input', { type: 'radio', name, value: String(v) }), el('span', {}, label))));
  function question(id, q) {
    if (q.number) return el('div', { class: 'q', 'data-q': id }, el('label', { class: 'big', for: 'q-' + id }, q.title), el('input', { id: 'q-' + id, class: 'number', type: 'text', inputmode: 'numeric', maxlength: '3', autocomplete: 'off' }));
    return el('fieldset', { class: 'q', 'data-q': id }, el('legend', {}, q.title), q.hint ? el('p', { class: 'hint' }, q.hint) : null, choices(id, q.options));
  }
  const scale = s => el('section', { class: 'scale' }, el('h3', {}, s.name), el('p', { class: 'hint' }, s.about),
    s.items.map((text, i) => el('fieldset', { class: 'item', 'data-q': s.id + i }, el('legend', {}, text), choices(s.id + i, s.answers.map((l, j) => [j + 1, l])))));
  const area = name => form.querySelector(`[data-fields=${name}]`);
  Object.entries(S.questions).forEach(([id, q]) => area(q.step).append(question(id, q)));
  S.checks.forEach(c => area('checks').append(question(c.id, { title: c.title, options: [['yes', 'Yes'], ['no', 'No']] })));
  S.scales.forEach(s => area(s.step).append(scale(s)));

  const value = name => { const i = form.querySelector(`input[name="${name}"]:checked`); return i ? i.value : null; };
  const applies = q => !q.only || value('group') === q.only;
  function fitGroup() { Object.entries(S.questions).forEach(([id, q]) => { form.querySelector(`[data-q=${id}]`).hidden = !applies(q); }); }
  form.addEventListener('change', e => { if (e.target.name === 'group') fitGroup(); const b = e.target.closest('.missing'); if (b) b.classList.remove('missing'); });
  const age = () => { const t = $('#q-age').value.trim(); return /^\d{1,3}$/.test(t) ? +t : null; };

  // Marks the unanswered questions on this step and returns the first one.
  function missing() {
    const left = [...sections[step].querySelectorAll('[data-q]')].filter(b => !b.hidden && (b.dataset.q === 'age' ? age() === null || age() > S.questions.age.number[1] : !b.querySelector('input:checked')));
    sections[step].querySelectorAll('[data-q]').forEach(b => b.classList.toggle('missing', left.includes(b)));
    return left;
  }
  const cannotJoin = () => (step === 1 && age() < S.questions.age.number[0]) || (step === 2 && S.checks.some(c => value(c.id) !== c.pass));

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
    Object.entries(S.questions).forEach(([id, q]) => { if (applies(q)) a[id] = q.number ? age() : value(id); });
    S.scales.forEach(s => { a[s.id] = s.items.map((_, i) => +value(s.id + i)); });
    return a;
  }
  async function send() {
    const answers = collect();
    sending = true; next.disabled = back.disabled = true; hint.textContent = 'Sending your answers…';
    try {
      await Store.submit(answers, person());
      Store.local.set('taken', true);
      form.reset(); fitGroup(); show(last, true);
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
    const left = missing();
    if (left.length) {
      hint.textContent = left[0].dataset.q === 'age' && $('#q-age').value.trim() ? 'Please enter your age as a number.' : left.length === 1 ? 'Please answer the question marked above.' : `Please answer the ${left.length} questions marked above.`;
      left[0].querySelector('input').focus({ preventScroll: true }); left[0].scrollIntoView({ block: 'center' }); return;
    }
    if (cannotJoin()) {
      form.reset(); fitGroup(); $('#survey-area').hidden = true;
      say('This survey is not a match for you', 'Thank you for your time. You are not eligible to take part in this study, and none of your answers were saved.', el('a', { class: 'big-link', href: 'seven-meals.html' }, 'Try a phone-free meal'));
      $('main').scrollIntoView(); return;
    }
    if (step === last - 1) send(); else show(step + 1, true);
  });
  back.addEventListener('click', () => show(step - 1, true));

  function say(title, text, button) {
    message.replaceChildren(el('h2', {}, title), el('p', {}, text), button || null);
    message.hidden = false;
  }
  const begin = () => { message.hidden = true; $('#survey-area').hidden = false; fitGroup(); show(0); };
  UI.practiceNote('Practice copy. Your answers stay in this browser and are not sent to anyone.');
  say('One moment', 'Checking whether the survey is open.');
  Store.isOpen().then(open => {
    if (!open) return say('The survey is not open right now', 'Please come back later. Until then, you can try the meal check or read the evidence.');
    if (Store.local.get('taken', false)) return say('This device has already sent answers', 'Please take the survey only once. If you share this device, another person can still take part.', el('button', { type: 'button', class: 'main', onclick: begin }, 'Take it as another person'));
    begin();
  }).catch(() => say('The survey could not load', 'Please check your connection and try again.', el('button', { type: 'button', class: 'main', onclick: () => location.reload() }, 'Try again')));
})();
