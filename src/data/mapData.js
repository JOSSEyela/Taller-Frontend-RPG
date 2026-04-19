export const mapData = [
  {
    "id": "entrada",
    "nombre": "Acceso a la Caverna",
    "descripcion": "Un antiguo arco de roca cubierto de musgo. El ambiente es helado.",
    "direcciones": { "norte": "pasillo", "sur": null, "este": null, "oeste": null }
  },
  {
    "id": "pasillo",
    "nombre": "Corredor de las Sombras",
    "descripcion": "Un corredor extenso con antorchas titilantes. Varias puertas se abren a los lados.",
    "direcciones": { "norte": "trono", "sur": "entrada", "este": "biblioteca", "oeste": "celda" }
  },
  {
    "id": "biblioteca",
    "nombre": "Biblioteca Antigua",
    "descripcion": "Estanterías repletas de libros viejos y cubiertos de polvo llenan el lugar.",
    "direcciones": { "norte": null, "sur": null, "este": null, "oeste": "pasillo" }
  },
  {
    "id": "celda",
    "nombre": "Celda Abandonada",
    "descripcion": "Un cuarto reducido y húmedo con extrañas marcas en las paredes.",
    "direcciones": { "norte": null, "sur": null, "este": "pasillo", "oeste": null }
  },
  {
    "id": "trono",
    "nombre": "Cámara del Trono",
    "descripcion": "Una sala imponente donde un trono hecho de huesos domina el espacio.",
    "direcciones": { "norte": null, "sur": "pasillo", "este": null, "oeste": null }
  }
];