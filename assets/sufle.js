// Sufle site: no tracking, no third parties. Three small jobs.
document.documentElement.classList.add('js');

// 1. Sections slide in once as they come into view.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { seen.observe(el); });
} else {
  document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
}

// 2. The email address is never written into the page: it is put together only when the
// link is clicked, so harvesters reading the HTML do not find it. The text comes from data-label.
document.querySelectorAll('.eposta').forEach(function (el) {
  var link = document.createElement('a');
  link.href = '#';
  link.textContent = el.dataset.label;
  link.addEventListener('click', function (event) {
    event.preventDefault();
    var flip = function (s) { return s.split('').reverse().join(''); };
    window.location.href = 'mailto:' + flip(el.dataset.a) + '@' + flip(el.dataset.b) + '?subject=Sufle';
  });
  el.appendChild(link);
});

// 3. The looping demos: a button pauses them all, and each stops while it is off screen.
var motion = document.querySelector('.motion');
if (motion) motion.addEventListener('click', function () {
  var paused = document.documentElement.classList.toggle('paused');
  motion.setAttribute('aria-pressed', paused ? 'true' : 'false');
  motion.textContent = paused ? motion.dataset.off : motion.dataset.on;
});
if ('IntersectionObserver' in window) {
  var shown = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.target.classList.toggle('offscreen', !e.isIntersecting); });
  });
  document.querySelectorAll('.device, .rig, .director').forEach(function (el) { shown.observe(el); });
}
