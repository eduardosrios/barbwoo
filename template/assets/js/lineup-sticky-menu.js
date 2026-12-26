(function () {
  'use strict';

  var menu = document.querySelector('#team-lineup-233d .barbwoo-lineup-menu');
  if (!menu) return;

  var spacer = document.createElement('div');
  spacer.hidden = true;
  spacer.setAttribute('aria-hidden', 'true');
  menu.before(spacer);

  var previousScroll = window.scrollY;
  var fixed = false;
  var pending = false;
  var marginBottom = parseFloat(getComputedStyle(menu).marginBottom) || 0;

  function measure() {
    spacer.style.height = (menu.getBoundingClientRect().height + marginBottom) + 'px';
  }

  function closePanels() {
    menu.querySelectorAll('details[open]').forEach(function (panel) { panel.open = false; });
    var results = menu.querySelector('[aria-label="Search results"]');
    if (results) results.hidden = true;
  }

  function update() {
    pending = false;
    var currentScroll = window.scrollY;
    var anchor = fixed ? spacer : menu;
    var bottom = anchor.getBoundingClientRect().bottom + currentScroll + (fixed ? 0 : marginBottom);
    var shouldFix = currentScroll > bottom;

    if (shouldFix !== fixed) {
      if (shouldFix) measure();
      spacer.hidden = !shouldFix;
      menu.classList.toggle('is-scroll-fixed', shouldFix);
      fixed = shouldFix;
    }

    var visible = fixed && (currentScroll < previousScroll ||
      (currentScroll === previousScroll && menu.classList.contains('is-scroll-visible')));
    menu.classList.toggle('is-scroll-visible', visible);
    if (fixed && !visible) closePanels();
    previousScroll = currentScroll;
  }

  window.addEventListener('scroll', function () {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }, { passive: true });

  window.addEventListener('resize', function () {
    if (fixed) measure();
    update();
  });

  update();
})();
