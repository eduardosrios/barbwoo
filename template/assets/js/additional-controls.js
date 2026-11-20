(function () {
  'use strict';

  function visible(node) {
    var style = window.getComputedStyle(node);
    var box = node.getBoundingClientRect();
    return style.display !== 'none' && style.visibility !== 'hidden' && box.width > 0 && box.height > 0;
  }

  function overlaps(a, b) {
    return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  }

  function place(controls, compactAttempt) {
    var parent = controls.parentElement;
    if (!parent || !visible(parent)) return;
    if (controls.dataset.controlPlacement === 'flow') return;

    controls.style.top = '0px';
    controls.style.right = 'auto';
    controls.style.bottom = 'auto';
    controls.style.left = '0px';
    controls.style.transform = 'none';

    var parentRect = parent.getBoundingClientRect();
    var parentBox = { left: parentRect.left + parent.clientLeft, top: parentRect.top + parent.clientTop,
      width: parent.clientWidth, height: parent.clientHeight };
    var controlBox = controls.getBoundingClientRect();
    var width = controlBox.width;
    var height = controlBox.height;
    var inset = 16;
    if (parent.classList.contains('studio-import') && window.innerWidth <= 700 &&
        (parent.dataset.sourceLayout === '225' || parent.dataset.sourceLayout === '127')) inset = 4;
    // Its tablet-height strip has only a shallow clear band above the title.
    if (parent.classList.contains('newsletter-strip-120') &&
        controls.classList.contains('reference-controls--compact') && parentBox.height < 120) inset = 4;
    var viewportInset = window.innerWidth <= 700 ? 8 : inset;
    var viewportMaxX = Math.max(viewportInset, document.documentElement.clientWidth - width - viewportInset);
    var maxX = Math.max(inset, parentBox.width - width - inset);
    var maxY = Math.max(inset, parentBox.height - height - inset);
    var protectedSelector = parent.classList.contains('section-repair') || parent.classList.contains('barber-import') || parent.matches('.studio-import,.groom-import,.craft-import') || controls.classList.contains('reference-controls--grouped')
      ? 'a, button, input, select, textarea, summary, h1, h2, h3, p, label, .faq-panel-137__answer, .design-process-178__top, .garden-stats-147__metric, .brand-rail-119__logo'
      : 'a, button, input, select, textarea, summary';
    if (parent.id === 'smart-solutions-163') protectedSelector += ', .smart-solutions-163__card > div';
    if (parent.id === 'smart-solutions-163b') protectedSelector += ', .smart-solutions-163b__card > div, .smart-solutions-163b__metrics .template-column__inner';
    if (parent.id === 'eco-transition-2b') protectedSelector += ', .eco-stat';
    if (parent.id === 'innovation-panel-81') protectedSelector += ', .innovation-panel-81__stats article';
    if (parent.matches('.barber-import,.studio-import,.groom-import,.craft-import')) protectedSelector += ', figcaption, .video-circle-straight-label';
    if (parent.matches('.studio-import,.groom-import,.craft-import')) protectedSelector += ', h4, h5, h6, cite, blockquote, li, small, strong, span, .parent-testimonials__stars, i.fa-solid, i.card-image-mask';
    var actions = Array.prototype.slice.call(parent.querySelectorAll(protectedSelector))
      .filter(function (node) { return !node.closest('.reference-controls') && visible(node); })
      .map(function (node) { return { box: node.getBoundingClientRect(), weight: node.matches('a, button, input, select, textarea, summary') ? 1000 : 1 }; });
    if (parent.matches('.studio-import,.groom-import,.craft-import')) {
      var textWalker = document.createTreeWalker(parent, NodeFilter.SHOW_TEXT);
      var textNode;
      while ((textNode = textWalker.nextNode())) {
        if (!textNode.textContent.trim() || textNode.parentElement.closest('.reference-controls,script,style') || !visible(textNode.parentElement)) continue;
        var textRange = document.createRange();
        textRange.selectNodeContents(textNode);
        Array.prototype.forEach.call(textRange.getClientRects(), function (box) {
          if (box.width && box.height) actions.push({ box: box, weight: 1 });
        });
      }
    }
    var candidates = [];

    function add(x, y) {
      var candidate = {
        left: Math.max(viewportInset, Math.min(viewportMaxX, parentBox.left + Math.max(inset, Math.min(maxX, x)))),
        top: parentBox.top + Math.max(inset, Math.min(maxY, y))
      };
      candidate.right = candidate.left + width;
      candidate.bottom = candidate.top + height;
      candidates.push(candidate);
    }

    // Preserve the original right-centred placement whenever it is safe.
    add(maxX, (parentBox.height - height) / 2);
    add(maxX, inset);
    add(maxX, maxY);
    add(inset, (parentBox.height - height) / 2);
    add(inset, inset);
    add(inset, maxY);

    // Native gutters leave a precise mobile slot beside this section's CTA.
    // Its answer is a div, so protect that text as well as paragraphs/buttons.
    if (parent.id === 'faq-panel-137') {
      var intro = parent.querySelector('.faq-panel-137__intro p');
      if (intro) add(maxX, intro.getBoundingClientRect().bottom - parentBox.top + 8);
    }

    for (var y = inset; y <= maxY; y += 32) {
      for (var x = inset; x <= maxX; x += 32) {
        add(x, y);
      }
    }

    var best = candidates[0];
    var lowest = Infinity;
    candidates.some(function (candidate) {
      var collisions = actions.reduce(function (count, action) {
        return count + (overlaps(candidate, action.box) ? action.weight : 0);
      }, 0);
      if (collisions < lowest) {
        lowest = collisions;
        best = candidate;
      }
      return collisions === 0;
    });

    if (lowest > 0 && (controls.classList.contains('reference-controls--grouped') || parent.matches('.barber-import,.studio-import,.groom-import,.craft-import')) &&
        !controls.classList.contains('reference-controls--compact') && !compactAttempt) {
      controls.classList.add('reference-controls--compact');
      controls.style.setProperty('--comparison-control-size', '60px');
      controls.style.setProperty('grid-template-columns', 'repeat(5,60px)', 'important');
      controls.style.setProperty('grid-template-rows', '60px', 'important');
      Array.prototype.forEach.call(controls.children, function (button) {
        ['width', 'height', 'min-width', 'min-height'].forEach(function (property) { button.style.setProperty(property, '60px', 'important'); });
      });
      return place(controls, true);
    }

    if (lowest >= 1000 && controls.classList.contains('reference-controls--compact') && compactAttempt !== 2) {
      // A two-row arrangement keeps the minimum button size in narrower gaps.
      controls.classList.remove('reference-controls--compact');
      controls.style.setProperty('grid-template-columns', 'repeat(3,60px)', 'important');
      controls.style.setProperty('grid-template-rows', 'repeat(2,60px)', 'important');
      return place(controls, 2);
    }

    if (lowest > 0) {
      // Larger buttons need their own row when no clear overlay position fits.
      controls.style.setProperty('position', 'relative', 'important');
      ['top', 'right', 'bottom', 'left'].forEach(function (property) { controls.style.setProperty(property, 'auto', 'important'); });
      controls.style.setProperty('margin', '24px 16px 16px auto', 'important');
      controls.style.setProperty('grid-column', '1 / -1', 'important');
      controls.dataset.controlPlacement = 'flow';
      return;
    }

    controls.style.top = Math.round(best.top - parentBox.top) + 'px';
    controls.style.left = Math.round(best.left - parentBox.left) + 'px';
    controls.dataset.controlPlacement = lowest === 0 ? 'clear' : 'least-overlap';
  }

  function placeAll() {
    Array.prototype.forEach.call(document.querySelectorAll('.reference-controls'), function (controls) { place(controls, false); });
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        scheduled = false;
        placeAll();
      });
    });
  }

  if (document.readyState === 'complete') {
    schedule();
  } else {
    window.addEventListener('load', schedule, { once: true });
  }
  window.addEventListener('resize', schedule);
  // Fonts, responsive columns and expanded content can resize a section after load.
  // Keep its controls inside that section instead of overlapping the next one.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  if ('ResizeObserver' in window) {
    var observer = new ResizeObserver(schedule);
    document.querySelectorAll('.reference-controls').forEach(function (controls) {
      observer.observe(controls.parentElement);
      observer.observe(controls);
    });
  }
}());
