// Wordfall: Letter Blast website
(() => {
  // Contact address is stored XOR-encoded in two parts and only assembled after a click,
  // so it never appears in the page source for crawlers to harvest.
  const P = ['59044d2021783e720149080d', '473c4915663041ffdcccd390d6'];
  const K = [0x3c, 0x71, 0x2a, 0x5e, 0x13];
  const decode = () => {
    const hex = P.join('');
    let s = '';
    for (let i = 0; i < hex.length / 2; i++) s += String.fromCharCode(parseInt(hex.substr(i * 2, 2), 16) ^ K[i % 5] ^ ((i * 7) & 0xff));
    return s;
  };
  document.querySelectorAll('[data-email]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const addr = decode();
      const subject = btn.getAttribute('data-subject') || 'Wordfall: Letter Blast';
      const a = document.createElement('a');
      a.className = btn.className.replace('email-reveal', 'email-link');
      a.href = 'mailto:' + addr + '?subject=' + encodeURIComponent(subject);
      a.textContent = addr;
      btn.replaceWith(a);
    });
  });

  // Mobile navigation.
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // Header gets a solid background once the page scrolls.
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal-on-scroll.
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
