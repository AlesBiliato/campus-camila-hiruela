// Decide, antes de pintar Inicio, si toca la presentación (logo y frase en el centro).
// Va aparte y sin "module" para que no se vea la web un instante antes de taparla.
(function () {
  var raiz = document.documentElement;

  try {
    // No sale: con un enlace a una sección, con "reducir movimiento" o si ya se vio en esta visita.
    if (location.hash) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("presentacion")) return;
    sessionStorage.setItem("presentacion", "vista");
  } catch (error) {
    return;
  }

  raiz.classList.add("presentacion");

  // Red de seguridad: si algo fallara, la web se destapa sola.
  setTimeout(function () {
    raiz.classList.remove("presentacion");
  }, 7000);
})();
