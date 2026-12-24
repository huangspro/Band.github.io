/*
 * Small snake made of dots that follows the mouse pointer.
 * Skipped on touch devices and when reduced motion is requested.
 */

(function ($) {
  'use strict';

  var COUNT = 9;

  function init() {
    if (!window.matchMedia('(hover: hover)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var snake = $('<div class="cursor-snake" aria-hidden="true"></div>').appendTo('body');
    var dots = [];
    for (var i = 0; i < COUNT; i += 1) {
      var size = 13 - i;
      var $dot = $('<span>').css({
        width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2,
        opacity: 1 - i * 0.07,
      }).appendTo(snake);
      dots.push({ $el: $dot, x: -100, y: -100 });
    }

    var mouse = { x: -100, y: -100 };
    $(document).on('mousemove', function (event) {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    });

    // Each dot eases toward the dot before it, so the tail lags behind.
    function tick() {
      var x = mouse.x;
      var y = mouse.y;
      $.each(dots, function (_, dot) {
        dot.x += (x - dot.x) * 0.35;
        dot.y += (y - dot.y) * 0.35;
        dot.$el.css('transform', 'translate3d(' + dot.x + 'px,' + dot.y + 'px,0)');
        x = dot.x;
        y = dot.y;
      });
      window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  $(init);
})(jQuery);
