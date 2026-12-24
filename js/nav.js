/*
 * Builds the fixed navigation from loaded sections and keeps it in sync
 * with scrolling: progress bar, active link, mobile menu and back-to-top.
 *
 * Usage: BandNav.init();
 */

(function ($) {
  'use strict';

  var ticking = false;

  // Return the visible label for a section, or an empty string.
  function labelFor($section) {
    var $name = $section.find('.hero-name, .section-title').first();
    return $name.length ? $name.text().trim() : '';
  }

  // Add a nav link for every section that has content and a label.
  function buildLinks(sections) {
    var $links = $('.nav-links');
    $.each(sections, function (_, item) {
      $links.append($('<a>').attr('href', '#' + item.id).text(item.label));
    });
  }

  // Update progress width, active link and back-to-top visibility.
  function onScroll(sections) {
    var scrollTop = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(scrollTop / max, 1) : 0;
    $('.scroll-progress').css('width', (ratio * 100) + '%');
    $('.to-top').toggleClass('show', scrollTop > 500);
    $('.site-nav').toggleClass('scrolled', scrollTop > 20);

    var activeId = sections.length ? sections[0].id : '';
    $.each(sections, function (_, item) {
      if ($('#' + item.id).offset().top <= scrollTop + window.innerHeight * 0.4) {
        activeId = item.id;
      }
    });
    $('.nav-links a').removeClass('active')
      .filter('[href="#' + activeId + '"]').addClass('active');
  }

  function init() {
    var sections = [];
    $('main > section').each(function () {
      var $section = $(this);
      if (!$section.children().length || $section.hasClass('load-error')) return;
      var label = labelFor($section);
      if (label) sections.push({ id: $section.attr('id'), label: label });
    });
    if (!sections.length) return;

    var brand = sections[0].id === 'hero' ? sections[0].label : 'Band';
    $('.nav-brand').text(brand);
    $('.site-footer').text('© ' + new Date().getFullYear() + ' ' + brand);
    buildLinks(sections);

    $('.nav-toggle').on('click', function () {
      var open = $('.site-nav').toggleClass('open').hasClass('open');
      $(this).attr('aria-expanded', String(open));
    });
    $('.nav-links').on('click', 'a', function () {
      $('.site-nav').removeClass('open');
      $('.nav-toggle').attr('aria-expanded', 'false');
    });
    $('.to-top').on('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    $(window).on('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        onScroll(sections);
      });
    });
    onScroll(sections);
  }

  window.BandNav = { init: init };
})(jQuery);
