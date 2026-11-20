(function () {
  'use strict';

  var roots = document.querySelectorAll('.barber-import');
  roots.forEach(function (root) {
    root.querySelectorAll('[data-button-href]').forEach(function (button) {
      button.addEventListener('click', function () {
        var href = button.getAttribute('data-button-href');
        if (/^http:\/\/localhost\/templates\//.test(href)) {
          window.open(href, '_blank', 'noopener');
        } else if (href && href.charAt(0) === '#') {
          var target = document.querySelector(href);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
    root.querySelectorAll('form').forEach(function (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!form.reportValidity()) return;
        var label = form.querySelector('button .hospmed-btn__label');
        if (root.id === 'section-186') {
          if (label) label.textContent = 'Demo signup ready';
          return;
        }
        var appointment = document.getElementById('appointment-form');
        if (appointment) appointment.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    root.querySelectorAll('input,select').forEach(function (field, index) {
      if (!field.name) field.name = 'grooming-' + root.dataset.sourceLayout + '-' + index;
      if (!field.labels.length && !field.getAttribute('aria-label')) field.setAttribute('aria-label', field.placeholder || 'Choose your preference');
    });
  });

  var team = document.getElementById('section-3');
  if (team) {
    var barbers = [
      { name: 'Mason Reid', role: 'Master barber and specialist in precision cuts and beard styling', years: '12 years', specialty: 'Precision cuts' },
      { name: 'Oliver Grant', role: 'Fade specialist with a personal approach to modern grooming', years: '10 years', specialty: 'Modern fades' },
      { name: 'Ethan Brooks', role: 'Classic barbering, traditional shaves, and thoughtful finishing', years: '14 years', specialty: 'Classic cuts' }
    ];
    var current = 0;
    team.querySelectorAll('[data-section-03-direction]').forEach(function (button) {
      button.addEventListener('click', function () {
        current = (current + (button.dataset.section03Direction === 'next' ? 1 : -1) + barbers.length) % barbers.length;
        team.querySelector('#section-3-title').textContent = barbers[current].name;
        team.querySelector('#section-3-role').textContent = barbers[current].role;
        team.querySelector('#section-3-years').textContent = barbers[current].years;
        ['left', 'right'].forEach(function (side, index) {
          var preview = barbers[(current + (index ? 1 : -1) + barbers.length) % barbers.length];
          team.querySelector('.body-section-03-side-' + side + ' .body-section-03-preview-name').textContent = preview.name;
          team.querySelector('.body-section-03-side-' + side + ' .body-section-03-preview-specialty').textContent = preview.specialty;
        });
      });
    });
  }

  var gallery = document.querySelector('#section-100 .body-section-100-gallery');
  if (gallery) {
    document.querySelectorAll('#section-100 header button').forEach(function (button, index) {
      button.addEventListener('click', function () {
        if (index) gallery.appendChild(gallery.firstElementChild);
        else gallery.prepend(gallery.lastElementChild);
      });
    });
  }

  var feedback = document.querySelector('#section-155 .body-section-155-feedback');
  if (feedback) {
    var quotes = [feedback.querySelector('blockquote').textContent, '“A welcoming studio, a precise haircut, and a barber who listens. The beard trim was carefully finished, and the advice made styling at home much easier. I always look forward to my next visit.”'];
    feedback.querySelectorAll('nav button').forEach(function (button, index) {
      button.addEventListener('click', function () {
        feedback.querySelector('blockquote').textContent = quotes[index];
        var name = feedback.querySelector('footer p');
        name.replaceChildren();
        var caption = document.createElement('small');
        caption.textContent = 'Barbwoo regular';
        name.append(caption, index ? 'Daniel Kim' : 'Samuel McGill');
        feedback.querySelectorAll('nav button').forEach(function (item, i) { item.classList.toggle('is-active', i === index); });
      });
    });
  }

  var specialties = document.querySelector('#section-138 .body-section-138-departments');
  if (specialties) {
    var choices = Array.from(specialties.querySelectorAll('a'));
    choices.forEach(function (choice) {
      choice.addEventListener('click', function (event) {
        event.preventDefault();
        choices.forEach(function (item) { item.classList.toggle('is-active', item === choice); });
      });
    });
    document.querySelectorAll('#section-138 button[aria-label="Previous services"], #section-138 button[aria-label="Next services"]').forEach(function (button, index) {
      button.addEventListener('click', function () {
        var active = choices.findIndex(function (choice) { return choice.classList.contains('is-active'); });
        choices[(active + (index ? 1 : -1) + choices.length) % choices.length].click();
      });
    });
  }

  // Reuse the initialized card markup; keep one accessible original per service.
  var section = document.getElementById('section-153');
  var viewport = section && section.querySelector('.body-section-153-viewport');
  var track = viewport && viewport.querySelector('.body-section-153-track');
  if (!track) return;
  var seen = new Set();
  Array.from(track.children).forEach(function (card) {
    var key = card.dataset.departmentIndex;
    if (seen.has(key)) card.remove();
    else seen.add(key);
  });
  var cards = Array.from(track.children);
  var count = 0;
  function position() {
    var container = section.querySelector('.section-container');
    count = Math.max(1, Math.ceil(viewport.clientWidth / (container.clientWidth / 5)));
    var step = viewport.clientWidth / count;
    var style = getComputedStyle(cards[0]);
    var gutter = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    track.style.setProperty('--department-card-width', step - gutter + 'px');
    track.style.setProperty('--department-slot-width', step + 'px');
    track.style.transform = 'translateX(0px)';
    cards = Array.from(track.children);
    cards.forEach(function (card, index) {
      var visible = index < count;
      card.inert = !visible;
      if (visible) card.removeAttribute('aria-hidden');
      else card.setAttribute('aria-hidden', 'true');
    });
  }
  section.querySelectorAll('nav button').forEach(function (button, index) {
    button.addEventListener('click', function () {
      if (index) track.appendChild(track.firstElementChild);
      else track.prepend(track.lastElementChild);
      position();
    });
  });
  viewport.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    section.querySelectorAll('nav button')[event.key === 'ArrowRight' ? 1 : 0].click();
  });
  // Start with the first service in the visible card sequence.
  while (track.firstElementChild.dataset.departmentIndex !== '0') track.appendChild(track.firstElementChild);
  new ResizeObserver(position).observe(viewport);
  position();
})();

(function () {
  'use strict';

  var section = document.getElementById('section-148');
  if (!section) return;
  var viewport = section.querySelector('.location-carousel-viewport');
  var track = section.querySelector('.location-carousel-track');
  if (!viewport || !track) return;

  var seen = new Set();
  Array.from(track.children).forEach(function (slide) {
    var key = slide.dataset.locationIndex;
    if (seen.has(key)) slide.remove(); else seen.add(key);
  });
  var originals = Array.from(track.children);
  var current = originals.find(function (slide) { return slide.classList.contains('is-current'); }) || originals[0];
  if (!current || originals.length < 2) return;
  var wideWidth = current.offsetWidth;
  var narrowWidth = originals.find(function (slide) { return slide !== current; }).offsetWidth;
  var gap = parseFloat(getComputedStyle(track).gap) || 0;
  var captionTemplate = current.querySelector('aside');
  originals = originals.map(function (slide, index) {
    if (slide.tagName === 'IMG') {
      var wrapper = document.createElement('article');
      slide.replaceWith(wrapper);
      wrapper.appendChild(slide);
      slide = wrapper;
    }
    slide.classList.add('location-carousel-slide', 'location-carousel-card');
    if (!slide.querySelector('aside') && captionTemplate) {
      var caption = captionTemplate.cloneNode(true);
      var title = slide.querySelector('img').alt;
      caption.querySelector('strong').textContent = title;
      caption.querySelector('button').setAttribute('aria-label', 'View ' + title);
      slide.appendChild(caption);
    }
    slide.classList.toggle('is-current', slide === current);
    slide.dataset.locationIndex = String(index);
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', (index + 1) + ' of ' + originals.length);
    slide.querySelector('img').draggable = false;
    return slide;
  });

  // Keep complete neighboring cycles available on both sides of the active card.
  var cycles = Math.ceil(viewport.clientWidth / (originals.length * (narrowWidth + gap))) + 1;
  var before = document.createDocumentFragment();
  var after = document.createDocumentFragment();
  for (var cycle = 0; cycle < cycles; cycle++) {
    originals.forEach(function (slide) {
      [before, after].forEach(function (fragment) {
        var copy = slide.cloneNode(true);
        copy.classList.remove('is-current');
        fragment.appendChild(copy);
      });
    });
  }
  track.prepend(before);
  track.append(after);
  var pending = 0;
  var timer;

  function position() {
    var slides = Array.from(track.children);
    var index = slides.indexOf(current);
    var offset = viewport.clientWidth / 2 - index * (narrowWidth + gap) - wideWidth / 2;
    track.style.transform = 'translateX(' + offset + 'px)';
    slides.forEach(function (slide, position) {
      var left = offset + position * (narrowWidth + gap) + (position > index ? wideWidth - narrowWidth : 0);
      var visible = left < viewport.clientWidth && left + (slide === current ? wideWidth : narrowWidth) > 0;
      slide.toggleAttribute('inert', !visible);
      if (visible) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
      if (slide === current) slide.setAttribute('aria-current', 'true');
      else slide.removeAttribute('aria-current');
    });
  }

  function settle() {
    if (!pending) return;
    window.clearTimeout(timer);
    track.classList.add('is-resetting');
    if (pending > 0) track.appendChild(track.firstElementChild);
    else track.prepend(track.lastElementChild);
    pending = 0;
    position();
    void track.offsetWidth;
    track.classList.remove('is-resetting');
  }

  function move(direction) {
    if (pending) return;
    var next = direction > 0 ? current.nextElementSibling : current.previousElementSibling;
    pending = direction;
    current.classList.remove('is-current');
    next.classList.add('is-current');
    current = next;
    position();
    // Manual navigation always completes the visible slide and width transitions.
    timer = window.setTimeout(settle, 700);
  }

  track.addEventListener('transitionend', function (event) {
    if (event.target === track && event.propertyName === 'transform') settle();
  });
  section.querySelectorAll('.location-carousel-nav button').forEach(function (button, index) {
    button.addEventListener('click', function () { move(index === 0 ? -1 : 1); });
  });
  var width = 0;
  new ResizeObserver(function () {
    if (viewport.clientWidth === width) return;
    width = viewport.clientWidth;
    settle();
    track.classList.add('is-resetting');
    position();
    void track.offsetWidth;
    track.classList.remove('is-resetting');
  }).observe(viewport);
  track.classList.add('is-resetting');
  position();
  void track.offsetWidth;
  track.classList.remove('is-resetting');
})();
