// ============================================================
//  CONFIGURACIÓN DE LA TIENDA — este es el único archivo que
//  hay que tocar para cambiar precios, productos o contacto.
// ============================================================

export const TIENDA = {
  nombre: "Hogar Fácil Colombia",
  // Número de WhatsApp de la tienda con código de país, sin espacios ni "+".
  // Ejemplo: "573001234567". Si queda vacío, el botón de WhatsApp no aparece.
  whatsapp: "573208914203",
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
  },
  {
    id: "plantillas-decorativas-para-pintar-pared",
    nombre: "Plantillas decorativas para pintar paredes",
    categoria: "Hogar y organización",
    precio: 69900, antes: 0, cinta: "",
    imagen: "d237978.jpg",
    descripcion: [
      "Plantillas para decorar paredes con pintura sin ser experto.",
      "Se fijan a la pared y se pintan encima para lograr diseños uniformes."
    ],
    linkPago: "https://mpago.li/1TrAEBP"
  },
  {
    id: "maletin-deportivo-porta-celular-y-botell",
    nombre: "Maletín deportivo porta celular y botella",
    categoria: "Deporte y viaje",
    precio: 88900, antes: 0, cinta: "",
    imagen: "d1173575.jpg",
    descripcion: [
      "Maletín deportivo con espacio para el celular y la botella de agua.",
      "Práctico para el gimnasio, salir a caminar o montar bicicleta."
    ],
    linkPago: "https://mpago.li/12djys5"
  },
  {
    id: "termo-metalico-en-acero-con-tapa-de-bamb",
    nombre: "Termo metálico en acero con tapa de bambú",
    categoria: "Cocina",
    precio: 94900, antes: 0, cinta: "",
    imagen: "d196984.jpg",
    descripcion: [
      "Termo metálico en acero con tapa en bambú.",
      "Ideal para llevar bebidas calientes o frías al trabajo o de viaje."
    ],
    linkPago: "https://mpago.li/22zDogg"
  },
  {
    id: "plantillas-para-arco-y-pie-plano-par",
    nombre: "Plantillas para arco y pie plano (par)",
    categoria: "Bienestar",
    precio: 69900, antes: 0, cinta: "",
    imagen: "d303558.jpg",
    descripcion: [
      "Par de plantillas para dar soporte al arco del pie.",
      "Se ponen dentro del zapato y ayudan a caminar con más comodidad."
    ],
    linkPago: "https://mpago.li/236Eb8S"
  },
  {
    id: "rodillera-con-terapia-de-calor",
    nombre: "Rodillera con terapia de calor",
    categoria: "Bienestar",
    precio: 89900, antes: 0, cinta: "",
    imagen: "d982652.jpg",
    descripcion: [
      "Rodillera que aplica calor en la rodilla.",
      "Para momentos de descanso y comodidad en casa."
    ],
    linkPago: "https://mpago.li/2eeyodo"
  },
  {
    id: "set-de-3-almohadas-siliconadas-40x60",
    nombre: "Set de 3 almohadas siliconadas 40x60",
    categoria: "Descanso",
    precio: 65900, antes: 0, cinta: "",
    imagen: "d1058486.jpg",
    descripcion: [
      "Set de 3 almohadas siliconadas de 40 x 60 cm.",
      "Suaves y fáciles de acomodar para un mejor descanso."
    ],
    linkPago: "https://mpago.li/1xrxKfn"
  },
  {
    id: "ventilador-enfriador-portatil",
    nombre: "Ventilador enfriador portátil",
    categoria: "Clima en casa",
    precio: 69900, antes: 0, cinta: "",
    imagen: "d1821108.jpg",
    descripcion: [
      "Ventilador enfriador portátil para escritorio o mesa de noche.",
      "Refresca el espacio cercano sin instalación."
    ],
    linkPago: "https://mpago.li/2kBdXUW"
  },
  {
    id: "combo-tobillera-y-rodillera",
    nombre: "Combo tobillera y rodillera",
    categoria: "Bienestar",
    precio: 73900, antes: 0, cinta: "",
    imagen: "d180573.jpg",
    descripcion: [
      "Combo de una tobillera y una rodillera de soporte.",
      "Para hacer deporte o caminar con más seguridad."
    ],
    linkPago: "https://mpago.li/1C8sXkr"
  },
  {
    id: "cepillo-de-limpieza-inalambrico-5-en-1",
    nombre: "Cepillo de limpieza inalámbrico 5 en 1",
    categoria: "Hogar y organización",
    precio: 69900, antes: 0, cinta: "",
    imagen: "d700560.jpg",
    descripcion: [
      "Cepillo inalámbrico con 5 cabezales para limpiar baños, cocina y rincones.",
      "Recargable y fácil de usar."
    ],
    linkPago: "https://mpago.li/2xiCxVP"
  },
  {
    id: "masajeador-de-cojin-con-plantillas-depor",
    nombre: "Masajeador de cojín con plantillas deportivas",
    categoria: "Bienestar",
    precio: 109900, antes: 0, cinta: "",
    imagen: "d1373140.jpg",
    descripcion: [
      "Masajeador tipo cojín con plantillas deportivas incluidas.",
      "Para relajarse después de un día largo."
    ],
    linkPago: "https://mpago.li/2rfxtK7"
  },
  {
    id: "ventilador-portatil-para-carro",
    nombre: "Ventilador portátil para carro",
    categoria: "Clima en casa",
    precio: 77900, antes: 0, cinta: "",
    imagen: "d968180.jpg",
    descripcion: [
      "Ventilador portátil que se conecta en el carro.",
      "Mantiene el aire en movimiento en los trayectos largos."
    ],
    linkPago: "https://mpago.li/1G35MtD"
  },
  {
    id: "organizador-de-pared-3-niveles-para-coci",
    nombre: "Organizador de pared 3 niveles para cocina o baño",
    categoria: "Cocina",
    precio: 79900, antes: 0, cinta: "",
    imagen: "d1590721.jpg",
    descripcion: [
      "Organizador de pared de 3 niveles para cocina o baño.",
      "Libera espacio y deja todo a la mano."
    ],
    linkPago: "https://mpago.li/1GJJYrc"
  },
  {
    id: "tapete-de-pasto-para-entrenar-mascotas",
    nombre: "Tapete de pasto para entrenar mascotas",
    categoria: "Mascotas",
    precio: 104900, antes: 0, cinta: "",
    imagen: "d1076250.jpg",
    descripcion: [
      "Tapete de pasto sintético para enseñar a la mascota dónde hacer sus necesidades.",
      "Fácil de limpiar."
    ],
    linkPago: "https://mpago.li/2kco5Gh"
  },
  {
    id: "mini-ventilador-portatil-360",
    nombre: "Mini ventilador portátil 360°",
    categoria: "Clima en casa",
    precio: 91900, antes: 0, cinta: "",
    imagen: "d609841.jpg",
    descripcion: [
      "Mini ventilador portátil que gira 360°.",
      "Pequeño, práctico y fácil de llevar."
    ],
    linkPago: "https://mpago.li/28jXvJw"
  },
  {
    id: "zapatero-de-tela-para-closet-10-niveles",
    nombre: "Zapatero de tela para clóset 10 niveles",
    categoria: "Hogar y organización",
    precio: 99900, antes: 0, cinta: "",
    imagen: "d2380599.jpg",
    descripcion: [
      "Zapatero de tela de 10 niveles para el clóset.",
      "Ordena los zapatos y los protege del polvo."
    ],
    linkPago: "https://mpago.li/2naba8W"
  },
  {
    id: "cojin-para-columna",
    nombre: "Cojín para columna",
    categoria: "Descanso",
    precio: 61900, antes: 0, cinta: "",
    imagen: "d1883259.jpg",
    descripcion: [
      "Cojín de apoyo para la espalda al estar sentado.",
      "Para la silla de la oficina, el carro o el sofá."
    ],
    linkPago: "https://mpago.li/2LAF7vq"
  },
  {
    id: "cojin-de-gel-para-asiento",
    nombre: "Cojín de gel para asiento",
    categoria: "Descanso",
    precio: 52900, antes: 0, cinta: "",
    imagen: "d1626261.jpg",
    descripcion: [
      "Cojín de gel para el asiento.",
      "Hace más cómodo estar sentado en silla o bicicleta."
    ],
    linkPago: "https://mpago.li/2cD8ZXh"
  },
  {
    id: "masajeador-de-pies-relajante",
    nombre: "Masajeador de pies relajante",
    categoria: "Bienestar",
    precio: 50900, antes: 0, cinta: "",
    imagen: "d649647.jpg",
    descripcion: [
      "Masajeador de pies para momentos de descanso.",
      "Fácil de usar en casa mientras ves televisión."
    ],
    linkPago: "https://mpago.li/14Qghkb"
  },
  {
    id: "plantillas-de-silicona-para-aumentar-alt",
    nombre: "Plantillas de silicona para aumentar altura",
    categoria: "Bienestar",
    precio: 44900, antes: 0, cinta: "",
    imagen: "d2257007.jpg",
    descripcion: [
      "Plantillas de silicona que se ponen dentro del zapato.",
      "Dan algunos centímetros de altura de forma discreta."
    ],
    linkPago: "https://mpago.li/2fyKBp2"
  },
  {
    id: "mini-lampara-led-recargable-para-unas",
    nombre: "Mini lámpara LED recargable para uñas",
    categoria: "Iluminación",
    precio: 85900, antes: 0, cinta: "",
    imagen: "d1892823.jpg",
    descripcion: [
      "Mini lámpara LED recargable, ideal para manicure y trabajos de detalle.",
      "Sin cables mientras está cargada."
    ],
    linkPago: "https://mpago.li/1NgN4vU"
  },
  {
    id: "rodillera-termica",
    nombre: "Rodillera térmica",
    categoria: "Bienestar",
    precio: 65900, antes: 0, cinta: "",
    imagen: "d387714.jpg",
    descripcion: [
      "Rodillera térmica que conserva el calor en la rodilla.",
      "Ajustable y cómoda de llevar."
    ],
    linkPago: "https://mpago.li/2qFXYhY"
  },
  {
    id: "lampara-led-recargable",
    nombre: "Lámpara LED recargable",
    categoria: "Iluminación",
    precio: 77900, antes: 0, cinta: "",
    imagen: "d1919089.jpg",
    descripcion: [
      "Lámpara LED recargable para cortes de luz, camping o el patio.",
      "Sin cables mientras está cargada."
    ],
    linkPago: "https://mpago.li/1VG5HXF"
  },
  {
    id: "zapatera-organizadora-para-closet-9-nive",
    nombre: "Zapatera organizadora para clóset 9 niveles",
    categoria: "Hogar y organización",
    precio: 100900, antes: 0, cinta: "",
    imagen: "d1274378.jpg",
    descripcion: [
      "Zapatera de 9 niveles para el clóset.",
      "Ordena los zapatos en poco espacio."
    ],
    linkPago: "https://mpago.li/2WSywT2"
  },
  {
    id: "lampara-led-recargable-con-baterias",
    nombre: "Lámpara LED recargable con baterías",
    categoria: "Iluminación",
    precio: 51900, antes: 0, cinta: "",
    imagen: "d1812978.jpg",
    descripcion: [
      "Lámpara LED recargable con baterías.",
      "Útil cuando se va la luz o para salir de noche."
    ],
    linkPago: "https://mpago.li/1EKh53q"
  },
  {
    id: "termo-para-bebidas-con-pantalla-digital",
    nombre: "Termo para bebidas con pantalla digital",
    categoria: "Cocina",
    precio: 51900, antes: 0, cinta: "",
    imagen: "d1813033.jpg",
    descripcion: [
      "Termo con pantalla digital que muestra la temperatura de la bebida.",
      "Para el café, el té o el agua de todo el día."
    ],
    linkPago: "https://mpago.li/1daSETv"
  },
  {
    id: "pistola-masajeadora-frio-y-calor",
    nombre: "Pistola masajeadora frío y calor",
    categoria: "Bienestar",
    precio: 100900, antes: 0, cinta: "",
    imagen: "d704110.jpg",
    descripcion: [
      "Pistola masajeadora con función de frío y calor.",
      "Varios niveles de intensidad para relajarse."
    ],
    linkPago: "https://mpago.li/1LVvrAs"
  },
  {
    id: "organizador-de-cocina-3-niveles",
    nombre: "Organizador de cocina 3 niveles",
    categoria: "Cocina",
    precio: 100900, antes: 0, cinta: "",
    imagen: "d1162047.jpg",
    descripcion: [
      "Organizador de cocina de 3 niveles.",
      "Para ollas, especias o mercado: todo ordenado y a la vista."
    ],
    linkPago: "https://mpago.li/2FbkkLg"
  },
  {
    id: "botella-de-agua-plegable-de-silicona-2-l",
    nombre: "Botella de agua plegable de silicona 2 litros",
    categoria: "Deporte y viaje",
    precio: 80900, antes: 0, cinta: "",
    imagen: "d1720455.jpg",
    descripcion: [
      "Botella de silicona de 2 litros que se pliega cuando está vacía.",
      "Liviana para el gimnasio, el paseo o el trabajo."
    ],
    linkPago: "https://mpago.li/1jHAueT"
  },
  {
    id: "cojin-termico-usb-para-silla",
    nombre: "Cojín térmico USB para silla",
    categoria: "Descanso",
    precio: 94900, antes: 0, cinta: "",
    imagen: "d1895812.jpg",
    descripcion: [
      "Cojín térmico que se conecta por USB para la silla.",
      "Ideal para días fríos en la oficina o en casa."
    ],
    linkPago: "https://mpago.li/2xQMboV"
  },
  {
    id: "reflector-solar-de-9-led-multicolor-para",
    nombre: "Reflector solar de 9 LED multicolor para jardín",
    categoria: "Iluminación",
    precio: 59900, antes: 0, cinta: "",
    imagen: "d2183966.jpg",
    descripcion: [
      "Reflector solar de 9 LED con luces de colores para el jardín.",
      "Se carga con el sol y no necesita cables."
    ],
    linkPago: "https://mpago.li/1CXs4Cj"
  },
  {
    id: "zapatero-organizador-para-closet-5-nivel",
    nombre: "Zapatero organizador para clóset 5 niveles",
    categoria: "Hogar y organización",
    precio: 94900, antes: 0, cinta: "",
    imagen: "d907221.jpg",
    descripcion: [
      "Zapatero organizador de 5 niveles para el clóset.",
      "Ordena y aprovecha el espacio."
    ],
    linkPago: "https://mpago.li/1dExqxk"
  },
  {
    id: "corral-para-mascotas-talla-m",
    nombre: "Corral para mascotas talla M",
    categoria: "Mascotas",
    precio: 83900, antes: 0, cinta: "",
    imagen: "d1610838.jpg",
    descripcion: [
      "Corral para mascotas talla M.",
      "Un espacio seguro para tu mascota dentro de casa."
    ],
    linkPago: "https://mpago.li/2ewun43"
  },
  {
    id: "almohada-ortopedica-de-gel",
    nombre: "Almohada ortopédica de gel",
    categoria: "Descanso",
    precio: 81900, antes: 0, cinta: "",
    imagen: "d173786.jpg",
    descripcion: [
      "Almohada de gel con forma ortopédica.",
      "Fresca y cómoda para dormir."
    ],
    linkPago: "https://mpago.li/118xoFP"
  },
  {
    id: "organizador-de-closet",
    nombre: "Organizador de clóset",
    categoria: "Hogar y organización",
    precio: 74900, antes: 0, cinta: "",
    imagen: "d1564967.jpg",
    descripcion: [
      "Organizador de clóset para ropa y accesorios.",
      "Mantiene todo ordenado y fácil de encontrar."
    ],
    linkPago: "https://mpago.li/2J4Bqr2"
  },
  {
    id: "cojin-para-coxis",
    nombre: "Cojín para coxis",
    categoria: "Descanso",
    precio: 74900, antes: 0, cinta: "",
    imagen: "d2141982.jpg",
    descripcion: [
      "Cojín con forma especial para la zona del coxis.",
      "Para estar sentado más cómodo."
    ],
    linkPago: "https://mpago.li/2dfxcUc"
  },
  {
    id: "condimentero-organizador-de-especias",
    nombre: "Condimentero organizador de especias",
    categoria: "Cocina",
    precio: 88900, antes: 0, cinta: "",
    imagen: "d128746.jpg",
    descripcion: [
      "Condimentero organizador para tener las especias a la mano.",
      "Ordena la cocina y ahorra espacio."
    ],
    linkPago: "https://mpago.li/1YLArUW"
  },
  {
    id: "combo-humidificador-de-madera-con-esenci",
    nombre: "Combo humidificador de madera con esencia",
    categoria: "Clima en casa",
    precio: 57900, antes: 0, cinta: "",
    imagen: "d1597015.jpg",
    descripcion: [
      "Combo de humidificador de madera con esencia aromática.",
      "Ambienta y aromatiza la habitación."
    ],
    linkPago: "https://mpago.li/1NLcpZb"
  },
  {
    id: "lampara-led-recargable-plegable-de-escri",
    nombre: "Lámpara LED recargable plegable de escritorio",
    categoria: "Iluminación",
    precio: 54900, antes: 0, cinta: "",
    imagen: "d642650.jpg",
    descripcion: [
      "Lámpara LED recargable y plegable para escritorio.",
      "Para leer, estudiar o trabajar sin cables."
    ],
    linkPago: "https://mpago.li/2N1E1Vt"
  },
  {
    id: "difusor-humidificador-nave-espacial",
    nombre: "Difusor humidificador nave espacial",
    categoria: "Clima en casa",
    precio: 82900, antes: 0, cinta: "",
    imagen: "d1474195.jpg",
    descripcion: [
      "Difusor humidificador con diseño de nave espacial.",
      "Un detalle decorativo que ambienta la habitación."
    ],
    linkPago: "https://mpago.li/1JzSzFw"
  },
  {
    id: "termometro-digital-de-cocina",
    nombre: "Termómetro digital de cocina",
    categoria: "Cocina",
    precio: 44900, antes: 0, cinta: "",
    imagen: "d689238.jpg",
    descripcion: [
      "Termómetro digital de cocina para carnes, líquidos y postres.",
      "Lectura rápida en pantalla."
    ],
    linkPago: "https://mpago.li/16dc8x1"
  },
  {
    id: "rodilleras-termicas-ajustables",
    nombre: "Rodilleras térmicas ajustables",
    categoria: "Bienestar",
    precio: 62900, antes: 0, cinta: "",
    imagen: "d1245353.jpg",
    descripcion: [
      "Par de rodilleras térmicas ajustables.",
      "Conservan el calor y se ajustan a la rodilla."
    ],
    linkPago: "https://mpago.li/1iZMT4X"
  },
  {
    id: "estante-organizador-de-cocina",
    nombre: "Estante organizador de cocina",
    categoria: "Cocina",
    precio: 83900, antes: 0, cinta: "",
    imagen: "d1300766.jpg",
    descripcion: [
      "Estante organizador para ahorrar espacio en la cocina.",
      "Ideal para mesones y alacenas."
    ],
    linkPago: "https://mpago.li/2jB5dMo"
  },
  {
    id: "ventilador-portatil-recargable",
    nombre: "Ventilador portátil recargable",
    categoria: "Clima en casa",
    precio: 76900, antes: 0, cinta: "",
    imagen: "d1685944.jpg",
    descripcion: [
      "Ventilador portátil recargable.",
      "Para el escritorio, la cama o el carro."
    ],
    linkPago: "https://mpago.li/12iemE8"
  },
  {
    id: "masajeador-electrico-de-hombros",
    nombre: "Masajeador eléctrico de hombros",
    categoria: "Bienestar",
    precio: 83900, antes: 0, cinta: "",
    imagen: "d1353667.jpg",
    descripcion: [
      "Masajeador eléctrico para hombros y cuello.",
      "Para relajarse después de un día de trabajo."
    ],
    linkPago: "https://mpago.li/2cVsAex"
  },
  {
    id: "licuadora-termo-portatil",
    nombre: "Licuadora termo portátil",
    categoria: "Cocina",
    precio: 90900, antes: 0, cinta: "",
    imagen: "d509491.jpg",
    descripcion: [
      "Licuadora portátil tipo termo, recargable.",
      "Prepara batidos y jugos donde estés."
    ],
    linkPago: "https://mpago.li/2QM99xD"
  },
  {
    id: "lampara-solar-de-jardin-para-exterior",
    nombre: "Lámpara solar de jardín para exterior",
    categoria: "Iluminación",
    precio: 111900, antes: 0, cinta: "",
    imagen: "d2204830.jpg",
    descripcion: [
      "Lámpara solar para exterior y jardín.",
      "Se carga con el sol y se enciende sola de noche."
    ],
    linkPago: "https://mpago.li/13ozuNM"
  }
];
