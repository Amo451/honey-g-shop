// ===== HONEY G HOME — APP JS =====

// ===================== STATE =====================
const ADMIN_PASS = "honeygadmin"; // ← Change this to something secure!
let products = [];
let cart = [];
let selectedSizes = {};
let editingId = null;
let activeFilter = "all";

// ===================== INIT =====================
document.addEventListener("DOMContentLoaded", () => {
  loadProducts();
  renderShop();
  renderAdminList();
  setupFilters();
  setupHamburger();
});

// ===================== PRODUCTS (localStorage) =====================
function loadProducts() {
  const saved = localStorage.getItem("honeygProducts");
  if (saved) {
    products = JSON.parse(saved);
  } else {
    products = DEFAULT_PRODUCTS.map(p => ({ ...p }));
    saveProducts();
  }
}

function saveProducts() {
  localStorage.setItem("honeygProducts", JSON.stringify(products));
}

// ===================== SHOP RENDER =====================
function renderShop() {
  const grid = document.getElementById("productGrid");
  const filtered = activeFilter === "all"
    ? products
    : products.filter(p => p.category === activeFilter);

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:40px;">No products in this category yet.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(p => renderProductCard(p)).join("");
}

function renderProductCard(p) {
  const catLabel = { pillows: "Pillows", towels: "Towels", covers: "Covers & Mats", baskets: "Storage" };
  const featuresHTML = (p.features || []).slice(0, 3).map(f =>
    `<li>${f}</li>`
  ).join("");
  const sizesHTML = (p.sizes || []).map(s =>
    `<span class="size-chip">${s}</span>`
  ).join("");
  const outOfStock = !p.inStock;

  return `
    <div class="product-card" onclick="openModal('${p.id}')">
      <div class="product-img-wrap">
        <img src="${p.img || 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=400&q=70'}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=400&q=70'"/>
        <span class="product-cat-tag">${catLabel[p.category] || p.category}</span>
        ${outOfStock ? '<div class="out-of-stock-overlay">Out of Stock</div>' : ''}
      </div>
      <div class="product-body">
        <h3 class="product-name">${p.name}</h3>
        <ul class="product-features">${featuresHTML}</ul>
        ${p.sizes?.length ? `<div class="product-sizes">${sizesHTML}</div>` : ''}
        <div class="product-footer">
          <div class="product-price">
            <span class="price-main">KSh ${p.price.toLocaleString()}</span>
            ${p.wholesale ? `<span class="price-wholesale">Dozen: KSh ${p.wholesale.toLocaleString()}</span>` : ''}
          </div>
          <button class="add-to-cart-btn" onclick="event.stopPropagation(); quickAddToCart('${p.id}')" ${outOfStock ? 'disabled' : ''}>
            ${outOfStock ? 'Out of Stock' : '+ Add'}
          </button>
        </div>
      </div>
    </div>
  `;
}

// ===================== FILTERS =====================
function setupFilters() {
  document.getElementById("filterTabs").addEventListener("click", e => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.cat;
    renderShop();
  });
}

// ===================== PRODUCT MODAL =====================
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const catLabel = { pillows: "Pillows", towels: "Towels", covers: "Covers & Mats", baskets: "Storage" };

  selectedSizes[id] = p.sizes?.[0] || "";

  const sizeBtns = (p.sizes || []).map((s, i) =>
    `<button class="modal-size-btn ${i === 0 ? 'selected' : ''}" onclick="selectSize('${id}', '${s}', this)">${s}</button>`
  ).join("");

  const featuresHTML = (p.features || []).map(f => `<li>${f}</li>`).join("");

  document.getElementById("modalBody").innerHTML = `
    <img src="${p.img || 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=600&q=80'}" alt="${p.name}" class="modal-img" onerror="this.src='https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=600&q=80'"/>
    <div class="modal-info">
      <span class="eyebrow">${catLabel[p.category] || p.category}</span>
      <h2>${p.name}</h2>
      <ul>${featuresHTML}</ul>
      ${p.sizes?.length > 0 ? `
        <p class="modal-sizes-label">Available Sizes</p>
        <div class="modal-sizes">${sizeBtns}</div>
      ` : ''}
      <p class="modal-price">KSh ${p.price.toLocaleString()} <small style="font-size:0.7em;font-weight:400;color:var(--text-muted);">per piece</small></p>
      ${p.wholesale ? `<p class="modal-wholesale">📦 Wholesale (dozen): KSh ${p.wholesale.toLocaleString()}</p>` : ''}
      ${p.inStock
        ? `<button class="btn-primary full" onclick="addToCart('${id}')">Add to Cart 🛒</button>`
        : `<button class="btn-primary full" disabled style="opacity:0.5;cursor:not-allowed;">Out of Stock</button>`
      }
    </div>
  `;

  document.getElementById("modalOverlay").classList.remove("hidden");
  document.getElementById("productModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function selectSize(productId, size, btn) {
  selectedSizes[productId] = size;
  btn.closest(".modal-sizes").querySelectorAll(".modal-size-btn").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.add("hidden");
  document.getElementById("productModal").classList.add("hidden");
  document.body.style.overflow = "";
}

// ===================== CART =====================
function quickAddToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p || !p.inStock) return;
  const size = p.sizes?.[0] || "";
  addItemToCart(p, size);
  showCartNotification(p.name);
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p || !p.inStock) return;
  const size = selectedSizes[id] || p.sizes?.[0] || "";
  addItemToCart(p, size);
  closeModal();
  openCart();
}

function addItemToCart(p, size) {
  const key = `${p.id}_${size}`;
  const existing = cart.find(c => c.key === key);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ key, id: p.id, name: p.name, img: p.img, price: p.price, size, qty: 1 });
  }
  renderCart();
}

function removeFromCart(key) {
  cart = cart.filter(c => c.key !== key);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById("cartCount").textContent = count;

  const items = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");

  if (cart.length === 0) {
    items.innerHTML = `<p class="cart-empty">Your cart is empty. Start shopping above!</p>`;
    footer.classList.add("hidden");
    return;
  }

  footer.classList.remove("hidden");
  items.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.img}" alt="${c.name}" onerror="this.src='https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=120&q=70'"/>
      <div class="cart-item-info">
        <strong>${c.name}</strong>
        <span>${c.size ? c.size + ' · ' : ''}Qty: ${c.qty}</span>
      </div>
      <span class="cart-item-price">KSh ${(c.price * c.qty).toLocaleString()}</span>
      <button class="cart-item-remove" onclick="removeFromCart('${c.key}')">✕</button>
    </div>
  `).join("");

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  document.getElementById("cartTotal").textContent = total.toLocaleString();
}

function openCart() {
  document.getElementById("cartOverlay").classList.remove("hidden");
  document.getElementById("cartDrawer").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartOverlay").classList.add("hidden");
  document.getElementById("cartDrawer").classList.add("hidden");
  document.body.style.overflow = "";
}

document.getElementById("cartBtn").addEventListener("click", openCart);

function showCartNotification(name) {
  const note = document.createElement("div");
  note.style.cssText = `position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--charcoal);color:#fff;padding:12px 24px;border-radius:50px;font-size:0.88rem;font-weight:600;z-index:1000;box-shadow:0 8px 24px rgba(0,0,0,0.2);transition:opacity 0.3s;`;
  note.textContent = `✓ ${name} added to cart`;
  document.body.appendChild(note);
  setTimeout(() => { note.style.opacity = "0"; setTimeout(() => note.remove(), 300); }, 2000);
}

// ===================== CHECKOUT =====================
function checkout() {
  if (cart.length === 0) return;
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const summary = cart.map(c => `${c.name} (${c.size || 'Standard'}) × ${c.qty} = KSh ${(c.price * c.qty).toLocaleString()}`).join("\n");

  document.getElementById("checkoutSummary").innerHTML = `
    <pre style="white-space:pre-wrap;font-family:inherit;font-size:0.85rem;">${summary}</pre>
    <div style="margin-top:12px;font-weight:700;font-size:1rem;">Total: KSh ${total.toLocaleString()}</div>
  `;

  closeCart();
  document.getElementById("checkoutModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  document.getElementById("checkoutModal").classList.add("hidden");
  document.body.style.overflow = "";
}

function getOrderDetails() {
  const name = document.getElementById("buyerName").value.trim();
  const phone = document.getElementById("buyerPhone").value.trim();
  const location = document.getElementById("buyerLocation").value.trim();
  if (!name || !phone || !location) {
    alert("Please fill in your name, phone number and delivery location.");
    return null;
  }
  return { name, phone, location, total: cart.reduce((s, c) => s + c.price * c.qty, 0) };
}

// ===================== M-PESA INTEGRATION =====================
// To activate: integrate with your backend or a service like IntaSend, Safaricom Daraja API, or Pesaflow
function payWithMpesa() {
  const order = getOrderDetails();
  if (!order) return;

  // ─── REPLACE THIS SECTION WITH YOUR M-PESA DARAJA STK PUSH ───
  // Example: call your backend /api/mpesa-stk-push with phone + amount
  // fetch('/api/mpesa-stk-push', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ phone: order.phone, amount: order.total })
  // })

  // Placeholder confirmation:
  alert(`📱 M-Pesa STK Push\n\nKSh ${order.total.toLocaleString()} will be sent to ${order.phone}.\n\nPlease check your phone and enter your M-Pesa PIN to complete payment.\n\n⚠️ Developer note: Connect this to Safaricom Daraja API or IntaSend for live payments.`);
  closeCheckout();
  cart = [];
  renderCart();
}

// ===================== PAYSTACK INTEGRATION =====================
// To activate: add <script src="https://js.paystack.co/v1/inline.js"></script> in <head>
// then replace your Paystack public key below
function payWithPaystack() {
  const order = getOrderDetails();
  if (!order) return;

  const PAYSTACK_PUBLIC_KEY = "pk_test_YOUR_PAYSTACK_PUBLIC_KEY_HERE"; // ← Replace with your key

  // Check if Paystack is loaded
  if (typeof PaystackPop === "undefined") {
    alert(`💳 Paystack Card Payment\n\nTo enable live card payments:\n1. Sign up at paystack.com\n2. Add your public key to app.js\n3. Add the Paystack script tag to index.html\n\nYour total: KSh ${order.total.toLocaleString()}`);
    return;
  }

  const handler = PaystackPop.setup({
    key: PAYSTACK_PUBLIC_KEY,
    email: `${order.phone}@honeygcustomer.co.ke`,
    amount: order.total * 100, // Paystack uses kobo/cents
    currency: "KES",
    ref: `HONEYG-${Date.now()}`,
    metadata: {
      custom_fields: [
        { display_name: "Customer Name", variable_name: "name", value: order.name },
        { display_name: "Delivery Location", variable_name: "location", value: order.location }
      ]
    },
    callback: function(response) {
      alert(`✅ Payment successful!\nReference: ${response.reference}\n\nThank you, ${order.name}! We'll process your order shortly.`);
      closeCheckout();
      cart = [];
      renderCart();
    },
    onClose: function() {
      // User closed payment popup
    }
  });
  handler.openIframe();
}

// ===================== ADMIN =====================
function adminLogin() {
  const input = document.getElementById("adminPassword").value;
  if (input === ADMIN_PASS) {
    document.getElementById("admin-gate").classList.add("hidden");
    document.getElementById("adminDashboard").classList.remove("hidden");
    renderAdminList();
    document.getElementById("adminDashboard").scrollIntoView({ behavior: "smooth" });
  } else {
    alert("Incorrect password. Please try again.");
  }
}

document.getElementById("adminPassword").addEventListener("keydown", e => {
  if (e.key === "Enter") adminLogin();
});

function adminLogout() {
  document.getElementById("admin-gate").classList.remove("hidden");
  document.getElementById("adminDashboard").classList.add("hidden");
  document.getElementById("adminPassword").value = "";
  clearForm();
}

function renderAdminList() {
  const list = document.getElementById("adminProductList");
  document.getElementById("prodCount").textContent = products.length;

  if (products.length === 0) {
    list.innerHTML = `<p style="color:var(--text-muted);">No products yet. Add your first product above!</p>`;
    return;
  }

  list.innerHTML = products.map(p => `
    <div class="admin-product-row">
      <img src="${p.img || 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=120&q=60'}" alt="${p.name}" onerror="this.src='https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=120&q=60'"/>
      <div class="admin-row-info">
        <strong>${p.name}</strong>
        <span>KSh ${p.price.toLocaleString()} · ${p.inStock ? '✅ In Stock' : '❌ Out of Stock'}</span>
      </div>
      <div class="admin-row-actions">
        <button class="btn-edit" onclick="editProduct('${p.id}')">Edit</button>
        <button class="btn-delete" onclick="deleteProduct('${p.id}')">Delete</button>
      </div>
    </div>
  `).join("");
}

function saveProduct() {
  const name = document.getElementById("prodName").value.trim();
  const category = document.getElementById("prodCat").value;
  const img = document.getElementById("prodImg").value.trim();
  const featuresRaw = document.getElementById("prodFeatures").value.trim();
  const sizesRaw = document.getElementById("prodSizes").value.trim();
  const price = parseFloat(document.getElementById("prodPrice").value);
  const wholesale = parseFloat(document.getElementById("prodWholesale").value) || null;
  const inStock = document.getElementById("prodStock").value === "true";

  if (!name || isNaN(price)) {
    alert("Please fill in at least the product name and price.");
    return;
  }

  const features = featuresRaw ? featuresRaw.split("\n").map(s => s.trim()).filter(Boolean) : [];
  const sizes = sizesRaw ? sizesRaw.split("\n").map(s => s.trim()).filter(Boolean) : [];

  if (editingId) {
    const idx = products.findIndex(p => p.id === editingId);
    if (idx !== -1) {
      products[idx] = { ...products[idx], name, category, img, features, sizes, price, wholesale, inStock };
    }
    editingId = null;
    document.getElementById("formTitle").textContent = "Add New Product";
    document.getElementById("saveBtn").textContent = "Add Product";
  } else {
    const newProduct = {
      id: `p${Date.now()}`,
      name, category, img, features, sizes, price, wholesale, inStock
    };
    products.push(newProduct);
  }

  saveProducts();
  renderAdminList();
  renderShop();
  clearForm();
}

function editProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  editingId = id;

  document.getElementById("prodName").value = p.name;
  document.getElementById("prodCat").value = p.category;
  document.getElementById("prodImg").value = p.img || "";
  document.getElementById("prodFeatures").value = (p.features || []).join("\n");
  document.getElementById("prodSizes").value = (p.sizes || []).join("\n");
  document.getElementById("prodPrice").value = p.price;
  document.getElementById("prodWholesale").value = p.wholesale || "";
  document.getElementById("prodStock").value = p.inStock ? "true" : "false";

  document.getElementById("formTitle").textContent = "Edit Product";
  document.getElementById("saveBtn").textContent = "Save Changes";
  document.querySelector(".admin-form-card").scrollIntoView({ behavior: "smooth" });
}

function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) return;
  products = products.filter(p => p.id !== id);
  saveProducts();
  renderAdminList();
  renderShop();
}

function clearForm() {
  editingId = null;
  ["prodName", "prodImg", "prodFeatures", "prodSizes", "prodPrice", "prodWholesale"].forEach(id => {
    document.getElementById(id).value = "";
  });
  document.getElementById("prodCat").value = "pillows";
  document.getElementById("prodStock").value = "true";
  document.getElementById("formTitle").textContent = "Add New Product";
  document.getElementById("saveBtn").textContent = "Add Product";
}

// ===================== HAMBURGER MENU =====================
function setupHamburger() {
  document.getElementById("hamburger").addEventListener("click", () => {
    document.getElementById("mobileMenu").classList.toggle("open");
  });
}
