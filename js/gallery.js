/*
 * Lightbox for member photo galleries: open a photo, browse with buttons
 * or arrow keys, and close with Escape or the backdrop.
 *
 * Usage: BandGallery.init();
 */

(function ($) {
  'use strict';

  var $box, $img, $caption, photos = [], index = 0, $opener = null;

  // Show the photo at the given index, wrapping around at both ends.
  function show(next) {
    index = (next + photos.length) % photos.length;
    var $photo = $(photos[index]);
    $img.attr('src', $photo.attr('src')).attr('alt', $photo.attr('alt') || '');
    $caption.text($photo.attr('alt') || '');
  }

  function open(galleryPhotos, start) {
    photos = galleryPhotos;
    $opener = $(photos[start]);
    show(start);
    $box.prop('hidden', false);
    $('body').css('overflow', 'hidden');
    $box.find('.lightbox-close').trigger('focus');
  }

  function close() {
    $box.prop('hidden', true);
    $('body').css('overflow', '');
    if ($opener) $opener.trigger('focus');
  }

  function init() {
    $box = $('.lightbox');
    $img = $box.find('.lightbox-img');
    $caption = $box.find('.lightbox-caption');
    if (!$box.length) return;

    $('.member-gallery').on('click', 'img', function () {
      var $photos = $(this).closest('.member-gallery').find('img');
      open($photos, $photos.index(this));
    });
    $box.on('click', '.lightbox-close', close);
    $box.on('click', '.lightbox-prev', function () { show(index - 1); });
    $box.on('click', '.lightbox-next', function () { show(index + 1); });
    $box.on('click', function (event) {
      if (event.target === this) close();
    });
    $(document).on('keydown', function (event) {
      if ($box.prop('hidden')) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') show(index - 1);
      if (event.key === 'ArrowRight') show(index + 1);
    });
  }

  window.BandGallery = { init: init };
})(jQuery);
