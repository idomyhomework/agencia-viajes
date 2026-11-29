// Herramienta de desarrollo (no forma parte de la app).
// Busca en Wikimedia Commons una foto para cada plato típico y cada medio de
// transporte, la descarga a img/<id>/platos|transporte/<n>.jpg y genera
// datos/creditos-tarjetas.js con autor y licencia.
// Uso: node scripts/descargar-fotos-tarjetas.mjs

import path from "node:path";
import { access, mkdir, writeFile } from "node:fs/promises";
import { ciudades } from "../datos/capitales.js";

const RAIZ = path.resolve(import.meta.dirname, "..");
const CARPETA_IMG = path.join(RAIZ, "img");
const RUTA_CREDITOS = path.join(RAIZ, "datos", "creditos-tarjetas.js");
const API_COMMONS = "https://commons.wikimedia.org/w/api.php";
const ANCHO = 800;
const RESULTADOS_POR_BUSQUEDA = 10;
const PAUSA_MS = 500;
const USER_AGENT =
  "AgenciaViajesIES/1.0 (proyecto educativo; https://github.com/idomyhomework/agencia-viajes)";
const LICENCIAS_LIBRES = /^(CC|Public domain|FAL|GFDL|PD)/i;

// Búsqueda en Commons para cada tarjeta, en el mismo orden que en los datos.
const BUSQUEDAS = {
  moscu: {
    platos: ["borscht soup bowl", "pelmeni plate", "blini pancakes", "beef stroganoff", "pirozhki", "Olivier salad"],
    transporte: ["Moscow Metro train station", "Moscow Central Circle train", "Moscow Central Diameters train", "Moscow electric bus", "Moscow tram Vityaz", "Moscow river tram boat"],
  },
  oslo: {
    platos: ["Fårikål", "kjøttkaker", "raspeballer", "lutefisk", "fiskesuppe", "pinnekjøtt"],
    transporte: ["Oslo T-bane train", "Oslo tram", "Ruter bus Oslo", "Oslo ferry Nesodden", "Vy train Oslo", "Oslo Bysykkel"],
  },
  varsovia: {
    platos: ["pierogi ruskie", "bigos", "żurek", "gołąbki", "zapiekanka", "pączki"],
    transporte: ["Warsaw Metro train", "Warsaw tram", "Warsaw bus Solaris", "SKM Warszawa train", "Veturilo", "Warsaw taxi"],
  },
  londres: {
    platos: ["fish and chips", "pie and mash", "jellied eels", "Sunday roast", "full English breakfast", "bangers and mash"],
    transporte: ["London Underground train platform", "Elizabeth line train", "Docklands Light Railway train", "London double-decker bus", "Thames Clipper boat", "Santander Cycles London"],
  },
  berlin: {
    platos: ["Currywurst", "Döner kebab", "Eisbein", "Buletten", "Berliner Pfannkuchen", "Königsberger Klopse"],
    transporte: ["Berlin U-Bahn train", "Berlin S-Bahn train", "Berlin Straßenbahn tram", "BVG bus Berlin", "BVG ferry Wannsee", "Berlin bike sharing"],
  },
  riga: {
    platos: ["pelēkie zirņi", "rupjmaize", "Riga sprats", "pīrāgi Latvia", "sklandrausis", "maizes zupa"],
    transporte: ["Riga tram", "Riga trolleybus", "Rīgas Satiksme bus", "Riga minibus", "Riga train station electric train", "Rīgas Satiksme ticket"],
  },
};

// Correcciones tras revisar las fotos: "ciudad/tipo/n" → "File:…" exacto,
// o null si en Commons no hay ninguna foto adecuada (la tarjeta queda sin foto).
const ELECCIONES_MANUALES = {
  "moscu/platos/3": "File:Blini with sour cream and red caviar.jpg",
  "moscu/platos/6": "File:Russian Olivier salad.jpg",
  "oslo/transporte/6": "File:Oslo city bike share.jpg",
  "varsovia/transporte/1": "File:2024-07-19 Warsaw Metro Kondratowicza, Siemens Inspiro.jpg",
  "varsovia/transporte/2": "File:Tram in Warsaw, Pesa Jazz 134N n°3818.jpg",
  "londres/transporte/1": "File:A London Underground train at West Brompton station.jpg",
  "londres/transporte/4": "File:Routemaster bus on Oxford Street 2024-11-13.jpg",
  "berlin/platos/2": "File:Doener berlin kraeuter.jpg",
  "berlin/transporte/5": "File:Wannsee - Faehre Nach Kladow (Ferry to Kladow) - geo.hlipp.de - 36992.jpg",
  "riga/platos/2": "File:Market Bread, Riga, Latvia.jpg",
  "riga/platos/3": "File:Sprats.jpg",
  "riga/platos/6": null,
  "riga/transporte/4": "File:Bus in Riga, Volkswagen Crafter (2019).jpg",
  "riga/transporte/6": "File:Билет в рижский трамвай.jpg",
};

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

function esperar(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

async function existe(ruta) {
  try {
    await access(ruta);
    return true;
  } catch {
    return false;
  }
}

async function consultar(parametrosExtra) {
  const parametros = new URLSearchParams({
    action: "query",
    prop: "imageinfo",
    iiprop: "url|mime|extmetadata",
    iiextmetadatafilter: "Artist|Attribution|LicenseShortName|LicenseUrl",
    iiurlwidth: String(ANCHO),
    format: "json",
    formatversion: "2",
    ...parametrosExtra,
  });
  const respuesta = await fetch(`${API_COMMONS}?${parametros}`, {
    headers: { "User-Agent": USER_AGENT },
  });
  if (!respuesta.ok) {
    throw new Error(`la API respondió ${respuesta.status}`);
  }
  const datos = await respuesta.json();
  const paginas = datos.query?.pages ?? [];
  return paginas.sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
}

function esValida(pagina) {
  const info = pagina.imageinfo?.[0];
  const licencia = info?.extmetadata?.LicenseShortName?.value ?? "";
  return info?.mime === "image/jpeg" && LICENCIAS_LIBRES.test(licencia);
}

async function buscarFoto(clave, busqueda) {
  const manual = ELECCIONES_MANUALES[clave];
  const paginas = manual
    ? await consultar({ titles: manual })
    : await consultar({
        generator: "search",
        gsrsearch: `${busqueda} filetype:bitmap`,
        gsrnamespace: "6",
        gsrlimit: String(RESULTADOS_POR_BUSQUEDA),
      });
  const pagina = paginas.find(esValida);
  if (!pagina) {
    throw new Error(`sin resultados válidos para «${manual ?? busqueda}»`);
  }
  return pagina;
}

function crearCredito(archivo, elemento, pagina) {
  const meta = pagina.imageinfo[0].extmetadata;
  const autorHtml = meta.Attribution?.value || meta.Artist?.value || "";
  return {
    archivo,
    titulo: elemento.nombre,
    autor: textoPlano(autorHtml) || "Autor desconocido",
    licencia: meta.LicenseShortName.value,
    url_licencia: meta.LicenseUrl?.value ?? "",
    url_ficha: pagina.imageinfo[0].descriptionurl,
  };
}

async function guardarTarjeta(ciudad, tipo, elemento, indice) {
  const numero = indice + 1;
  const clave = `${ciudad.id}/${tipo}/${numero}`;
  if (ELECCIONES_MANUALES[clave] === null) {
    console.log(`– ${clave} sin foto (decidido a mano)`);
    return null;
  }
  const pagina = await buscarFoto(clave, BUSQUEDAS[ciudad.id][tipo][indice]);
  const carpeta = path.join(CARPETA_IMG, ciudad.id, tipo);
  const destino = path.join(carpeta, `${numero}.jpg`);

  if (await existe(destino)) {
    console.log(`= ${clave}.jpg ya existe`);
  } else {
    await mkdir(carpeta, { recursive: true });
    const respuesta = await fetch(pagina.imageinfo[0].thumburl, {
      headers: { "User-Agent": USER_AGENT },
    });
    if (!respuesta.ok) {
      throw new Error(`la descarga respondió ${respuesta.status}`);
    }
    await writeFile(destino, Buffer.from(await respuesta.arrayBuffer()));
    console.log(`↓ ${clave}.jpg  ←  ${pagina.title}`);
  }
  await esperar(PAUSA_MS);
  return crearCredito(`img/${clave}.jpg`, elemento, pagina);
}

async function procesarCiudad(ciudad) {
  const resultado = { platos: [], transporte: [] };
  let fallos = 0;
  const grupos = [
    ["platos", ciudad.platos_tipicos],
    ["transporte", ciudad.transporte_urbano],
  ];
  for (const [tipo, elementos] of grupos) {
    for (const [indice, elemento] of elementos.entries()) {
      try {
        resultado[tipo].push(await guardarTarjeta(ciudad, tipo, elemento, indice));
      } catch (error) {
        console.error(`✗ ${ciudad.nombre} · «${elemento.nombre}»: ${error.message}`);
        resultado[tipo].push(null);
        fallos += 1;
      }
    }
  }
  return { resultado, fallos };
}

async function main() {
  const creditos = {};
  let fallos = 0;
  for (const ciudad of ciudades) {
    const procesada = await procesarCiudad(ciudad);
    creditos[ciudad.id] = procesada.resultado;
    fallos += procesada.fallos;
  }
  const contenido =
    "// Generado por scripts/descargar-fotos-tarjetas.mjs. No editar a mano.\n" +
    `export const creditosTarjetas = ${JSON.stringify(creditos, null, 2)};\n`;
  await writeFile(RUTA_CREDITOS, contenido, "utf8");
  console.log(`datos/creditos-tarjetas.js generado con ${fallos} hueco(s).`);
  if (fallos > 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error("Error fatal:", error.message);
  process.exitCode = 1;
});
