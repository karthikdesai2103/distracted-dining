// Small helpers shared by the interactive pages.
window.UI = {
  // el('p', { class: 'x' }, 'text', child) builds an element. Text is never treated as HTML.
  el(tag, props, ...kids) {
    const n = document.createElement(tag);
    Object.entries(props || {}).forEach(([k, v]) => {
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (k in n && typeof v !== 'string') n[k] = v;
      else if (v !== null && v !== undefined) n.setAttribute(k, v);
    });
    n.append(...kids.flat().filter(x => x !== null && x !== undefined));
    return n;
  },
  practiceNote(text) {
    const box = document.querySelector('[data-practice]');
    if (box && Store.practice) { box.hidden = false; box.querySelector('p').textContent = text; }
  }
};
