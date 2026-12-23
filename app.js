const grid = document.getElementById("grid-productos");
const filtrosContainer = document.getElementById("filtros");
const anioSpan = document.getElementById("anio");

if (anioSpan) anioSpan.textContent = new Date().getFullYear();

const categorias = ["Todos", ...new Set(PRODUCTOS.map((p) => p.categoria))];
let categoriaActiva = "Todos";

// Estado del modal
let productoActual = null;
let fotoModalIdx = 0;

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
      const agotado = p.stock <= 0;
      const portada = p.imagenes?.[0] || p.imagen;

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
            <span class="card-stock">
              ${agotado ? "Sin stock por ahora" : `Disponibles: ${p.stock}`}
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
  const agotado = productoActual.stock <= 0;
  const mensaje = encodeURIComponent(
    `Hola! Me interesa: ${productoActual.nombre} ($${productoActual.precio.toLocaleString("es-CL")}). ¿Tienes disponibilidad?`
  );

  document.getElementById("modal-cat").textContent = productoActual.categoria;
  document.getElementById("modal-title").textContent = productoActual.nombre;
  document.getElementById("modal-price").textContent = `$${productoActual.precio.toLocaleString("es-CL")}`;
  document.getElementById("modal-desc").textContent = productoActual.descripcion;
  document.getElementById("modal-stock").textContent = agotado
    ? "Sin stock por ahora"
    : `Disponibles: ${productoActual.stock}`;

  const specsList = document.getElementById("modal-specs");
  specsList.innerHTML = (productoActual.specs || [])
    .map((s) => `<li>${s}</li>`)
    .join("");

  const btnWs = document.getElementById("modal-ws");
  btnWs.href = agotado ? "#" : `https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`;
  btnWs.textContent = agotado ? "Agotado" : "Pedir por WhatsApp";
  btnWs.classList.toggle("disabled", agotado);

  actualizarFotoModal();

  const modal = document.getElementById("modal-producto");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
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