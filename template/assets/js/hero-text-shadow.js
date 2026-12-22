(function () {
  'use strict';

  document.querySelectorAll('#brand-header-H2 .barbwoo-team-lineup__intro-line, #brand-header-H2 .barbwoo-team-lineup__title').forEach(function (element) {
    element.setAttribute('data-white-shadow-text', element.textContent.trim());
  });
})();
