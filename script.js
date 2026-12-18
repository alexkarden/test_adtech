(function () {
  'use strict';

  var banner = document.getElementById('banner');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.dot'));
  var defaultUrl = 'https://google.com';
  var current = 0;
  var timer = null;
  var interval = 3000;

  function getClickTAG() {
    var value = new URLSearchParams(window.location.search).get('clickTAG');
    if (!value) return defaultUrl;

    value = value.trim().replace(/^\[|\]$/g, '');

    try {
      var url = new URL(value, window.location.href);
      if (url.protocol === 'https:' || url.protocol === 'http:') {
        return url.href;
      }
    } catch (error) {
      /* Некорректный URL — используем запасную ссылку. */
    }

    return defaultUrl;
  }

  banner.href = getClickTAG();
  banner.target = '_blank';
  banner.rel = 'noopener noreferrer';

  function showSlide(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === current);
    });

    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === current);
    });
  }

  function start() {
    if (timer === null) {
      timer = window.setInterval(function () {
        showSlide(current + 1);
      }, interval);
    }
  }

  function stop() {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    start();
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stop();
    } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      start();
    }
  });
}());
