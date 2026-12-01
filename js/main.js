const boton = document.getElementById("idioma");
const textos = document.querySelectorAll("[data-en]");

// Guardamos el texto original en español de cada elemento
textos.forEach((el) => {
  el.dataset.es = el.textContent;
});

let idioma = "es";

boton.addEventListener("click", () => {
  idioma = idioma === "es" ? "en" : "es";

  textos.forEach((el) => {
    el.textContent = el.dataset[idioma];
  });

  document.documentElement.lang = idioma;
  boton.textContent = idioma === "es" ? "EN" : "ES";
});