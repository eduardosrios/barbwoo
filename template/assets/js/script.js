$(function () {
  $('.hero-section-2__cta').on('click', function () {
    $(this).addClass('is-selected');
  });

  var $shopSection = $('.barbwoo-shop-address');
  var $shopTrack = $shopSection.find('.barbwoo-shop-address__track');
  var shopIndex = 0;

  $shopSection.find('[data-shop-direction]').on('click', function () {
    var $cards = $shopTrack.children('article');
    var maxIndex = Math.max(0, $cards.length - 1);
    shopIndex += $(this).data('shop-direction') === 'next' ? 1 : -1;
    shopIndex = Math.max(0, Math.min(maxIndex, shopIndex));
    var step = $cards.eq(1).offset().left - $cards.eq(0).offset().left;
    $shopTrack.css('transform', 'translateX(' + (-shopIndex * step) + 'px)');
  });

  $('.barbwoo-contact-strip form').on('submit', function (event) {
    event.preventDefault();
    var $button = $(this).find('button[type="submit"]');
    $button.attr('aria-label', 'Message sent').addClass('is-sent');
    $button.contents().first()[0].nodeValue = 'Sent ';
  });

  $('.barbwoo-quote-seal__ring').each(function () {
    var $ring = $(this);
    var text = $ring.data('ring');
    var startAngle = -119;
    var increment = 300 / Math.max(1, text.length - 1);

    text.split('').forEach(function (character, index) {
      $('<span>', { text: character === ' ' ? '\u00a0' : character })
        .css('transform', 'rotate(' + (startAngle + increment * index) + 'deg) translateY(-104px)')
        .appendTo($ring);
    });
  });

  $('.barbwoo-booking-panel form').on('submit', function (event) {
    event.preventDefault();
    var $button = $(this).find('button[type="submit"]');
    $button.text('Booked').attr('aria-label', 'Booking requested').addClass('is-booked');
  });

  $('.barbwoo-prices-testimonial').each(function () {
    var $section = $(this);
    var testimonials = [
      { name: 'John D.', copy: '“I’ve been coming to this barbershop for over<br>five years now, and I’ve never been<br>disappointed. The barbers here are skilled,<br>friendly, and always know the latest trends.<br>Every visit is a great experience!”' },
      { name: 'Michael R.', copy: '“Every visit is precise, relaxed, and personal.<br>The team listens carefully and always delivers<br>a clean, modern finish that feels right.<br>This is the barbershop I recommend.”' },
      { name: 'Robert K.', copy: '“Great people, excellent service, and a calm<br>space to reset. My haircut and shave are<br>always detailed, consistent, and exactly<br>what I asked for.”' }
    ];
    var index = 0;

    function showTestimonial(nextIndex) {
      index = (nextIndex + testimonials.length) % testimonials.length;
      $section.find('[data-testimonial-copy]').html(testimonials[index].copy);
      $section.find('[data-testimonial-name]').text(testimonials[index].name);
      $section.find('[data-testimonial]').removeClass('is-active').eq(index).addClass('is-active');
      $section.find('.barbwoo-prices-testimonial__markers').attr('aria-label', 'Testimonial ' + (index + 1) + ' of ' + testimonials.length);
    }

    $section.find('[data-testimonial]').on('click', function () {
      showTestimonial(Number($(this).data('testimonial')));
    });
    $section.find('[data-testimonial-direction]').on('click', function () {
      showTestimonial(index + ($(this).data('testimonial-direction') === 'next' ? 1 : -1));
    });
  });

  $('.barbwoo-appointment-studio').each(function () {
    var $studio = $(this);

    $studio.find('[data-appointment-service]').on('click', function () {
      $studio.find('[data-appointment-service]').removeClass('is-selected');
      $(this).addClass('is-selected');
    });
    $studio.find('[data-appointment-date]').on('click', function () {
      $studio.find('[data-appointment-date]').removeClass('is-selected');
      $(this).addClass('is-selected');
    });
    $studio.find('[data-appointment-time]').on('click', function () {
      $studio.find('[data-appointment-time]').removeClass('is-selected');
      $(this).addClass('is-selected');
    });
    $studio.find('form').on('submit', function (event) {
      event.preventDefault();
      var service = $studio.find('[data-appointment-service].is-selected').data('appointment-service');
      var date = $studio.find('[data-appointment-date].is-selected').data('appointment-date');
      var time = $studio.find('[data-appointment-time].is-selected').data('appointment-time');
      $studio.find('.barbwoo-appointment-studio__submit').text('Appointment Booked').attr('aria-label', service + ', ' + date + ', ' + time).addClass('is-booked');
    });
  });

  $('.barbwoo-inner-circle [data-membership-plan]').on('click', function () {
    var $button = $(this);
    $button.closest('.barbwoo-inner-circle').find('[data-membership-plan]').removeClass('is-selected').text('Membership Consultation');
    $button.addClass('is-selected').text($button.data('membership-plan') + ' Consultation Selected');
  });
  $('.barbwoo-products button[aria-label]').on('click', function () {
    var $button = $(this);
    var active = $button.toggleClass('is-favorite').hasClass('is-favorite');
    $button.find('i').toggleClass('fa-regular', !active).toggleClass('fa-solid', active);
    $button.attr('aria-pressed', active);
  });
  $('.barbwoo-signature-styles nav button').on('click', function () {
    $(this).siblings().removeClass('is-active');
    $(this).addClass('is-active');
  });
  $('.barbwoo-video-showcase').each(function () {
    var $showcase = $(this);
    var $slides = $showcase.find('nav button');
    $showcase.find('.barbwoo-video-showcase__play').on('click', function () {
      var $play = $(this);
      var isPlaying = $play.attr('aria-pressed') !== 'true';
      $play.attr('aria-pressed', String(isPlaying)).attr('aria-label', isPlaying ? 'Pause video preview' : 'Play video preview');
      $play.find('i').toggleClass('fa-play', !isPlaying).toggleClass('fa-pause', isPlaying);
      $showcase.toggleClass('is-playing', isPlaying);
    });
    $slides.on('click', function () {
      $slides.removeClass('is-active').removeAttr('aria-current');
      $(this).addClass('is-active').attr('aria-current', 'true');
    });
    $showcase.find('.barbwoo-video-showcase__next').on('click', function () {
      var $active = $slides.filter('.is-active');
      ($active.next().length ? $active.next() : $slides.first()).trigger('click');
    });
  });
  $('.barbwoo-pricing-plans button').on('click', function () {
    var $button = $(this);
    $button.closest('.barbwoo-pricing-plans').find('button').removeClass('is-selected').attr('aria-pressed', 'false');
    $button.addClass('is-selected').attr('aria-pressed', 'true');
  });
  $('.barbwoo-explore-shop article button').on('click', function () {
    var $button = $(this);
    var added = $button.toggleClass('is-added').hasClass('is-added');
    $button.text(added ? 'Added' : 'Add to Cart').attr('aria-pressed', String(added)).attr('aria-label', added ? 'Remove product from cart' : 'Add product to cart');
  });
  $('.barbwoo-grooming-booking form').on('submit', function (event) {
    event.preventDefault();
    $(this).find('button[type="submit"]').addClass('is-booked').text('Appointment Requested');
  });
  $('.barbwoo-client-say nav button').on('click', function () {
    $(this).siblings().removeClass('is-active');
    $(this).addClass('is-active');
  });
  $('.barbwoo-footer-source__form').on('submit', function (event) {
    event.preventDefault();
    $(this).find('button').addClass('is-sent').contents().first()[0].textContent = 'Sent';
  });
  var $stickyNav = $('.barbwoo-sticky-nav');
  var previousScrollPosition = window.scrollY;
  var stickyThreshold = 120;

  function setStickySubmenuState($toggle, isOpen) {
    $toggle.attr('aria-expanded', String(isOpen));
    $toggle.find('i').toggleClass('fa-chevron-up', isOpen).toggleClass('fa-chevron-down', !isOpen);
  }

  function closeStickyMenus() {
    $stickyNav.removeClass('is-menu-open');
    $stickyNav.find('.barbwoo-sticky-nav__menu-toggle').attr('aria-expanded', 'false');
    $stickyNav.find('[data-sticky-submenu]').each(function () { setStickySubmenuState($(this), false); }).closest('li').removeClass('is-open');
  }

  $(window).on('scroll', function () {
    var currentScrollPosition = window.scrollY;
    var isScrollingUp = currentScrollPosition < previousScrollPosition;
    $stickyNav.toggleClass('is-visible', currentScrollPosition > stickyThreshold && isScrollingUp);
    if (currentScrollPosition > previousScrollPosition) closeStickyMenus();
    previousScrollPosition = currentScrollPosition;
  });

  $stickyNav.find('.barbwoo-sticky-nav__menu-toggle').on('click', function () {
    var isOpen = $stickyNav.toggleClass('is-menu-open').hasClass('is-menu-open');
    $(this).attr('aria-expanded', isOpen);
  });

  $stickyNav.find('[data-sticky-submenu]').on('click', function (event) {
    event.preventDefault();
    var $toggle = $(this);
    var $item = $toggle.closest('li');
    var isOpen = !$item.hasClass('is-open');
    $item.siblings('.barbwoo-sticky-nav__item--submenu').removeClass('is-open').find('[data-sticky-submenu]').each(function () { setStickySubmenuState($(this), false); });
    $item.toggleClass('is-open', isOpen);
    setStickySubmenuState($toggle, isOpen);
  });

  $stickyNav.find('a').on('click', function () {
    if (window.matchMedia('(max-width: 800px)').matches) closeStickyMenus();
  });

  $(document).on('keydown', function (event) {
    if (event.key === 'Escape') closeStickyMenus();
  });
  $('.footer-section-2 form').on('submit', function (event) {
    event.preventDefault();
    $(this).addClass('is-subscribed').find('input').val('You are on the list');
  });

  $('form').on('submit', function (event) {
    if (event.isDefaultPrevented()) return;
    event.preventDefault();
    var $form = $(this);
    var $submit = $form.find('button[type="submit"]').first();
    $form.addClass('is-submitted');
    $submit.attr('aria-label', 'Request sent').text('Sent');
  });

  var genericTextScales = [16, 18, 20, 24, 28];
  $('body').find('p,a,span,li,label,button,input,select,textarea,time,small,cite,dt,dd,figcaption,strong,b,address').each(function () {
    var $element = $(this);
    if ($element.closest('[data-complete-section],[data-fidelity]').length || !$element.text().trim() || $element.closest('h1,h2,h3,h4,h5,h6').length || $element.is('.fa,.fa-solid,.fa-regular,.fa-brands')) return;
    var currentSize = parseFloat(window.getComputedStyle(this).fontSize);
    if (!Number.isFinite(currentSize) || currentSize > 28) return;
    var normalizedSize = genericTextScales.reduce(function (closest, candidate) {
      return Math.abs(candidate - currentSize) < Math.abs(closest - currentSize) ? candidate : closest;
    }, genericTextScales[0]);
    if (Math.abs(currentSize - normalizedSize) > 0.1) this.style.fontSize = normalizedSize + 'px';
  });

  var $layoutContainers = $('main').addClass('container-fluid px-0 barbwoo-bootstrap-container').add($('main > section, body > footer').addClass('container-fluid barbwoo-bootstrap-container'));
  $layoutContainers.find('*').addBack().filter(function () {
    return window.getComputedStyle(this).display === 'grid';
  }).each(function () {
    if ($(this).closest('[data-complete-section],[data-fidelity]').length) return;
    var $grid = $(this).addClass('row g-0 barbwoo-bootstrap-grid');
    $grid.children('article,figure,div,li,form').addClass('col barbwoo-bootstrap-col');
  });

  $('[data-card-direction]').on('click', function () {
    var $section = $(this).closest('[data-complete-section]');
    var $cards = $section.find('.barbwoo-service-spectrum__cards, .complete-team-row').first();
    if (Number($(this).attr('data-card-direction')) > 0) $cards.children().first().appendTo($cards);
    else $cards.children().last().prependTo($cards);
  });

  $('a[href],button').each(function () {
    var box = this.getBoundingClientRect();
    if (box.width > 0 && box.height > 0 && (box.width < 48 || box.height < 48)) $(this).addClass('barbwoo-hit-target');
  });
});
