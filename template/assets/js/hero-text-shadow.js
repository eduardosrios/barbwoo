(function () {
  'use strict';

  document.querySelectorAll('#brand-header-H2 .barbwoo-hero-title-links').forEach(function (links) {
    links.remove();
  });

  document.querySelectorAll('#brand-header-H2 .barbwoo-team-lineup__intro-line, #brand-header-H2 .barbwoo-team-lineup__title').forEach(function (element) {
    element.setAttribute('data-white-shadow-text', element.textContent.trim());
    if (element.matches('.barbwoo-team-lineup__title') && element.textContent.trim() === 'WoSell') {
      var letter = document.createElement('span');
      letter.className = 'barbwoo-team-lineup__title-e';
      letter.textContent = 'e';
      element.replaceChildren('WoS', letter, 'll');
    }
    if (element.querySelector('.barbwoo-team-lineup__title-e')) {
      var shadow = document.createElement('span');
      shadow.className = 'barbwoo-team-lineup__title-white-shadow';
      shadow.setAttribute('aria-hidden', 'true');
      Array.from(element.childNodes).forEach(function (child) {
        shadow.appendChild(child.cloneNode(true));
      });
      element.appendChild(shadow);
      var image = shadow.cloneNode(true);
      image.className = 'barbwoo-team-lineup__title-image';
      element.insertBefore(image, shadow);
    }
  });
})();
