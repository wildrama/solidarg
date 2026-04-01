/* Menu mobile */
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* Reveal on scroll */
const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
);

revealItems.forEach((el) => observer.observe(el));

/* Header sombra al hacer scroll */
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.style.boxShadow = '0 4px 24px rgba(0,0,0,.5)';
  } else {
    header.style.boxShadow = 'none';
  }
}, { passive: true });

/* Formulario: enviar consulta al WhatsApp de Solidarg Hogar */
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre  = form.querySelector('#nombre').value.trim();
    const tel     = form.querySelector('#tel').value.trim();
    const servicio = form.querySelector('#servicio').value.trim();
    const mensaje = form.querySelector('#mensaje').value.trim();

    if (!nombre || !mensaje) {
      alert('Por favor completá tu nombre y el mensaje antes de enviar.');
      return;
    }

    const text = `Hola, soy ${nombre}. Telefono: ${tel || 'No informado'}. Servicio: ${servicio || 'No definido'}. Problema: ${mensaje}`;
    const waUrl = `https://wa.me/543329684732?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener');
  });
}
