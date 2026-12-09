// Idioma (es/en), tema (claro/oscuro) y visor de capturas. Sin dependencias.
(function () {
  var html = document.documentElement;
  var guardar = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var leer = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };

  // Idioma: ?lang=en manda; después lo guardado; después el del navegador.
  var param = new URLSearchParams(location.search).get("lang");
  var idioma = param || leer("lang") || ((navigator.language || "es").toLowerCase().indexOf("en") === 0 ? "en" : "es");
  if (idioma !== "en") idioma = "es";
  var ponerIdioma = function (l) {
    html.lang = l;
    document.title = html.getAttribute("data-title-" + l) || document.title;
    var b = document.getElementById("btn-lang");
    if (b) { b.textContent = l === "es" ? "EN" : "ES"; b.setAttribute("aria-label", l === "es" ? "View in English" : "Ver en castellano"); }
  };
  ponerIdioma(idioma);

  // Tema: lo guardado; si no, el del sistema.
  var tema = leer("theme");
  if (tema === "light" || tema === "dark") html.setAttribute("data-theme", tema);
  var oscuro = function () {
    var t = html.getAttribute("data-theme");
    return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  };

  document.addEventListener("DOMContentLoaded", function () {
    ponerIdioma(html.lang);
    var bl = document.getElementById("btn-lang");
    if (bl) bl.addEventListener("click", function () {
      var l = html.lang === "es" ? "en" : "es"; ponerIdioma(l); guardar("lang", l);
    });
    var bt = document.getElementById("btn-theme");
    if (bt) bt.addEventListener("click", function () {
      var t = oscuro() ? "light" : "dark"; html.setAttribute("data-theme", t); guardar("theme", t);
    });

    // Visor: clic en una captura la abre en grande.
    var dlg = document.getElementById("viewer");
    if (dlg && dlg.showModal) {
      var img = dlg.querySelector("img");
      document.querySelectorAll(".shot img").forEach(function (im) {
        im.parentElement.addEventListener("click", function () {
          img.src = im.currentSrc || im.src; img.alt = im.alt; dlg.showModal();
        });
      });
      dlg.addEventListener("click", function () { dlg.close(); });
    }
  });
})();
