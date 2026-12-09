/* Routeur SPA basé sur le hash (#/page, #/etablissement/mon-hotel?x=y).
   Fonctionne sur tout hébergement statique et en ouvrant index.html directement. */
window.GA = window.GA || {};

GA.router = (function () {
  const routes = [];
  let cleanup = null;

  function parseQuery(qs) {
    const params = {};
    if (!qs) return params;
    qs.split("&").forEach((pair) => {
      const [k, v = ""] = pair.split("=");
      if (k) params[decodeURIComponent(k)] = decodeURIComponent(v);
    });
    return params;
  }

  function match(path) {
    for (const r of routes) {
      const m = path.match(r.regex);
      if (m) {
        const params = {};
        r.keys.forEach((k, i) => (params[k] = decodeURIComponent(m[i + 1])));
        return { view: r.view, params };
      }
    }
    return null;
  }

  function resolve() {
    const hash = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = hash.split("?");
    const found = match(path);
    const view = found ? found.view : GA.views.notfound;
    const params = Object.assign(parseQuery(qs), found ? found.params : {});
    const root = document.getElementById("app");

    if (typeof cleanup === "function") cleanup();
    cleanup = null;

    root.innerHTML = view.render(params);
    const title = typeof view.title === "function" ? view.title(params) : view.title;
    document.title = `${title} · Grand A Hôtels & Maisons d'hôtes`;
    if (view.mount) cleanup = view.mount(root, params);

    GA.app.onRouteChange(path, view, params);
  }

  return {
    // Exemple : add("/etablissement/:id", vue)
    add(pattern, view) {
      const keys = [];
      const regex = new RegExp("^" + pattern.replace(/:([a-z]+)/gi, (_, k) => { keys.push(k); return "([^/]+)"; }) + "/?$");
      routes.push({ regex, keys, view });
      return this;
    },
    start() {
      window.addEventListener("hashchange", resolve);
      resolve();
    }
  };
})();
