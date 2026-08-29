(function () {
  'use strict';

  document.documentElement.classList.add('js');

  function initJournal() {
    var panels = Array.prototype.slice.call(document.querySelectorAll('[data-journal-panel]'));
    var controls = Array.prototype.slice.call(document.querySelectorAll('[data-journal-target]'));
    if (!panels.length || !controls.length) return;

    function showPanel() {
      var target = window.location.hash === '#life' ? 'life' : 'study';

      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-journal-panel') !== target;
      });

      controls.forEach(function (control) {
        var active = control.getAttribute('data-journal-target') === target;
        control.classList.toggle('is-active', active);
        if (active) control.setAttribute('aria-current', 'page');
        else control.removeAttribute('aria-current');
      });
    }

    showPanel();
    window.addEventListener('hashchange', showPanel);
  }

  document.addEventListener('DOMContentLoaded', initJournal);
}());
