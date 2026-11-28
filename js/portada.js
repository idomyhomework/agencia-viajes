import { ciudades } from "../datos/capitales.js";

const lista = document.querySelector("#lista-ciudades");

const elementos = ciudades.map((ciudad) => {
  const elemento = document.createElement("li");
  elemento.textContent = ciudad.nombre;
  return elemento;
});

lista.append(...elementos);
