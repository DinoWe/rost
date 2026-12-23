// Hands the bank's answer to the Rost app on this phone. Nothing is stored or sent anywhere.
(function () {
  var query = new URLSearchParams(location.search);
  var answer = new URLSearchParams();
  ['code', 'state', 'error'].forEach(function (name) {
    var value = query.get(name);
    if (value) answer.set(name, value);
  });
  // Opened by hand, without an answer: there is nothing to hand over.
  if (!answer.has('state')) return;
  // The answer does not stay in the address bar or in the browser's history.
  history.replaceState(null, '', location.pathname);

  // Only the app with this package can receive it, even if another one takes the same scheme.
  var link = 'intent://bank?' + answer.toString() + '#Intent;scheme=rost;package=io.github.dinowe.mylife;end';
  var button = document.getElementById('open');
  button.href = link;
  button.hidden = false;
  document.getElementById('text').textContent = 'Dacă aplicația nu se deschide singură, apasă butonul.';
  // Once the page has loaded, so the button is there if the browser wants a tap first.
  window.addEventListener('load', function () { setTimeout(function () { location.href = link; }, 100); });
})();
