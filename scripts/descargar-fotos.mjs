// Herramienta de desarrollo (no forma parte de la app).
// Descarga las fotos de Wikimedia Commons a img/<id>/ y genera datos/creditos.js.
// Uso: node scripts/descargar-fotos.mjs

import path from "node:path";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";

const RAIZ = path.resolve(import.meta.dirname, "..");
const RUTA_DATOS = path.join(RAIZ, "datos", "capitales_europa.json");
const CARPETA_IMG = path.join(RAIZ, "img");
const API_COMMONS = "https://commons.wikimedia.org/w/api.php";
const RUTA_CREDITOS = path.join(RAIZ, "datos", "creditos.js");

const ANCHO_GALERIA = 1280;
const ANCHO_FONDO = 1920;
const PAUSA_MS = 500;
const USER_AGENT =
  "AgenciaViajesIES/1.0 (proyecto educativo; https://github.com/idomyhomework/agencia-viajes)";

// Fotos cuyo autor no se extrae bien de la API; revisado a mano en su ficha de Commons.
const AUTORES_MANUALES = {
  // «Artist» trae una tabla bilingüe; el autor pide citarlo así:
  "File:Wilanów_Palace.jpg": "Przemysław Jahr / Wikimedia Commons",
};

async function leerCiudades() {
  const texto = await readFile(RUTA_DATOS, "utf8");
  return JSON.parse(texto).ciudades;
}

function tituloEnCommons(urlFicha) {
  const ultimoTramo = new URL(urlFicha).pathname.split("/").pop();
  const titulo = decodeURIComponent(ultimoTramo);
  if (!titulo.startsWith("File:")) {
    throw new Error(`url_ficha no apunta a un fichero de Commons: ${urlFicha}`);
  }
  return titulo;
}

async function consultarCommons(titulo, ancho) {
  const parametros = new URLSearchParams({
    action: "query",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiextmetadatafilter: "Artist|Attribution|LicenseShortName|LicenseUrl",
    iiurlwidth: String(ancho),
    titles: titulo,
    format: "json",
    formatversion: "2",
  });

  const respuesta = await fetch(`${API_COMMONS}?${parametros}`, {
    headers: { "User-Agent": USER_AGENT },
  });
  if (!respuesta.ok) {
    throw new Error(`la API respondió ${respuesta.status}`);
  }

  const datos = await respuesta.json();
  const pagina = datos.query.pages[0];
  if (pagina.missing || !pagina.imageinfo) {
    throw new Error("el fichero no existe en Commons");
  }

  const info = pagina.imageinfo[0];
  const meta = info.extmetadata ?? {};
  return {
    urlDescarga: info.thumburl,
    autorHtml: meta.Attribution?.value || meta.Artist?.value || "",
    licencia: meta.LicenseShortName?.value ?? "",
    urlLicencia: meta.LicenseUrl?.value ?? "",
  };
}

function textoPlano(html) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

async function existe(ruta) {
  try {
    await access(ruta);
    return true;
  } catch {
    return false;
  }
}

function esperar(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

async function descargar(url, destino) {
  const respuesta = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!respuesta.ok) {
    throw new Error(`la descarga respondió ${respuesta.status}`);
  }
  const bytes = Buffer.from(await respuesta.arrayBuffer());
  await writeFile(destino, bytes);
}

function autorDe(foto, info) {
  const manual = AUTORES_MANUALES[tituloEnCommons(foto.url_ficha)];
  return manual ?? (textoPlano(info.autorHtml) || "Autor desconocido");
}

function crearCredito(ciudad, foto, numero, info) {
  return {
    archivo: `img/${ciudad.id}/${numero}.jpg`,
    titulo: foto.titulo,
    autor: autorDe(foto, info),
    licencia: info.licencia,
    url_licencia: info.urlLicencia,
    url_ficha: foto.url_ficha,
  };
}

async function escribirCreditos(creditos) {
  const contenido =
    "// Generado por scripts/descargar-fotos.mjs. No editar a mano.\n" +
    `export const creditos = ${JSON.stringify(creditos, null, 2)};\n`;
  await writeFile(RUTA_CREDITOS, contenido, "utf8");
}

async function guardarFoto(ciudad, foto, numero) {
  const carpeta = path.join(CARPETA_IMG, ciudad.id);
  const destino = path.join(carpeta, `${numero}.jpg`);
  const info = await consultarCommons(
    tituloEnCommons(foto.url_ficha),
    ANCHO_GALERIA,
  );

  if (await existe(destino)) {
    console.log(`= ${ciudad.id}/${numero}.jpg ya existe`);
  } else {
    await mkdir(carpeta, { recursive: true });
    await descargar(info.urlDescarga, destino);
    console.log(`↓ ${ciudad.id}/${numero}.jpg`);
  }
  await esperar(PAUSA_MS);
  return info;
}

async function guardarFondo(ciudad, foto) {
  const carpeta = path.join(CARPETA_IMG, ciudad.id);
  const destino = path.join(carpeta, "fondo.jpg");

  if (await existe(destino)) {
    console.log(`= ${ciudad.id}/fondo.jpg ya existe`);
    return;
  }
  const info = await consultarCommons(
    tituloEnCommons(foto.url_ficha),
    ANCHO_FONDO,
  );
  await mkdir(carpeta, { recursive: true });
  await descargar(info.urlDescarga, destino);
  console.log(`↓ ${ciudad.id}/fondo.jpg`);
  await esperar(PAUSA_MS);
}

function informarFallo(ciudad, foto, error) {
  console.error(`✗ ${ciudad.nombre} · «${foto.titulo}»: ${error.message}`);
}

async function main() {
  const ciudades = await leerCiudades();
  const creditos = {};
  let fallos = 0;

  for (const ciudad of ciudades) {
    const creditosCiudad = [];
    for (const [indice, foto] of ciudad.fotos.entries()) {
      try {
        const info = await guardarFoto(ciudad, foto, indice + 1);
        creditosCiudad.push(crearCredito(ciudad, foto, indice + 1, info));
      } catch (error) {
        informarFallo(ciudad, foto, error);
        fallos += 1;
      }
    }
    creditos[ciudad.id] = creditosCiudad;
    try {
      await guardarFondo(ciudad, ciudad.fotos[0]);
    } catch (error) {
      informarFallo(ciudad, ciudad.fotos[0], error);
      fallos += 1;
    }
  }

  if (fallos > 0) {
    console.error(
      `Terminado con ${fallos} fallo(s). Revísalos y vuelve a ejecutar.`,
    );
    console.error("datos/creditos.js no se ha actualizado.");
    process.exitCode = 1;
  } else {
    await escribirCreditos(creditos);
    console.log("Todas las fotos están en disco. datos/creditos.js generado.");
  }
}

main().catch((error) => {
  console.error("Error fatal:", error.message);
  process.exitCode = 1;
});
