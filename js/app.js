import "./presentacion.js";

const diasElemento = document.getElementById("dias");
const horasElemento = document.getElementById("horas");
const minutosElemento = document.getElementById("minutos");
const segundosElemento = document.getElementById("segundos");

if (diasElemento && horasElemento && minutosElemento && segundosElemento) {
  const fechaCampus = new Date("2026-07-13T00:00:00-03:00").getTime();
  let intervaloCuentaRegresiva;

  function actualizarCuentaRegresiva() {
    const ahora = new Date().getTime();
    const diferencia = fechaCampus - ahora;

    if (diferencia <= 0) {
      diasElemento.textContent = "00";
      horasElemento.textContent = "00";
      minutosElemento.textContent = "00";
      segundosElemento.textContent = "00";

      if (intervaloCuentaRegresiva) {
        clearInterval(intervaloCuentaRegresiva);
      }

      return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    diasElemento.textContent = String(dias).padStart(2, "0");
    horasElemento.textContent = String(horas).padStart(2, "0");
    minutosElemento.textContent = String(minutos).padStart(2, "0");
    segundosElemento.textContent = String(segundos).padStart(2, "0");
  }

  actualizarCuentaRegresiva();
  intervaloCuentaRegresiva = setInterval(actualizarCuentaRegresiva, 1000);
}

const menuToggle = document.getElementById("menu-toggle");
const inicioNav = document.getElementById("inicio-nav");

if (menuToggle && inicioNav) {
  menuToggle.addEventListener("click", () => {
    const menuAbierto = inicioNav.classList.toggle("menu-abierto");
    menuToggle.setAttribute("aria-expanded", String(menuAbierto));
    menuToggle.setAttribute("aria-label", menuAbierto ? "Cerrar menú" : "Abrir menú");
  });
}

// Video de Inicio a camara lenta: 1 es la velocidad normal
const VELOCIDAD_VIDEO = 0.7;
const videoFondo = document.querySelector(".video-fondo");

if (videoFondo) {
  // defaultPlaybackRate la mantiene si el navegador vuelve a cargar el video
  videoFondo.defaultPlaybackRate = VELOCIDAD_VIDEO;
  videoFondo.playbackRate = VELOCIDAD_VIDEO;

  // Si el movil bloquea el arranque automatico (ahorro de bateria o de datos),
  // el video empieza con el primer toque en la pantalla
  const reproducirVideo = () => {
    if (videoFondo.paused) videoFondo.play().catch(() => {});
  };
  videoFondo.muted = true;
  reproducirVideo();
  document.addEventListener("touchend", reproducirVideo, { passive: true });
  document.addEventListener("click", reproducirVideo);
}
