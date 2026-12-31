// Configure only public Payhip product links for books ready to sell.
// Leave empty while a book is under editorial review.
const payhipLinks = {
  "01": "https://payhip.com/b/T5g1z",
  "02": "https://payhip.com/b/p3rfF",
  "03": "https://payhip.com/b/JoItT",
  "04": "https://payhip.com/b/OIW4y",
  "05": "https://payhip.com/b/hzqVx",
  "06": "https://payhip.com/b/0T6vi",
  "07": "https://payhip.com/b/wPW6b"
};

const catalogGroups = {
  "01": "children", "02": "children", "03": "growth", "04": "finance",
  "05": "fiction", "06": "fiction", "07": "cooking"
};
const sampleText = {
  "01": {es: "Cuando el sol se escondía detrás de las montañas, Lía vio una luz plateada entre los árboles. No era una estrella: flotaba cerca del suelo y dejaba pequeñas chispas en el aire.", en: "As the sun slipped behind the mountains, Lia spotted a silver light between the trees. It was not a star. It floated near the ground, leaving tiny sparks in the air."},
  "02": {es: "Hola, explorador de letras. En estas páginas encontrarás letras, sonidos y pequeños retos. No tienes que aprenderlo todo de una vez.", en: "Hello, letter explorer. In these pages you'll find letters, sounds, and small challenges. You do not have to learn everything at once."},
  "03": {es: "Este cuaderno no promete una vida perfecta en treinta días. Propone algo más realista: observar tu rutina y ensayar acciones pequeñas que puedas repetir.", en: "This workbook does not promise a perfect life in thirty days. It offers something more realistic: notice your routine and practice small actions you can repeat."},
  "04": {es: "Administrar dinero significa tomar decisiones con la información y los recursos disponibles. No es una fórmula para enriquecerse rápidamente.", en: "Managing money means making decisions with the information and resources available. It is not a shortcut to getting rich."},
  "05": {es: "Cuando Clara volvió a San Telmo, la estación olía a lluvia y a pan recién hecho. Llevaba una maleta, una caja de herramientas y la dirección de una casa que no visitaba desde niña.", en: "When Clara returned to San Telmo, the station smelled of rain and fresh bread. She carried a suitcase, a box of tools, and the address of a house she had not visited since childhood."},
  "06": {es: "Elena recibió la llave tres días después del funeral de su abuelo. Venía dentro de un sobre sin remitente, junto con una nota: “La casa de la calle Olmo. Entra antes de que llegue la lluvia”.", en: "Elena received the key three days after her grandfather's funeral. It came in an envelope with no return address, along with a note: “The house on Elm Street. Go in before the rain arrives.”"},
  "07": {es: "Este primer volumen comienza con veinte recetas base. Las cantidades rinden aproximadamente cuatro porciones y pueden ajustarse. Los precios cambian según la ciudad y la temporada.", en: "This first volume begins with twenty base recipes. Quantities make about four servings and can be adjusted. Prices vary by town and season."}
};
const catalogLabels = {
  es: {filter: "Filtrar por categoría", all: "Todas las categorías", children: "Infantil", growth: "Desarrollo personal", finance: "Finanzas", fiction: "Novelas", cooking: "Cocina", results: "libros visibles", sample: "Leer una muestra", sampleNote: "Fragmento del borrador editorial", checkout: "Comprar en Payhip"},
  en: {filter: "Filter by category", all: "All categories", children: "Children", growth: "Personal development", finance: "Finance", fiction: "Novels", cooking: "Cooking", results: "books shown", sample: "Read a sample", sampleNote: "Editorial draft excerpt", checkout: "Buy on Payhip"}
};
const filterBox = document.createElement("div");
filterBox.className = "catalog-filters";
const filterLabel = document.createElement("label");
filterLabel.htmlFor = "category-filter";
const categoryFilter = document.createElement("select");
categoryFilter.id = "category-filter";
const resultCount = document.createElement("span");
resultCount.className = "filter-count";
resultCount.setAttribute("role", "status");
filterBox.append(filterLabel, categoryFilter, resultCount);
grid.before(filterBox);

function applyCatalogFilter() {
  const selected = categoryFilter.value || "all";
  let count = 0;
  grid.querySelectorAll(".catalog-card").forEach((card, index) => {
    const book = books[index];
    const visible = selected === "all" || catalogGroups[book.id] === selected;
    card.hidden = !visible;
    if (visible) count++;
  });
  resultCount.textContent = count + " / " + books.length + " " + catalogLabels[language].results;
}
function updateFilterLabels() {
  const selected = categoryFilter.value || "all";
  const labels = catalogLabels[language];
  filterLabel.textContent = labels.filter;
  categoryFilter.replaceChildren();
  ["all", "children", "growth", "finance", "fiction", "cooking"].forEach(key => {
    categoryFilter.add(new Option(labels[key], key));
  });
  categoryFilter.value = selected;
  grid.querySelectorAll(".catalog-card").forEach((card, index) => {
    if (payhipLinks[books[index].id]) {
      card.querySelector(".book-status").textContent = language === "es" ? "Disponible en Payhip" : "Available on Payhip";
    }
  });
  const notice = document.querySelector('[data-i18n="catalogLimit"]');
  if (notice && Object.keys(payhipLinks).length) {
    notice.textContent = language === "es"
      ? "Los libros disponibles se compran en Payhip. Los demás siguen en revisión."
      : "Available books can be purchased on Payhip. The remaining titles are under review.";
  }
  applyCatalogFilter();
}
const renderOriginalBooks = renderBooks;
renderBooks = function() {
  renderOriginalBooks();
  updateFilterLabels();
};
categoryFilter.addEventListener("change", applyCatalogFilter);
updateFilterLabels();

const openOriginalBook = openBook;
openBook = function(id) {
  openOriginalBook(id);
  const book = books.find(item => item.id === id);
  if (!book) return;
  dialog.querySelectorAll(".sample-section, .payhip-checkout").forEach(el => el.remove());
  const labels = catalogLabels[language];
  const sample = sampleText[id];
  if (sample) {
    const details = document.createElement("details");
    details.className = "sample-section";
    const summary = document.createElement("summary");
    summary.textContent = labels.sample;
    const note = document.createElement("p");
    note.className = "sample-note";
    note.textContent = labels.sampleNote;
    const excerpt = document.createElement("p");
    excerpt.textContent = sample[language];
    details.append(summary, note, excerpt);
    dialog.querySelector(".dialog-status").before(details);
  }
  const buyButton = dialog.querySelector(".dialog-buy");
  let url;
  try { url = new URL(payhipLinks[id]); } catch (_) { url = null; }
  const valid = url && url.protocol === "https:" && (url.hostname === "payhip.com" || url.hostname.endsWith(".payhip.com"));
  buyButton.hidden = Boolean(valid);
  if (valid) {
    dialog.querySelector(".dialog-status").textContent = language === "es"
      ? "Disponible en Payhip. Consulta allí el precio final y los archivos incluidos."
      : "Available on Payhip. Check the final price and included files there.";
    const link = document.createElement("a");
    link.className = "button button-dark payhip-checkout";
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = labels.checkout;
    buyButton.after(link);
  }
};
