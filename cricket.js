// Tournament entry form. Nothing is stored: it opens WhatsApp with the entry filled in.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var err = $('err');
  function val(id) { return ($(id).value || '').trim(); }
  function phone(id) { return val(id).replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''); }
  function build() {
    var missing = [], first = null;
    function need(ok, id, label) { if (!ok) { missing.push(label); first = first || $(id); } $(id).setAttribute('aria-invalid', ok ? 'false' : 'true'); }
    need(val('team'), 'team', 'జట్టు పేరు');
    need(val('village'), 'village', 'గ్రామం, మండలం');
    need(val('captain'), 'captain', 'కెప్టెన్ పేరు');
    need(/^[6-9]\d{9}$/.test(phone('phone')), 'phone', 'సరైన 10 అంకెల ఫోన్ నంబర్');
    need(!val('phone2') || /^[6-9]\d{9}$/.test(phone('phone2')), 'phone2', 'మరో నంబర్ సరిచూడండి');
    need($('decl').checked, 'decl', 'ప్రవేశ రుసుము టిక్');
    if (missing.length) { err.hidden = false; err.textContent = 'దయచేసి సరిచేయండి: ' + missing.join(', '); first.focus(); return null; }
    err.hidden = true;
    var names = val('players').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    return ['సంక్రాంతి క్రికెట్ కప్ 2027 — జట్టు నమోదు',
      'జట్టు: ' + val('team'),
      'గ్రామం, మండలం: ' + val('village'),
      'కెప్టెన్: ' + val('captain'),
      'ఫోన్: ' + phone('phone') + (val('phone2') ? ', ' + phone('phone2') : ''),
      names.length ? 'ఆటగాళ్లు (' + names.length + '):\n' + names.map(function (n, i) { return (i + 1) + '. ' + n; }).join('\n') : 'ఆటగాళ్లు: తర్వాత చెప్తాం',
      'ప్రవేశ రుసుము ₹1,000 అని తెలుసు.'].join('\n');
  }
  $('f').addEventListener('submit', function (e) {
    e.preventDefault();
    var m = build(); if (!m) return;
    var to = (e.submitter && e.submitter.getAttribute('data-to')) || '919010683303';
    var url = 'https://wa.me/' + to + '?text=' + encodeURIComponent(m);
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (x) {} } else { location.href = url; } // blocked pop-up: open here
    $('sent').hidden = false;
  });
  $('copy').addEventListener('click', function () {
    var m = build(); if (!m) return;
    var b = $('copy');
    if (navigator.clipboard) navigator.clipboard.writeText(m).then(function () { b.textContent = '✓ కాపీ అయ్యింది'; }, function () {});
  });
})();
