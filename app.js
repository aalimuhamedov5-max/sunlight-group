// Sunlight Group B2B Portal Application Logic

let currentLang = localStorage.getItem("slg_lang") || "uz";
let currentPartner = JSON.parse(localStorage.getItem("slg_partner") || "null");
let cart = JSON.parse(localStorage.getItem("slg_cart") || "[]");
let activeCategory = "all";
let searchQuery = "";
let sortMode = "popular";

const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.uz[key] || key;
const formatUZS = (num) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";

// --- Toast ---
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 3200);
}

// --- Modal / Drawer Helpers ---
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}
function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}
document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", () => closeModal(el.dataset.close));
});

// --- Language Switcher ---
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("slg_lang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });

  renderCatalog();
  renderCart();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// --- Partner Auth State ---
function updatePartnerUI() {
  const gateBanner = document.getElementById("gate-banner");
  const partnerBar = document.getElementById("partner-bar");
  const loginBtn = document.getElementById("open-login-btn");

  if (currentPartner) {
    gateBanner.classList.add("hidden");
    partnerBar.classList.remove("hidden");
    document.getElementById("pb-name").textContent = `${currentPartner.name} (${currentPartner.code})`;
    document.getElementById("pb-dealer").textContent = `${currentPartner.dealer} (${currentPartner.dealerPhone})`;
    document.getElementById("pb-visit").textContent = currentPartner.nextVisit;
    loginBtn.textContent = currentPartner.code;
  } else {
    gateBanner.classList.remove("hidden");
    partnerBar.classList.add("hidden");
    loginBtn.textContent = t("btn_login");
  }
  renderCatalog();
}

function loginWithCode(rawCode) {
  const code = rawCode.trim().toUpperCase();
  const found = PARTNER_ACCOUNTS[code];
  if (!found) {
    showToast(t("msg_invalid_code"));
    return false;
  }
  currentPartner = found;
  localStorage.setItem("slg_partner", JSON.stringify(found));
  closeModal("login-modal");
  updatePartnerUI();
  showToast(`${found.name} — OK`);
  return true;
}

document.getElementById("open-login-btn").addEventListener("click", () => openModal("login-modal"));
document.getElementById("gate-login-btn").addEventListener("click", () => openModal("login-modal"));
document.getElementById("open-dealer-btn").addEventListener("click", () => openModal("dealer-modal"));
document.getElementById("hero-dealer-btn").addEventListener("click", () => openModal("dealer-modal"));
document.getElementById("gate-dealer-btn").addEventListener("click", () => openModal("dealer-modal"));

document.getElementById("logout-btn").addEventListener("click", () => {
  currentPartner = null;
  localStorage.removeItem("slg_partner");
  updatePartnerUI();
});

document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  loginWithCode(document.getElementById("partner-code-input").value);
});

document.querySelectorAll(".demo-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.getElementById("partner-code-input").value = chip.dataset.code;
    loginWithCode(chip.dataset.code);
  });
});

// --- Catalog Filtering, Sorting & Rendering ---
function getFilteredProducts() {
  const q = searchQuery.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (activeCategory !== "all" && p.category !== activeCategory) return false;
    if (!q) return true;
    const hay = `${p.title.uz} ${p.title.ru} ${p.title.en} ${p.desc.uz} ${p.desc.ru}`.toLowerCase();
    return hay.includes(q);
  });

  if (sortMode === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  else if (sortMode === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  return list;
}

function renderCatalog() {
  const grid = document.getElementById("product-grid");
  const items = getFilteredProducts();
  grid.innerHTML = "";

  items.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const badgeHTML = p.badge ? `<span class="product-badge">${p.badge[currentLang]}</span>` : "";

    const priceSection = currentPartner
      ? `
        <div class="price-box">
          <div class="price-main">${formatUZS(p.price)} <small>/ ${t("per_box")}</small></div>
          <div class="price-tier">${t("tier_discount")} ${formatUZS(p.tierPrice)}</div>
        </div>
        <div class="qty-row">
          <div class="stepper">
            <button type="button" class="qty-dec">-</button>
            <input type="number" class="qty-val" value="${p.moq}" min="${p.moq}" />
            <button type="button" class="qty-inc">+</button>
          </div>
          <button type="button" class="btn btn-primary btn-sm add-cart-btn" style="flex:1">${t("add_to_cart")}</button>
        </div>
      `
      : `
        <div class="price-locked-box">
          <div>${t("price_locked")}</div>
          <button type="button" class="btn btn-outline btn-sm unlock-btn" style="margin-top:8px;width:100%">${t("price_unlock_btn")}</button>
        </div>
      `;

    card.innerHTML = `
      <div class="product-img-wrap">
        ${badgeHTML}
        <img src="${p.image}" alt="${p.title[currentLang]}" loading="lazy" />
      </div>
      <div class="product-body">
        <h3 class="product-title">${p.title[currentLang]}</h3>
        <p class="product-desc">${p.desc[currentLang]}</p>
        <div class="product-specs">
          <span><strong>${t("in_box")}</strong> ${p.packInfo[currentLang]}</span>
          <span><strong>${t("moq_label")}</strong> ${p.moq} ${t("boxes_unit")}</span>
        </div>
        ${priceSection}
      </div>
    `;

    if (currentPartner) {
      const qtyInput = card.querySelector(".qty-val");
      card.querySelector(".qty-dec").addEventListener("click", () => {
        qtyInput.value = Math.max(p.moq, (parseInt(qtyInput.value, 10) || p.moq) - 1);
      });
      card.querySelector(".qty-inc").addEventListener("click", () => {
        qtyInput.value = (parseInt(qtyInput.value, 10) || p.moq) + 1;
      });
      card.querySelector(".add-cart-btn").addEventListener("click", () => {
        const qty = Math.max(p.moq, parseInt(qtyInput.value, 10) || p.moq);
        addToCart(p.id, qty);
      });
    } else {
      card.querySelector(".unlock-btn").addEventListener("click", () => openModal("login-modal"));
    }

    grid.appendChild(card);
  });
}

document.getElementById("category-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-tab");
  if (!btn) return;
  document.querySelectorAll(".cat-tab").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.cat;
  renderCatalog();
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

document.getElementById("sort-select").addEventListener("change", (e) => {
  sortMode = e.target.value;
  renderCatalog();
});

// --- Cart ---
function saveCart() {
  localStorage.setItem("slg_cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(productId, qty) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ id: productId, qty });
  saveCart();
  showToast(t("added_toast"));
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
}

function renderCart() {
  const badge = document.getElementById("cart-count");
  const listEl = document.getElementById("cart-items");
  const totalBoxesEl = document.getElementById("cart-total-boxes");
  const totalSumEl = document.getElementById("cart-total-sum");

  let totalBoxes = 0;
  let totalSum = 0;
  listEl.innerHTML = "";

  if (cart.length === 0) {
    listEl.innerHTML = `<p style="color:var(--muted);font-size:14px">${t("cart_empty")}</p>`;
  } else {
    cart.forEach((item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      if (!p) return;
      const unitPrice = item.qty >= 20 ? p.tierPrice : p.price;
      const lineSum = unitPrice * item.qty;
      totalBoxes += item.qty;
      totalSum += lineSum;

      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div>
          <div class="cart-item-title">${p.title[currentLang]}</div>
          <div class="cart-item-sub">${item.qty} ${t("boxes_unit")} × ${formatUZS(unitPrice)} = <strong>${formatUZS(lineSum)}</strong></div>
        </div>
        <button type="button" class="icon-close" aria-label="Remove">&times;</button>
      `;
      row.querySelector("button").addEventListener("click", () => removeFromCart(p.id));
      listEl.appendChild(row);
    });
  }

  badge.textContent = totalBoxes;
  totalBoxesEl.textContent = totalBoxes;
  totalSumEl.textContent = formatUZS(totalSum);
}

document.getElementById("open-cart-btn").addEventListener("click", () => openModal("cart-drawer"));

// --- Telegram Bot Integration (via secure serverless proxy) ---
let lastTelegramSendAt = 0;

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function sendToTelegram(messageHTML, file = null) {
  const now = Date.now();
  if (now - lastTelegramSendAt < 10000) {
    showToast("Iltimos, 10 soniya kutib qayta yuboring.");
    return false;
  }

  if (!TELEGRAM_CONFIG || !TELEGRAM_CONFIG.endpoint) {
    const saved = JSON.parse(localStorage.getItem("slg_demo_requests") || "[]");
    saved.push({ time: new Date().toISOString(), message: messageHTML, fileName: file ? file.name : null });
    localStorage.setItem("slg_demo_requests", JSON.stringify(saved));
    showToast(t("msg_sent_demo"));
    return true;
  }

  try {
    const payload = { messageHTML };
    if (file) {
      payload.fileBase64 = await readFileAsDataURL(file);
      payload.fileName = file.name;
      payload.fileType = file.type;
    }

    const res = await fetch(TELEGRAM_CONFIG.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || "Telegram proxy error");

    lastTelegramSendAt = Date.now();
    showToast(t("msg_sent_tg"));
    return true;
  } catch (err) {
    const saved = JSON.parse(localStorage.getItem("slg_demo_requests") || "[]");
    saved.push({ time: new Date().toISOString(), message: messageHTML, fileName: file ? file.name : null });
    localStorage.setItem("slg_demo_requests", JSON.stringify(saved));
    showToast(t("msg_sent_demo"));
    return false;
  }
}

document.getElementById("cart-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!currentPartner) {
    showToast(t("msg_need_login"));
    openModal("login-modal");
    return;
  }
  if (cart.length === 0) return;

  const phone = document.getElementById("cart-phone").value.trim();
  const comment = document.getElementById("cart-comment").value.trim();

  let lines = "";
  let totalSum = 0;
  cart.forEach((item, idx) => {
    const p = PRODUCTS.find((prod) => prod.id === item.id);
    if (!p) return;
    const price = item.qty >= 20 ? p.tierPrice : p.price;
    totalSum += price * item.qty;
    lines += `${idx + 1}. ${p.title.uz} — <b>${item.qty} korobka</b>\n`;
  });

  const msg = `📦 <b>YANGI B2B OPTOM ZAYAVKA</b>\n\n` +
    `🏢 Hamkor: <b>${currentPartner.name}</b> (${currentPartner.code})\n` +
    `👤 Mas'ul diller: ${currentPartner.dealer}\n` +
    `📞 Tel: ${phone}\n\n` +
    `<b>Mahsulotlar:</b>\n${lines}\n` +
    `💰 Taxminiy summa: <b>${formatUZS(totalSum)}</b>\n` +
    (comment ? `📝 Izoh: ${comment}` : "");

  await sendToTelegram(msg);
  cart = [];
  saveCart();
  closeModal("cart-drawer");
});

// --- HoReCa Napkin Branding Studio ---
const napkinMockup = document.getElementById("napkin-mockup");
const mockupName = document.getElementById("mockup-name");
const mockupSlogan = document.getElementById("mockup-slogan");
const mockupLogo = document.getElementById("mockup-logo");

document.getElementById("hc-name").addEventListener("input", (e) => {
  mockupName.textContent = e.target.value || "Restaurant Name";
});
document.getElementById("hc-slogan").addEventListener("input", (e) => {
  mockupSlogan.textContent = e.target.value;
});
document.getElementById("hc-logo").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) {
    mockupLogo.classList.add("hidden");
    return;
  }
  const reader = new FileReader();
  reader.onload = (ev) => {
    mockupLogo.src = ev.target.result;
    mockupLogo.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
});

document.querySelectorAll("#pack-swatches .swatch").forEach((sw) => {
  sw.addEventListener("click", () => {
    document.querySelectorAll("#pack-swatches .swatch").forEach((s) => s.classList.remove("active"));
    sw.classList.add("active");
    napkinMockup.style.background = sw.dataset.color;
  });
});

document.querySelectorAll("#print-swatches .swatch").forEach((sw) => {
  sw.addEventListener("click", () => {
    document.querySelectorAll("#print-swatches .swatch").forEach((s) => s.classList.remove("active"));
    sw.classList.add("active");
    napkinMockup.style.color = sw.dataset.color;
  });
});

document.getElementById("horeca-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const restName = document.getElementById("hc-name").value.trim();
  const slogan = document.getElementById("hc-slogan").value.trim();
  const qty = document.getElementById("hc-qty").value;
  const phone = document.getElementById("hc-phone").value.trim();
  const packColor = document.querySelector("#pack-swatches .swatch.active")?.title || "White";
  const printColor = document.querySelector("#print-swatches .swatch.active")?.title || "Navy";
  const logoFile = document.getElementById("hc-logo").files[0] || null;

  const msg = `🍽 <b>YANGI HORECA BRENDING ZAYAVKA</b>\n\n` +
    `🏨 Restoran/Kafe: <b>${restName}</b>\n` +
    `🔖 Qo'shimcha matn: ${slogan}\n` +
    `🎨 Qadoq / Bosma rangi: ${packColor} / ${printColor}\n` +
    `📦 Tiraj: <b>${qty}</b>\n` +
    `📞 Tel: ${phone}` +
    (logoFile ? `\n🖼 Logotip: ${logoFile.name}` : "");

  await sendToTelegram(msg, logoFile);
  e.target.reset();
  mockupLogo.classList.add("hidden");
  mockupLogo.removeAttribute("src");
  mockupName.textContent = "Restaurant Name";
  mockupSlogan.textContent = "";
});

// --- Dealer Connection Request ---
document.getElementById("dealer-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const biz = document.getElementById("dl-biz").value.trim();
  const type = document.getElementById("dl-type").value;
  const owner = document.getElementById("dl-owner").value.trim();
  const phone = document.getElementById("dl-phone").value.trim();
  const addr = document.getElementById("dl-addr").value.trim();

  const msg = `🤝 <b>YANGI DILLER ULANISH ARIZASI</b>\n\n` +
    `🏪 Obyekt: <b>${biz}</b> (${type})\n` +
    `👤 Mas'ul: ${owner}\n` +
    `📞 Tel: ${phone}\n` +
    `📍 Manzil: ${addr}\n` +
    `ℹ️ Diller borib ulab berishi va 1–2 oylik nazoratga qo'shishi kerak.`;

  await sendToTelegram(msg);
  e.target.reset();
  closeModal("dealer-modal");
});

// --- Init ---
applyLanguage(currentLang);
updatePartnerUI();
renderCart();
