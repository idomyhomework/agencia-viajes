import { crear } from "./secciones.js";

const CONTACTO = {
  nombre: "Agencia de viajes IES Joan Coromines",
  direccion: "IES Joan Coromines · Benicarló (Castellón)",
  correo: "agencia.viajes@iesjoancoromines.es",
  telefono: "964 00 00 00",
};

const AVISO_PRECIOS =
  "Los precios de los hoteles son orientativos: proceden de tarifas publicadas en buscadores en la fecha indicada y pueden variar al reservar.";

function crearBloque(titulo, ...contenido) {
  const bloque = crear("div");
  bloque.append(crear("h2", titulo), ...contenido);
  return bloque;
}

function crearEnlaceSimple(href, texto) {
  const enlace = crear("a", texto);
  enlace.href = href;
  return enlace;
}

function bloqueContacto() {
  const correo = crear("p");
  correo.append(crearEnlaceSimple(`mailto:${CONTACTO.correo}`, CONTACTO.correo));
  const telefono = crear("p");
  telefono.append(
    crearEnlaceSimple(`tel:${CONTACTO.telefono.replaceAll(" ", "")}`, CONTACTO.telefono),
  );
  return crearBloque(
    "Contacto",
    crear("p", CONTACTO.nombre),
    crear("p", CONTACTO.direccion),
    correo,
    telefono,
  );
}

function bloqueCreditos() {
  const enlace = crear("p");
  enlace.append(crearEnlaceSimple("creditos.html", "Créditos de las fotografías"));
  return crearBloque(
    "Imágenes",
    crear("p", "Fotografías de Wikimedia Commons con licencias libres."),
    enlace,
  );
}

export function renderPie() {
  const pie = crear("footer");
  pie.id = "contacto";
  pie.className = "pie";
  pie.append(
    bloqueContacto(),
    crearBloque("Precios", crear("p", AVISO_PRECIOS)),
    bloqueCreditos(),
  );
  document.body.append(pie);
}
