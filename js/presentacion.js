// Presentación de Inicio: sale el logo en el centro, debajo se escribe la frase
// letra a letra y los dos se deslizan hasta su sitio. Se mueven copias; lo real no se toca.
const INICIO_TEXTO_MS = 400;
const ENTRE_LETRAS_MS = 20;
const APARICION_LETRA_MS = 120;
const PAUSA_FINAL_MS = 700;
const DURACION_VIAJE_MS = 800;
const DURACION_DESTAPE_MS = 400;
const ESPERA_MAXIMA_FUENTE_MS = 800;
const ESCALA_LOGO = 4.5;
const ALTO_MAXIMO_LOGO = 0.5; // parte del alto de la ventana
const SEPARACION_PX = 24;
const CURVA = "cubic-bezier(0.22, 1, 0.36, 1)";

const raiz = document.documentElement;

// Parte la frase en las mismas líneas que ocupa en la página.
function medirLineas(frase) {
  const nodo = frase.firstChild;
  if (!nodo?.textContent) return [];

  const lineas = [];
  const rango = document.createRange();

  for (const palabra of nodo.textContent.matchAll(/\S+/g)) {
    rango.setStart(nodo, palabra.index);
    rango.setEnd(nodo, palabra.index + palabra[0].length);
    const caja = rango.getBoundingClientRect();
    const linea = lineas.at(-1);

    if (linea && Math.abs(linea.caja.top - caja.top) < 2) {
      linea.texto += ` ${palabra[0]}`;
      linea.ancho = caja.right - linea.caja.left;
    } else {
      lineas.push({ texto: palabra[0], caja, ancho: caja.width });
    }
  }

  return lineas;
}

function presentar() {
  const logo = document.querySelector(".logo-campus img");
  const frase = document.querySelector(".contenido-video > p");
  let capa;
  let acabada = false;

  const gestos = ["pointerdown", "keydown", "wheel", "touchstart", "resize"];

  const acabar = () => {
    if (acabada) return;
    acabada = true;

    gestos.forEach((gesto) => window.removeEventListener(gesto, acabar));
    raiz.classList.remove("presentacion");
    capa?.remove();
  };

  if (!logo || !frase || window.scrollY > 0) {
    acabar();
    return;
  }

  // Cualquier gesto la salta.
  gestos.forEach((gesto) =>
    window.addEventListener(gesto, acabar, { passive: true }),
  );

  const empezar = () => {
    if (acabada) return;

    const lineas = medirLineas(frase);
    const estilo = getComputedStyle(frase);
    const cajaLogo = logo.getBoundingClientRect();
    const ancho = raiz.clientWidth;
    const escala = Math.min(
      ESCALA_LOGO,
      (ancho - SEPARACION_PX * 2) / cajaLogo.width,
      (window.innerHeight * ALTO_MAXIMO_LOGO) / cajaLogo.height,
    );
    const altoTotal = lineas.reduce(
      (suma, linea) => suma + linea.caja.height,
      cajaLogo.height * escala + SEPARACION_PX,
    );
    let arriba = (window.innerHeight - altoTotal) / 2;

    capa = document.createElement("div");
    capa.className = "presentacion-capa";
    capa.setAttribute("aria-hidden", "true");

    const piezas = [];
    const colocar = (elemento, caja, x, y, tamano) => {
      elemento.style.left = `${caja.left}px`;
      elemento.style.top = `${caja.top}px`;
      const centro = `translate(${x - caja.left}px, ${y - caja.top}px) scale(${tamano})`;
      elemento.style.transform = centro;
      capa.append(elemento);
      piezas.push({ elemento, centro });
    };

    const copiaLogo = logo.cloneNode();
    copiaLogo.alt = "";
    copiaLogo.loading = "eager";
    copiaLogo.style.width = `${cajaLogo.width}px`;
    colocar(
      copiaLogo,
      cajaLogo,
      (ancho - cajaLogo.width * escala) / 2,
      arriba,
      escala,
    );
    arriba += cajaLogo.height * escala + SEPARACION_PX;

    const letras = [];

    lineas.forEach((linea) => {
      const copia = document.createElement("span");
      copia.style.font = estilo.font;
      copia.style.letterSpacing = estilo.letterSpacing;
      copia.style.lineHeight = `${linea.caja.height}px`;

      for (const caracter of linea.texto) {
        const letra = document.createElement("span");
        letra.textContent = caracter;
        letras.push(letra);
        copia.append(letra);
      }

      colocar(copia, linea.caja, (ancho - linea.ancho) / 2, arriba, 1);
      arriba += linea.caja.height;
    });

    document.body.append(capa);
    copiaLogo.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: DURACION_DESTAPE_MS,
    });
    const escritura = letras.map((letra, posicion) =>
      letra.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: APARICION_LETRA_MS,
        delay: INICIO_TEXTO_MS + posicion * ENTRE_LETRAS_MS,
        fill: "backwards",
      }),
    );

    const viajar = () => {
      if (acabada) return;

      const viajes = piezas.map(({ elemento, centro }) => {
        elemento.style.transform = "none";
        return elemento.animate(
          [{ transform: centro }, { transform: "none" }],
          { duration: DURACION_VIAJE_MS, easing: CURVA },
        );
      });

      Promise.all(viajes.map((viaje) => viaje.finished)).then(() => {
        if (acabada) return;

        // Ya están en su sitio: se destapa la página.
        raiz.classList.remove("presentacion");
        capa
          .animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: DURACION_DESTAPE_MS,
            fill: "forwards",
          })
          .finished.then(acabar);
      });
    };

    // La pausa cuenta desde la última letra, aunque el navegador vaya con retraso.
    Promise.all(escritura.map((animacion) => animacion.finished)).then(() =>
      window.setTimeout(viajar, PAUSA_FINAL_MS),
    );
  };

  // Con la letra y el logo cargados, para medir bien.
  const recursos = Promise.all([
    document.fonts.ready,
    logo.decode().catch(() => undefined),
  ]);
  const esperaMaxima = new Promise((resolver) =>
    window.setTimeout(resolver, ESPERA_MAXIMA_FUENTE_MS),
  );
  Promise.race([recursos, esperaMaxima]).then(empezar);
}

if (raiz.classList.contains("presentacion")) presentar();
