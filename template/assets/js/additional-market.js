(function () {
  'use strict';

  var root = document.getElementById('farm-market-165');
  if (!root) return;
  var rail = root.querySelector('.farm-market-165__cards');
  var previous = root.querySelector('.farm-market-165__arrow--previous');
  var next = root.querySelector('.farm-market-165__arrow--next');
  if (!rail || !previous || !next) return;

  function rotate(forward) {
    if (rail.children.length < 2) return;
    if (forward) rail.appendChild(rail.firstElementChild);
    else rail.insertBefore(rail.lastElementChild, rail.firstElementChild);
  }

  previous.addEventListener('click', function () { rotate(false); });
  next.addEventListener('click', function () { rotate(true); });
})();
