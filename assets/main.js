// Light/dark theme toggle.
// The starting theme is set by the inline script in <head> (saved choice, else system setting).
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.theme-toggle');
  var label = button && button.querySelector('.theme-label');
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function apply(theme) {
    root.dataset.theme = theme;
    if (!button) return;
    var next = theme === 'dark' ? 'light' : 'dark';
    button.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    button.title = 'Switch to ' + next + ' theme';
    label.textContent = next === 'dark' ? 'Dark' : 'Light';
  }

  function saved() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  apply(root.dataset.theme === 'dark' ? 'dark' : 'light');

  if (button) {
    button.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Follow system changes until the visitor picks a theme themselves.
  media.addEventListener('change', function (e) {
    if (!saved()) apply(e.matches ? 'dark' : 'light');
  });
})();
