(function () {
  var q = document.getElementById('q');
  var tlp = document.getElementById('f-tlp');
  var conf = document.getElementById('f-conf');
  var cards = Array.prototype.slice.call(document.querySelectorAll('#list .card'));
  var empty = document.getElementById('empty');

  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function apply() {
    var terms = norm(q.value).split(/\s+/).filter(Boolean);
    var shown = 0;
    cards.forEach(function (c) {
      var text = norm(c.dataset.text);
      var ok = terms.every(function (t) { return text.indexOf(t) !== -1; }) &&
        (!tlp.value || c.dataset.tlp.indexOf(tlp.value) === 0) &&
        (!conf.value || c.dataset.conf === conf.value);
      c.hidden = !ok;
      if (ok) shown++;
    });
    empty.hidden = shown !== 0;
  }

  [q, tlp, conf].forEach(function (el) { el.addEventListener('input', apply); });
})();
