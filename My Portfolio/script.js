
(function () {
  var b = document.getElementById('theme');
  var r = document.documentElement;

  function updateButton() {
    var dark = r.getAttribute('data-theme') === 'dark';

    b.textContent = dark ? '☀️' : '🌙';
    b.setAttribute(
      'aria-label',
      dark ? 'Switch to light theme' : 'Switch to dark theme'
    );
    b.setAttribute(
      'title',
      dark ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }

  try {
    var s = localStorage.getItem('theme');
    if (s) {
      r.setAttribute('data-theme', s);
    }
  } catch (e) {}

  updateButton();

  b.addEventListener('click', function () {
    var dark = r.getAttribute('data-theme')
      ? r.getAttribute('data-theme') === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;

    var n = dark ? 'light' : 'dark';

    r.setAttribute('data-theme', n);

    try {
      localStorage.setItem('theme', n);
    } catch (e) {}

    updateButton();
  });
})();
