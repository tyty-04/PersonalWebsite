// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Scroll reveal: elements start hidden only when JS runs (see .js .reveal in CSS)
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Home page: reveal the header brand once the hero has scrolled out of view
const header = document.querySelector('.site-header.brand-on-scroll');
const hero = document.querySelector('.hero');
if (header && hero && 'IntersectionObserver' in window) {
  const headerHeight = header.offsetHeight;
  new IntersectionObserver(([entry]) => {
    header.classList.toggle('scrolled', !entry.isIntersecting);
  }, { rootMargin: `-${headerHeight}px 0px 0px 0px` }).observe(hero);
} else if (header) {
  header.classList.add('scrolled');
}
