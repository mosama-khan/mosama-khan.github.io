// EN | DE switch: keep the visitor on the same project/degree (?id=…)
// and the same section (#projects …) when they change language.
(function () {
  var links = document.querySelectorAll('.lang-switch a:not(.active)');
  links.forEach(function (link) {
    var base = link.getAttribute('href').split(/[?#]/)[0];
    link.setAttribute('href', base + window.location.search + window.location.hash);
  });
})();
