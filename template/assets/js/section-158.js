(function () {
  'use strict';

  var section = document.getElementById('section-158');
  if (!section) return;

  var revealButton = section.querySelector('.body-section-158-more');
  if (!revealButton) return;

  revealButton.addEventListener('click', function () {
    var extraRows = section.querySelectorAll('.body-section-158-extra');
    extraRows.forEach(function (row) { row.hidden = false; });
    revealButton.setAttribute('aria-expanded', 'true');
    var restoreFocus = document.activeElement === revealButton;
    revealButton.closest('.body-section-158-reveal-row').hidden = true;
    if (restoreFocus && extraRows.length) {
      extraRows[0].querySelector('.body-section-158-read-more').focus({ preventScroll: true });
    }
  });
})();
