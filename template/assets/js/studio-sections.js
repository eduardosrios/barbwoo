(function () {
  'use strict';

  const roots = Array.from(document.querySelectorAll('.studio-import'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  roots.forEach(section => {
    if (section.dataset.sourceLayout === '87b') {
      const cards = Array.from(section.querySelectorAll('.safe-space__grid article'));
      const select = current => {
        cards.forEach(card => card.classList.toggle('is-current', card === current));
      };
      select(cards.find(card => card.classList.contains('safe-space__focus')) || cards[0]);
      cards.forEach(card => {
        card.addEventListener('pointerenter', () => select(card));
        card.addEventListener('focusin', () => select(card));
      });
    }

    const capabilities = /^(114b|114c)$/.test(section.dataset.sourceLayout) ? Array.from(section.querySelectorAll('article')) : [];
    if (capabilities.length) {
      function positionCapabilityIcons() {
        const positions = capabilities.map(card => {
          const image = card.querySelector('img');
          const photo = image.closest('.capability-photo') || image;
          const imageFirst = card.firstElementChild === photo;
          const upper = imageFirst ? photo : card.querySelector('p');
          const lower = imageFirst ? card.querySelector('h3') : photo;
          return (upper.getBoundingClientRect().bottom + lower.getBoundingClientRect().top) / 2 - card.getBoundingClientRect().top;
        });
        capabilities.forEach((card, index) => card.style.setProperty('--capability-icon-y', `${positions[index]}px`));
      }
      const observer = new ResizeObserver(positionCapabilityIcons);
      capabilities.forEach(card => observer.observe(card));
      document.fonts.ready.then(positionCapabilityIcons);
      positionCapabilityIcons();
    }

    const waveCards = Array.from(section.querySelectorAll('.montessori-wave__card'));
    if (waveCards.length) {
      const metricsContext = document.createElement('canvas').getContext('2d');
      function positionWaveTitles() {
        if (window.innerWidth < 992) return;
        waveCards.forEach(card => {
          const svg = card.querySelector('.montessori-wave__title svg');
          const text = svg.querySelector('text');
          const style = getComputedStyle(text);
          const gap = 1.25 * parseFloat(getComputedStyle(document.documentElement).fontSize);
          metricsContext.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
          const metrics = metricsContext.measureText(text.textContent.toUpperCase());
          const center = card.getBoundingClientRect().width / 2;
          const radius = center + gap + metrics.actualBoundingBoxDescent + (parseFloat(getComputedStyle(card).getPropertyValue('--title-radius-offset')) || 0);
          const middle = svg.dataset.titleSide === 'left' ? 237.5 : 302.5;
          const point = degrees => {
            const angle = degrees * Math.PI / 180;
            return `${(center + radius * Math.cos(angle)).toFixed(3)} ${(center + radius * Math.sin(angle)).toFixed(3)}`;
          };
          svg.querySelector('path').setAttribute('d', `M ${point(middle - 60)} A ${radius} ${radius} 0 0 1 ${point(middle + 60)}`);
          const angle = middle * Math.PI / 180;
          const distance = radius + metrics.actualBoundingBoxAscent + gap + card.querySelector('.montessori-wave__counter').offsetWidth / 2;
          card.style.setProperty('--counter-x', `${center + distance * Math.cos(angle)}px`);
          card.style.setProperty('--counter-y', `${center + distance * Math.sin(angle)}px`);
        });
      }
      new ResizeObserver(positionWaveTitles).observe(section);
      document.fonts.ready.then(positionWaveTitles);
      positionWaveTitles();
    }

    const tabs = Array.from(section.querySelectorAll('.academic-tabs [role="tab"]'));
    const panels = Array.from(section.querySelectorAll('.academic-stage'));
    let visibleTab = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
    let selectedTab = visibleTab;
    let tabRevision = 0;
    let tabAnimations = [];
    async function selectTab(index) {
      if (index === selectedTab) return;
      selectedTab = index;
      const revision = ++tabRevision;
      tabAnimations.forEach(animation => animation.cancel());
      tabAnimations = [];
      tabs.forEach((tab, position) => {
        const selected = position === index;
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      const animate = async (panel, frames) => {
        const animation = panel.animate(frames, { duration: reducedMotion.matches ? 0 : 300, easing: 'ease-in-out' });
        tabAnimations.push(animation);
        await animation.finished.catch(() => {});
      };
      if (visibleTab !== index) {
        await animate(panels[visibleTab], [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(12px)' }]);
        if (revision !== tabRevision) return;
        panels[visibleTab].hidden = true;
        panels[index].hidden = false;
        visibleTab = index;
      }
      await animate(panels[index], [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }]);
      if (revision === tabRevision) tabAnimations = [];
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(index));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next === undefined) return;
        event.preventDefault();
        tabs[next].focus();
        selectTab(next);
      });
    });

    const accordion = section.querySelector('.parent-progress__accordion');
    if (accordion) {
      const columns = Array.from(accordion.children);
      const buttons = columns.map(column => column.querySelector('.parent-progress__toggle'));
      let activePanel = buttons.findIndex(button => button.getAttribute('aria-expanded') === 'true');
      let panelAnimations = [];
      function openPanel(index) {
        if (index === activePanel) return;
        const startWidths = columns.map(column => column.getBoundingClientRect().width);
        panelAnimations.forEach(animation => animation.cancel());
        panelAnimations = [];
        activePanel = index;
        columns.forEach((column, position) => {
          const open = index === position;
          column.classList.toggle('col-lg-7', open);
          column.classList.toggle('col-lg', !open);
          column.querySelector('article').classList.toggle('is-open', open);
          column.querySelector('article').classList.toggle('parent-progress-main', open);
          column.querySelector('.parent-progress__footer').hidden = !open;
          buttons[position].setAttribute('aria-expanded', String(open));
        });
        if (!window.matchMedia('(min-width: 992px) and (hover: hover)').matches) return;
        const endWidths = columns.map(column => column.getBoundingClientRect().width);
        panelAnimations = columns.map((column, position) => column.animate([
          { width: `${startWidths[position]}px`, flex: '0 0 auto' },
          { width: `${endWidths[position]}px`, flex: '0 0 auto' }
        ], { duration: reducedMotion.matches ? 300 : 600, easing: 'cubic-bezier(.22, .61, .36, 1)' }));
      }
      buttons.forEach((button, index) => {
        button.addEventListener('click', () => openPanel(index));
        columns[index].addEventListener('pointerenter', event => {
          if (event.pointerType === 'mouse' && window.innerWidth >= 992) openPanel(index);
        });
        button.addEventListener('keydown', event => {
          let next;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % buttons.length;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + buttons.length - 1) % buttons.length;
          if (event.key === 'Home') next = 0;
          if (event.key === 'End') next = buttons.length - 1;
          if (next === undefined) return;
          event.preventDefault();
          buttons[next].focus();
          openPanel(next);
        });
      });
    }

    const mosaicTracks = Array.from(section.querySelectorAll('.learning-mosaic__track'));
    if (mosaicTracks.length) {
      const phases = [0, 0];
      const counts = mosaicTracks.map(track => track.children.length / 4);
      const buttons = Array.from(section.querySelectorAll('[data-gallery-direction]'));
      let moving = false;
      const offset = (track, index, phase) => {
        const stride = track.firstElementChild.getBoundingClientRect().width;
        const photoWidth = track.querySelector('img').getBoundingClientRect().width;
        const half = index === 0 || section.dataset.sourceLayout === '231b' ? photoWidth / 2 : 0;
        return -((counts[index] + phase) * stride) - half;
      };
      function placeMosaic() {
        mosaicTracks.forEach((track, index) => {
          track.style.transform = `translate3d(${offset(track, index, phases[index])}px,0,0)`;
        });
      }
      async function moveMosaic(direction) {
        if (moving) return;
        moving = true;
        section.setAttribute('aria-busy', 'true');
        buttons.forEach(control => { control.disabled = true; });
        const next = phases.map((phase, index) => phase + (index === 0 ? direction : -direction));
        const animations = mosaicTracks.map((track, index) => track.animate([
          { transform: `translate3d(${offset(track, index, phases[index])}px,0,0)` },
          { transform: `translate3d(${offset(track, index, next[index])}px,0,0)` }
        ], { duration: 650, easing: 'cubic-bezier(.45, 0, .2, 1)', fill: 'forwards' }));
        try { await Promise.all(animations.map(animation => animation.finished)); }
        finally {
          next.forEach((phase, index) => { phases[index] = (phase + counts[index]) % counts[index]; });
          placeMosaic();
          animations.forEach(animation => animation.cancel());
          buttons.forEach(control => { control.disabled = false; });
          section.removeAttribute('aria-busy');
          moving = false;
        }
      }
      buttons.forEach(button => {
        button.addEventListener('click', () => moveMosaic(button.dataset.galleryDirection === 'next' ? 1 : -1));
      });
      if (section.dataset.sourceLayout === '231c') {
        let autoplayTimer;
        function resumeMosaic() {
          window.clearInterval(autoplayTimer);
          autoplayTimer = window.setInterval(() => {
            if (!section.matches(':hover')) moveMosaic(1);
          }, 3000);
        }
        section.addEventListener('mouseenter', () => {
          window.clearInterval(autoplayTimer);
        });
        section.addEventListener('mouseleave', resumeMosaic);
        if (!section.matches(':hover')) resumeMosaic();
      }
      new ResizeObserver(() => { if (!moving) placeMosaic(); }).observe(section);
      placeMosaic();
    }

    const party = section.querySelector('.party-moments__gallery');
    if (party && window.matchMedia('(min-width: 992px)').matches) {
      const photos = Array.from(party.querySelectorAll('.party-carousel__photo'));
      const sources = photos.slice(1, 6).map(photo => {
        const image = photo.querySelector('img');
        const rotation = new DOMMatrix(getComputedStyle(photo.querySelector('.party-carousel__mask')).transform);
        return { src: image.src, alt: image.alt, angle: Math.atan2(rotation.b, rotation.a) * 180 / Math.PI };
      });
      const viewport = party.querySelector('.party-carousel__viewport');
      const track = party.querySelector('.party-carousel__track');
      const status = party.querySelector('[role="status"]');
      const items = [];
      let center = 2, rotation = 0, moving = false, pending = 0;
      function transformAt(position) {
        const size = Math.min(320, viewport.clientWidth * .221);
        const gutter = parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.5;
        return `translate(${position * (size + gutter) - size / 2}px,${14 + 34 * position * position}px)`;
      }
      function updateItem(item) {
        item.node.style.transform = transformAt(item.position);
        item.mask.style.transform = `rotate(${item.angle}deg)`;
        item.img.style.transform = `rotate(${-item.angle}deg)`;
        item.node.dataset.partyPosition = item.position;
        item.node.setAttribute('aria-hidden', String(Math.abs(item.position) > 1));
      }
      function addItem(position) {
        const source = sources[((center + position) % sources.length + sources.length) % sources.length];
        const node = document.createElement('figure');
        const mask = document.createElement('div');
        const img = document.createElement('img');
        node.className = 'party-carousel__photo';
        mask.className = 'party-carousel__mask';
        img.src = source.src;
        img.alt = source.alt;
        img.draggable = false;
        mask.append(img);
        node.append(mask);
        const item = { node, mask, img, position, angle: source.angle + rotation };
        updateItem(item);
        track.append(node);
        items.push(item);
      }
      track.replaceChildren();
      for (let position = -3; position <= 3; position++) addItem(position);
      async function move(direction) {
        if (moving) { pending = direction; return; }
        moving = true;
        const turn = -direction * 90;
        const animations = items.flatMap(item => {
          const timing = { duration: reducedMotion.matches ? 250 : 720, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'forwards' };
          const spin = { duration: 500, easing: timing.easing, fill: 'forwards' };
          return [
            item.node.animate(Array.from({ length: 25 }, (_, index) => ({ transform: transformAt(item.position - direction * index / 24) })), timing),
            item.mask.animate([{ transform: `rotate(${item.angle}deg)` }, { transform: `rotate(${item.angle + turn}deg)` }], spin),
            item.img.animate([{ transform: `rotate(${-item.angle}deg)` }, { transform: `rotate(${-item.angle - turn}deg)` }], spin)
          ];
        });
        await Promise.all(animations.map(animation => animation.finished));
        center = (center + direction + sources.length) % sources.length;
        rotation += turn;
        items.forEach(item => { item.position -= direction; item.angle += turn; updateItem(item); });
        animations.forEach(animation => animation.cancel());
        const removed = items.findIndex(item => Math.abs(item.position) > 3);
        items[removed].node.remove();
        items.splice(removed, 1);
        addItem(direction > 0 ? 3 : -3);
        status.textContent = `Photo ${center + 1} of ${sources.length}`;
        moving = false;
        if (pending) { const next = pending; pending = 0; move(next); }
      }
      party.querySelectorAll('nav button').forEach((button, index) => {
        button.addEventListener('click', () => move(index === 0 ? -1 : 1));
      });
      new ResizeObserver(() => { if (!moving) items.forEach(updateItem); }).observe(viewport);
    }

    const rail = section.querySelector('.parent-testimonials__rail');
    if (rail) {
      let active = 0;
      const cards = Array.from(rail.children);
      const controls = section.querySelector('.parent-testimonials__controls');
      const dots = Array.from(controls.querySelectorAll('span > i'));
      function placeReviews() {
        const stride = cards[0].getBoundingClientRect().width + 24;
        rail.style.transform = `translateX(${-active * stride}px)`;
        dots.forEach((dot, index) => dot.classList.toggle('is-active', index === active));
        controls.querySelector('span').setAttribute('aria-label', `Slide ${active + 1} of ${cards.length}`);
      }
      controls.querySelectorAll('button').forEach((button, index) => {
        button.addEventListener('click', () => {
          active = (active + (index === 0 ? -1 : 1) + cards.length) % cards.length;
          placeReviews();
        });
      });
      new ResizeObserver(placeReviews).observe(section);
      placeReviews();
    }

    const treatments = section.querySelector('.transformation-editorial-187__treatments');
    if (treatments) {
      const links = Array.from(treatments.querySelectorAll('a'));
      const images = Array.from(section.querySelectorAll('.transformation-editorial-187__hero-image img'));
      const rotor = section.querySelector('[id$="187-mask-rotor"]');
      const step = parseFloat(getComputedStyle(treatments).getPropertyValue('--step')) || 37;
      const widthAnimations = new WeakMap();
      const badgeTurns = new WeakMap();
      let renderedTurn = 0, burstStart = 0, burstCount = 0;
      let rotationFrom = 0, rotationTo = 0, rotationStart = 0, rotationFrame = 0;
      let lastPointerPosition = '';
      function renderRotation(now) {
        const progress = Math.max(0, Math.min((now - rotationStart) / 700, 1));
        const eased = (1 - Math.cos(Math.PI * progress)) / 2;
        renderedTurn = rotationFrom + (rotationTo - rotationFrom) * eased;
        rotor.setAttribute('transform', `rotate(${renderedTurn} .5 .5)`);
        return progress;
      }
      function rotateFrame(now) {
        if (renderRotation(now) < 1) rotationFrame = requestAnimationFrame(rotateFrame);
        else rotationFrame = 0;
      }
      function rotatePortrait() {
        const now = performance.now();
        if (rotationFrame && renderRotation(now) >= 1) { cancelAnimationFrame(rotationFrame); rotationFrame = 0; }
        if (!rotationFrame) { burstStart = renderedTurn; burstCount = 0; }
        if (burstCount >= 3) return;
        burstCount++;
        if (rotationFrame) cancelAnimationFrame(rotationFrame);
        rotationFrom = renderedTurn;
        rotationTo = burstStart + burstCount * 45;
        rotationStart = now;
        rotationFrame = requestAnimationFrame(rotateFrame);
      }
      function activate(index, animate = true) {
        treatments.dataset.active = String(index);
        links.forEach((link, position) => {
          const distance = Math.abs(position - index);
          const fromWidth = link.getBoundingClientRect().width;
          widthAnimations.get(link)?.cancel();
          link.style.width = `calc(100% - ${distance * step}px)`;
          const toWidth = treatments.getBoundingClientRect().width - distance * step;
          if (animate && Math.abs(fromWidth - toWidth) > .5) {
            widthAnimations.set(link, link.animate([{ width: `${fromWidth}px` }, { width: `${toWidth}px` }], { duration: 300, easing: 'ease-in-out' }));
          }
          link.classList.toggle('is-active', position === index);
          link.style.zIndex = String(links.length - 1 - distance);
          images[position].classList.toggle('is-visible', position === index);
          images[position].setAttribute('aria-hidden', String(position !== index));
        });
      }
      links.forEach((link, index) => {
        link.addEventListener('pointerenter', event => {
          activate(index);
          const pointerPosition = `${event.clientX},${event.clientY}`;
          if (event.pointerType === 'touch' || lastPointerPosition === pointerPosition) return;
          lastPointerPosition = pointerPosition;
          rotatePortrait();
          const badge = link.querySelector('.transformation-editorial-187__arrow-badge');
          if (!badge) return;
          badge.classList.add('is-expanded');
          const turn = (badgeTurns.get(badge) || 0) + 180;
          badgeTurns.set(badge, turn);
          badge.style.setProperty('--badge-turn', `${turn}deg`);
        });
        link.addEventListener('focus', () => activate(index));
        link.addEventListener('click', event => { event.preventDefault(); activate(index); });
      });
      treatments.addEventListener('pointerleave', () => { lastPointerPosition = ''; });
      activate(0, false);
      section.querySelector('.transformation-editorial-187__play').addEventListener('click', () => {
        document.querySelector('#studio-section-58').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      });
    }

    section.querySelectorAll('form').forEach((form, index) => {
      form.querySelectorAll('input,select,textarea').forEach((field, fieldIndex) => {
        if (!field.name) field.name = `studio-${section.dataset.sourceLayout}-${index}-${fieldIndex}`;
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const submit = form.querySelector('[type="submit"]');
        if (submit) submit.setAttribute('aria-label', 'Details ready — connect your booking or messaging service to submit');
        let status = form.querySelector('[role="status"]');
        if (!status) {
          status = document.createElement('p');
          status.setAttribute('role', 'status');
          form.append(status);
        }
        status.textContent = 'Your details are ready. Please contact the studio to complete your request.';
      });
    });
  });
}());
