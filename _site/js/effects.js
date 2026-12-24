/*
 * Page motion: scroll reveal for cards, light hero parallax, the hero
 * scroll cue, and equalizer bars that react to music playback.
 *
 * Usage: BandEffects.init();
 */

(function ($) {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Fade elements in the first time they enter the viewport.
  function initReveal() {
    var $items = $('.section-title, .member, .video-card, .track').addClass('reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      $items.addClass('visible');
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      $.each(entries, function (_, entry) {
        if (!entry.isIntersecting) return;
        var $item = $(entry.target).addClass('visible');
        observer.unobserve(entry.target);
        // Drop helper classes so hover transitions keep their speed.
        window.setTimeout(function () { $item.removeClass('reveal visible'); }, 800);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $items.each(function () { observer.observe(this); });
  }

  // Move the hero content slightly against the pointer for depth.
  function initParallax() {
    var $hero = $('#hero');
    if (reduceMotion || !$hero.length || !window.matchMedia('(hover: hover)').matches) return;
    var frame = null;
    $hero.on('pointermove', function (event) {
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        frame = null;
        var x = (event.clientX / window.innerWidth - 0.5) * -14;
        var y = (event.clientY / window.innerHeight - 0.5) * -10;
        $hero.find('.hero-inner').css('transform', 'translate3d(' + x + 'px,' + y + 'px,0)');
      });
    }).on('pointerleave', function () {
      $hero.find('.hero-inner').css('transform', '');
    });
  }

  // Scroll one screen down when the hero cue is clicked.
  function initScrollCue() {
    $('.hero-scroll').on('click', function () {
      window.scrollTo({ top: window.innerHeight * 0.92, behavior: 'smooth' });
    });
  }

  // Add equalizer bars to every track and animate them while playing.
  function initEqualizer() {
    var $tracks = $('.track');
    if (!$tracks.length) return;
    var bars = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
    $tracks.find('.track-title').append(bars);
    $tracks.on('play', 'audio', function () {
      $tracks.find('audio').not(this).each(function () { this.pause(); });
      $(this).closest('.track').addClass('playing');
    }).on('pause ended', 'audio', function () {
      $(this).closest('.track').removeClass('playing');
    });
  }

  function init() {
    initReveal();
    initParallax();
    initScrollCue();
    initEqualizer();
  }

  window.BandEffects = { init: init };
})(jQuery);
