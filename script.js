(function () {
  const year = new Date().getFullYear();
  const yearEl = document.getElementById('year');
  const heroYearEl = document.getElementById('heroYear');
  if (yearEl) yearEl.textContent = year;
  if (heroYearEl) heroYearEl.textContent = year;

  // Navbar scroll resize + scroll-spy active link
  const navbar = document.getElementById('navbar');
  const sectionIds = ['about', 'projects', 'skills', 'experience', 'contact'];
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  function updateNav() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    let current = '';
    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const el = document.getElementById(sectionIds[i]);
      if (el && window.scrollY >= el.offsetTop - 220) {
        current = sectionIds[i];
        break;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // Mobile menu toggle
  const toggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Copy email button feedback
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyText = document.getElementById('copyEmailText');
  if (copyBtn && copyText) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.dataset.email || 'marawang10@gmail.com';
      const showCopied = () => {
        copyText.textContent = 'Copied!';
        setTimeout(() => { copyText.textContent = 'Copy Email'; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied).catch(showCopied);
      } else {
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showCopied();
      }
    });
  }

  // Reveal animations on scroll + animate XP progress bars when visible
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            if (entry.target.id === 'proficiency') {
              entry.target.querySelectorAll('.xp-progress-fill').forEach((bar) => {
                bar.style.width = bar.dataset.level + '%';
              });
            }
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
    document.querySelectorAll('.xp-progress-fill').forEach((bar) => {
      bar.style.width = bar.dataset.level + '%';
    });
  }
})();
