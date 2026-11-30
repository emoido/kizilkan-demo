// Shared page behaviour for every page of the modern/ site: the mobile nav toggle, the scroll-reveal
// effect, and (only where a contact form is present) turning it into a prefilled mailto: link.
// Every lookup is guarded, since not every page has every one of these elements (e.g. impressum.html
// has no nav toggle; most pages have no #contactForm).

(() => {
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const iconOpen = document.getElementById('menuIconOpen');
  const iconClose = document.getElementById('menuIconClose');

  if (menuBtn && mobileMenu && iconOpen && iconClose) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('hidden') === false;
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
    }));
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach(el => el.classList.add('is-visible'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(el => io.observe(el));
    }
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    // data-* attributes let each language page supply its own labels/default
    // subject without branching this script on page language.
    const defaultSubject = contactForm.dataset.defaultSubject || 'Anfrage über kizilkan.de';
    const nameLabel = contactForm.dataset.nameLabel || 'Name';
    const emailLabel = contactForm.dataset.emailLabel || 'E-Mail';
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cf-name').value;
      const email = document.getElementById('cf-email').value;
      const subject = document.getElementById('cf-subject').value || defaultSubject;
      const message = document.getElementById('cf-message').value;
      const body = `${nameLabel}: ${name}\n${emailLabel}: ${email}\n\n${message}`;
      window.location.href = `mailto:info@kizilkan.de?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
