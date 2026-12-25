(function () {
  'use strict';

  function initializeImageMotion(title, image) {
    var photo = null;
    var source = '';
    var pointerX = .5;
    var pointerY = .5;
    var currentX = .5;
    var currentY = .5;
    var velocityX = 0;
    var velocityY = 0;
    var frame = null;
    var previousTime = 0;
    var travelX = 0;
    var travelY = 0;
    var ready = false;

    function positionImage() {
      if (!ready) return;
      image.style.backgroundPosition = (-2 - travelX * currentX) + 'px ' + (-2 - travelY * currentY) + 'px';
    }

    function animate(time) {
      frame = null;
      synchronizeSource();
      if (!ready) return;
      var elapsed = previousTime ? Math.min((time - previousTime) / 1000, .04) : 0;
      previousTime = time;
      var damping = 7;
      var decay = Math.exp(-damping * elapsed);
      var offsetX = currentX - pointerX;
      var offsetY = currentY - pointerY;
      var stepX = (velocityX + damping * offsetX) * elapsed;
      var stepY = (velocityY + damping * offsetY) * elapsed;
      currentX = pointerX + (offsetX + stepX) * decay;
      currentY = pointerY + (offsetY + stepY) * decay;
      velocityX = (velocityX - damping * stepX) * decay;
      velocityY = (velocityY - damping * stepY) * decay;
      if (currentX < 0 || currentX > 1) velocityX = 0;
      if (currentY < 0 || currentY > 1) velocityY = 0;
      currentX = Math.min(1, Math.max(0, currentX));
      currentY = Math.min(1, Math.max(0, currentY));
      var remaining = Math.hypot((pointerX - currentX) * travelX, (pointerY - currentY) * travelY);
      var speed = Math.hypot(velocityX * travelX, velocityY * travelY);
      if (remaining < .03 && speed < .15) {
        currentX = pointerX;
        currentY = pointerY;
        velocityX = velocityY = previousTime = 0;
        positionImage();
        return;
      }
      positionImage();
      frame = requestAnimationFrame(animate);
    }

    function scheduleMotion() {
      if (!ready || frame !== null) return;
      previousTime = 0;
      frame = requestAnimationFrame(animate);
    }

    function updateSize() {
      if (!photo || !photo.naturalWidth || !photo.naturalHeight) return;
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
      scheduleMotion();
    }

    function synchronizeSource() {
      var background = getComputedStyle(image).backgroundImage;
      if (background === source) return;
      source = background;
      ready = false;
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      velocityX = velocityY = previousTime = 0;
      // A replacement stays covered while its intrinsic dimensions load.
      image.style.transition = 'none';
      image.style.backgroundSize = 'cover';
      image.style.backgroundPosition = '50% 50%';
      var match = background.match(/^url\(["']?(.*?)["']?\)$/);
      photo = null;
      if (!match) return;
      var replacement = new Image();
      photo = replacement;
      replacement.addEventListener('load', function () {
        if (photo === replacement) updateSize();
      });
      replacement.src = match[1];
    }

    function moveImage(event) {
      if (event.pointerType === 'touch') return;
      synchronizeSource();
      var bounds = title.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      pointerX = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
      pointerY = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
      scheduleMotion();
    }

    title.addEventListener('pointerenter', moveImage);
    title.addEventListener('pointermove', moveImage);
    title.addEventListener('pointerleave', function () {
      pointerX = pointerY = .5;
      scheduleMotion();
    });
    new MutationObserver(synchronizeSource).observe(image, { attributes: true, attributeFilter: ['style', 'class'] });
    var ancestor = image.parentElement;
    while (ancestor) {
      new MutationObserver(synchronizeSource).observe(ancestor, { attributes: true, attributeFilter: ['style', 'class'] });
      ancestor = ancestor.parentElement;
    }
    new MutationObserver(synchronizeSource).observe(document.head, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['href', 'media', 'disabled'] });
    document.addEventListener('load', function (event) {
      if (event.target.tagName === 'LINK') synchronizeSource();
    }, true);
    new ResizeObserver(function () {
      synchronizeSource();
      updateSize();
    }).observe(image);
    synchronizeSource();
  }

  document.querySelectorAll('#brand-header-H2 .barbwoo-hero-title-links').forEach(function (links) {
    links.remove();
  });

  document.querySelectorAll('#brand-header-H2 .barbwoo-team-lineup__intro-line, #brand-header-H2 .barbwoo-team-lineup__title').forEach(function (element) {
    if (element.matches('.barbwoo-team-lineup__title') && /^WoSell$/i.test(element.textContent.trim())) {
      var letter = document.createElement('span');
      letter.className = 'barbwoo-team-lineup__title-e';
      letter.textContent = 'e';
      element.replaceChildren('WoS', letter, 'll');
    }
    element.setAttribute('data-white-shadow-text', element.textContent.trim());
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
