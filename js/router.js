/* Routeur SPA basé sur le hash (#/page).
   Fonctionne sur tout hébergement statique et en ouvrant index.html directement. */
window.GA = window.GA || {};

GA.router = (function () {
  var routes = {};
  var cleanup = null;

  function parse() {
    var hash = location.hash.replace(/^#/, "") || "/";
    var parts = hash.split("?");
    var params = {};
    if (parts[1]) {
      parts[1].split("&").forEach(function (pair) {
        var kv = pair.split("=");
        params[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || "");
      });
    }
    return { path: parts[0], params: params };
  }

  function resolve() {
    var r = parse();
    var view = routes[r.path] || GA.views.notfound;
    var root = document.getElementById("app");

    if (typeof cleanup === "function") cleanup();
    cleanup = null;

    root.innerHTML = view.render(r.params);
    document.title = view.title + " · Grand A Hôtel & Maison d'hôtes";
    if (view.mount) cleanup = view.mount(root, r.params);

    GA.app.onRouteChange(r.path, view);
  }

  return {
    add: function (path, view) { routes[path] = view; return this; },
    start: function () {
      window.addEventListener("hashchange", resolve);
      resolve();
    }
  };
})();
