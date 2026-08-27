const grid = document.getElementById("grid-galeria-campus");
const visor = document.getElementById("visor-galeria-campus");
const imagenVisor = document.getElementById("visor-imagen");
const contadorVisor = document.getElementById("visor-contador");
const descargarVisor = document.getElementById("visor-descargar");
const cerrarVisor = document.getElementById("visor-cerrar");
const fotos = [];
let indiceActual = 0;
let elementoAnterior = null;

function mostrarFoto(indice) {
  indiceActual = (indice + fotos.length) % fotos.length;
  const foto = fotos[indiceActual];
  imagenVisor.src = foto.original;
  imagenVisor.alt = foto.alt;
  contadorVisor.textContent = `${indiceActual + 1} de ${fotos.length}`;
  descargarVisor.href = foto.original;
  descargarVisor.download = `campus-${String(foto.dayNumber).padStart(2, "0")}-${String(foto.index).padStart(3, "0")}.jpg`;
}

function abrirVisor(indice) {
  elementoAnterior = document.activeElement;
  mostrarFoto(indice);
  visor.hidden = false;
  document.body.classList.add("visor-abierto");
  cerrarVisor.focus();
}

function cerrar() {
  visor.hidden = true;
  document.body.classList.remove("visor-abierto");
  elementoAnterior?.focus();
  elementoAnterior = null;
}

fetch("img/evento/manifest.json")
  .then((respuesta) => respuesta.json())
  .then((imagenes) => {
    imagenes.forEach((foto, indice) => {
      fotos.push(foto);
      const tarjeta = document.createElement("button");
      tarjeta.type = "button";
      tarjeta.className = "foto-galeria-campus";
      tarjeta.setAttribute("aria-label", `Abrir ${foto.alt}`);
      tarjeta.innerHTML = `<img src="${foto.thumbnail}" alt="${foto.alt}" loading="lazy" decoding="async">`;
      tarjeta.addEventListener("click", () => abrirVisor(indice));
      grid.appendChild(tarjeta);
    });
  });

document.getElementById("visor-anterior")?.addEventListener("click", () => mostrarFoto(indiceActual - 1));
document.getElementById("visor-siguiente")?.addEventListener("click", () => mostrarFoto(indiceActual + 1));
cerrarVisor?.addEventListener("click", cerrar);
visor?.addEventListener("click", (evento) => {
  if (evento.target === visor) cerrar();
});
document.addEventListener("keydown", (evento) => {
  if (!visor || visor.hidden) return;
  if (evento.key === "Escape") {
    evento.preventDefault();
    cerrar();
    return;
  }
  if (evento.key === "ArrowLeft") {
    evento.preventDefault();
    mostrarFoto(indiceActual - 1);
    return;
  }
  if (evento.key === "ArrowRight") {
    evento.preventDefault();
    mostrarFoto(indiceActual + 1);
    return;
  }
  if (evento.key === "Tab") {
    const elementosEnfocables = [...visor.querySelectorAll("button:not([disabled]), a[href]")];
    const primerElemento = elementosEnfocables[0];
    const ultimoElemento = elementosEnfocables[elementosEnfocables.length - 1];

    if (evento.shiftKey && document.activeElement === primerElemento) {
      evento.preventDefault();
      ultimoElemento.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimoElemento) {
      evento.preventDefault();
      primerElemento.focus();
    }
  }
});
