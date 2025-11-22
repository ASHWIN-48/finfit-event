// Simple interactions: smooth scroll, reveal on scroll, download poster, check form placeholder

document.addEventListener('DOMContentLoaded', function () {
  // smooth internal links
  document.querySelectorAll('a[data-link]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(el.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // reveal on scroll
  var reveals = document.querySelectorAll('.reveal');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(function (r) { observer.observe(r); });

  // download poster button
  var dl = document.getElementById('downloadPoster');
  if (dl) {
    dl.addEventListener('click', function (e) {
      e.preventDefault();
      var path = 'poster.png';
      var a = document.createElement('a');
      a.href = path;
      a.download = 'FinFit_poster.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  }

  // check for placeholder form URL
  var regBtn = document.getElementById('registerBtn');
  if (regBtn && regBtn.href.includes('<GOOGLE_FORM_URL>')) {
    console.warn('Replace <GOOGLE_FORM_URL> with your Google Form link in index.html before final submission.');
  }
});
