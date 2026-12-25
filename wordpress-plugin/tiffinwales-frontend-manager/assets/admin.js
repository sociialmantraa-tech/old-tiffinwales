(function ($) {
  $(function () {
    var $switcher = $('.tw-store-switcher');
    var $storeBtns = $('.tw-store-card-tab');
    var $storePanels = $('.tw-store-panel');
    var $activeStoreInput = $('#tw-active-store-input');
    var $activeSubInput = $('#tw-active-sub-input');

    function activateSubTab(storeId, subId) {
      var $bar = $('.tw-subtabs[data-store-subtabs="' + storeId + '"]');
      var $btns = $bar.find('.tw-subtab');
      var $panels = $('.tw-subpanel[data-store-panel="' + storeId + '"]');

      if (!$panels.filter('[data-subpanel="' + subId + '"]').length) {
        subId = $btns.first().data('sub') || 'info';
      }

      $btns.removeClass('active');
      $btns.filter('[data-sub="' + subId + '"]').addClass('active');
      $panels.removeClass('active');
      $panels.filter('[data-subpanel="' + subId + '"]').addClass('active');
      $activeSubInput.val(subId);
    }

    function activateStore(storeId, preferredSub) {
      if (!$('#store-panel-' + storeId).length) storeId = 'cambridge';
      $storeBtns.removeClass('active');
      $storeBtns.filter('[data-store="' + storeId + '"]').addClass('active');
      $storePanels.removeClass('active');
      $('#store-panel-' + storeId).addClass('active');
      $activeStoreInput.val(storeId);

      var currentSub = preferredSub || $('.tw-subtabs[data-store-subtabs="' + storeId + '"] .tw-subtab.active').data('sub');
      activateSubTab(storeId, currentSub);
    }

    var initialStore = $switcher.data('initial-store') || 'cambridge';
    var initialSub = $switcher.data('initial-sub') || 'info';
    activateStore(initialStore, initialSub);

    $storeBtns.on('click', function () {
      activateStore($(this).data('store'));
    });

    $(document).on('click', '.tw-subtab', function () {
      var storeId = $(this).closest('.tw-subtabs').data('store-subtabs');
      activateSubTab(storeId, $(this).data('sub'));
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
