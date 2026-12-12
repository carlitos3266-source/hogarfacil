import { TIENDA, PRODUCTOS } from "./productos.js";

const pesos = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
export const precio = (n) => pesos.format(n);
export const esc = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function tarjeta(p) {
  const url = "producto.html?id=" + encodeURIComponent(p.id);
  return '<article class="tile"><a class="img" href="' + url + '">' +
    '<img loading="lazy" src="' + esc(p.imagen) + '" alt="' + esc(p.nombre) + '">' +
    (p.cinta ? '<span class="ribbon">' + esc(p.cinta) + "</span>" : "") + "</a>" +
    '<div class="body"><h3><a href="' + url + '">' + esc(p.nombre) + "</a></h3>" +
    '<span><span class="price">' + precio(p.precio) + "</span>" + (p.antes > p.precio ? '<span class="was">' + precio(p.antes) + "</span>" : "") + "</span>" +
    '<a class="btn" href="' + url + '">Ver y comprar</a></div></article>';
}

function catalogo() {
  const grid = document.querySelector("[data-grid]");
  const chips = document.querySelector("[data-cats]");
  if (!grid) return;
  const cats = [...new Set(PRODUCTOS.map((p) => p.categoria))];
  let activa = "";
  function pintar() {
    chips.innerHTML = ['<button type="button" class="chip" data-cat="" aria-pressed="' + (activa === "") + '">Todo</button>']
      .concat(cats.map((c) => '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (activa === c) + '">' + esc(c) + "</button>")).join("");
    const q = (document.querySelector("[data-buscar]") || {}).value || "";
    const nq = q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const lista = PRODUCTOS.filter((p) => (!activa || p.categoria === activa) && (!nq || p.nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(nq)));
    grid.innerHTML = lista.length ? lista.map(tarjeta).join("") : '<div class="state">No encontramos productos con esa búsqueda.</div>';
  }
  chips.addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { activa = b.dataset.cat; pintar(); } });
  const buscar = document.querySelector("[data-buscar]");
  if (buscar) buscar.addEventListener("input", pintar);
  pintar();
}

function ficha() {
  const root = document.querySelector("[data-ficha]");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTOS.find((x) => x.id === id);
  if (!p) { root.innerHTML = '<div class="state">Este producto no está disponible. <a href="index.html">Ver todos los productos</a></div>'; return; }
  document.title = p.nombre + " | " + TIENDA.nombre;
  const md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", p.descripcion[0]);
  const wa = TIENDA.whatsapp
    ? "https://wa.me/" + TIENDA.whatsapp + "?text=" + encodeURIComponent("Hola, quiero comprar: " + p.nombre + " (" + precio(p.precio) + "). " + (p.linkPago ? "Tengo una pregunta." : "¿Me envías el link de pago?"))
    : "";
  let comprar;
  if (p.linkPago) {
    comprar = '<a class="btn" href="' + esc(p.linkPago) + '" target="_blank" rel="noopener">Pagar con Mercado Pago</a>';
  } else if (wa) {
    comprar = '<a class="btn" href="' + wa + '" target="_blank" rel="noopener">Pedir por WhatsApp</a>';
  } else {
    comprar = '<button type="button" class="btn" disabled>Muy pronto</button>';
  }
  root.innerHTML =
    '<div class="crumbs"><a href="index.html">Inicio</a> › ' + esc(p.nombre) + "</div>" +
    '<div class="pdp"><div><div class="main-img"><img src="' + esc(p.imagen) + '" alt="' + esc(p.nombre) + '"></div></div>' +
    "<div><h1>" + esc(p.nombre) + "</h1>" +
    (p.cinta ? '<span class="chip" aria-pressed="false">' + esc(p.cinta) + "</span>" : "") +
    '<p><span class="price">' + precio(p.precio) + "</span>" + (p.antes > p.precio ? '<span class="was">' + precio(p.antes) + "</span>" : "") + "</p>" +
    '<div class="buy">' + comprar + (wa && p.linkPago ? ' <a class="btn ghost" href="' + wa + '" target="_blank" rel="noopener">Preguntar por WhatsApp</a>' : "") + "</div>" +
    '<div class="pasos"><strong>Cómo comprar</strong><ol>' +
    (p.linkPago
      ? "<li>Paga con Mercado Pago (tarjeta, PSE, Nequi o efectivo en puntos autorizados).</li><li>Al pagar, Mercado Pago te pide tu correo. Te escribimos para confirmar tu dirección de entrega.</li>"
      : "<li>Escríbenos por WhatsApp con el botón de arriba.</li><li>Te enviamos el link de pago de Mercado Pago (tarjeta, PSE, Nequi o efectivo) y confirmamos tu dirección.</li>") +
    "<li>Te confirmamos y despachamos en máximo 2 días hábiles. Envío gratis.</li></ol></div>" +
    '<div class="desc">' + p.descripcion.map((d) => "<p>" + esc(d) + "</p>").join("") + "</div>" +
    "<details><summary>Envío y pago</summary><p>Pago anticipado en línea. Envío gratis a toda Colombia: de 2 a 5 días hábiles en ciudades principales y de 4 a 8 en municipios.</p></details>" +
    '<details><summary>Garantía y retracto</summary><p>Garantía legal de 3 meses por defectos de fabricación. Derecho de retracto de 5 días hábiles. <a href="politicas.html">Ver políticas</a>.</p></details>' +
    "</div></div>";
}

function contacto() {
  document.querySelectorAll("[data-correo]").forEach((el) => {
    el.innerHTML = TIENDA.correo ? 'Correo: <a href="mailto:' + esc(TIENDA.correo) + '">' + esc(TIENDA.correo) + "</a>" : "";
  });
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    el.innerHTML = TIENDA.whatsapp ? 'WhatsApp: <a href="https://wa.me/' + esc(TIENDA.whatsapp) + '">+' + esc(TIENDA.whatsapp) + "</a>" : "";
  });
  const y = document.querySelector("[data-year]"); if (y) y.textContent = String(new Date().getFullYear());
}

catalogo();
ficha();
contacto();
