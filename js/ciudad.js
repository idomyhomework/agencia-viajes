import { ciudades } from "../datos/capitales.js";
import {
  renderFotos,
  renderInformacionGeneral,
  renderTarjetas,
  renderHoteles,
  renderTransporte,
  renderAvisoViaje,
} from "./secciones.js";

function obtenerCiudad() {
  const id = new URLSearchParams(location.search).get("id");
  return ciudades.find((ciudad) => ciudad.id === id);
}

function renderCabecera(ciudad) {
  document.title = `${ciudad.nombre} · Agencia de viajes IES Joan Coromines`;
  document.querySelector("#ciudad-nombre").textContent = ciudad.nombre;
  document.querySelector("#ciudad-pais").textContent = ciudad.pais;
}

function renderNoEncontrada() {
  document.querySelector("#ciudad-nombre").textContent = "Ciudad no encontrada";
  document.querySelector("main").hidden = true;
}

function renderSecciones(ciudad) {
  const seccion = (id) => document.querySelector(`#${id}`);
  renderFotos(seccion("fotos"), ciudad);
  renderInformacionGeneral(seccion("informacion-general"), ciudad);
  renderTarjetas(seccion("platos"), ciudad.platos_tipicos);
  renderHoteles(seccion("hoteles"), ciudad.hoteles);
  renderTarjetas(seccion("actividades"), ciudad.actividades);
  renderTransporte(seccion("transporte"), ciudad);
}

function init() {
  const ciudad = obtenerCiudad();

  if (!ciudad) {
    renderNoEncontrada();
    return;
  }

  renderCabecera(ciudad);
  renderAvisoViaje(document.querySelector("#aviso-viaje"), ciudad.aviso_viaje);
  renderSecciones(ciudad);
}

init();
