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

const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));

const enterpriseForm = document.querySelector('.contact-form');

if (enterpriseForm) {
  enterpriseForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nombre = enterpriseForm.querySelector('#nombre')?.value.trim() || '';
    const empresa = enterpriseForm.querySelector('#empresa')?.value.trim() || '';
    const mensaje = enterpriseForm.querySelector('#mensaje')?.value.trim() || '';

    if (!nombre || !mensaje) {
      alert('Completa nombre y mensaje para continuar.');
      return;
    }

    const text = `Hola, soy ${nombre}. Empresa: ${empresa || 'No informada'}. Consulta: ${mensaje}`;
    const waUrl = `https://wa.me/543329684762?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener');
  });
}
