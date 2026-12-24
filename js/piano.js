/*
 * Silent piano keys fixed to the bottom of the page. Clicking the page drops
 * a small ball onto the key under the click position.
 *
 * Usage: loaded by index.html after jQuery.
 */

(function ($) {
  'use strict';

  var WHITE_COUNT = 14;
  var BLACK_AFTER = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12];
  var BALL_DURATION = 650;

  // Build white keys first, then place black keys over their boundaries.
  function buildKeyboard() {
    var $row = $('<div class="piano-keys">');
    var keys = [];
    for (var i = 0; i < WHITE_COUNT; i += 1) {
      var $white = $('<span class="piano-key white" aria-hidden="true">')
        .css('left', (i / WHITE_COUNT) * 100 + '%');
      $row.append($white);
      keys.push($white[0]);
    }
    $.each(BLACK_AFTER, function (_, index) {
      var $black = $('<span class="piano-key black" aria-hidden="true">')
        .css('left', ((index + 1) / WHITE_COUNT) * 100 + '%');
      $row.append($black);
      keys.push($black[0]);
    });
    $('<div class="piano" aria-hidden="true">').append($row).appendTo('body');
    return keys;
  }

  // Find the visible key under a viewport x position. Example: keyAt(keys, 240).
  function keyAt(keys, x) {
    var match = null;
    $.each(keys, function (_, key) {
      var rect = key.getBoundingClientRect();
      if (x < rect.left || x > rect.right) return;
      // Black keys sit above white keys, so they take priority.
      if (!match || key.classList.contains('black')) match = key;
    });
    return match;
  }

  // Drop a ball from the click point to the top of the selected key.
  // Example: dropBall(keyAt(keys, 240), 240, 320).
  function dropBall(key, x, y) {
    var targetY = key.getBoundingClientRect().top + 4;
    var startY = Math.min(y, targetY - 32);
    var fall = targetY - startY;
    var $ball = $('<span class="piano-ball" aria-hidden="true"></span>').css({
      left: x,
      top: startY,
      '--ball-fall': fall + 'px',
    }).appendTo('body');

    window.setTimeout(function () { $(key).addClass('hit'); }, BALL_DURATION * 0.76);
    window.setTimeout(function () {
      $ball.remove();
      $(key).removeClass('hit');
    }, BALL_DURATION + 120);
  }

  function init() {
    var keys = buildKeyboard();
    $(document).on('click', function (event) {
      if ($(event.target).closest('a, button, input, select, textarea, audio, video, .lightbox').length) return;
      var key = keyAt(keys, event.clientX);
      if (key) dropBall(key, event.clientX, event.clientY);
    });
  }

  $(init);
})(jQuery);
