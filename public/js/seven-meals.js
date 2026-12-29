(function () {
  const buttons = [...document.querySelectorAll('[data-meal]')];
  let done = Store.local.get('meals', []);
  function draw() {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', done.includes(i)));
    document.querySelector('[data-done]').textContent = done.length;
  }
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    done = done.includes(i) ? done.filter(x => x !== i) : done.concat(i);
    Store.local.set('meals', done); draw();
  }));
  draw();
})();
