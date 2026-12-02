// Mobile menu
const btn = document.querySelector('.menu-btn');
const list = document.querySelector('.nav ul');
if (btn) btn.addEventListener('click', () => {
  const open = list.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});

// Email validation + saving
const valid = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

function saveEmail(email, type) {
  // Demo only: stores in this browser. Swap for a fetch() to your email service (Mailchimp, Formspree, etc.)
  try {
    const all = JSON.parse(localStorage.getItem('brightside-emails') || '[]');
    all.push({ email, type, date: new Date().toISOString() });
    localStorage.setItem('brightside-emails', JSON.stringify(all));
  } catch (_) {}
}

document.querySelectorAll('form[data-email-form]').forEach(form => {
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const msg = form.querySelector('.msg');
    const email = input.value.trim();
    if (!valid(email)) {
      msg.textContent = 'Enter a valid email, like name@example.com.';
      msg.className = 'msg err';
      input.focus();
      return;
    }
    saveEmail(email, form.dataset.emailForm);
    msg.textContent = form.dataset.emailForm === 'quote'
      ? 'Thanks! We’ll reply within one working day.'
      : 'You’re on the list. Watch for a 10% off code.';
    msg.className = 'msg ok';
    form.reset();
  });
});

// Footer year
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
