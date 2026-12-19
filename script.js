// 1. Mobile menu toggle
const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
// 2. Catalog search and category filter
const rows = document.querySelectorAll('tbody tr');
if (rows.length) {
  const search = document.getElementById('search'), cat = document.getElementById('category');
  const count = document.getElementById('count'), empty = document.getElementById('empty');
  const apply = () => {
    const q = search.value.trim().toLowerCase(); let shown = 0;
    rows.forEach(r => {
      const ok = (cat.value === 'all' || r.dataset.cat === cat.value) && r.textContent.toLowerCase().includes(q);
      r.hidden = !ok; if (ok) shown++;
    });
    count.textContent = shown + ' of ' + rows.length + ' parts shown';
    empty.hidden = shown > 0;
  };
  search.addEventListener('input', apply); cat.addEventListener('change', apply); apply();
}
// 3. Contact form validation
const form = document.getElementById('ask');
if (form) {
  const msgs = {name:'Enter your name.', email:'Enter an email address like name@example.com.', topic:'Choose what you are after.', msg:'Tell Tony which part you need.'};
  form.addEventListener('submit', e => {
    e.preventDefault(); let bad = null;
    Object.keys(msgs).forEach(id => {
      const f = form.elements[id], err = document.getElementById(id + '-err');
      const ok = f.checkValidity() && f.value.trim() !== '';
      f.setAttribute('aria-invalid', !ok); f.setAttribute('aria-describedby', id + '-err');
      err.textContent = ok ? '' : msgs[id]; if (!ok && !bad) bad = f;
    });
    const status = document.getElementById('status');
    if (bad) { status.textContent = ''; bad.focus(); return; }
    status.textContent = 'Thanks, ' + form.elements.name.value.trim() + '. Tony will reply within two working days.';
    form.reset();
  });
}
