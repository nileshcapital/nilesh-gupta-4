/* ============================================================
   NILESH GUPTA — GLOBAL JS
   Shared scripts across all pages.
   ============================================================ */

// Scroll reveal animation
document.addEventListener('DOMContentLoaded', function () {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => io.observe(r));
});
