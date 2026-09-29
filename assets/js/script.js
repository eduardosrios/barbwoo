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
      $play.attr('aria-pressed', $play.attr('aria-pressed') !== 'true');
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
    $(this).toggleClass('is-added').text($(this).hasClass('is-added') ? 'Added' : 'Add to Cart');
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
  $('.footer-section-2 form').on('submit', function (event) {
    event.preventDefault();
    $(this).addClass('is-subscribed').find('input').val('You are on the list');
  });
});
