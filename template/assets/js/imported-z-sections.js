/* Interactive section variants. */
(function () {
  const section = document.getElementById('import-202bz');
  if (!section) return;

  const rowStates = [...section.querySelectorAll('.bz-202bz-featured-green-202b__products')].map((row) => {
    const firstPanel = row.querySelector('.bz-202bz-featured-green-202b__panel');
    const triggers = [...row.querySelectorAll('.bz-202bz-featured-green-202b__trigger')];
    if (!firstPanel || triggers.length !== 3) return null;

    const panels = [firstPanel];
    triggers.slice(1).forEach((trigger, index) => {
      const panel = firstPanel.cloneNode(true);
      panel.id = `${firstPanel.id}-${index + 2}`;
      panel.classList.remove('is-active');
      panel.setAttribute('aria-labelledby', trigger.id);
      panel.setAttribute('aria-hidden', 'true');
      panel.inert = true;
      trigger.setAttribute('aria-controls', panel.id);
      trigger.closest('article').after(panel);
      panels.push(panel);
    });

    const setPanelWidth = () => {
      row.style.setProperty('--featured-green-202b-panel-width', `${row.getBoundingClientRect().width / 4}px`);
    };
    setPanelWidth();
    new ResizeObserver(setPanelWidth).observe(row);

    return { row, triggers, panels };
  }).filter(Boolean);

  function activate(rowIndex, cardIndex) {
    rowStates.forEach(({ row, triggers, panels }, index) => {
      const activeRow = index === rowIndex;
      row.classList.toggle('is-row-active', activeRow);
      triggers.forEach((trigger, position) => {
        const active = activeRow && position === cardIndex;
        const panel = panels[position];
        trigger.setAttribute('aria-expanded', String(active));
        panel.classList.toggle('is-active', active);
        panel.setAttribute('aria-hidden', String(!active));
        panel.inert = !active;
      });
    });
  }

  rowStates.forEach(({ triggers }, rowIndex) => {
    triggers.forEach((trigger, cardIndex) => {
      trigger.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'touch') activate(rowIndex, cardIndex);
      });
      trigger.addEventListener('pointerdown', (event) => {
        if (event.pointerType === 'touch') activate(rowIndex, cardIndex);
      });
      trigger.addEventListener('focus', () => activate(rowIndex, cardIndex));
    });
  });

  activate(0, 0);
})();

(() => {
  const section = document.querySelector('#import-145z');
  const figure = section?.querySelector('.bz-145z-signature-treatments-layout figure');
  const firstPhoto = figure?.querySelector('img');
  const topCards = [...section?.querySelectorAll('.bz-145z-signature-treatment-categories > a:not(.bz-145z-signature-treatments-shop)') || []];
  const priceRows = [...section?.querySelectorAll('.bz-145z-signature-treatment-prices li') || []];
  const targets = [...topCards, ...priceRows];
  if (!figure || !firstPhoto || targets.length !== 8) return;

  const photos = [
    { src: firstPhoto.getAttribute('src'), description: 'Precision haircut and fade' },
    { src: 'assets/images/barber-portrait-02.jpg', description: 'Barber at work' },
    { src: 'assets/images/barber-portrait-04.jpg', description: 'Classic hot towel shave' },
    { src: 'assets/images/barber-tools-01.jpg', description: 'Professional barber tools' },
    { src: 'assets/images/barber-shop-interior-01.jpg', description: 'Inside the Barbwoo studio' },
    { src: 'assets/images/grooming-product-01.webp', description: 'Hair styling essentials' },
    { src: 'assets/images/grooming-product-02.webp', description: 'Grooming and scalp care' },
    { src: 'assets/images/grooming-product-03.webp', description: 'Traditional shaving essentials' }
  ];

  figure.classList.add('bz-145z-signature-treatments-deck');
  figure.setAttribute('role', 'img');
  figure.setAttribute('aria-live', 'polite');
  const viewport = document.createElement('div');
  viewport.className = 'bz-145z-signature-treatments-deck__viewport';
  figure.append(viewport);
  const cards = photos.map((photo, index) => {
    const image = index === 0 ? firstPhoto : document.createElement('img');
    if (index !== 0) {
      image.src = photo.src;
      image.loading = 'eager';
      image.decoding = 'async';
    }
    viewport.append(image);
    image.alt = '';
    image.setAttribute('aria-hidden', 'true');
    image.classList.add('bz-145z-signature-treatments-deck__photo');
    image.style.zIndex = String(index + 1);
    return image;
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let weights = photos.map((_, index) => index === 0 ? 1 : 0);
  let scales = photos.map((_, index) => index === 0 ? 1 : 1.035);
  let requested = 0;
  let frame = 0;
  let ready = false;

  function render() {
    let coverage = 0;
    cards.forEach((image, index) => {
      coverage += weights[index];
      // Preserve an opaque image beneath the dissolve, including interrupted hovers.
      image.style.opacity = String(coverage > 0 ? weights[index] / coverage : 0);
      image.style.transform = reducedMotion.matches ? 'none' : `scale(${scales[index]})`;
    });
  }

  function settle(index) {
    frame = 0;
    weights = photos.map((_, photoIndex) => photoIndex === index ? 1 : 0);
    scales = photos.map((_, photoIndex) => photoIndex === index ? 1 : 1.035);
    render();
    figure.dataset.activeImage = String(index);
    figure.setAttribute('aria-label', photos[index].description);
  }

  function moveTo(index) {
    cancelAnimationFrame(frame);
    // Start from the current blend so rapid hovering never queues old transitions.
    const startWeights = weights.slice();
    const startScales = scales.slice();
    const duration = reducedMotion.matches ? 300 : 900;
    let startedAt;
    function animate(now) {
      startedAt ??= now;
      const progress = Math.min(1, (now - startedAt) / duration);
      if (progress === 1) {
        settle(index);
        return;
      }
      const eased = progress * progress * (3 - 2 * progress);
      weights = startWeights.map((weight, photoIndex) => weight * (1 - eased) + (photoIndex === index ? eased : 0));
      scales = startScales.map((scale, photoIndex) => {
        const destination = photoIndex === index ? 1 : 1.015;
        return scale + (destination - scale) * eased;
      });
      render();
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  function activate(index) {
    if (index === requested) return;
    requested = index;
    if (ready) moveTo(index);
  }

  targets.forEach((target, index) => {
    target.addEventListener('pointerenter', () => activate(index));
    target.addEventListener('focus', () => activate(index));
    if (index < topCards.length) return;
    target.tabIndex = 0;
    target.setAttribute('role', 'button');
    target.setAttribute('aria-label', `Show photo for ${target.textContent.trim().replace(/\s+/g, ' ')}`);
    target.addEventListener('click', () => activate(index));
    target.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      activate(index);
    });
  });

  settle(0);
  Promise.allSettled(cards.map(image => image.decode())).then(() => {
    ready = true;
    if (requested !== 0) moveTo(requested);
  });
})();

(() => {
  function bindHeroFeatureCardToggles() {
    document.querySelectorAll(".bz-H1z-hero-feature-more").forEach(function (button) {
      const grid = button.closest(".bz-H1z-hero-feature-cards");
      const cards = [...grid.querySelectorAll(".bz-H1z-hero-feature-card--extra")];
      const allCards = [...grid.querySelectorAll(".bz-H1z-hero-feature-card")];
      let cardWidth = 0;

      function layoutExpandedCards() {
        const availableWidth = grid.parentElement.getBoundingClientRect().width;
        const columns = Math.min(5, Math.max(1, Math.floor((availableWidth + 0.5) / cardWidth)));

        grid.style.setProperty("--hero-feature-columns", String(columns));
        allCards.forEach(function (card, index) {
          card.classList.toggle("is-row-start", index % columns === 0);
          card.classList.toggle("is-first-row", index < columns);
        });
        grid.dispatchEvent(new CustomEvent("hero-feature-layout"));
      }

      button.addEventListener("click", function () {
        cardWidth = parseFloat(getComputedStyle(grid).getPropertyValue("--hero-feature-card-width")) || 260;
        button.setAttribute("aria-expanded", "true");
        cards.forEach(function (card) {
          card.hidden = false;
        });
        grid.classList.add("is-expanded");
        button.hidden = true;
        layoutExpandedCards();

        if ("ResizeObserver" in window) {
          const observer = new ResizeObserver(layoutExpandedCards);
          observer.observe(grid.parentElement);
        } else {
          window.addEventListener("resize", layoutExpandedCards);
        }
      }, { once: true });
    });
  }

  function bindHeroFeatureCardHighlights() {
    document.querySelectorAll(".bz-H1z-hero-feature-cards").forEach(function (grid) {
      const targets = [...grid.querySelectorAll(".bz-H1z-hero-feature-card, .bz-H1z-hero-feature-more")];
      const firstCard = grid.querySelector(".bz-H1z-hero-feature-card");
      let activeTarget = firstCard;
      let staticFrame = 0;

      function isVisible(target) {
        return target && !target.hidden && target.offsetParent !== null;
      }

      function setHighlight(target, animate) {
        const nextTarget = isVisible(target) ? target : firstCard;

        if (!nextTarget) {
          return;
        }

        grid.classList.toggle("is-highlight-static", !animate);
        grid.style.setProperty("--hero-feature-highlight-x", nextTarget.offsetLeft + "px");
        grid.style.setProperty("--hero-feature-highlight-y", nextTarget.offsetTop + "px");
        grid.style.setProperty("--hero-feature-highlight-width", nextTarget.offsetWidth + "px");
        grid.style.setProperty("--hero-feature-highlight-height", nextTarget.offsetHeight + "px");
        grid.classList.add("has-feature-highlight");

        targets.forEach(function (item) {
          item.classList.toggle("is-feature-highlight-active", item === nextTarget);
        });

        activeTarget = nextTarget;

        if (!animate) {
          cancelAnimationFrame(staticFrame);
          staticFrame = requestAnimationFrame(function () {
            staticFrame = requestAnimationFrame(function () {
              grid.classList.remove("is-highlight-static");
            });
          });
        }
      }

      targets.forEach(function (target) {
        target.addEventListener("pointerenter", function () {
          if (target !== activeTarget && isVisible(target)) {
            setHighlight(target, true);
          }
        });
        target.addEventListener("focus", function () {
          if (isVisible(target)) {
            setHighlight(target, true);
          }
        });
        target.addEventListener("pointerleave", function (event) {
          const nextTarget = event.relatedTarget instanceof Element
            ? event.relatedTarget.closest(".bz-H1z-hero-feature-card, .bz-H1z-hero-feature-more")
            : null;

          if (!nextTarget || !grid.contains(nextTarget)) {
            setHighlight(firstCard, true);
          }
        });
      });

      grid.addEventListener("pointerleave", function () {
        setHighlight(firstCard, true);
      });

      grid.addEventListener("focusout", function (event) {
        if (!grid.contains(event.relatedTarget)) {
          setHighlight(firstCard, true);
        }
      });

      grid.addEventListener("hero-feature-layout", function () {
        setHighlight(activeTarget, false);
      });

      setHighlight(firstCard, false);

      if ("ResizeObserver" in window) {
        new ResizeObserver(function () {
          setHighlight(activeTarget, false);
        }).observe(grid);
      } else {
        window.addEventListener("resize", function () {
          setHighlight(activeTarget, false);
        }, { passive: true });
      }
    });
  }

  function fitHeroTitles() {
    const titles = [...document.querySelectorAll(".bz-H1z-hero-title")];
    const copy = titles[0]?.closest(".bz-H1z-hero__copy");

    if (!titles.length || !copy) {
      return;
    }

    let lastWidth = -1;
    const fit = function (force) {
      const availableWidth = Math.max(copy.clientWidth - 1, 1);

      if (!force && Math.abs(availableWidth - lastWidth) < 0.5) {
        return;
      }

      lastWidth = availableWidth;
      titles.forEach(function (title) {
        title.style.removeProperty("--hero-title-fit");

        const baseSize = parseFloat(window.getComputedStyle(title).fontSize);
        const range = document.createRange();
        range.selectNodeContents(title);
        const textWidth = range.getBoundingClientRect().width;
        range.detach?.();

        if (!baseSize || !textWidth) {
          return;
        }

        const fittedSize = baseSize * availableWidth / textWidth * 1.00470051;
        const fittedSizeValue = fittedSize.toFixed(2) + "px";
        const titleStyle = window.getComputedStyle(title);
        const hero = title.closest(".bz-H1z-hero");

        title.style.setProperty("--hero-title-fit", fittedSizeValue);
        if (hero && title === hero.querySelector(".bz-H1z-hero-title")) {
          hero.style.setProperty("--hero-slogan-font-size", fittedSizeValue);
          hero.style.setProperty("--hero-slogan-font-weight", titleStyle.fontWeight);
        }
      });
    };

    fit(true);

    if ("ResizeObserver" in window) {
      new ResizeObserver(function () {
        fit(false);
      }).observe(copy);
    } else {
      window.addEventListener("resize", function () {
        fit(true);
      }, { passive: true });
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(function () {
        fit(true);
      });
    }
  }


bindHeroFeatureCardToggles();bindHeroFeatureCardHighlights();fitHeroTitles();
})();
(() => {
  'use strict';
  const mosaic = document.getElementById('import-78z');
  const hero = document.getElementById('import-H1z');
  const modal = document.getElementById('import-z-media-modal');
  if (!mosaic || !hero || !modal) return;
  const dialog = modal.querySelector('[role="dialog"]');
  const image = modal.querySelector('#import-z-media-modal-mediaModalImage');
  const title = modal.querySelector('#import-z-media-modal-mediaModalTitle');
  const copy = modal.querySelector('#import-z-media-modal-mediaModalCopy');
  const kicker = modal.querySelector('#import-z-media-modal-mediaModalKicker');
  const count = modal.querySelector('#import-z-media-modal-mediaModalCount');
  const pictures = [...mosaic.querySelectorAll('.bz-78z-nf-service-mosaic__image img')];
  let index = 0;
  let opener = null;

  function render() {
    const picture = pictures[index];
    image.src = picture.src;
    image.alt = picture.alt;
    title.textContent = picture.alt;
    copy.textContent = 'Discover the craft, care, and atmosphere of Barbwoo.';
    kicker.textContent = 'Barbwoo';
    count.textContent = `${index + 1} / ${pictures.length}`;
  }
  function open(position, trigger) {
    index = position;
    opener = trigger;
    render();
    modal.hidden = false;
    document.body.classList.add('z-media-open');
    modal.querySelector('.bz-modal-media-modal__close').focus({ preventScroll: true });
  }
  function close() {
    modal.hidden = true;
    document.body.classList.remove('z-media-open');
    opener?.focus({ preventScroll: true });
  }
  function move(direction) {
    index = (index + direction + pictures.length) % pictures.length;
    render();
  }
  pictures.forEach((picture, position) => {
    picture.tabIndex = 0;
    picture.setAttribute('role', 'button');
    picture.setAttribute('aria-label', `Open ${picture.alt} in studio gallery`);
    picture.addEventListener('click', () => open(position, picture));
    picture.addEventListener('keydown', event => {
      if (!['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      open(position, picture);
    });
  });
  const studioButton = hero.querySelector('.bz-H1z-hero-video-cta');
  const oldIcon = studioButton.querySelector('svg');
  if (oldIcon) {
    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-images';
    icon.setAttribute('aria-hidden', 'true');
    oldIcon.replaceWith(icon);
  }
  studioButton.addEventListener('click', () => open(0, studioButton));
  modal.querySelectorAll('[data-modal-close]').forEach(button => button.addEventListener('click', close));
  modal.querySelectorAll('[data-modal-direction]').forEach(button => button.addEventListener('click', () => move(button.dataset.modalDirection === 'next' ? 1 : -1)));
  document.addEventListener('keydown', event => {
    if (modal.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
    else if (event.key === 'Tab') {
      const buttons = [...dialog.querySelectorAll('button:not([disabled])')];
      const first = buttons[0];
      const last = buttons.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  document.querySelectorAll('.barbwoo-import-z a[href="#"]').forEach(link => link.addEventListener('click', event => event.preventDefault()));
})();
