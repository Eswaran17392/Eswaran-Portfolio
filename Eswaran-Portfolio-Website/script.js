const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
 const open = menu.getAttribute('aria-expanded') === 'true';
 menu.setAttribute('aria-expanded', String(!open));
 menu.querySelector('.sr-only').textContent = open ? 'Open menu' : 'Close menu';
 nav.classList.toggle('open', !open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
 menu.setAttribute('aria-expanded','false');
 menu.querySelector('.sr-only').textContent = 'Open menu';
 nav.classList.remove('open');
}));
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
 document.querySelectorAll('.filter').forEach(b => {
  b.classList.toggle('active', b===button);
  b.setAttribute('aria-pressed', String(b===button));
 });
 document.querySelectorAll('.skill').forEach(s => s.hidden = button.dataset.filter !== 'all' && s.dataset.group !== button.dataset.filter);
}));
const links = [...nav.querySelectorAll('a')];
if ('IntersectionObserver' in window) {
 const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) links.forEach(a => {
    const active = a.hash === '#' + e.target.id;
    a.classList.toggle('active', active);
    if(active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
  }); });
 }, { rootMargin: '-20% 0px -65% 0px' });
 document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
document.querySelector('#contact-form').addEventListener('submit', e => {
 e.preventDefault();
 const data = new FormData(e.currentTarget);
 const subject = encodeURIComponent(data.get('subject'));
 const body = encodeURIComponent('Hello Eswaran,\n\n' + data.get('message') + '\n\nRegards,\n' + data.get('name') + '\n' + data.get('email'));
 document.querySelector('#form-status').textContent = 'Your email draft is ready to open. Please send it from your email app.';
 window.location.href = 'mailto:eswaran17392@gmail.com?subject=' + subject + '&body=' + body;
});
