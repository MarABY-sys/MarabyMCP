(function () {
  'use strict';

  // Cookie banner
  var banner = document.getElementById('cookie-banner');
  if (banner) {
    var acceptBtn = document.getElementById('cookie-accept');
    var stored = localStorage.getItem('cookieConsent');
    if (!stored) {
      banner.classList.remove('hidden');
    }
    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        localStorage.setItem('cookieConsent', 'true');
        banner.classList.add('hidden');
      });
    }
  }

  // Contact form (no backend - prevent default and show message)
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var orig = btn.textContent;
        btn.textContent = 'Message sent! We will get back to you.';
        btn.disabled = true;
        setTimeout(function () {
          btn.textContent = orig;
          btn.disabled = false;
          form.reset();
        }, 3000);
      }
    });
  }
})();
