const grid = document.getElementById("grid-productos");
const filtrosContainer = document.getElementById("filtros");
const anioSpan = document.getElementById("anio");

if (anioSpan) anioSpan.textContent = new Date().getFullYear();

const categorias = ["Todos", ...new Set(PRODUCTOS.map((p) => p.categoria))];
let categoriaActiva = "Todos";

const indiceFoto = {};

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

function cambiarFoto(id, direccion) {
  const prod = PRODUCTOS.find((p) => p.id === id);
  const fotos = prod.imagenes || [prod.imagen];
  if (fotos.length <= 1) return;

  const actual = indiceFoto[id] || 0;
  indiceFoto[id] = (actual + direccion + fotos.length) % fotos.length;

  const img = document.getElementById(`img-${id}`);
  const contador = document.getElementById(`contador-${id}`);
  if (img) img.src = fotos[indiceFoto[id]];
  if (contador) contador.textContent = `${indiceFoto[id] + 1} / ${fotos.length}`;
}

function renderProductos() {
  const lista =
    categoriaActiva === "Todos"
      ? PRODUCTOS
      : PRODUCTOS.filter((p) => p.categoria === categoriaActiva);

  grid.innerHTML = lista
    .map((p) => {
      const agotado = p.stock <= 0;
      const fotos = p.imagenes || [p.imagen];
      const idx = indiceFoto[p.id] || 0;
      const mensaje = encodeURIComponent(
        `Hola! Me interesa: ${p.nombre} ($${p.precio.toLocaleString("es-CL")}). ¿Tienes disponibilidad?`
      );

      return `
      <article class="card">
        <div>
          <div class="card-img-wrap">
            <img id="img-${p.id}" src="${fotos[idx]}" alt="${p.nombre}" class="card-img" loading="lazy" />
            ${agotado ? '<span class="badge-agotado">Agotado</span>' : ""}
            ${
              fotos.length > 1
                ? `
                <button class="carousel-btn prev" onclick="cambiarFoto('${p.id}', -1)" aria-label="Foto anterior">‹</button>
                <button class="carousel-btn next" onclick="cambiarFoto('${p.id}', 1)" aria-label="Foto siguiente">›</button>
                <span id="contador-${p.id}" class="carousel-counter">${idx + 1} / ${fotos.length}</span>
                `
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
          <a 
            href="${agotado ? "#" : `https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`}"
            target="${agotado ? "_self" : "_blank"}"
            rel="noopener noreferrer"
            class="btn-ws ${agotado ? "disabled" : ""}">
            ${agotado ? "Agotado" : "Pedir"}
          </a>
        </div>
      </article>`;
    })
    .join("");
}

renderFiltros();
renderProductos();