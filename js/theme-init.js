// Se carga sin diferir en el <head> para aplicar el modo elegido antes de pintar la página
// y evitar un destello de luz en personas que prefieren baja luz.
(function () {
  document.documentElement.classList.add("js");
  try {
    var t = localStorage.getItem("estela-tema");
    if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
})();
