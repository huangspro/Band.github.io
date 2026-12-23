/*
 * Loads the four generated resource HTML files into the matching sections.
 * An empty file leaves its section hidden.
 */

$(function () {
  'use strict';

  var sections = ['hero', 'members', 'videos', 'music'];

  $.each(sections, function (_, name) {
    var $target = $('#' + name);

    $.get('resources/' + name + '.html')
      .done(function (html) {
        // Drop editing notes so an empty file stays empty on the page.
        var content = html.replace(/<!--[\s\S]*?-->/g, '').trim();
        $target.html(content);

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
