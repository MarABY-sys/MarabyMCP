(function () {
  'use strict';

  // Cookie banner
  var banner = document.getElementById('cookie-banner');
  var acceptBtn = document.getElementById('cookie-accept');
  if (banner && !localStorage.getItem('cookiesAccepted')) {
    banner.classList.add('show');
  }
  if (acceptBtn) {
    acceptBtn.addEventListener('click', function () {
      localStorage.setItem('cookiesAccepted', 'true');
      banner.classList.remove('show');
    });
  }

  // Scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  function reveal() {
    var windowHeight = window.innerHeight;
    var elementVisible = 120;
    reveals.forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      if (top < windowHeight - elementVisible) {
        el.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', reveal);
  reveal(); // run once on load
})();
