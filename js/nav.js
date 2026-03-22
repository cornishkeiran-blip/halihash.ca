/* ============================================================
   HALI HASH — NAV JS
   Scroll-aware header + mobile menu
   ============================================================ */

const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 80);
}, { passive: true });

const mobileMenu = document.getElementById('mobileMenu');

document.getElementById('menuOpen').addEventListener('click', () => {
  mobileMenu.classList.add('open');
});

document.getElementById('menuClose').addEventListener('click', () => {
  mobileMenu.classList.remove('open');
});
