/* Bandeau "site de démonstration" : le bouton × le masque jusqu'à la fermeture de l'onglet */
(function () {
  var KEY = "ga-demo-banner-closed";
  try { if (sessionStorage.getItem(KEY)) document.body.classList.add("demo-closed"); } catch (e) {}
  var btn = document.getElementById("demoClose");
  if (btn) btn.addEventListener("click", function () {
    document.body.classList.add("demo-closed");
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
  });
})();
