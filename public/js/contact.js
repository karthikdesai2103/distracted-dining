// Puts the address from contact-email.js on the page.
window.showContactEmail = function () {
  const email = String(window.CONTACT_EMAIL || '').trim();
  if (!/^[^\s@<>"?&]+@[^\s@<>"?&]+\.[^\s@<>"?&]+$/.test(email)) return;
  document.querySelectorAll('a[data-email]').forEach(a => { a.href = 'mailto:' + email; a.textContent = email; });
  document.querySelectorAll('[data-needs-email]').forEach(e => { e.hidden = false; });
};
window.showContactEmail();
