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
  es: {filter: "Filtrar por categoría", all: "Todas las categorías", children: "Infantil", growth: "Desarrollo personal", finance: "Finanzas", fiction: "Novelas", cooking: "Cocina", results: "libros visibles", sample: "Leer una muestra", sampleNote: "Fragmento del libro", checkout: "Comprar en Payhip"},
  en: {filter: "Filter by category", all: "All categories", children: "Children", growth: "Personal development", finance: "Finance", fiction: "Novels", cooking: "Cooking", results: "books shown", sample: "Read a sample", sampleNote: "Book excerpt", checkout: "Buy on Payhip"}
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


// Public Payhip links for each language edition.
const editionPayhipLinks = {
  "01": {en: "https://payhip.com/b/CWdpi", es: "https://payhip.com/b/MsZW1"},
  "02": {en: "https://payhip.com/b/Yt6f2", es: "https://payhip.com/b/9Yq64"},
  "03": {en: "https://payhip.com/b/GVIAY", es: "https://payhip.com/b/V3Lh1"},
  "04": {en: "https://payhip.com/b/KL9tf", es: "https://payhip.com/b/pCX6x"},
  "05": {en: "https://payhip.com/b/qMoQ2", es: "https://payhip.com/b/qcvdS"},
  "06": {en: "https://payhip.com/b/EtzZW", es: "https://payhip.com/b/YXIgU"},
  "07": {en: "https://payhip.com/b/nP9Wy", es: "https://payhip.com/b/miAFC"}
};
const editionLabels = {
  es: {
    choices: "Elegir edición", spanish: "Español", english: "English", bilingual: "Bilingüe",
    ready: "Ediciones en español e inglés disponibles", bilingualPrice: "Bilingüe en Payhip",
    pending: "Esta edición está preparada. Su venta en Payhip aún no está habilitada.",
    available: "Disponible en Payhip. Consulta allí el precio y los archivos incluidos.",
    pendingButton: "Compra próximamente", buy: "Comprar en Payhip",
    buyBilingual: "Comprar edición bilingüe en Payhip", formats: "PDF y EPUB",
    notice: "Elige español o English para comprar la edición de tu idioma en Payhip. También puedes elegir la edición bilingüe."
  },
  en: {
    choices: "Choose an edition", spanish: "Español", english: "English", bilingual: "Bilingual",
    ready: "Spanish and English editions available", bilingualPrice: "Bilingual on Payhip",
    pending: "This edition is prepared. Its Payhip sale is not enabled yet.",
    available: "Available on Payhip. Check the price and included files there.",
    pendingButton: "Purchase coming soon", buy: "Buy on Payhip",
    buyBilingual: "Buy bilingual edition on Payhip", formats: "PDF and EPUB",
    notice: "Choose Spanish or English to buy that edition on Payhip. The bilingual edition is also available."
  }
};
function publicPayhipUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "payhip.com" || url.hostname.endsWith(".payhip.com")) ? url.href : null;
  } catch (_) { return null; }
}
function applyCatalogFilter() {
  const selected = categoryFilter.value || "all";
  let count = 0;
  grid.querySelectorAll(".catalog-card").forEach((card, index) => {
    const visible = selected === "all" || catalogGroups[books[index].id] === selected;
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
  const notice = document.querySelector('[data-i18n="catalogLimit"]');
  if (notice) notice.textContent = editionLabels[language].notice;
  applyCatalogFilter();
}
function editionName(lang) {
  const labels = editionLabels[language];
  return lang === "es" ? labels.spanish : lang === "en" ? labels.english : labels.bilingual;
}
const renderOriginalBooks = renderBooks;
renderBooks = function() {
  renderOriginalBooks();
  const labels = editionLabels[language];
  grid.querySelectorAll(".catalog-card").forEach((card, index) => {
    const book = books[index];
    card.querySelector(".book-status").textContent = labels.ready;
    card.querySelector(".book-price span").textContent = labels.bilingualPrice;
    const options = document.createElement("div");
    options.className = "edition-options";
    options.setAttribute("role", "group");
    options.setAttribute("aria-label", labels.choices + " · " + book.title[language]);
    ["es", "en"].forEach(lang => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "edition-choice";
      button.textContent = editionName(lang);
      button.setAttribute("aria-label", book.title[language] + " · " + editionName(lang));
      button.addEventListener("click", () => openBook(book.id, lang));
      options.append(button);
    });
    card.querySelector(".book-status").after(options);
  });
  updateFilterLabels();
};
categoryFilter.addEventListener("change", applyCatalogFilter);
const openOriginalBook = openBook;
function showEdition(book, edition) {
  const labels = editionLabels[language];
  const titleLanguage = edition === "bi" ? language : edition;
  dialog.querySelector("#dialog-title").textContent = book.title[titleLanguage];
  const preview = dialog.querySelector(".dialog-cover");
  preview.innerHTML = bookCover(book);
  const cover = preview.querySelector(".book-cover");
  cover.setAttribute("aria-label", book.title[titleLanguage] + " · " + editionName(edition));
  cover.querySelector(".cover-title").textContent = book.title[titleLanguage];
  cover.querySelector(".cover-index").textContent = "ORBELIA · " + book.id + " · " + edition.toUpperCase();
  dialog.querySelectorAll(".edition-picker, .sample-section, .payhip-checkout").forEach(el => el.remove());
  const picker = document.createElement("div");
  picker.className = "edition-picker";
  const heading = document.createElement("p");
  heading.textContent = labels.choices;
  picker.append(heading);
  ["es", "en", "bi"].forEach(lang => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "edition-choice";
    button.textContent = editionName(lang);
    button.setAttribute("aria-pressed", String(lang === edition));
    button.addEventListener("click", () => showEdition(book, lang));
    picker.append(button);
  });
  dialog.querySelector(".dialog-copy").after(picker);
  const sample = sampleText[book.id];
  if (sample) {
    const details = document.createElement("details");
    details.className = "sample-section";
    const summary = document.createElement("summary");
    summary.textContent = catalogLabels[language].sample + " · " + editionName(titleLanguage);
    const excerpt = document.createElement("p");
    excerpt.textContent = sample[titleLanguage];
    details.append(summary, excerpt);
    picker.after(details);
  }
  const url = publicPayhipUrl(edition === "bi" ? payhipLinks[book.id] : (editionPayhipLinks[book.id] || {})[edition]);
  const status = dialog.querySelector(".dialog-status");
  status.textContent = url ? labels.available : labels.pending;
  const price = dialog.querySelector(".dialog-price");
  price.hidden = edition !== "bi";
  if (edition === "bi") price.textContent = labels.bilingualPrice + " · " + formatPrice(book);
  const buy = dialog.querySelector(".dialog-buy");
  buy.hidden = Boolean(url);
  buy.textContent = labels.pendingButton;
  if (url) {
    const link = document.createElement("a");
    link.className = "button button-dark payhip-checkout";
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = edition === "bi" ? labels.buyBilingual : labels.buy;
    buy.after(link);
  }
}
openBook = function(id, edition = language) {
  const book = books.find(item => item.id === id);
  if (!book) return;
  openOriginalBook(id);
  showEdition(book, edition);
};
renderBooks();
