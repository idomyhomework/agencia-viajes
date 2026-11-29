import { ciudades } from "../datos/capitales.js";
import { crear } from "./secciones.js";
import { renderPie } from "./pie.js";

const TARJETAS_VISIBLES = 3;
const UMBRAL_SWIPE = 50;
const fondos = document.querySelector("#fondos");
const nombre = document.querySelector("#nombre-ciudad");
const descripcion = document.querySelector("#descripcion-ciudad");
const explorar = document.querySelector("#explorar");
const tarjetas = document.querySelector("#tarjetas");
const puntos = document.querySelector("#puntos");
const slider = document.querySelector("#slider");

let activa = 0;

function primeraFrase(texto) {
  const fin = texto.indexOf(". ");
  return fin === -1 ? texto : texto.slice(0, fin + 1);
}

function crearFondo(ciudad) {
  const imagen = crear("img");
  imagen.src = `img/${ciudad.id}/fondo.jpg`;
  imagen.alt = "";
  imagen.className = "fondo";
  return imagen;
}

function crearPunto(ciudad, indice) {
  const punto = crear("button");
  punto.type = "button";
  punto.className = "punto";
  punto.setAttribute("aria-label", `Ir a ${ciudad.nombre}`);
  punto.addEventListener("click", () => mostrar(indice));
  return punto;
}

function crearTarjeta(indice) {
  const ciudad = ciudades[indice];
  const tarjeta = crear("button");
  tarjeta.type = "button";
  tarjeta.className = "tarjeta";
  const imagen = crear("img");
  imagen.src = `img/${ciudad.id}/1.jpg`;
  imagen.alt = "";
  tarjeta.append(imagen, crear("span", ciudad.nombre));
  tarjeta.addEventListener("click", () => mostrar(indice));
  return tarjeta;
}

function siguientes(indice) {
  return Array.from(
    { length: TARJETAS_VISIBLES },
    (_, paso) => (indice + paso + 1) % ciudades.length,
  );
}

function marcarActivo(contenedor, indice) {
  [...contenedor.children].forEach((elemento, posicion) => {
    elemento.classList.toggle("activo", posicion === indice);
  });
}

function mostrar(indice) {
  activa = (indice + ciudades.length) % ciudades.length;
  const ciudad = ciudades[activa];

  nombre.textContent = ciudad.nombre;
  descripcion.textContent = primeraFrase(
    ciudad.informacion_general.descripcion,
  );
  explorar.href = `ciudad.html?id=${ciudad.id}`;

  marcarActivo(fondos, activa);
  marcarActivo(puntos, activa);
  tarjetas.replaceChildren(...siguientes(activa).map(crearTarjeta));
}

function alPulsarTecla(evento) {
  if (evento.key === "ArrowRight") {
    mostrar(activa + 1);
  } else if (evento.key === "ArrowLeft") {
    mostrar(activa - 1);
  }
}

let inicioToque = 0;

function alEmpezarToque(evento) {
  inicioToque = evento.changedTouches[0].clientX;
}

function alTerminarToque(evento) {
  const distancia = evento.changedTouches[0].clientX - inicioToque;
  if (Math.abs(distancia) < UMBRAL_SWIPE) {
    return;
  }
  mostrar(distancia < 0 ? activa + 1 : activa - 1);
}

fondos.append(...ciudades.map(crearFondo));
puntos.append(...ciudades.map(crearPunto));
mostrar(0);
renderPie();

document.addEventListener("keydown", alPulsarTecla);
slider.addEventListener("touchstart", alEmpezarToque, { passive: true });
slider.addEventListener("touchend", alTerminarToque);
