// Keeps the address out of the page source; assembled only on click.
(function () {
  var btn = document.getElementById('contact-btn');
  if (!btn) return;
  var encoded = 'W3JlbW92ZWRd=';

  btn.addEventListener('click', function () {
    window.location.href = 'mailto:' + atob(encoded);
  });
})();
