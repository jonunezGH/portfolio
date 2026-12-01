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

// ---------- Aparición al hacer scroll ----------
const elementos = document.querySelectorAll(".seccion, .puesto, .tarjeta");

elementos.forEach((el) => el.classList.add("reveal"));

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);

elementos.forEach((el) => observador.observe(el));

