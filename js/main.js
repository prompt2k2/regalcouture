// Regal Couture: small enhancements. The site works without this file.

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Portfolio filters
const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.gallery figure');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.filter;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    items.forEach((fig) => {
      fig.hidden = cat !== 'all' && fig.dataset.cat !== cat;
    });
  });
});

// Footer year
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

// Design form: show a friendly message if the server sent the visitor back with an error
const formError = document.getElementById('form-error');
if (formError) {
  const code = new URLSearchParams(location.search).get('error');
  const messages = {
    missing: 'Please add your name and a WhatsApp or phone number.',
    size: 'That picture is too big. Please choose one under 8 MB.',
    type: 'Please upload a JPG, PNG, WEBP or HEIC picture.',
    send: 'Sorry, something went wrong sending your design. Please try again, or send it to me on WhatsApp.',
    form: 'Sorry, something went wrong. Please try again.',
  };
  if (code && messages[code]) { formError.textContent = messages[code]; formError.hidden = false; }
}
