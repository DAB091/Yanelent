/* =============================================
   ÓPTICA YANELENT — catalog.js
   ============================================= */

const PRODUCTS = [
  {
    id: 1, brand: "Ray-Ban", name: "Aviator Classic",
    category: "sol", gender: "unisex",
    price: 42000, originalPrice: 42000, discount: 0, isNew: true,
    material: "Metal", shape: "Aviador",
    description: "El icónico aviador que nunca pasa de moda. Marco en metal con lentes polarizadas para máxima protección UV. Un clásico atemporal que combina con todo.",
    features: ["UV400", "Polarizado", "Garantía 2 años"]
  },
  {
    id: 2, brand: "Oakley", name: "Frogskins Sport",
    category: "deportivos", gender: "hombre",
    price: 38500, originalPrice: 55000, discount: 30, isNew: false,
    material: "Policarbonato", shape: "Deportivo",
    description: "Diseñado para quienes viven el deporte. Lentes Prizm que realzan los colores del entorno. Montura ultraliviana para jornadas activas.",
    features: ["Prizm Lens", "Ultraliviano", "Antiarañazos"]
  },
  {
    id: 3, brand: "Silhouette", name: "Momentum Minimal",
    category: "opticos", gender: "mujer",
    price: 67000, originalPrice: 67000, discount: 0, isNew: true,
    material: "Titanio", shape: "Cuadrada",
    description: "Elegancia minimalista en titanio puro. Sin tornillos, sin bisagras convencionales. El futuro del diseño óptico en su versión más depurada.",
    features: ["Titanio puro", "Sin tornillos", "Ultrafino"]
  },
  {
    id: 4, brand: "Persol", name: "PO3007V Classic",
    category: "opticos", gender: "hombre",
    price: 58000, originalPrice: 82000, discount: 29, isNew: false,
    material: "Acetato", shape: "Redonda",
    description: "Artesanía italiana en su máxima expresión. Marco en acetato con el legendario meandro grabado en las bisagras. Hecho a mano en Milán.",
    features: ["Artesanal", "Bisagra Meandro", "Acetato italiano"]
  },
  {
    id: 5, brand: "Miu Miu", name: "Glamour Cat-Eye",
    category: "sol", gender: "mujer",
    price: 74000, originalPrice: 74000, discount: 0, isNew: true,
    material: "Acetato", shape: "Cat-Eye",
    description: "Para la mujer que marca tendencia. Forma cat-eye con detalles dorados. Protección UV400 con un toque de glamour irreducible.",
    features: ["Cat-Eye", "UV400", "Detalles dorados"]
  },
  {
    id: 6, brand: "Tomato", name: "TKBC Flex Kids",
    category: "ninos", gender: "unisex",
    price: 22000, originalPrice: 31000, discount: 29, isNew: false,
    material: "TR90", shape: "Rectangular",
    description: "Especialmente diseñados para los más chicos. Marco flexible e irrompible, perfecto para un uso activo. Hipoalergénico y ultraliviano.",
    features: ["Flexible", "Hipoalergénico", "Irrompible"]
  },
  {
    id: 7, brand: "Carrera", name: "Hyperfit Sport",
    category: "deportivos", gender: "unisex",
    price: 35000, originalPrice: 50000, discount: 30, isNew: false,
    material: "Nylon", shape: "Envolvente",
    description: "Diseño aerodinámico para deportistas de alto rendimiento. Lentes intercambiables y ajuste de nariz personalizable para un fit perfecto.",
    features: ["Lentes intercambiables", "Ajustable", "Aerodinámico"]
  },
  {
    id: 8, brand: "Lindberg", name: "Air Titanium Rim",
    category: "opticos", gender: "mujer",
    price: 89000, originalPrice: 89000, discount: 0, isNew: true,
    material: "Titanio", shape: "Ovalada",
    description: "El marco de titanio más ligero del mercado. Apenas lo sentirás sobre tu nariz. Diseño danés premiado por su pureza formal.",
    features: ["Titanio puro", "Ultraliviano", "Diseño danés"]
  },
  {
    id: 9, brand: "Nike", name: "Vaporwing Elite",
    category: "deportivos", gender: "hombre",
    price: 29000, originalPrice: 29000, discount: 0, isNew: false,
    material: "Grilamid", shape: "Envolvente",
    description: "La elección de los atletas. Marco en Grilamid de alto impacto con ventilación integrada para evitar el empañamiento en plena acción.",
    features: ["Anti-empañamiento", "Grilamid", "Alto impacto"]
  },
  {
    id: 10, brand: "Prada", name: "PR 19WV Minimal",
    category: "opticos", gender: "mujer",
    price: 78000, originalPrice: 78000, discount: 0, isNew: true,
    material: "Acetato", shape: "Rectangular",
    description: "El refinamiento de Prada en cada detalle. Montura rectangular en acetato con la inconfundible plaquita plateada de la marca.",
    features: ["Acetato premium", "Colección Prada", "Bisagra plateada"]
  },
  {
    id: 11, brand: "Rudy Project", name: "Rydon Slim",
    category: "deportivos", gender: "unisex",
    price: 44000, originalPrice: 62000, discount: 29, isNew: false,
    material: "Policarbonato", shape: "Envolvente",
    description: "Referente del ciclismo y trail running. Lentes ImpactX fotocromáticas que se adaptan automáticamente a las condiciones de luz.",
    features: ["Fotocromático", "ImpactX", "Certificado CE"]
  },
  {
    id: 12, brand: "Disney", name: "Princess Kids",
    category: "ninos", gender: "mujer",
    price: 18000, originalPrice: 25000, discount: 28, isNew: false,
    material: "TR90", shape: "Mariposa",
    description: "Para las pequeñas que sueñan con cuentos de hadas. Montura en forma de mariposa con detalles brillantes y arco de nariz pediátrico.",
    features: ["Pediátrico", "Flexible", "Con brillantes"]
  },
  {
    id: 13, brand: "Tom Ford", name: "Soft Square",
    category: "opticos", gender: "hombre",
    price: 62000, originalPrice: 62000, discount: 0, isNew: false,
    material: "Acetato", shape: "Cuadrada",
    description: "Masculinidad sofisticada. La forma cuadrada de Tom Ford con el detalle T dorado en las patillas. Acetato premium de la colección otoño.",
    features: ["Acetato premium", "Logo T dorado", "Colección Tom Ford"]
  },
  {
    id: 14, brand: "Julbo", name: "Vermont Mountain",
    category: "sol", gender: "unisex",
    price: 31000, originalPrice: 44000, discount: 30, isNew: false,
    material: "Acetato", shape: "Redonda",
    description: "El clásico de montaña. Inspirado en los lentes alpinos del siglo XIX, con protección lateral integrada y lentes Spectron de alta montaña.",
    features: ["Protección lateral", "Spectron", "Alta montaña"]
  },
  {
    id: 15, brand: "Marchon", name: "Flexon 623",
    category: "ninos", gender: "hombre",
    price: 24000, originalPrice: 24000, discount: 0, isNew: true,
    material: "Flexon", shape: "Rectangular",
    description: "El Flexon original para niños activos. El mismo metal con memoria que se dobla y vuelve a su forma original. Resistente a todo tipo de juego.",
    features: ["Memoria de forma", "Indeformable", "Pediátrico"]
  },
  {
    id: 16, brand: "Maui Jim", name: "Peahi Polarized",
    category: "sol", gender: "unisex",
    price: 56000, originalPrice: 56000, discount: 0, isNew: false,
    material: "Titanio", shape: "Wrap",
    description: "La máxima expresión de la polarización. Lentes PolarizedPlus2 con tecnología hawaiana que elimina el deslumbramiento para ver colores únicos.",
    features: ["PolarizedPlus2", "Titanio", "UV 400"]
  }
];

/* ---------- State ---------- */
let state = {
  search: "", category: "all", gender: "all",
  priceMin: 0, priceMax: 80000, sort: "default"
};

/* ---------- DOM refs ---------- */
const grid          = document.getElementById("productsGrid");
const emptyState    = document.getElementById("emptyState");
const resultsCount  = document.getElementById("resultsCount");
const searchInput   = document.getElementById("searchInput");
const searchClear   = document.getElementById("searchClear");
const categoryChips = document.getElementById("categoryChips");
const genderChips   = document.getElementById("genderChips");
const priceMinEl    = document.getElementById("priceMin");
const priceMaxEl    = document.getElementById("priceMax");
const priceDisplay  = document.getElementById("priceDisplay");
const rangeFill     = document.getElementById("rangeFill");
const sortSelect    = document.getElementById("sortSelect");
const clearAllBtn   = document.getElementById("clearAll");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose    = document.getElementById("modalClose");
const modalBody     = document.getElementById("modalBody");
const header        = document.getElementById("header");
const hamburger     = document.getElementById("hamburger");
const mobileMenu    = document.getElementById("mobileMenu");

/* ---------- Helpers ---------- */
const fmt = n => "$" + n.toLocaleString("es-AR");

function updateRangeFill() {
  const min = parseInt(priceMinEl.value);
  const max = parseInt(priceMaxEl.value);
  const l = ((min - 0) / 80000) * 100;
  const r = 100 - ((max - 0) / 80000) * 100;
  rangeFill.style.left  = l + "%";
  rangeFill.style.right = r + "%";
}

function labelCat(c) {
  return { opticos:"Ópticos", sol:"Sol", ninos:"Niños", deportivos:"Deportivos" }[c] || c;
}
function labelGen(g) {
  return { mujer:"Mujer", hombre:"Hombre", unisex:"Unisex" }[g] || g;
}

/* ---------- Glasses SVG ---------- */
function glassesSVG() {
  return `<svg viewBox="0 0 80 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="22" cy="24" rx="18" ry="14" stroke="currentColor" stroke-width="2.2"/>
    <ellipse cx="58" cy="24" rx="18" ry="14" stroke="currentColor" stroke-width="2.2"/>
    <path d="M40 22 Q42 19 44 22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    <line x1="4" y1="24" x2="1" y2="14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    <line x1="76" y1="24" x2="79" y2="14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- Filter & sort ---------- */
function applyFilters() {
  let result = PRODUCTS.filter(p => {
    const q = state.search;
    const matchSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    const matchCat    = state.category === "all" || p.category === state.category;
    const matchGender = state.gender   === "all" || p.gender   === state.gender;
    const matchPrice  = p.price >= state.priceMin && p.price <= state.priceMax;
    return matchSearch && matchCat && matchGender && matchPrice;
  });

  switch (state.sort) {
    case "price-asc":  result.sort((a,b) => a.price - b.price); break;
    case "price-desc": result.sort((a,b) => b.price - a.price); break;
    case "name-asc":   result.sort((a,b) => a.name.localeCompare(b.name)); break;
    case "discount":   result.sort((a,b) => b.discount - a.discount); break;
    default:           result.sort((a,b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
  }

  renderGrid(result);
}

/* ---------- Render ---------- */
function renderGrid(data) {
  const n = data.length;
  resultsCount.textContent = n === 0 ? "Sin resultados" : n === 1 ? "1 producto" : `${n} productos`;

  if (n === 0) {
    grid.innerHTML = "";
    emptyState.classList.add("visible");
    return;
  }
  emptyState.classList.remove("visible");
  grid.innerHTML = data.map((p, i) => cardHTML(p, i)).join("");
  grid.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => openModal(PRODUCTS.find(p => p.id === +card.dataset.id)));
  });
}

function cardHTML(p, i) {
  const delay = (i % 8) * 0.05;
  return `
    <div class="product-card" data-id="${p.id}" style="animation-delay:${delay}s">
      <div class="card-img-wrap">
        ${p.discount > 0 ? `<div class="badge-discount">-${p.discount}%</div>` : ""}
        ${p.isNew      ? `<div class="badge-new">NUEVO</div>` : ""}
        ${glassesSVG()}
      </div>
      <div class="card-body">
        <div class="card-brand">${p.brand}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-tags">
          <span class="card-tag">${labelCat(p.category)}</span>
          <span class="card-tag">${labelGen(p.gender)}</span>
          <span class="card-tag">${p.material}</span>
        </div>
        <div class="card-footer">
          <div>
            ${p.discount > 0 ? `<div class="card-price-original">${fmt(p.originalPrice)}</div>` : ""}
            <div class="card-price ${p.discount > 0 ? "discounted" : ""}">${fmt(p.price)}</div>
          </div>
          <div class="card-action">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>
        </div>
      </div>
    </div>`;
}

/* ---------- Modal ---------- */
function openModal(p) {
  const wa = `https://wa.me/5491112345678?text=${encodeURIComponent("Hola! Me interesa el modelo " + p.brand + " " + p.name)}`;
  modalBody.innerHTML = `
    <div class="modal-img">${glassesSVG()}</div>
    <div class="modal-brand">${p.brand}</div>
    <h2 class="modal-name">${p.name}</h2>
    <div class="modal-tags">
      <span class="card-tag">${labelCat(p.category)}</span>
      <span class="card-tag">${labelGen(p.gender)}</span>
      <span class="card-tag">${p.material}</span>
      <span class="card-tag">${p.shape}</span>
      ${p.isNew ? `<span class="card-tag" style="background:var(--navy);color:white;border-color:var(--navy)">Nuevo</span>` : ""}
    </div>
    <p class="modal-desc">${p.description}</p>
    <div class="modal-pricing">
      ${p.discount > 0 ? `<span class="modal-price-original">${fmt(p.originalPrice)}</span>` : ""}
      <span class="modal-price ${p.discount > 0 ? "discounted" : ""}">${fmt(p.price)}</span>
      ${p.discount > 0 ? `<span class="modal-discount-tag">-${p.discount}% OFF</span>` : ""}
    </div>
    <div class="modal-info-grid">
      <div class="modal-info-item">
        <div class="modal-info-label">Material</div>
        <div class="modal-info-val">${p.material}</div>
      </div>
      <div class="modal-info-item">
        <div class="modal-info-label">Forma</div>
        <div class="modal-info-val">${p.shape}</div>
      </div>
      <div class="modal-info-item">
        <div class="modal-info-label">Categoría</div>
        <div class="modal-info-val">${labelCat(p.category)}</div>
      </div>
    </div>
    <div class="modal-features">
      <div class="modal-features-label">Características</div>
      <div class="modal-feature-tags">
        ${p.features.map(f => `<span class="modal-feature-tag">${f}</span>`).join("")}
      </div>
    </div>
    <div class="modal-cta">
      <a href="#contacto" class="modal-btn-consult" onclick="closeModal()">Consultar disponibilidad</a>
      <a href="${wa}" target="_blank" class="modal-btn-wa">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        WhatsApp
      </a>
    </div>`;

  modalBackdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalBackdrop.classList.remove("open");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", e => { if (e.target === modalBackdrop) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------- Filter events ---------- */
searchInput.addEventListener("input", () => {
  state.search = searchInput.value.toLowerCase().trim();
  searchClear.style.display = state.search ? "flex" : "none";
  applyFilters();
});
searchClear.addEventListener("click", () => {
  searchInput.value = ""; state.search = "";
  searchClear.style.display = "none";
  searchInput.focus(); applyFilters();
});

categoryChips.addEventListener("click", e => {
  const btn = e.target.closest(".chip"); if (!btn) return;
  categoryChips.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  state.category = btn.dataset.cat; applyFilters();
});

genderChips.addEventListener("click", e => {
  const btn = e.target.closest(".chip"); if (!btn) return;
  genderChips.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  state.gender = btn.dataset.gen; applyFilters();
});

priceMinEl.addEventListener("input", () => {
  let min = +priceMinEl.value, max = +priceMaxEl.value;
  if (min > max - 1000) { priceMinEl.value = max - 1000; min = max - 1000; }
  state.priceMin = min;
  priceDisplay.textContent = `${fmt(min)} – ${fmt(max)}`;
  updateRangeFill(); applyFilters();
});
priceMaxEl.addEventListener("input", () => {
  let min = +priceMinEl.value, max = +priceMaxEl.value;
  if (max < min + 1000) { priceMaxEl.value = min + 1000; max = min + 1000; }
  state.priceMax = max;
  priceDisplay.textContent = `${fmt(min)} – ${fmt(max)}`;
  updateRangeFill(); applyFilters();
});

sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; applyFilters(); });

clearAllBtn.addEventListener("click", () => {
  state = { search: "", category: "all", gender: "all", priceMin: 0, priceMax: 80000, sort: "default" };
  searchInput.value = ""; searchClear.style.display = "none";
  priceMinEl.value = 0; priceMaxEl.value = 80000;
  priceDisplay.textContent = "$0 – $80.000";
  sortSelect.value = "default";
  categoryChips.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  categoryChips.querySelector('[data-cat="all"]').classList.add("active");
  genderChips.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  genderChips.querySelector('[data-gen="all"]').classList.add("active");
  updateRangeFill(); applyFilters();
});

/* ---------- Header & nav ---------- */
window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 8));

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});
mobileMenu.querySelectorAll(".mobile-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    mobileMenu.classList.remove("open");
  });
});

/* Smooth scroll with header offset */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const href = a.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 74, behavior: "smooth" });
  });
});

/* ---------- Init ---------- */
updateRangeFill();
applyFilters();
