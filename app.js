/* =========================================================
   DORÉE — Interactive Experience
   Basket configurator, cart drawer, promo code & quick-view
   ========================================================= */

const PRODUCTS = {
  miel: {
    id: "miel",
    name: "Miel Solaire",
    volume: "50 ml · Cheveux & corps",
    price: 40,
    dotColor: "#F2A72E",
    badge: "BEST-SELLER",
    bottleImg: "assets/cutout-miel.png",
    featureImg: "assets/feature-miel.png",
    notesShort: "Miel · Fleur d'oranger · Ambre doux",
    notes: { tete: "Fleur d'oranger", coeur: "Miel doré", fond: "Ambre doux" },
    desc: "Un rayon de soleil sur une peau nue encore dorée. Le miel liquide, la fleur d'oranger fraîche. Miel Solaire est enveloppant, lumineux et délicatement sucré, un sillage d'été infini."
  },
  caramel: {
    id: "caramel",
    name: "Caramel Nu",
    volume: "50 ml · Cheveux & corps",
    price: 40,
    dotColor: "#D17E35",
    badge: "GOURMAND",
    bottleImg: "assets/cutout-caramel.png",
    featureImg: "assets/feature-caramel.png",
    notesShort: "Amande · Caramel blond · Vanille",
    notes: { tete: "Amande douce", coeur: "Caramel blond", fond: "Vanille & musc" },
    desc: "Une douceur ambrée qui fond lentement au contact de la peau. Le caramel blond, la gousse de vanille de Madagascar. Caramel Nu est sensuel, réconfortant et aérien, sans jamais alourdir."
  },
  ambre: {
    id: "ambre",
    name: "Ambre Brûlé",
    volume: "50 ml · Cheveux & corps",
    price: 40,
    dotColor: "#B85A34",
    badge: "INTENSE",
    bottleImg: "assets/cutout-ambre.png",
    featureImg: "assets/feature-ambre.png",
    notesShort: "Badiane · Cannelle · Résine ambrée",
    notes: { tete: "Badiane", coeur: "Cannelle", fond: "Résine ambrée" },
    desc: "La chaleur d'un crépuscule épicé sur la pierre tiède. La résine d'ambre dorée, la cannelle roulée, la badiane. Ambre Brûlé est intense, magnétique et mystérieux, taillé pour les soirs d'or."
  },
  cuivre: {
    id: "cuivre",
    name: "Cuivre Rosé",
    volume: "50 ml · Cheveux & corps",
    price: 40,
    dotColor: "#DE8578",
    badge: "LUMINEUX",
    bottleImg: "assets/cutout-cuivre.png",
    featureImg: "assets/feature-cuivre.png",
    notesShort: "Pêche mûre · Rose · Bois doré",
    notes: { tete: "Pêche", coeur: "Rose", fond: "Bois doré" },
    desc: "Un élixir de rose sur une peau encore tiède. L'ambre doré, la pêche mûre. Cuivre Rosé est lumineux, fruité et poudré en même temps, un sillage de fin de soirée d'été."
  },
  coffret: {
    id: "coffret",
    name: "Coffret Golden Hour",
    volume: "4 × 50 ml · Écrin chêne & lin",
    price: 136,
    originalPrice: 160,
    dotColor: "#C59861",
    badge: "ÉDITION LIMITÉE",
    bottleImg: "assets/coffret.png",
    featureImg: "assets/coffret.png",
    isCover: true,
    notesShort: "Les 4 brumes solaires dans leur coffret bois",
    notes: { tete: "4 créations", coeur: "Écrin bois", fond: "−24 € offerts" },
    desc: "Nos quatre créations solaires réunies dans un écrin en chêne clair tapissé de lin naturel. Un objet pensé pour rester exposé sur ta coiffeuse."
  }
};

const MIST_IDS = ["miel", "caramel", "ambre", "cuivre"];
const FREE_SHIPPING_THRESHOLD = 75;
const BUNDLE_DISCOUNT_RATE = 0.15;

// Application State
const state = {
  // Interactive basket configurator selection (pre-seed with Miel Solaire like the video!)
  basketSelection: new Set(["miel"]),
  // Shopping cart (id -> quantity)
  cart: { miel: 1 },
  promoApplied: false
};

// Cached DOM elements
const els = {
  header: document.getElementById("siteHeader"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  mobileDrawer: document.getElementById("mobileDrawer"),
  headerCartBtn: document.getElementById("headerCartBtn"),
  mobileCartBtn: document.getElementById("mobileCartBtn"),
  floatingBasketBtn: document.getElementById("floatingBasketBtn"),
  headerCartCount: document.getElementById("headerCartCount"),
  floatingCartCount: document.getElementById("floatingCartCount"),
  basketToast: document.getElementById("basketToast"),
  basketProgressDots: document.getElementById("basketProgressDots"),
  basketStatusText: document.getElementById("basketStatusText"),
  fillAllBtn: document.getElementById("fillAllBtn"),
  selectionCounter: document.getElementById("selectionCounter"),
  selectionList: document.getElementById("selectionList"),
  selectionPerk: document.getElementById("selectionPerk"),
  selectionOriginalTotal: document.getElementById("selectionOriginalTotal"),
  selectionFinalTotal: document.getElementById("selectionFinalTotal"),
  validateBasketBtn: document.getElementById("validateBasketBtn"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartDrawer: document.getElementById("cartDrawer"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  drawerCartItems: document.getElementById("drawerCartItems"),
  shippingText: document.getElementById("shippingText"),
  shippingFill: document.getElementById("shippingFill"),
  drawerPromoForm: document.getElementById("drawerPromoForm"),
  drawerPromoInput: document.getElementById("drawerPromoInput"),
  drawerPromoMsg: document.getElementById("drawerPromoMsg"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartBundleRow: document.getElementById("cartBundleRow"),
  cartBundleDiscount: document.getElementById("cartBundleDiscount"),
  cartPromoRow: document.getElementById("cartPromoRow"),
  cartPromoDiscount: document.getElementById("cartPromoDiscount"),
  cartShipping: document.getElementById("cartShipping"),
  cartTotal: document.getElementById("cartTotal"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  modalBackdrop: document.getElementById("modalBackdrop"),
  quickviewModal: document.getElementById("quickviewModal"),
  closeQuickviewBtn: document.getElementById("closeQuickviewBtn"),
  quickviewContent: document.getElementById("quickviewContent"),
  promoForm: document.getElementById("promoForm"),
  promoEmail: document.getElementById("promoEmail"),
  promoFeedback: document.getElementById("promoFeedback"),
  globalToast: document.getElementById("globalToast")
};

let basketToastTimer = null;
let globalToastTimer = null;

// Formatting helper
function formatEuro(amount) {
  return `${Math.round(amount)} €`;
}

// Show toast above the woven basket
function showBasketToast(message) {
  els.basketToast.textContent = message;
  els.basketToast.classList.add("is-visible");
  clearTimeout(basketToastTimer);
  basketToastTimer = setTimeout(() => {
    els.basketToast.classList.remove("is-visible");
  }, 2400);
}

// Show floating bottom toast
function showGlobalToast(message) {
  els.globalToast.textContent = message;
  els.globalToast.classList.add("is-visible");
  clearTimeout(globalToastTimer);
  globalToastTimer = setTimeout(() => {
    els.globalToast.classList.remove("is-visible");
  }, 2600);
}

// Pulse floating mini basket button
function bounceFloatingBasket() {
  els.floatingBasketBtn.classList.remove("is-bouncing");
  void els.floatingBasketBtn.offsetWidth;
  els.floatingBasketBtn.classList.add("is-bouncing");
}

// =========================================================
// Header Scroll & Mobile Menu
// =========================================================
function handleHeaderScroll() {
  if (window.scrollY > 48) {
    els.header.classList.add("is-scrolled");
  } else {
    els.header.classList.remove("is-scrolled");
  }
}

window.addEventListener("scroll", handleHeaderScroll, { passive: true });
handleHeaderScroll();

els.mobileMenuBtn.addEventListener("click", () => {
  const isOpen = els.mobileDrawer.classList.toggle("is-open");
  els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  els.mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
});

els.mobileDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    els.mobileDrawer.classList.remove("is-open");
    els.mobileMenuBtn.setAttribute("aria-expanded", "false");
    els.mobileDrawer.setAttribute("aria-hidden", "true");
  });
});

// =========================================================
// Scroll Reveal Observer
// =========================================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// =========================================================
// Interactive Basket Configurator ("Compose ta golden hour")
// =========================================================
function toggleBasketMist(id) {
  const product = PRODUCTS[id];
  if (!product) return;

  if (state.basketSelection.has(id)) {
    state.basketSelection.delete(id);
    showBasketToast(`${product.name} retiré du panier`);
  } else {
    state.basketSelection.add(id);
    showBasketToast(`${product.name} est dans ton panier`);
    bounceFloatingBasket();
  }
  renderBasketConfigurator();
}

function renderBasketConfigurator() {
  const count = state.basketSelection.size;

  // Toggle mini-card active states
  document.querySelectorAll(".mini-card").forEach((card) => {
    const id = card.dataset.productId;
    const isSelected = state.basketSelection.has(id);
    card.classList.toggle("is-selected", isSelected);
    const btn = card.querySelector("[data-toggle-basket]");
    if (btn) {
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute(
        "aria-label",
        isSelected ? `Retirer ${PRODUCTS[id].name} du panier` : `Ajouter ${PRODUCTS[id].name} au panier`
      );
    }
  });

  // Update bottles layered inside the woven basket
  document.querySelectorAll(".basket-bottle").forEach((slot) => {
    const id = slot.dataset.slotId;
    slot.classList.toggle("is-in-basket", state.basketSelection.has(id));
  });

  // Progress dots
  const dots = els.basketProgressDots.querySelectorAll("span");
  dots.forEach((dot, i) => dot.classList.toggle("is-filled", i < count));

  // Status caption & fill-all helper
  if (count === 0) {
    els.basketStatusText.textContent = "Clique sur « + » pour composer ton panier";
    els.fillAllBtn.hidden = false;
    els.fillAllBtn.textContent = "Remplir avec les 4 brumes";
  } else if (count < 4) {
    const remain = 4 - count;
    els.basketStatusText.textContent = `${count} / 4 brume${count > 1 ? "s" : ""} dans le panier — plus que ${remain} pour −15 %`;
    els.fillAllBtn.hidden = false;
    els.fillAllBtn.textContent = "Compléter le panier (4 brumes)";
  } else {
    els.basketStatusText.textContent = "Panier complet — −15 % et panier en osier offerts";
    els.fillAllBtn.hidden = false;
    els.fillAllBtn.textContent = "Vider la sélection";
  }

  // "Ta sélection" panel
  els.selectionCounter.textContent = `${count} / 4 brumes`;

  if (count === 0) {
    els.selectionList.innerHTML = `
      <div class="selection-empty">
        <p>Ton panier en osier est encore vide.</p>
        <p>Sélectionne tes créations solaires pour découvrir ton privilège.</p>
      </div>
    `;
  } else {
    els.selectionList.innerHTML = Array.from(state.basketSelection)
      .map((id) => {
        const p = PRODUCTS[id];
        return `
          <div class="selection-item">
            <div class="selection-item-left">
              <span class="color-dot" style="background-color:${p.dotColor}"></span>
              <div>
                <div class="selection-item-name">${p.name}</div>
                <div class="selection-item-meta">${p.volume}</div>
              </div>
            </div>
            <div class="selection-item-right">
              <span class="selection-item-price">${formatEuro(p.price)}</span>
              <button type="button" class="selection-remove" data-remove-basket="${p.id}" aria-label="Retirer ${p.name}">&times;</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Totals & bundle savings
  const rawTotal = count * 40;
  const hasFullBundle = count === 4;
  const discount = hasFullBundle ? Math.round(rawTotal * BUNDLE_DISCOUNT_RATE) : 0;
  const finalTotal = rawTotal - discount;

  if (hasFullBundle) {
    els.selectionPerk.innerHTML = `
      <span>Privilège Golden Hour (4 brumes + panier en osier)</span>
      <strong>−${formatEuro(discount)}</strong>
    `;
    els.selectionOriginalTotal.hidden = false;
    els.selectionOriginalTotal.textContent = formatEuro(rawTotal);
  } else {
    const missing = 4 - count;
    els.selectionPerk.innerHTML = `
      <span>Ajoute encore <strong>${missing} brume${missing > 1 ? "s" : ""}</strong> pour −15 %</span>
      <strong>−24 €</strong>
    `;
    els.selectionOriginalTotal.hidden = true;
  }

  els.selectionFinalTotal.textContent = formatEuro(finalTotal);
  els.validateBasketBtn.textContent =
    count === 0 ? "CHOISIR MES BRUMES" : `VALIDER MON PANIER · ${formatEuro(finalTotal)}`;
}

// Configurator event bindings
document.querySelectorAll("[data-toggle-basket]").forEach((btn) => {
  btn.addEventListener("click", () => toggleBasketMist(btn.dataset.toggleBasket));
});

document.querySelectorAll(".basket-bottle").forEach((slot) => {
  slot.addEventListener("click", () => toggleBasketMist(slot.dataset.slotId));
});

els.selectionList.addEventListener("click", (e) => {
  const removeBtn = e.target.closest("[data-remove-basket]");
  if (removeBtn) toggleBasketMist(removeBtn.dataset.removeBasket);
});

els.fillAllBtn.addEventListener("click", () => {
  if (state.basketSelection.size === 4) {
    state.basketSelection.clear();
    showBasketToast("Sélection réinitialisée");
  } else {
    MIST_IDS.forEach((id) => state.basketSelection.add(id));
    showBasketToast("Les 4 brumes sont dans ton panier −15 %");
    bounceFloatingBasket();
  }
  renderBasketConfigurator();
});

els.validateBasketBtn.addEventListener("click", () => {
  if (state.basketSelection.size === 0) {
    els.basketStatusText.scrollIntoView({ behavior: "smooth", block: "center" });
    showBasketToast("Sélectionne au moins une brume");
    return;
  }
  // Sync selection into cart cleanly
  MIST_IDS.forEach((id) => {
    if (state.basketSelection.has(id)) {
      state.cart[id] = Math.max(state.cart[id] || 0, 1);
    } else {
      delete state.cart[id];
    }
  });
  renderCart();
  openCartDrawer();
  showGlobalToast("Ta sélection a été ajoutée au panier");
});

// =========================================================
// Cart Drawer State & Actions
// =========================================================
function addToCart(id, openDrawer = true) {
  const product = PRODUCTS[id];
  if (!product) return;
  state.cart[id] = (state.cart[id] || 0) + 1;

  // Keep configurator in sync when adding an individual mist
  if (MIST_IDS.includes(id)) {
    state.basketSelection.add(id);
    renderBasketConfigurator();
  }

  renderCart();
  bounceFloatingBasket();
  showGlobalToast(`${product.name} ajouté au panier`);
  if (openDrawer) openCartDrawer();
}

function updateCartQty(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) {
    delete state.cart[id];
    if (MIST_IDS.includes(id)) {
      state.basketSelection.delete(id);
      renderBasketConfigurator();
    }
  } else {
    state.cart[id] = next;
  }
  renderCart();
}

function computeCartTotals() {
  let itemCount = 0;
  let subtotal = 0;
  let distinctMists = 0;

  MIST_IDS.forEach((id) => {
    if (state.cart[id] > 0) distinctMists += 1;
  });

  Object.entries(state.cart).forEach(([id, qty]) => {
    const product = PRODUCTS[id];
    if (!product || qty <= 0) return;
    itemCount += qty;
    subtotal += product.price * qty;
  });

  // 15% bundle discount on 1 set of 4 distinct mists (4 * 40 = 160 € -> 24 € off)
  const bundleDiscount = distinctMists === 4 ? 24 : 0;
  const afterBundle = Math.max(0, subtotal - bundleDiscount);
  const promoDiscount = state.promoApplied ? Math.round(afterBundle * 0.1) : 0;
  const total = Math.max(0, afterBundle - promoDiscount);
  const freeShipping = total >= FREE_SHIPPING_THRESHOLD || total === 0;

  return { itemCount, subtotal, bundleDiscount, promoDiscount, total, freeShipping };
}

function renderCart() {
  const { itemCount, subtotal, bundleDiscount, promoDiscount, total, freeShipping } = computeCartTotals();

  els.headerCartCount.textContent = String(itemCount);
  els.floatingCartCount.textContent = String(itemCount);

  // Free shipping progress bar
  const progress = Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100);
  els.shippingFill.style.width = `${progress}%`;
  if (total === 0) {
    els.shippingText.innerHTML = `Livraison offerte dès <strong>${FREE_SHIPPING_THRESHOLD} €</strong> d'achat.`;
  } else if (freeShipping) {
    els.shippingText.innerHTML = `Bonne nouvelle : la <strong>livraison est offerte</strong>.`;
  } else {
    els.shippingText.innerHTML = `Plus que <strong>${formatEuro(FREE_SHIPPING_THRESHOLD - total)}</strong> pour la livraison offerte.`;
  }

  // Line items
  const entries = Object.entries(state.cart).filter(([, qty]) => qty > 0);
  if (entries.length === 0) {
    els.drawerCartItems.innerHTML = `
      <div class="cart-empty-state">
        <p>Votre panier est vide</p>
        <span>Découvrez nos quatre brumes solaires ou le Coffret Golden Hour.</span>
        <button type="button" class="btn-pill btn-taupe" id="emptyExploreBtn">EXPLORER LA COLLECTION</button>
      </div>
    `;
    const emptyBtn = document.getElementById("emptyExploreBtn");
    if (emptyBtn) {
      emptyBtn.addEventListener("click", () => {
        closeCartDrawer();
        document.getElementById("composer").scrollIntoView({ behavior: "smooth" });
      });
    }
  } else {
    els.drawerCartItems.innerHTML = entries
      .map(([id, qty]) => {
        const p = PRODUCTS[id];
        return `
          <div class="cart-item">
            <div class="cart-item-thumb ${p.isCover ? "is-cover" : ""}">
              <img src="${p.bottleImg}" alt="${p.name}" />
            </div>
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div>
                  <h4>${p.name}</h4>
                  <span class="cart-item-sub">${p.volume}</span>
                </div>
                <button type="button" class="selection-remove" data-cart-del="${id}" aria-label="Supprimer ${p.name}">&times;</button>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-control">
                  <button type="button" data-cart-dec="${id}" aria-label="Diminuer la quantité">−</button>
                  <span>${qty}</span>
                  <button type="button" data-cart-inc="${id}" aria-label="Augmenter la quantité">+</button>
                </div>
                <span class="cart-item-price">${formatEuro(p.price * qty)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Totals
  els.cartSubtotal.textContent = formatEuro(subtotal);
  els.cartBundleRow.hidden = bundleDiscount <= 0;
  els.cartBundleDiscount.textContent = `−${formatEuro(bundleDiscount)}`;
  els.cartPromoRow.hidden = promoDiscount <= 0;
  els.cartPromoDiscount.textContent = `−${formatEuro(promoDiscount)}`;
  els.cartShipping.textContent = total === 0 ? "—" : freeShipping ? "Offerte" : "5 €";
  const grandTotal = total > 0 && !freeShipping ? total + 5 : total;
  els.cartTotal.textContent = formatEuro(grandTotal);
  els.checkoutBtn.disabled = itemCount === 0;
  els.checkoutBtn.style.opacity = itemCount === 0 ? "0.5" : "1";
}

function openCartDrawer() {
  els.cartDrawer.classList.add("is-open");
  els.cartBackdrop.classList.add("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
  els.cartBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  els.cartDrawer.classList.remove("is-open");
  els.cartBackdrop.classList.remove("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  els.cartBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

els.headerCartBtn.addEventListener("click", openCartDrawer);
els.mobileCartBtn.addEventListener("click", () => {
  els.mobileDrawer.classList.remove("is-open");
  openCartDrawer();
});
els.floatingBasketBtn.addEventListener("click", openCartDrawer);
els.closeCartBtn.addEventListener("click", closeCartDrawer);
els.cartBackdrop.addEventListener("click", closeCartDrawer);

els.drawerCartItems.addEventListener("click", (e) => {
  const inc = e.target.closest("[data-cart-inc]");
  const dec = e.target.closest("[data-cart-dec]");
  const del = e.target.closest("[data-cart-del]");
  if (inc) updateCartQty(inc.dataset.cartInc, 1);
  if (dec) updateCartQty(dec.dataset.cartDec, -1);
  if (del) updateCartQty(del.dataset.cartDel, -(state.cart[del.dataset.cartDel] || 0));
});

// Add to cart buttons on feature cards & coffret
document.querySelectorAll("[data-add-cart]").forEach((btn) => {
  btn.addEventListener("click", () => addToCart(btn.dataset.addCart, true));
});

// Promo code inside Cart Drawer
els.drawerPromoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const code = els.drawerPromoInput.value.trim().toUpperCase();
  if (code === "GOLDEN10") {
    state.promoApplied = true;
    els.drawerPromoMsg.textContent = "Code GOLDEN10 appliqué (−10 %).";
    renderCart();
  } else if (!code) {
    els.drawerPromoMsg.textContent = "";
  } else {
    els.drawerPromoMsg.textContent = "Code invalide — essayez GOLDEN10.";
  }
});

// Simulated Checkout
els.checkoutBtn.addEventListener("click", () => {
  const { itemCount, total, freeShipping } = computeCartTotals();
  if (itemCount === 0) return;
  const finalPrice = freeShipping ? total : total + 5;
  closeCartDrawer();
  showGlobalToast(`Merci ! Commande simulée de ${formatEuro(finalPrice)} confirmée.`);
});

// =========================================================
// Quick-View Product Modal
// =========================================================
function openQuickview(id) {
  const p = PRODUCTS[id];
  if (!p) return;

  els.quickviewContent.innerHTML = `
    <div class="qv-media">
      <img src="${p.featureImg}" alt="${p.name}" />
    </div>
    <div class="qv-body">
      <span class="eyebrow">${p.badge}</span>
      <h3 id="qvTitle">${p.name}</h3>
      <p>${p.desc}</p>
      <div class="notes-grid">
        <div class="note-item"><span class="note-label">TÊTE</span><span class="note-value">${p.notes.tete}</span></div>
        <div class="note-item"><span class="note-label">CŒUR</span><span class="note-value">${p.notes.coeur}</span></div>
        <div class="note-item"><span class="note-label">FOND</span><span class="note-value">${p.notes.fond}</span></div>
      </div>
      <div class="feature-buy-row">
        <div class="feature-price-block">
          <span class="feature-price">${formatEuro(p.price)}</span>
          <span class="feature-volume">${p.volume}</span>
        </div>
        <button type="button" class="btn-pill btn-taupe" id="qvAddBtn">AJOUTER AU PANIER</button>
      </div>
    </div>
  `;

  document.getElementById("qvAddBtn").addEventListener("click", () => {
    closeQuickview();
    addToCart(id, true);
  });

  els.quickviewModal.classList.add("is-open");
  els.modalBackdrop.classList.add("is-open");
  els.quickviewModal.setAttribute("aria-hidden", "false");
  els.modalBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeQuickview() {
  els.quickviewModal.classList.remove("is-open");
  els.modalBackdrop.classList.remove("is-open");
  els.quickviewModal.setAttribute("aria-hidden", "true");
  els.modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-quickview]").forEach((el) => {
  el.addEventListener("click", () => openQuickview(el.dataset.quickview));
});

els.closeQuickviewBtn.addEventListener("click", closeQuickview);
els.modalBackdrop.addEventListener("click", closeQuickview);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCartDrawer();
    closeQuickview();
  }
});

// =========================================================
// Orange Newsletter / Welcome Code Form
// =========================================================
els.promoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = els.promoEmail.value.trim();
  if (!email) return;
  state.promoApplied = true;
  els.drawerPromoInput.value = "GOLDEN10";
  els.drawerPromoMsg.textContent = "Code GOLDEN10 activé automatiquement (−10 %).";
  els.promoFeedback.innerHTML = `Bienvenue ! Utilise le code <strong>GOLDEN10</strong> (déjà appliqué dans ton panier).`;
  els.promoEmail.value = "";
  renderCart();
});

// Initial render
renderBasketConfigurator();
renderCart();
