import { creditos } from "../datos/creditos.js";

export function crear(etiqueta, texto) {
  const elemento = document.createElement(etiqueta);
  if (texto !== undefined) {
    elemento.textContent = texto;
  }
  return elemento;
}

export function crearEnlace(url, texto) {
  const enlace = crear("a", texto);
  enlace.href = url;
  enlace.target = "_blank";
  enlace.rel = "noopener";
  return enlace;
}

function crearLista(elementos) {
  const lista = crear("ul");
  lista.append(...elementos);
  return lista;
}
function crearRejilla(elementos) {
  const rejilla = crear("div");
  rejilla.className = "rejilla";
  rejilla.append(...elementos);
  return rejilla;
}

export function renderFotos(seccion, ciudad) {
  const figuras = ciudad.fotos.map((foto, indice) => {
    const figura = crear("figure");
    const imagen = crear("img");
    imagen.src = `img/${ciudad.id}/${indice + 1}.jpg`;
    imagen.alt = foto.titulo;
    imagen.loading = "lazy";
    const pie = crear("figcaption", foto.titulo);
    const autoria = crear("small", `Foto: ${creditos[ciudad.id][indice].autor}`);
    pie.append(autoria);
    figura.append(imagen, pie);
    return figura;
  });
  const galeria = crear("div");
  galeria.className = "galeria";
  galeria.append(...figuras);
  seccion.append(galeria);
}

function datosGenerales(info) {
  const poblacion = `${info.poblacion.valor.toLocaleString("es-ES")} habitantes (${info.poblacion.año})`;
  const datos = [
    ["Población", poblacion],
    ["Idioma", info.idioma],
    ["Moneda", info.moneda],
    ["Huso horario", info.huso_horario],
  ];
  if (info.superficie_km2 !== undefined) {
    datos.push([
      "Superficie",
      `${info.superficie_km2.toLocaleString("es-ES")} km²`,
    ]);
  }
  if (info.fundacion !== undefined) {
    datos.push(["Fundación", String(info.fundacion)]);
  }
  if (info.primera_mencion !== undefined) {
    datos.push(["Primera mención", String(info.primera_mencion)]);
  }
  return datos;
}

export function renderDatosRapidos(lista, info) {
  for (const [etiqueta, valor] of datosGenerales(info)) {
    const dato = crear("div");
    dato.append(crear("dt", etiqueta), crear("dd", valor));
    lista.append(dato);
  }
}

export function renderInformacionGeneral(seccion, ciudad) {
  const info = ciudad.informacion_general;

  const enlaces = info.enlaces.map((url) => {
    const elemento = crear("li");
    elemento.append(crearEnlace(url, url));
    return elemento;
  });

  seccion.append(
    crear("p", info.descripcion),
    crear("h3", "Enlaces oficiales"),
    crearLista(enlaces),
  );
}

function crearFotoTarjeta(credito) {
  const figura = crear("figure");
  figura.className = "tarjeta-foto";
  const imagen = crear("img");
  imagen.src = credito.archivo;
  imagen.alt = credito.titulo;
  imagen.loading = "lazy";
  figura.append(imagen, crear("figcaption", `Foto: ${credito.autor}`));
  return figura;
}

export function renderTarjetas(seccion, elementos, fotos = []) {
  const tarjetas = elementos.map((elemento, indice) => {
    const tarjeta = crear("article");
    if (fotos[indice]) {
      tarjeta.append(crearFotoTarjeta(fotos[indice]));
    }
    tarjeta.append(
      crear("h3", elemento.nombre),
      crear("p", elemento.descripcion),
      crearEnlace(elemento.enlace, "Más información"),
    );
    return tarjeta;
  });
  seccion.append(crearRejilla(tarjetas));
}

export function renderHoteles(seccion, hoteles) {
  const tarjetas = hoteles.map((hotel) => {
    const tarjeta = crear("article");
    const precio = crear(
      "p",
      `${hotel.precio_noche_por_persona_eur_aprox} € por persona y noche`,
    );
    precio.className = "precio";
    const detalle = crear("p", `Tarifa: ${hotel.fechas_de_la_tarifa} · `);
    detalle.append(crearEnlace(hotel.fuente, "Fuente"));
    tarjeta.append(crear("h3", hotel.nombre), precio, detalle);
    return tarjeta;
  });
  seccion.append(crearRejilla(tarjetas));
}

export function renderTransporte(seccion, ciudad, fotos) {
  renderTarjetas(seccion, ciudad.transporte_urbano, fotos);
  seccion.append(crear("p", ciudad.nota_transporte));
}

const ICONO_ADVERTENCIA = `
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 2.5 1.5 21h21L12 2.5Z" fill="currentColor"/>
    <path d="M12 9v5.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="12" cy="17.6" r="1.4" fill="#fff"/>
  </svg>`;

export function renderAvisoViaje(banner, aviso) {
  if (aviso === undefined) {
    return;
  }
  const icono = crear("span");
  icono.className = "aviso-icono";
  icono.innerHTML = ICONO_ADVERTENCIA;

  const contenido = crear("div");
  contenido.className = "aviso-contenido";
  const titulo = crear("strong", "Aviso de viaje");
  titulo.className = "aviso-titulo";
  const enlace = crearEnlace(aviso.fuente, "Fuente oficial →");
  enlace.className = "aviso-enlace";
  contenido.append(titulo, crear("p", aviso.texto), enlace);

  banner.append(icono, contenido);
  banner.hidden = false;
}
