/* Barbwoo grooming collections and studio interactions. */
(() => {
  document.querySelectorAll('.groom-import button[data-href]').forEach(button => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.href.slice(1));
      if (!target) return;
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', button.dataset.href);
    });
  });
})();
(() => {
  const section = document.querySelector('#groom-section-202b');
  if (!section) return;
  const rows = [...section.querySelectorAll('.featured-green-202b__products')];
  rows.forEach(row => {
    const triggers = [...row.querySelectorAll('.featured-green-202b__trigger')];
    const panels = [...row.querySelectorAll('.featured-green-202b__panel')];
    const activate = index => {
      triggers.forEach((trigger, i) => trigger.setAttribute('aria-expanded', String(i === index)));
      panels.forEach((panel, i) => {
        panel.classList.toggle('is-active', i === index);
        panel.setAttribute('aria-hidden', String(i !== index));
        panel.inert = i !== index;
      });
    };
    triggers.forEach((trigger, i) => {
      trigger.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') activate(i); });
      trigger.addEventListener('pointerdown', event => { if (event.pointerType === 'touch') activate(i); });
      trigger.addEventListener('focus', () => activate(i));
      trigger.addEventListener('click', () => activate(i));
    });
    const size = () => row.style.setProperty('--featured-green-202b-panel-width', `${row.getBoundingClientRect().width / 4}px`);
    new ResizeObserver(size).observe(row);
    size(); activate(0);
  });
})();

(() => {
  const section = document.querySelector('#groom-section-150');
  if (!section) return;
  const categories = [...section.querySelectorAll('.bestsellers-category')];
  const cards = [...section.querySelectorAll('.bestsellers-track article')];
  categories.forEach((category, index) => {
    category.tabIndex = 0;
    category.setAttribute('role', 'button');
    category.setAttribute('aria-pressed', String(index === 0));
    const select = () => {
      categories.forEach((item, i) => {
        item.classList.toggle('is-active', i === index);
        item.setAttribute('aria-pressed', String(i === index));
      });
      cards.forEach((card, i) => { card.hidden = index > 0 && index < 5 && i !== index - 1; });
      section.querySelector('.simplebar-content-wrapper').scrollLeft = 0;
      window.dispatchEvent(new Event('resize'));
    };
    category.addEventListener('click', select);
    category.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(); } });
  });
})();

(() => {
  const section = document.querySelector('#groom-section-137');
  if (!section) return;
  const tabs = [...section.querySelectorAll('nav[aria-label="Service categories"] button')];
  const rows = [...section.querySelectorAll('.perfection-pricing-list li')];
  const original = rows.map(row => [row.querySelector('span').textContent, row.querySelector('b').textContent]);
  const menus = [original,
    ['Beard Trim|25','Beard Sculpting|30','Contour Detailing|15','Moustache Trim|10','Traditional Wet Shave|35','Hot Towel Shave|30','Beard Conditioning|15','Beard & Moustache|30','Razor Line Finish|15','Long Beard Shaping|40','Express Beard Tidy|20','Beard Wash & Care|20','Signature Shave|45','Head Shave|30','Full Beard Ritual|50'].map(row => row.split('|')),
    ['Classic Cut & Beard|60','Skin Fade & Beard|70','Restyle & Beard|80','Buzz Cut & Beard|45','Scissor Cut & Shave|75','Fade & Wet Shave|80','Cut & Beard Sculpt|75','Hair & Beard Ritual|90','Express Cut & Tidy|50','Cut & Moustache|45','Long Hair & Beard|85','Clipper Cut & Shave|65','Signature Grooming|95','Full Refresh|100','Premium Hair & Beard|110'].map(row => row.split('|')),
    ['Style Consultation|15','Wash & Finish|20','Scalp Care Ritual|30','Premium Styling|25','Hair Conditioning|20','Hot Towel Finish|15','Restyle Consultation|20','The Classic Ritual|75','The Signature Ritual|95','The Complete Ritual|120','Scalp Massage|25','Hair & Scalp Care|45','Occasion Styling|40','Personal Grooming|85','Premium Studio Ritual|130'].map(row => row.split('|'))];
  tabs.forEach((tab, index) => {
    tab.setAttribute('aria-pressed', String(index === 0));
    tab.addEventListener('click', () => {
      tabs.forEach((item, i) => { item.classList.toggle('is-active', i === index); item.setAttribute('aria-pressed', String(i === index)); });
      rows.forEach((row, i) => { row.querySelector('span').textContent = menus[index][i][0]; row.querySelector('b').textContent = menus[index][i][1].replace(/\$$/, '') + '$'; });
    });
  });
})();

(() => {
  document.querySelectorAll('.groom-import form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const button = form.querySelector('[type="submit"]') || document.querySelector(`[form="${form.id}"]`);
      if (!button) return;
      button.textContent = 'Email ready';
      button.setAttribute('aria-label', 'Demo form complete. Connect an email service to receive submissions.');
    });
  });
})();
(() => {
  const section = document.querySelector('#groom-section-195');
  if (!section) return;

  const left = section.querySelector('.editorial-testimonial-195__side--left > .bootstrap-column-content');
  const right = section.querySelector('.editorial-testimonial-195__side--right > .bootstrap-column-content');
  const peopleContainer = section.querySelector('.editorial-testimonial-195__people');
  const center = section.querySelector('.editorial-testimonial-195__center > .bootstrap-column-content');
  const rating = left?.querySelector('.editorial-testimonial-195__rating');
  const mobileRating = center?.querySelector('.editorial-testimonial-195__rating--mobile');
  const quote = center?.querySelector('blockquote');
  const counter = section.querySelector('.editorial-testimonial-195__counter');
  const controls = section.querySelector('.editorial-testimonial-195__controls');
  const previousButton = controls?.querySelector('[aria-label="Previous testimonial"]');
  const nextButton = controls?.querySelector('[aria-label="Next testimonial"]');
  const identities = [left?.querySelector('.editorial-testimonial-195__identity'), ...peopleContainer?.querySelectorAll('.editorial-testimonial-195__identity') || []];
  if (!left || !right || !center || !rating || !mobileRating || !quote || !counter || !controls || identities.length !== 5 || identities.some(node => !node)) return;

  const testimonials = [
    {
      name: 'Adam J.',
      rating: '4.9',
      quote: "My haircut feels sharper, cleaner, and easier to style thanks to Barbwoo’s careful attention and personal grooming advice."
    },
    {
      name: 'Alex P.',
      rating: '4.5',
      quote: "The team listened to my ideas and shaped a clean, balanced cut that fits my everyday routine."
    },
    {
      name: 'Miles K.',
      rating: '4.7',
      quote: "A relaxed studio, precise beard work, and helpful advice. Every detail of my visit felt considered."
    },
    {
      name: 'Sam L.',
      rating: '4.8',
      quote: "My fade is clean, the finish is sharp, and the styling tips make mornings much easier."
    },
    {
      name: 'Noah T.',
      rating: '5.0',
      quote: "From the consultation to the hot towel finish, Barbwoo makes every appointment feel personal."
    }
  ].map((person, index) => ({ ...person, node: identities[index] }));

  testimonials.forEach(person => {
    if (person.node.querySelector('.editorial-testimonial-195__person-rating')) return;
    const badge = document.createElement('span');
    badge.className = 'editorial-testimonial-195__person-rating';
    badge.setAttribute('role', 'img');
    badge.setAttribute('aria-label', `Rated ${person.rating} out of 5`);
    badge.textContent = person.rating;
    person.node.append(badge);
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrowScreen = window.matchMedia('(max-width: 850px)');
  let current = 0;
  let busy = false;
  let navigationUnlocked = false;

  function placeControls() {
    if (narrowScreen.matches) center.insertBefore(controls, mobileRating);
    else right.insertBefore(controls, peopleContainer);
  }

  function updateRating(node, value) {
    node.querySelector('span').textContent = value;
    node.setAttribute('aria-label', `Rated ${value} out of 5`);
  }

  function updateContent(person) {
    updateRating(rating, person.rating);
    updateRating(mobileRating, person.rating);
    updateQuote(person);
  }

  function updateQuote(person) {
    const quoteMark = quote.querySelector('.editorial-testimonial-195__quote-mark');
    quote.replaceChildren(quoteMark, document.createTextNode(` ${person.quote}`));
  }

  function updateCounter(index) {
    counter.textContent = `${index + 1} of ${testimonials.length}`;
  }

  function updatePeople(index) {
    const active = testimonials[index];
    const following = [testimonials[(index + 1) % testimonials.length], testimonials[(index + 2) % testimonials.length]];
    const queued = testimonials.filter(person => person !== active && !following.includes(person));
    left.insertBefore(active.node, rating);
    peopleContainer.replaceChildren(...following.map(person => person.node), ...queued.map(person => person.node));
    active.node.classList.remove('is-queued');
    active.node.removeAttribute('aria-hidden');
    active.node.removeAttribute('role');
    active.node.removeAttribute('tabindex');
    active.node.removeAttribute('aria-label');
    following.forEach(person => {
      person.node.classList.remove('is-queued');
      person.node.removeAttribute('aria-hidden');
      person.node.setAttribute('role', 'button');
      person.node.setAttribute('tabindex', '0');
      person.node.setAttribute('aria-label', `Show testimonial from ${person.name}`);
    });
    queued.forEach(person => {
      person.node.classList.add('is-queued');
      person.node.setAttribute('aria-hidden', 'true');
      person.node.removeAttribute('role');
      person.node.removeAttribute('tabindex');
      person.node.removeAttribute('aria-label');
    });
    if (previousButton) previousButton.disabled = !navigationUnlocked;
  }

  function matchFlightTypography(flight, source) {
    const sourceStyle = getComputedStyle(source.querySelector('strong'));
    const flightText = flight.querySelector('strong');
    ['color', 'font-family', 'font-size', 'font-weight', 'font-style', 'line-height', 'letter-spacing'].forEach(property => {
      flightText.style.setProperty(property, sourceStyle.getPropertyValue(property), 'important');
    });
  }

  function moveCircles(previousRects, previousQueued, outgoing, incoming, direction, travelDuration) {
    const flights = [];
    if (narrowScreen.matches) return { animations: [], flights };
    const animations = testimonials.map(person => {
      if (direction === 'next' && person === outgoing) return null;
      const node = person.node;
      const from = previousRects.get(node);
      const to = node.getBoundingClientRect();
      const dx = from.left - to.left;
      const dy = from.top - to.top;
      if (node.classList.contains('is-queued')) return null;
      if (previousQueued.get(node) && person !== incoming) {
        return node.animate([
          { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(.9)` },
          { opacity: 1, transform: 'translate(0, 0) scale(1)' }
        ], { duration: 180, delay: 350, easing: 'ease-out', fill: 'both' });
      }
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return null;
      if (person === incoming) {
        const flight = node.cloneNode(true);
        flight.classList.remove('is-queued');
        flight.removeAttribute('aria-hidden');
        flight.querySelector('.editorial-testimonial-195__person-rating')?.remove();
        flight.classList.add('is-flying-active','groom-import');
        Object.assign(flight.style, {
          position: 'fixed', left: `${from.left}px`, top: `${from.top}px`,
          width: `${from.width}px`, height: `${from.height}px`, margin: '0',
          zIndex: '10000', pointerEvents: 'none', border: '0', background: '#171c1a'
        });
        matchFlightTypography(flight, left.querySelector('.editorial-testimonial-195__identity'));
        document.body.append(flight);
        node.style.visibility = 'hidden';
        flights.push(flight);
        return flight.animate([
          { transform: 'translate(0, 0)' },
          { transform: `translate(${-dx}px, ${-dy}px)` }
        ], { duration: travelDuration, easing: 'cubic-bezier(.45, 0, .55, 1)', fill: 'forwards' });
      }
      return node.animate([
        { transform: `translate(${dx}px, ${dy}px)` },
        { transform: 'translate(0, 0)' }
      ], { duration: travelDuration, easing: 'cubic-bezier(.45, 0, .55, 1)', fill: 'both' });
    }).filter(Boolean);
    return { animations, flights };
  }

  async function replaceContent(node, update, delay, exitDuration, entryDuration) {
    const exit = node.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay, duration: exitDuration, easing: 'ease-in', fill: 'both'
    });
    await exit.finished;
    node.style.opacity = '0';
    exit.cancel();
    update();
    const entry = node.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: entryDuration, easing: 'ease-out', fill: 'both'
    });
    await entry.finished;
    entry.cancel();
    node.style.opacity = '';
  }

  function holdOutgoing(node, rect) {
    const hold = node.cloneNode(true);
    hold.classList.add('is-flying-active','groom-import');
    hold.querySelector('.editorial-testimonial-195__person-rating')?.remove();
    Object.assign(hold.style, {
      position: 'fixed', left: `${rect.left}px`, top: `${rect.top}px`,
      width: `${rect.width}px`, height: `${rect.height}px`, margin: '0',
      zIndex: '10000', pointerEvents: 'none', border: '0', background: '#171c1a'
    });
    matchFlightTypography(hold, node);
    document.body.append(hold);
    return hold;
  }

  async function show(index, direction = 'next') {
    if (busy || index === current) return;
    busy = true;
    const content = [rating, mobileRating, quote];
    const outgoing = testimonials[current];
    const incoming = testimonials[index];
    const animate = !narrowScreen.matches;
    const showOutgoingOnRight = animate && direction === 'next';
    const travelDuration = reducedMotion.matches ? 580 : 680;

    let flights = [];
    try {
      const previousRects = new Map(testimonials.map(person => [person.node, person.node.getBoundingClientRect()]));
      const previousQueued = new Map(testimonials.map(person => [person.node, person.node.classList.contains('is-queued')]));
      if (showOutgoingOnRight) {
        flights.push(holdOutgoing(outgoing.node, previousRects.get(outgoing.node)));
        outgoing.node.style.opacity = '0';
      }
      updatePeople(index);
      current = index;
      if (!animate) {
        updateContent(incoming);
        updateCounter(index);
        return;
      }

      updateRating(mobileRating, incoming.rating);
      const moving = moveCircles(previousRects, previousQueued, outgoing, incoming, direction, travelDuration);
      flights.push(...moving.flights);
      const transitions = [
        replaceContent(quote, () => {
          updateQuote(incoming);
          updateCounter(index);
        }, 270, 110, 180),
        replaceContent(rating, () => updateRating(rating, incoming.rating), 390, 110, 190)
      ];
      if (showOutgoingOnRight) {
        const holdFade = flights[0].animate([{ opacity: 1 }, { opacity: 0 }], {
          delay: 400, duration: 140, easing: 'ease-in', fill: 'both'
        });
        transitions.push(holdFade.finished);
      }
      await Promise.all([...moving.animations.map(animation => animation.finished), ...transitions]);
      moving.animations.forEach(animation => animation.cancel());
      testimonials.forEach(person => { person.node.style.visibility = ''; });
    } finally {
      flights.forEach(flight => flight.remove());
      testimonials.forEach(person => {
        person.node.style.zIndex = '';
        person.node.style.opacity = '';
        person.node.style.visibility = '';
        person.node.classList.remove('is-flying-active');
        person.node.querySelector('strong').style.removeProperty('color');
        person.node.getAnimations().forEach(animation => animation.cancel());
      });
      content.forEach(node => {
        node.style.opacity = '';
        node.getAnimations().forEach(animation => animation.cancel());
      });
      busy = false;
    }
  }

  nextButton?.addEventListener('click', () => {
    if (busy) return;
    navigationUnlocked = true;
    if (previousButton) previousButton.disabled = false;
    show((current + 1) % testimonials.length, 'next');
  });
  previousButton?.addEventListener('click', () => {
    if (navigationUnlocked && !busy) show((current - 1 + testimonials.length) % testimonials.length, 'previous');
  });
  peopleContainer.addEventListener('click', event => {
    const node = event.target.closest('.editorial-testimonial-195__identity');
    const index = testimonials.findIndex(person => person.node === node);
    if (index >= 0) show(index, 'next');
  });
  peopleContainer.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const node = event.target.closest('.editorial-testimonial-195__identity');
    const index = testimonials.findIndex(person => person.node === node);
    if (index < 0) return;
    event.preventDefault();
    show(index, 'next');
  });

  quote.setAttribute('aria-live', 'polite');
  updatePeople(0);
  updateCounter(0);
  placeControls();
  narrowScreen.addEventListener('change', placeControls);
})();

(() => {
  const section = document.querySelector('#groom-section-150');
  const track = section?.querySelector('.bestsellers-track');
  const previous = section?.querySelector('[aria-label="Previous services"]');
  const next = section?.querySelector('[aria-label="Next services"]');
  if (!track || !previous || !next) return;

  function init() {
    const scroller = track.querySelector('.simplebar-content-wrapper') || track;
    const cards = [...track.querySelectorAll('article')];
    if (cards.length < 2) return;
    let scrollFrame = 0;
    let scrollTarget = scroller.scrollLeft;

    function limits() {
      return Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    }

    function update() {
      const max = limits();
      const position = Math.max(0, Math.min(scroller.scrollLeft, max));
      previous.disabled = position <= 1;
      next.disabled = position >= max - 1;
    }

    function move(direction) {
      const max = limits();
      const step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
      if (step <= 0 || max <= 0) return;
      const position = scrollFrame ? scrollTarget : scroller.scrollLeft;
      const target = direction > 0
        ? Math.min(max, Math.ceil((position + 1) / step) * step)
        : Math.max(0, Math.floor((position - 1) / step) * step);
      if (scrollFrame && Math.abs(target - scrollTarget) < 1) return;
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      scrollTarget = target;
      const from = scroller.scrollLeft;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(target - from) < 1) {
        scroller.scrollLeft = target;
        scrollFrame = 0;
        update();
        return;
      }
      const started = performance.now();
      function frame(now) {
        const progress = Math.min((now - started) / 450, 1);
        const eased = (1 - Math.cos(Math.PI * progress)) / 2;
        scroller.scrollLeft = from + (target - from) * eased;
        if (progress < 1) scrollFrame = requestAnimationFrame(frame);
        else {
          scrollFrame = 0;
          update();
        }
      }
      scrollFrame = requestAnimationFrame(frame);
    }

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    scroller.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

(() => {
  const section = document.querySelector('#groom-section-110');
  const grid = section?.querySelector('.transformation-grid');
  const tabs = [...section?.querySelectorAll('.transformation-tabs [role="tab"]') || []];
  const previous = section?.querySelector('[aria-label="Previous style"]');
  const next = section?.querySelector('[aria-label="Next style"]');
  const template = grid?.querySelector('.transformation-pair');
  if (!grid || tabs.length !== 4 || !previous || !next || !template) return;

  const photos = [
    'assets/images/barber-portrait-01.jpg',
    'assets/images/barber-portrait-02.jpg',
    'assets/images/barber-portrait-03.jpg',
    'assets/images/barber-portrait-04.jpg'
  ];
  const photoOrder = [
    [0, 1, 2, 3],
    [3, 0, 2, 1],
    [1, 2, 0, 3],
    [2, 1, 3, 0]
  ];
  const cardsByCategory = photoOrder.map((order, categoryIndex) => order.map((photoIndex, itemIndex) => {
    const card = template.cloneNode(true);
    const images = card.querySelectorAll('img');
    const name = tabs[categoryIndex].textContent.trim();
    images[0].src = photos[photoIndex];
    images[0].alt = `${name} example ${itemIndex + 1}, haircut detail`;
    images[1].src = photos[photoIndex];
    images[1].alt = `${name} example ${itemIndex + 1}, styled finish`;
    card.dataset.category = String(categoryIndex);
    card.dataset.variant = String(itemIndex % 2);
    return card;
  }));

  const track = document.createElement('div');
  track.className = 'transformation-track';
  grid.replaceChildren(track);
  grid.classList.add('is-ready');
  section.classList.add('is-carousel-ready');
  grid.id = 'groom-transformation-results';
  grid.setAttribute('role', 'tabpanel');
  let activeCategory = 0;
  let current = 0;
  let busy = false;
  let unlockTimer;
  let step = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const maxPosition = () => window.matchMedia('(max-width: 540px)').matches ? 3 : 2;

  function updateNavigation() {
    previous.disabled = current === 0;
    next.disabled = current === maxPosition();
  }

  function clone(card) {
    const copy = card.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    return copy;
  }

  function positionTrack(instant = false) {
    const card = track.querySelector('.transformation-pair');
    if (!card) return;
    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    step = cardWidth + gap;
    if (instant) track.style.transition = 'none';
    track.style.left = `${-3 * step}px`;
    track.style.transform = `translate3d(${-current * step}px, 0, 0)`;
    if (instant) {
      void track.offsetWidth;
      track.style.transition = '';
    }
  }

  function renderCategory(index) {
    const cards = cardsByCategory[index];
    track.replaceChildren(
      clone(cards[1]), clone(cards[2]), clone(cards[3]),
      ...cards,
      clone(cards[0]), clone(cards[1]), clone(cards[2])
    );
    activeCategory = index;
    current = 0;
    positionTrack(true);
    updateNavigation();
    grid.setAttribute('aria-labelledby', tabs[index].id);
  }

  function selectCategory(index, instant = false) {
    if (!instant && (busy || index === activeCategory)) return;
    tabs.forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    if (instant || reducedMotion.matches) {
      renderCategory(index);
      return;
    }
    busy = true;
    const distance = Math.min(step, 240);
    const outgoing = track.animate([
      { opacity: 1, translate: '0px' },
      { opacity: 0, translate: `-${distance}px` }
    ], { duration: 220, easing: 'ease-in', fill: 'forwards' });
    outgoing.finished.then(() => {
      renderCategory(index);
      const incoming = track.animate([
        { opacity: 0, translate: `${distance}px` },
        { opacity: 1, translate: '0px' }
      ], { duration: 320, easing: 'ease-out', fill: 'forwards' });
      incoming.finished.then(() => {
        outgoing.cancel();
        incoming.cancel();
        busy = false;
      });
    });
  }

  function navigate(direction) {
    if (busy) return;
    const target = current + direction;
    if (target < 0 || target > maxPosition()) return;
    busy = true;
    current = target;
    positionTrack();
    updateNavigation();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(unlockTimer);
      track.removeEventListener('transitionend', onEnd);
      busy = false;
    };
    const onEnd = event => {
      if (event.target === track && event.propertyName === 'transform') finish();
    };
    track.addEventListener('transitionend', onEnd);
    unlockTimer = setTimeout(finish, reducedMotion.matches ? 600 : 1150);
  }

  tabs.forEach((tab, index) => {
    tab.id = `groom-transformation-tab-${index}`;
    tab.setAttribute('aria-controls', grid.id);
    tab.addEventListener('click', () => selectCategory(index));
    tab.addEventListener('keydown', event => {
      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      const target = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : step ? (index + step + tabs.length) % tabs.length : -1;
      if (target < 0) return;
      event.preventDefault();
      selectCategory(target);
      tabs[target].focus();
    });
  });
  previous.addEventListener('click', () => navigate(-1));
  next.addEventListener('click', () => navigate(1));
  window.addEventListener('resize', () => {
    if (!busy) {
      current = Math.min(current, maxPosition());
      positionTrack(true);
      updateNavigation();
    }
  });
  selectCategory(0, true);
})();
