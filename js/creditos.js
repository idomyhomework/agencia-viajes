import { ciudades } from "../datos/capitales.js";
import { creditos } from "../datos/creditos.js";
import { crear, crearEnlace } from "./secciones.js";
import { renderPie } from "./pie.js";

function crearFila(foto) {
  const fila = crear("li");
  const titulo = crear("strong");
  titulo.append(crearEnlace(foto.url_ficha, foto.titulo));
  const detalle = crear("span", `${foto.autor} · `);
  detalle.append(crearEnlace(foto.url_licencia, foto.licencia));
  fila.append(titulo, detalle);
  return fila;
}

function crearSeccionCiudad(ciudad) {
  const seccion = crear("section");
  const lista = crear("ol");
  lista.className = "lista-creditos";
  lista.append(...creditos[ciudad.id].map(crearFila));
  seccion.append(crear("h2", ciudad.nombre), lista);
  return seccion;
}

document.querySelector("main").append(...ciudades.map(crearSeccionCiudad));
renderPie();
