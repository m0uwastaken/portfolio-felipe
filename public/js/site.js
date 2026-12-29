(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const query = new URLSearchParams(location.search);
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Navegación privada */ } };
  const validLang = value => ["es", "en"].includes(value) ? value : null;

  // Aplicar las preferencias antes de pintar la portada.
  root.classList.add("js");
  root.lang = validLang(query.get("lang")) || validLang(read("lang")) ||
    (navigator.language.toLowerCase().startsWith("en") ? "en" : "es");
  const theme = read("theme");
  root.dataset.theme = ["light", "dark"].includes(theme) ? theme : (system.matches ? "dark" : "light");

  document.addEventListener("DOMContentLoaded", () => {
    const themeButton = document.getElementById("btn-theme");
    const languages = document.querySelectorAll("[data-lang]");
    const menu = document.getElementById("menu");
    const nav = document.getElementById("nav");
    const viewer = document.getElementById("viewer");

    function setTheme(dark) {
      root.dataset.theme = dark ? "dark" : "light";
      themeButton.setAttribute("aria-pressed", dark);
      document.querySelector('meta[name="theme-color"]').content =
        getComputedStyle(root).getPropertyValue("--paper").trim();
    }
    setTheme(root.dataset.theme === "dark");
    themeButton.addEventListener("click", () => {
      setTheme(root.dataset.theme !== "dark");
      save("theme", root.dataset.theme);
    });
    system.addEventListener("change", event => {
      if (!read("theme")) setTheme(event.matches);
    });

    // Traducir también los atributos que no pueden contener elementos data-l.
    const labels = [];
    for (const [key, attribute] of [["aria", "aria-label"], ["alt", "alt"]]) {
      document.querySelectorAll("[data-" + key + "-en]").forEach(node => {
        labels.push({ node, attribute, es: node.getAttribute(attribute), en: node.dataset[key + "En"] });
      });
    }
    function setLanguage(lang) {
      root.lang = lang;
      document.title = root.getAttribute("data-title-" + lang);
      languages.forEach(button => button.setAttribute("aria-pressed", button.dataset.lang === lang));
      labels.forEach(label => label.node.setAttribute(label.attribute, label[lang]));
    }
    setLanguage(root.lang);
    languages.forEach(button => button.addEventListener("click", () => {
      setLanguage(button.dataset.lang);
      save("lang", root.lang);
      // Si se abrió un enlace con ?lang=, respetar el cambio también al recargar.
      if (query.has("lang") && location.protocol !== "file:") {
        query.set("lang", root.lang);
        history.replaceState(null, "", "?" + query + location.hash);
      }
    }));

    function setMenu(open) {
      menu.setAttribute("aria-expanded", open);
      nav.classList.toggle("open", open);
    }
    menu.addEventListener("click", () => {
      setMenu(!nav.classList.contains("open"));
      if (nav.classList.contains("open")) nav.querySelector("a").focus({ preventScroll: true });
    });
    nav.addEventListener("click", () => setMenu(false));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        menu.focus();
      }
    });
    document.addEventListener("click", event => {
      if (!event.target.closest(".masthead")) setMenu(false);
    });

    // Sin <dialog> se puede abrir el archivo desde su enlace normal.
    if (!viewer.showModal) return;
    const viewport = viewer.querySelector(".viewport");
    const image = viewport.querySelector("img");
    const zoom = document.getElementById("zoom");
    function setZoom(full) {
      viewport.classList.toggle("full", full);
      zoom.setAttribute("aria-pressed", full);
      viewport.scrollTo(0, 0);
    }
    document.querySelectorAll(".shot").forEach(link => link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      viewer.showModal();
      setZoom(false);
    }));
    zoom.addEventListener("click", () => setZoom(!viewport.classList.contains("full")));
    image.addEventListener("click", () => zoom.click());
    viewer.addEventListener("click", event => {
      if (event.target === viewer || event.target === viewport) viewer.close();
    });
  });
})();
