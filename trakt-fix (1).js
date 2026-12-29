(function () {
  function def(obj, name, fn) {
    if (!obj[name]) Object.defineProperty(obj, name, { value: fn, configurable: true, writable: true });
  }
  def(Object, 'fromEntries', function (entries) {
    var o = {};
    Array.from(entries).forEach(function (e) { o[e[0]] = e[1]; });
    return o;
  });
  def(Object, 'entries', function (o) {
    return Object.keys(o).map(function (k) { return [k, o[k]]; });
  });
  def(Object, 'values', function (o) {
    return Object.keys(o).map(function (k) { return o[k]; });
  });
  function pad(s, len, ch) {
    var p = '';
    ch = ch === undefined ? ' ' : String(ch);
    while (ch && p.length < len - s.length) p += ch;
    return p.slice(0, Math.max(0, len - s.length));
  }
  def(String.prototype, 'padStart', function (len, ch) { return pad(String(this), len, ch) + this; });
  def(String.prototype, 'padEnd', function (len, ch) { return this + pad(String(this), len, ch); });
  def(Promise.prototype, 'finally', function (fn) {
    return this.then(
      function (v) { return Promise.resolve(fn()).then(function () { return v; }); },
      function (e) { return Promise.resolve(fn()).then(function () { throw e; }); }
    );
  });
  var s = document.createElement('script');
  s.src = 'https://lampame.github.io/main/TraktTV/TraktTV.js';
  document.head.appendChild(s);
})();
