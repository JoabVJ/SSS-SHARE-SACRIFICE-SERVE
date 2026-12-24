const grid = document.getElementById("grid-productos");
const filtrosContainer = document.getElementById("filtros");
const anioSpan = document.getElementById("anio");

if (anioSpan) anioSpan.textContent = new Date().getFullYear();

const categorias = ["Todos", ...new Set(PRODUCTOS.map((p) => p.categoria))];
let categoriaActiva = "Todos";

// Estado del modal
let productoActual = null;
let fotoModalIdx = 0;
let varianteIdx = 0;
let edicionIdx = 0;

function stockTotalProducto(p) {
  if (p.variantes && p.variantes.length > 0) {
    return p.variantes.reduce((sum, v) => sum + (v.stock || 0), 0);
  }
  return p.stock || 0;
}

function renderFiltros() {
  filtrosContainer.innerHTML = categorias
    .map(
      (cat) => `
      <button 
        class="filtro-btn ${cat === categoriaActiva ? "activo" : ""}" 
        data-cat="${cat}">
        ${cat}
      </button>`
    )
    .join("");

  filtrosContainer.querySelectorAll(".filtro-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      categoriaActiva = btn.dataset.cat;
      renderFiltros();
      renderProductos();
    });
  });
}

function renderProductos() {
  const lista =
    categoriaActiva === "Todos"
      ? PRODUCTOS
      : PRODUCTOS.filter((p) => p.categoria === categoriaActiva);

  grid.innerHTML = lista
    .map((p) => {
      const total = stockTotalProducto(p);
      const agotado = total <= 0;
      const portada = p.imagenes?.[0] || p.imagen;

      const puntosColores = (p.variantes || [])
        .map(
          (v) => `
          <span 
            class="color-dot ${v.stock <= 0 ? "sin-stock" : ""}" 
            style="background-color: ${v.hex};" 
            title="${v.color}: ${v.stock > 0 ? `${v.stock} disp.` : "Agotado"}">
          </span>`
        )
        .join("");

      return `
      <article class="card card-clickable" onclick="abrirModal('${p.id}')">
        <div>
          <div class="card-img-wrap">
            <img src="${portada}" alt="${p.nombre}" class="card-img" loading="lazy" />
            ${agotado ? '<span class="badge-agotado">Agotado</span>' : ""}
            ${
              p.imagenes?.length > 1
                ? `<span class="carousel-counter">${p.imagenes.length} fotos</span>`
                : ""
            }
          </div>
          <div class="card-body">
            <span class="card-cat">${p.categoria}</span>
            <h3 class="card-title">${p.nombre}</h3>
            <p class="card-desc">${p.descripcion}</p>
            <div class="card-colores">${puntosColores}</div>
            <span class="card-stock">
              ${agotado ? "Sin stock por ahora" : `Stock total: ${total}`}
            </span>
          </div>
        </div>
        <div class="card-footer">
          <span class="card-price">$${p.precio.toLocaleString("es-CL")}</span>
          <span class="btn-ws">Ver detalles</span>
        </div>
      </article>`;
    })
    .join("");
}

function abrirModal(id) {
  productoActual = PRODUCTOS.find((p) => p.id === id);
  if (!productoActual) return;

  fotoModalIdx = 0;
  edicionIdx = 0;

  const variantes = productoActual.variantes || [];
  const primerDisponible = variantes.findIndex((v) => v.stock > 0);
  varianteIdx = primerDisponible !== -1 ? primerDisponible : 0;

  document.getElementById("modal-cat").textContent = productoActual.categoria;
  document.getElementById("modal-title").textContent = productoActual.nombre;
  document.getElementById("modal-desc").textContent = productoActual.descripcion;

  const specsList = document.getElementById("modal-specs");
  specsList.innerHTML = (productoActual.specs || [])
    .map((s) => `<li>${s}</li>`)
    .join("");

  actualizarOpcionesModal();
  actualizarFotoModal();

  const modal = document.getElementById("modal-producto");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function seleccionarColor(idx) {
  varianteIdx = idx;
  actualizarOpcionesModal();
}

function seleccionarEdicion(idx) {
  edicionIdx = idx;
  const ediciones = productoActual.ediciones || [];
  const ed = ediciones[edicionIdx];

  // Si la edición tiene una foto asociada dentro de la galería, salta a esa foto
  if (ed && ed.imagen && productoActual.imagenes) {
    const pos = productoActual.imagenes.indexOf(ed.imagen);
    if (pos !== -1) {
      fotoModalIdx = pos;
      actualizarFotoModal();
    }
  }

  actualizarOpcionesModal();
}

function actualizarOpcionesModal() {
  const variantes = productoActual.variantes || [];
  const v = variantes[varianteIdx];
  const ediciones = productoActual.ediciones || [];
  const ed = ediciones[edicionIdx];

  const precioFinal = productoActual.precio + (ed?.precioExtra || 0);
  document.getElementById("modal-price").textContent = `$${precioFinal.toLocaleString("es-CL")}`;

  // Colores
  const colorNombre = document.getElementById("modal-color-nombre");
  const coloresContainer = document.getElementById("modal-colores");
  if (v) {
    colorNombre.textContent = v.color;
    coloresContainer.innerHTML = variantes
      .map(
        (item, i) => `
        <button 
          type="button"
          class="color-chip ${i === varianteIdx ? "activo" : ""} ${item.stock <= 0 ? "sin-stock" : ""}"
          onclick="seleccionarColor(${i})">
          <span class="color-dot" style="background-color: ${item.hex};"></span>
          <span>${item.color} (${item.stock})</span>
        </button>`
      )
      .join("");
  }

  // Ediciones / Diseños
  const disenoNombre = document.getElementById("modal-diseno-nombre");
  const disenosContainer = document.getElementById("modal-disenos");
  if (disenoNombre && disenosContainer) {
    if (ediciones.length > 0) {
      disenoNombre.textContent = ed.nombre;
      disenosContainer.innerHTML = ediciones
        .map(
          (item, i) => `
          <button 
            type="button"
            class="diseno-chip ${i === edicionIdx ? "activo" : ""}"
            onclick="seleccionarEdicion(${i})">
            <span class="diseno-chip-title">${item.nombre}</span>
            ${item.descripcion ? `<span class="diseno-chip-desc">${item.descripcion}</span>` : ""}
          </button>`
        )
        .join("");
    } else {
      disenoNombre.textContent = "Estándar";
      disenosContainer.innerHTML = "";
    }
  }

  // Stock y WhatsApp
  const stockSpan = document.getElementById("modal-stock");
  const btnWs = document.getElementById("modal-ws");
  const agotado = v ? v.stock <= 0 : false;

  stockSpan.textContent = agotado
    ? `Color ${v.color}: Agotado`
    : `Disponibles en ${v.color}: ${v.stock}`;

  const textoDiseno = ed ? ` | Diseño: ${ed.nombre}` : "";
  const textoColor = v ? ` en color ${v.color}` : "";
  const mensaje = encodeURIComponent(
    `Hola! Me interesa: ${productoActual.nombre}${textoColor}${textoDiseno} ($${precioFinal.toLocaleString("es-CL")}). ¿Tienes disponibilidad?`
  );

  btnWs.href = agotado ? "#" : `https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`;
  btnWs.textContent = agotado ? "Sin stock en este color" : "Pedir por WhatsApp";
  btnWs.classList.toggle("disabled", agotado);
}

function cerrarModal() {
  const modal = document.getElementById("modal-producto");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function cambiarFotoModal(direccion) {
  if (!productoActual) return;
  const fotos = productoActual.imagenes || [productoActual.imagen];
  if (fotos.length <= 1) return;

  fotoModalIdx = (fotoModalIdx + direccion + fotos.length) % fotos.length;
  actualizarFotoModal();
}

function irAFotoModal(idx) {
  fotoModalIdx = idx;
  actualizarFotoModal();
}

function actualizarFotoModal() {
  const fotos = productoActual.imagenes || [productoActual.imagen];
  const img = document.getElementById("modal-img");
  const contador = document.getElementById("modal-contador");
  const prevBtn = document.getElementById("modal-prev");
  const nextBtn = document.getElementById("modal-next");
  const thumbs = document.getElementById("modal-thumbs");

  img.src = fotos[fotoModalIdx];
  img.alt = `${productoActual.nombre} - Foto ${fotoModalIdx + 1}`;

  const varias = fotos.length > 1;
  prevBtn.style.display = varias ? "flex" : "none";
  nextBtn.style.display = varias ? "flex" : "none";
  contador.textContent = varias ? `${fotoModalIdx + 1} / ${fotos.length}` : "";

  thumbs.innerHTML = varias
    ? fotos
        .map(
          (src, i) => `
          <img 
            src="${src}" 
            alt="Miniatura ${i + 1}" 
            class="thumb ${i === fotoModalIdx ? "activa" : ""}" 
            onclick="irAFotoModal(${i})" 
          />`
        )
        .join("")
    : "";
}

document.addEventListener("keydown", (e) => {
  const modalAbierto = document.getElementById("modal-producto").classList.contains("open");
  if (!modalAbierto) return;

  if (e.key === "Escape") cerrarModal();
  if (e.key === "ArrowLeft") cambiarFotoModal(-1);
  if (e.key === "ArrowRight") cambiarFotoModal(1);
});

renderFiltros();
renderProductos();