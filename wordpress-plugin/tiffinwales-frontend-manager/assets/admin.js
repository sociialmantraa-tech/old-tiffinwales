(function ($) {
  $(function () {
    // Tab Switching
    var $tabs = $('.tw-tab');
    var $panels = $('.tw-tab-panel');
    var $activeInput = $('#tw-active-tab-input');

    function activateTab(tabId) {
      if (!$('#tab-' + tabId).length) tabId = 'locations';
      $tabs.removeClass('active');
      $tabs.filter('[data-tab="' + tabId + '"]').addClass('active');
      $panels.removeClass('active');
      $('#tab-' + tabId).addClass('active');
      $activeInput.val(tabId);
    }

    var initialTab = $('.tw-fm-tabs').data('initial-tab') || 'locations';
    activateTab(initialTab);

    $tabs.on('click', function () {
      activateTab($(this).data('tab'));
    });

    // WordPress Media Library Image Picker
    $(document).on('click', '.tw-media-btn', function (e) {
      e.preventDefault();
      var $btn = $(this);
      var $row = $btn.closest('.tw-media-row');
      var $input = $row.find('.tw-media-url');
      var $preview = $row.find('.tw-img-preview');

      var frame = wp.media({
        title: 'Select Image for Tiffin Wales Frontend',
        button: { text: 'Use This Image' },
        multiple: false
      });

      frame.on('select', function () {
        var attachment = frame.state().get('selection').first().toJSON();
        if (attachment && attachment.url) {
          $input.val(attachment.url);
          $preview.attr('src', attachment.url).css('opacity', '1');
        }
      });

      frame.open();
    });

    // Live preview update when URL is typed manually
    $(document).on('input', '.tw-media-url', function () {
      var val = $(this).val().trim();
      var $preview = $(this).closest('.tw-media-row').find('.tw-img-preview');
      if (val && (val.startsWith('http://') || val.startsWith('https://'))) {
        $preview.attr('src', val).css('opacity', '1');
      }
    });
  });
})(jQuery);
