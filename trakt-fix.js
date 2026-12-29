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
  def(Array.prototype, 'flat', function (depth) {
    var d = depth === undefined ? 1 : depth;
    return this.reduce(function (a, v) {
      return a.concat(Array.isArray(v) && d > 0 ? v.flat(d - 1) : [v]);
    }, []);
  });
  def(Array.prototype, 'flatMap', function (fn, ctx) { return this.map(fn, ctx).flat(1); });

  // Load the KZuev fork and make the Client Secret optional
  var x = new XMLHttpRequest();
  x.open('GET', 'https://kzuev.github.io/Lampa-Trakt/trakttv.js');
  x.onload = function () {
    if (x.status !== 200) return console.error('trakt-fix: download failed ' + x.status);
    var code = x.responseText
      .split('!getClientId() || !getClientSecret()').join('!getClientId()')
      .split('client_secret: getClientSecret()').join('client_secret: getClientSecret() || undefined');
    var s = document.createElement('script');
    s.textContent = code;
    document.head.appendChild(s);
  };
  x.onerror = function () { console.error('trakt-fix: download failed'); };
  x.send();
})();
