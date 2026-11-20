(function () {
  'use strict';

  const roots = Array.from(document.querySelectorAll('.studio-import'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  roots.forEach(section => {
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
    function selectTab(index) {
      tabs.forEach((tab, position) => {
        const selected = position === index;
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[position].hidden = !selected;
      });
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
      function openPanel(index) {
        columns.forEach((column, position) => {
          const open = index === position;
          column.classList.toggle('col-lg-7', open);
          column.classList.toggle('col-lg', !open);
          column.querySelector('article').classList.toggle('is-open', open);
          column.querySelector('article').classList.toggle('parent-progress-main', open);
          column.querySelector('.parent-progress__footer').hidden = !open;
          buttons[position].setAttribute('aria-expanded', String(open));
        });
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
      function placeMosaic() {
        mosaicTracks.forEach((track, index) => {
          const stride = track.firstElementChild.getBoundingClientRect().width;
          const photoWidth = track.querySelector('img').getBoundingClientRect().width;
          const half = index === 0 || section.dataset.sourceLayout === '231b' ? photoWidth / 2 : 0;
          track.style.transform = `translate3d(${-((counts[index] + phases[index]) * stride) - half}px,0,0)`;
        });
      }
      section.querySelectorAll('[data-gallery-direction]').forEach(button => {
        button.addEventListener('click', () => {
          const direction = button.dataset.galleryDirection === 'next' ? 1 : -1;
          phases.forEach((phase, index) => {
            phases[index] = (phase + (index === 0 ? direction : -direction) + counts[index]) % counts[index];
          });
          placeMosaic();
        });
      });
      new ResizeObserver(placeMosaic).observe(section);
      placeMosaic();
    }

    const party = section.querySelector('.party-moments__gallery');
    if (party) {
      const photos = Array.from(party.querySelectorAll('.party-carousel__photo'));
      const images = photos.map(photo => photo.querySelector('img'));
      const sources = images.slice(1, 6).map(image => ({ src: image.src, alt: image.alt }));
      let active = 2;
      function placeParty() {
        const viewport = party.querySelector('.party-carousel__viewport');
        if (!viewport) return;
        const size = Math.min(320, viewport.clientWidth * .221);
        const gutter = parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.5;
        photos.forEach((photo, index) => {
          const position = index - 3;
          if (window.innerWidth >= 992) photo.style.transform = `translate(${position * (size + gutter) - size / 2}px,${14 + 34 * position * position}px)`;
          else photo.style.removeProperty('transform');
        });
      }
      party.querySelectorAll('nav button').forEach((button, index) => {
        button.addEventListener('click', () => {
          active = (active + (index === 0 ? -1 : 1) + sources.length) % sources.length;
          images.forEach((image, position) => {
            const source = sources[(active + position - 3 + sources.length * 2) % sources.length];
            image.src = source.src;
            image.alt = source.alt;
          });
          const status = party.querySelector('[role="status"]');
          if (status) status.textContent = `Photo ${active + 1} of ${sources.length}`;
        });
      });
      new ResizeObserver(placeParty).observe(section);
      placeParty();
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
      function activate(index) {
        treatments.dataset.active = String(index);
        links.forEach((link, position) => {
          const distance = Math.abs(position - index);
          link.classList.toggle('is-active', position === index);
          link.style.width = `calc(100% - ${distance * 37}px)`;
          link.style.zIndex = String(links.length - 1 - distance);
          images[position].classList.toggle('is-visible', position === index);
          images[position].setAttribute('aria-hidden', String(position !== index));
        });
      }
      links.forEach((link, index) => {
        link.addEventListener('pointerenter', () => activate(index));
        link.addEventListener('focus', () => activate(index));
        link.addEventListener('click', event => { event.preventDefault(); activate(index); });
      });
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
