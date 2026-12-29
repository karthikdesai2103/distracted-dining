(function () {
  const NOTES = [
    [['Out of sight', 'You gave the meal your attention. That is the easiest change to keep.'], ['Within reach', 'Even an unused phone can interrupt. Try your bag next time.']],
    [['Screen off', 'Nothing was competing with the food.'], ['Split attention', 'Lab studies link distraction with eating more during the meal.']],
    [['An unhurried meal', 'Fullness signals take time to build, and you gave them some.'], ['A quick meal', 'Try putting the spoon down between bites.']],
    [['A meal remembered', 'A clear memory of a meal may help you judge the next one.'], ['A blurry meal', 'Distraction may weaken the memory of eating.']],
    [['You listened', 'You stopped on a signal from your body.'], ['An outside cue', 'Halfway through, pause and ask how full you feel.']]
  ];
  const { el } = UI, $ = s => document.querySelector(s);
  function draw() {
    const picked = NOTES.map((_, i) => { const c = $(`input[name=m${i}]:checked`); return c ? +c.value : null; });
    picked.forEach((v, i) => {
      $(`[data-food="${i}"]`).classList.toggle('gone', v !== 0);
      $(`[data-screen="${i}"]`).classList.toggle('gone', v === null || v === 0);
    });
    const done = picked.filter(v => v !== null).length;
    $('[data-done]').textContent = done;
    $('[data-notes]').replaceChildren(...(done ? picked.map((v, i) => v === null ? null : NOTES[i][v ? 1 : 0]).filter(Boolean).map(([h, b]) => el('div', {}, el('strong', {}, h), el('p', {}, b)))
      : [el('p', {}, 'Answer a question and a note about it appears here.')]));
  }
  document.querySelectorAll('.q input').forEach(i => i.addEventListener('change', draw));
  $('[data-clear]').addEventListener('click', () => { document.querySelectorAll('.q input').forEach(i => { i.checked = false; }); draw(); });
  draw();
})();
