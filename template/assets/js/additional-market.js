(function () {
  'use strict';

  var root = document.getElementById('farm-market-165');
  if (!root) return;
  var rail = root.querySelector('.farm-market-165__cards');
  var previous = root.querySelector('.farm-market-165__arrow--previous');
  var next = root.querySelector('.farm-market-165__arrow--next');
  if (!rail || !previous || !next) return;
  var locked = false;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  rail.classList.add('stage-five-rail');

  function rotate(forward) {
    if (locked || rail.children.length < 2) return;
    locked = true;
    rail.classList.add('is-shifting');
    window.setTimeout(function () {
      if (forward) rail.appendChild(rail.firstElementChild);
      else rail.insertBefore(rail.lastElementChild, rail.firstElementChild);
      window.requestAnimationFrame(function () {
        rail.classList.remove('is-shifting');
        locked = false;
      });
    }, reducedMotion.matches ? 0 : 170);
  }

  previous.addEventListener('click', function () { rotate(false); });
  next.addEventListener('click', function () { rotate(true); });
})();
