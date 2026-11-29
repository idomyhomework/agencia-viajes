import { ciudades } from "../datos/capitales.js";
import { creditosTarjetas } from "../datos/creditos-tarjetas.js";
import {
  renderFotos,
  renderInformacionGeneral,
  renderTarjetas,
  renderHoteles,
  renderTransporte,
  renderAvisoViaje,
  renderDatosRapidos,
} from "./secciones.js";
import { renderPie } from "./pie.js";

const UMBRAL_VISIBLE = 0.1;

function obtenerCiudad() {
  const id = new URLSearchParams(location.search).get("id");
  return ciudades.find((ciudad) => ciudad.id === id);
}

function renderCabecera(ciudad) {
  document.title = `${ciudad.nombre} · Agencia de viajes IES Joan Coromines`;
  document.querySelector("#ciudad-nombre").textContent = ciudad.nombre;
  document.querySelector("#ciudad-pais").textContent = ciudad.pais;
  document.querySelector("#ciudad-fondo").src = `img/${ciudad.id}/fondo.jpg`;
  renderDatosRapidos(
    document.querySelector("#datos-rapidos"),
    ciudad.informacion_general,
  );
}
function renderNoEncontrada() {
  document.querySelector("#ciudad-nombre").textContent = "Ciudad no encontrada";
  document.querySelector("main").hidden = true;
}

function renderSecciones(ciudad) {
  const seccion = (id) => document.querySelector(`#${id}`);
  const fotos = creditosTarjetas[ciudad.id];
  renderFotos(seccion("fotos"), ciudad);
  renderInformacionGeneral(seccion("informacion-general"), ciudad);
  renderTarjetas(seccion("platos"), ciudad.platos_tipicos, fotos.platos);
  renderHoteles(seccion("hoteles"), ciudad.hoteles);
  renderTarjetas(seccion("actividades"), ciudad.actividades);
  renderTransporte(seccion("transporte"), ciudad, fotos.transporte);
}

function animarSecciones() {
  const main = document.querySelector("main");
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: UMBRAL_VISIBLE },
  );

  main.classList.add("con-aparicion");
  main
    .querySelectorAll("section")
    .forEach((seccion) => observador.observe(seccion));
}

function init() {
  renderPie();
  const ciudad = obtenerCiudad();

  if (!ciudad) {
    renderNoEncontrada();
    return;
  }

  renderCabecera(ciudad);
  renderAvisoViaje(document.querySelector("#aviso-viaje"), ciudad.aviso_viaje);
  renderSecciones(ciudad);
  animarSecciones();
}

init();
