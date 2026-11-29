import { ciudades } from "../datos/capitales.js";
import { creditos } from "../datos/creditos.js";
import { creditosTarjetas } from "../datos/creditos-tarjetas.js";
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

function crearGrupo(titulo, fotos) {
  const lista = crear("ol");
  lista.className = "lista-creditos";
  lista.append(...fotos.filter(Boolean).map(crearFila));
  const grupo = crear("div");
  grupo.append(crear("h3", titulo), lista);
  return grupo;
}

function crearSeccionCiudad(ciudad) {
  const seccion = crear("section");
  const tarjetas = creditosTarjetas[ciudad.id];
  seccion.append(
    crear("h2", ciudad.nombre),
    crearGrupo("Galería", creditos[ciudad.id]),
    crearGrupo("Platos típicos", tarjetas.platos),
    crearGrupo("Transporte urbano", tarjetas.transporte),
  );
  return seccion;
}

document.querySelector("main").append(...ciudades.map(crearSeccionCiudad));
renderPie();
