// ============================================================
//  CONFIGURACIÓN DE LA TIENDA — este es el único archivo que
//  hay que tocar para cambiar precios, productos o contacto.
// ============================================================

export const TIENDA = {
  nombre: "Hogar Fácil Colombia",
  // Número de WhatsApp de la tienda con código de país, sin espacios ni "+".
  // Ejemplo: "573001234567". Si queda vacío, el botón de WhatsApp no aparece.
  whatsapp: "",
  // Correo de atención que se muestra en las políticas. Vacío = no se muestra.
  correo: ""
};

// Cada producto:
//  id        → nombre corto sin espacios (se usa en la dirección de la página)
//  precio    → en pesos, sin puntos
//  antes     → precio tachado (opcional, 0 si no hay)
//  linkPago  → link de pago de Mercado Pago de ese producto. Vacío = "Muy pronto"
export const PRODUCTOS = [
  {
    id: "baston-plegable",
    nombre: "Bastón plegable de aluminio ajustable",
    categoria: "Hogar seguro",
    precio: 59900, antes: 69900, cinta: "Envío gratis",
    imagen: "baston.jpg",
    descripcion: [
      "Bastón liviano de aluminio que se dobla en secciones y cabe en un bolso.",
      "Altura ajustable y mango cómodo de sostener.",
      "Ideal para salir a caminar, viajar o tener a mano en casa."
    ],
    linkPago: "https://mpago.li/1eBJzmG"
  },
  {
    id: "tapete-diatomita",
    nombre: "Tapete de piedra diatomita absorbente",
    categoria: "Hogar seguro",
    precio: 69900, antes: 0, cinta: "Más vendido",
    imagen: "tapete.jpg",
    descripcion: [
      "Tapete de piedra que absorbe el agua en segundos y se seca solo.",
      "Evita el tapete de tela húmedo y con mal olor.",
      "Fácil de limpiar: basta con lijarlo suavemente cuando pierda absorción."
    ],
    linkPago: "https://mpago.li/2QZuXCp"
  },
  {
    id: "lampara-solar",
    nombre: "Lámpara solar con sensor de movimiento",
    categoria: "Hogar seguro",
    precio: 49900, antes: 0, cinta: "",
    imagen: "lampara.jpg",
    descripcion: [
      "Se carga con el sol durante el día y se enciende sola al detectar movimiento.",
      "Sin cables ni consumo de luz.",
      "Para entradas, patios, garajes y pasillos exteriores."
    ],
    linkPago: "https://mpago.li/2dhB6Kr"
  },
  {
    id: "gafas-lupa",
    nombre: "Gafas lupa con luz LED",
    categoria: "Ver y leer mejor",
    precio: 69900, antes: 79900, cinta: "Nuevo",
    imagen: "gafas.jpg",
    descripcion: [
      "Gafas de aumento con luz LED incorporada para leer letras pequeñas, coser o hacer trabajos de detalle.",
      "Livianas y fáciles de usar.",
      "No reemplazan la fórmula de tu optómetra."
    ],
    linkPago: "https://mpago.li/1zcthJW"
  },
  {
    id: "cojin-piernas",
    nombre: "Cojín ortopédico para piernas",
    categoria: "Bienestar",
    precio: 54900, antes: 0, cinta: "",
    imagen: "cojin.jpg",
    descripcion: [
      "Cojín de espuma para poner entre las piernas al dormir de lado.",
      "Mantiene las rodillas separadas y la postura cómoda.",
      "Funda lavable."
    ],
    linkPago: "https://mpago.li/2N1ciwj"
  },
  {
    id: "mini-masajeador",
    nombre: "Mini masajeador eléctrico recargable",
    categoria: "Bienestar",
    precio: 44900, antes: 0, cinta: "",
    imagen: "masajeador.jpg",
    descripcion: [
      "Masajeador pequeño de estimulación eléctrica con varios niveles de intensidad.",
      "Recargable por USB y fácil de llevar.",
      "Para momentos de descanso en cuello, espalda, brazos o piernas."
    ],
    linkPago: "https://mpago.li/24P8vyg"
  }
];
