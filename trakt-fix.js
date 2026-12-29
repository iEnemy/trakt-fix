(function () {
  if (!Object.fromEntries) {
    Object.fromEntries = function (entries) {
      var obj = {};
      Array.from(entries).forEach(function (e) {
        obj[e[0]] = e[1];
      });
      return obj;
    };
  }
  var s = document.createElement('script');
  s.src = 'https://lampame.github.io/main/TraktTV/TraktTV.js';
  document.head.appendChild(s);
})();
