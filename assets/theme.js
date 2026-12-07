(function () {
  var KEY = 'ar-theme';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() {
    try { var v = localStorage.getItem(KEY); return (v === 'light' || v === 'dark') ? v : null; }
    catch (e) { return null; }
  }

  function paint(mode) {
    root.dataset.theme = mode;
    var buttons = document.querySelectorAll('[data-theme-btn]');
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute('data-theme-btn') === mode;
      buttons[i].classList.toggle('on', on);
      buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  var buttons = document.querySelectorAll('[data-theme-btn]');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
      var mode = this.getAttribute('data-theme-btn');
      try { localStorage.setItem(KEY, mode); } catch (e) {}
      paint(mode);
    });
  }

  paint(stored() || root.dataset.theme || 'light');

  if (mq) {
    var onSystem = function (e) {
      if (!stored()) paint(e.matches ? 'dark' : 'light');
    };
    if (mq.addEventListener) mq.addEventListener('change', onSystem);
    else if (mq.addListener) mq.addListener(onSystem);
  }
})();
