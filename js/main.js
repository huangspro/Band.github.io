/*
 * Loads the four resource HTML files into the matching sections of the page.
 * Elements with a data-text attribute are then filled from their text file.
 * An empty file, or one that only contains comments, leaves its section hidden.
 */

$(function () {
  'use strict';

  var sections = ['hero', 'members', 'videos', 'music'];

  // Fill every [data-text] element inside a loaded section from its text file.
  function loadText($scope) {
    $scope.find('[data-text]').each(function () {
      var $element = $(this);

      $.ajax({ url: $element.data('text'), dataType: 'text' })
        .done(function (text) {
          $element.text(text.trim());
        })
        .fail(function () {
          $element.addClass('load-error').text('Text could not be loaded.');
        });
    });
  }

  $.each(sections, function (_, name) {
    var $target = $('#' + name);

    $.get('resources/' + name + '.html')
      .done(function (html) {
        // Drop editing notes so a file with no real content stays empty.
        var content = html.replace(/<!--[\s\S]*?-->/g, '').trim();
        $target.html(content);
        loadText($target);

        // Use the band name as the browser tab title when it is present.
        if (name === 'hero') {
          var title = $target.find('.hero-name').first().text().trim();
          if (title) {
            document.title = title;
          }
        }
      })
      .fail(function () {
        $target.addClass('load-error').text('This section could not be loaded.');
      });
  });
});
