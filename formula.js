(function () {
  var SUB = "₀₁₂₃₄₅₆₇₈₉", SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  var CHEM = /(?<![A-Za-z])(?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*){2,}(?![A-Za-z0-9])/g;
  var POW = /([A-Za-z0-9)])\^(-?\d+)/g;
  function fix(s) {
    s = s.replace(CHEM, function (m) {
      return /\d/.test(m) ? m.replace(/\d/g, function (d) { return SUB[d]; }) : m;
    });
    return s.replace(POW, function (_, b, e) {
      return b + e.replace(/-/g, "⁻").replace(/\d/g, function (d) { return SUP[d]; });
    });
  }
  function run() {
    if (!document.body) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === "SCRIPT" || p === "STYLE" || p === "TEXTAREA" || p === "NOSCRIPT") continue;
      list.push(n);
    }
    list.forEach(function (t) {
      var v = fix(t.nodeValue);
      if (v !== t.nodeValue) t.nodeValue = v;
    });
  }
  var busy = false;
  function later() {
    if (busy) return;
    busy = true;
    requestAnimationFrame(function () { busy = false; run(); });
  }
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  run();
})();
