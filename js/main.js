const boton = document.getElementById("idioma");
const textos = document.querySelectorAll("[data-en]");

textos.forEach((el) => {
  el.dataset.es = el.textContent.trim();
});

function cambiarTexto(el, texto) {
  const textoDirecto = Array.from(el.childNodes).filter(
    (nodo) => nodo.nodeType === Node.TEXT_NODE && nodo.textContent.trim()
  );

  if (textoDirecto.length === 1) {
    textoDirecto[0].textContent = texto;
  } else if (textoDirecto.length > 1) {
    textoDirecto[textoDirecto.length - 1].textContent = texto;
  } else if (!el.children.length) {
    el.textContent = texto;
  }
}

let idioma = "es";

boton.addEventListener("click", () => {
  idioma = idioma === "es" ? "en" : "es";

  textos.forEach((el) => {
    cambiarTexto(el, el.dataset[idioma]);
  });

  document.documentElement.lang = idioma;
  cambiarTexto(boton, idioma === "es" ? "EN" : "ES");
});