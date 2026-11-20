/* Barbwoo service collections and studio interactions. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const triangleSeparators = [...document.querySelectorAll('#craft-section-140 .body-section-140__benefits li:nth-child(-n+2)')];
  const sizeSeparator = (item, width) => {
    if (width <= 0) return;
    const count = Math.max(1, Math.round(width / 10));
    const points = ['0 0'];
    for (let tooth = 0; tooth < count; tooth++) {
      points.push(`${(tooth + .5) / count * 100}% 100%`, `${(tooth + 1) / count * 100}% 0`);
    }
    item.style.setProperty('--separator-depth', `${width / count * Math.sqrt(3) / 2}px`);
    item.style.setProperty('--separator-path', `polygon(${points.join(', ')})`);
  };
  triangleSeparators.forEach(item => sizeSeparator(item, item.getBoundingClientRect().width));
  if (triangleSeparators.length && 'ResizeObserver' in window) {
    const separatorObserver = new ResizeObserver(entries => entries.forEach(entry => {
      sizeSeparator(entry.target, entry.borderBoxSize?.[0]?.inlineSize ?? entry.target.getBoundingClientRect().width);
    }));
    triangleSeparators.forEach(item => separatorObserver.observe(item, { box: 'border-box' }));
  }
  const serratedCards = [...document.querySelectorAll(':is(#craft-section-136za, #craft-section-136zb) .body-section-136__metrics article')];
  const sizeSerrations = (card, height) => {
    if (height <= 0) return;
    const depthCount = Math.max(1, Math.round(height / 18));
    const count = Math.max(1, Math.round(height / 23));
    const points = ['0 0'];
    for (let tooth = 0; tooth < count; tooth++) {
      points.push(`100% ${(tooth + .5) / count * 100}%`, `0 ${(tooth + 1) / count * 100}%`);
    }
    card.style.setProperty('--serration-width', `${height / depthCount * Math.sqrt(3) / 2}px`);
    card.style.setProperty('--serration-path', `polygon(${points.join(', ')})`);
  };
  serratedCards.forEach(card => sizeSerrations(card, card.getBoundingClientRect().height));
  if (serratedCards.length && 'ResizeObserver' in window) {
    const serrationObserver = new ResizeObserver(entries => entries.forEach(entry => {
      sizeSerrations(entry.target, entry.borderBoxSize?.[0]?.blockSize ?? entry.target.getBoundingClientRect().height);
    }));
    serratedCards.forEach(card => serrationObserver.observe(card, { box: 'border-box' }));
  }
  if (!reduced.matches) {
    const targets = [...document.querySelectorAll('.craft-import > .section-container')];
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, revealObserver) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -10%', threshold: .03 });
      targets.forEach(target => { target.classList.add('craft-section-reveal'); observer.observe(target); });
    }
  }
  document.querySelectorAll('.craft-import button[data-button-href]').forEach(button => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.buttonHref.slice(1));
      if (!target) return;
      target.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', button.dataset.buttonHref);
    });
  });
  const carousel = document.querySelector('#craft-section-76');
  if (carousel) {
    const viewport = carousel.querySelector('.body-section-76__carousel');
    const slides = [...carousel.querySelectorAll('.body-section-76__slide')];
    const buttons = [...carousel.querySelectorAll('.body-section-76__carousel-nav button')];
    let current = 0, busy = false;
    buttons.forEach(button => button.addEventListener('click', async () => {
      if (busy) return;
      busy = true;
      const direction = button.classList.contains('body-section-76__carousel-next') ? 1 : -1;
      const next = (current + direction + slides.length) % slides.length;
      const outgoing = slides[current], incoming = slides[next];
      buttons.forEach(item => item.disabled = true);
      viewport.setAttribute('aria-busy', 'true');
      outgoing.inert = true; outgoing.setAttribute('aria-hidden', 'true');
      incoming.inert = false; incoming.removeAttribute('aria-hidden'); incoming.classList.add('is-active');
      const options = { duration: reduced.matches ? 0 : 550, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'both' };
      const animations = [outgoing.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-direction * 100}%)` }], options), incoming.animate([{ transform: `translateX(${direction * 100}%)` }, { transform: 'translateX(0)' }], options)];
      try { await Promise.all(animations.map(animation => animation.finished)); }
      finally {
        outgoing.classList.remove('is-active'); animations.forEach(animation => animation.cancel());
        current = next; busy = false; buttons.forEach(item => item.disabled = false); viewport.setAttribute('aria-busy', 'false');
      }
    }));
  }
  const previewPhotos = ['barber-portrait-01.jpg', 'barber-portrait-02.jpg', 'barber-portrait-03.jpg', 'barber-tools-01.jpg', 'barber-shop-interior-01.jpg'];
  document.querySelectorAll('.craft-import.body-section-126').forEach(section => {
    const links = [...section.querySelectorAll('.body-section-126__media a')];
    const images = [...section.querySelectorAll('.body-section-126__preview')];
    let revision = 0;
    let current = images.find(image => image.classList.contains('is-current')) || images[0];
    let fading = Promise.resolve();
    links.forEach((link, index) => {
      const select = async () => {
        const request = ++revision;
        links.forEach((item, i) => { item.classList.toggle('is-active', i === index); if (i === index) item.setAttribute('aria-current', 'true'); else item.removeAttribute('aria-current'); });
        const source = new URL(`assets/images/${previewPhotos[index]}`, document.baseURI).href;
        if (current.src === source) return;
        const preload = new Image();
        preload.src = source;
        try { await preload.decode(); } catch (_) { return; }
        await fading;
        if (request !== revision) return;
        const next = images.find(image => image !== current);
        next.src = source;
        try { await next.decode(); } catch (_) { return; }
        if (request !== revision) return;
        getComputedStyle(next).opacity;
        requestAnimationFrame(() => {
          if (request !== revision) return;
          images.forEach(image => {
            const active = image === next;
            image.classList.toggle('is-current', active);
            image.alt = active ? `${link.textContent.trim()} at Barbwoo` : '';
            if (active) image.removeAttribute('aria-hidden'); else image.setAttribute('aria-hidden', 'true');
          });
          current = next;
          fading = Promise.all(next.getAnimations().map(animation => animation.finished.catch(() => {})));
        });
      };
      link.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') select(); });
      link.addEventListener('focus', select);
      link.addEventListener('click', event => { event.preventDefault(); select(); });
    });
  });
  const gallery = document.querySelector('#craft-section-123');
  if (gallery) {
    gallery.querySelectorAll('.body-section-123__cards article').forEach(card => {
      const button = card.querySelector('button[data-button-href]');
      card.setAttribute('role', 'link');
      card.tabIndex = 0;
      card.setAttribute('aria-label', `Explore ${card.querySelector('h3').textContent.trim()}`);
      card.addEventListener('click', event => { if (!event.target.closest('button')) button.click(); });
      card.addEventListener('keydown', event => {
        if (event.target === card && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); button.click(); }
      });
    });
    const image = gallery.querySelector('.body-section-123__hero img');
    const photos = ['barber-shop-interior-01.jpg', 'barber-tools-01.jpg', 'barber-portrait-03.jpg'];
    let current = 0;
    gallery.querySelectorAll('.body-section-123__arrows button').forEach((button, index) => button.addEventListener('click', () => {
      current = (current + (index ? 1 : -1) + photos.length) % photos.length;
      image.src = `assets/images/${photos[current]}`;
      image.alt = ['The Barbwoo studio', 'Barbwoo barber tools and grooming details', 'A signature Barbwoo haircut'][current];
    }));
  }
  document.querySelectorAll('#craft-section-138 .new-service-toggle').forEach(button => button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(expanded));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !expanded;
    button.closest('article').classList.toggle('is-expanded', expanded);
    const icon = button.querySelector('i');
    icon.classList.toggle('fa-chevron-down', !expanded); icon.classList.toggle('fa-chevron-up', expanded);
  }));
  const visitForm = document.querySelector('#craft-section-151 form');
  if (visitForm) {
    visitForm.querySelectorAll('[data-estimate-step]').forEach(button => button.addEventListener('click', () => {
      const input = visitForm.elements.price;
      input.value = String(Math.max(0, (Number(input.value) || 0) + Number(button.dataset.estimateStep)));
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }));
    visitForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!visitForm.reportValidity()) return;
      const result = visitForm.querySelector('[role="status"]'), values = visitForm.elements;
      result.textContent = `Your visit plan: ${values.service.value}, ${values.style.value}, ${values.date.value}, budget $${Number(values.price.value).toFixed(2)}. Demo only; contact the studio to confirm availability and book.`;
      result.hidden = false;
    });
  }
  const newsletter = document.querySelector('#craft-section-161 form');
  if (newsletter) newsletter.addEventListener('submit', event => {
    event.preventDefault();
    if (!newsletter.reportValidity()) return;
    const result = document.querySelector('#craft-section-161 [role="status"]');
    result.textContent = `Thanks, ${newsletter.elements.name.value}. This demo does not subscribe or send your details; connect an email service to enable studio updates.`;
    result.hidden = false;
  });
})();
