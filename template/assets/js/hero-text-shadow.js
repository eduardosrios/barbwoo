(function () {
  'use strict';

  var imageSource = new URL('../images/hero-title-hair.webp', document.currentScript.src).href;

  function initializeImageMotion(title, image) {
    var photo = new Image();
    var pointerX = .5;
    var pointerY = .5;
    var travelX = 0;
    var travelY = 0;
    var ready = false;

    function positionImage() {
      if (!ready) return;
      image.style.backgroundPosition = (-2 - travelX * pointerX) + 'px ' + (-2 - travelY * pointerY) + 'px';
    }

    function updateSize() {
      if (!photo.naturalWidth || !photo.naturalHeight) return;
      var bounds = image.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      var zoom = Math.max(1, parseFloat(getComputedStyle(image).getPropertyValue('--lineup-image-zoom')) || 1.25);
      var scale = Math.max((bounds.width + 4) / photo.naturalWidth, (bounds.height + 4) / photo.naturalHeight) * zoom;
      var width = photo.naturalWidth * scale;
      var height = photo.naturalHeight * scale;
      image.style.transition = 'none';
      image.style.backgroundSize = width + 'px ' + height + 'px';
      travelX = Math.max(0, width - bounds.width - 4);
      travelY = Math.max(0, height - bounds.height - 4);
      ready = true;
      positionImage();
      image.getBoundingClientRect();
      image.style.removeProperty('transition');
    }

    function moveImage(event) {
      if (event.pointerType === 'touch') return;
      var bounds = title.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      pointerX = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
      pointerY = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
      positionImage();
    }

    title.addEventListener('pointerenter', moveImage);
    title.addEventListener('pointermove', moveImage);
    title.addEventListener('pointerleave', function () {
      pointerX = pointerY = .5;
      positionImage();
    });
    photo.addEventListener('load', updateSize);
    photo.src = imageSource;
    new ResizeObserver(updateSize).observe(image);
  }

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
      initializeImageMotion(element, image);
    }
  });
})();
