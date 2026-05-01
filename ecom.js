// Clear any old broken cart data on first load (run once)
let cart = [];
try {
    const saved = localStorage.getItem("cart");
    if (saved) cart = JSON.parse(saved);
    if (!Array.isArray(cart)) cart = [];
} catch (e) {
    cart = [];
}

/* PAGE NAVIGATION */
function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    const target = document.getElementById(id);
    if (target) target.classList.add("active");
    if (id === "products") renderProducts();
    if (id === "cart") renderCart();
    if (id === "checkout") renderCheckout();
    window.scrollTo(0, 0);
}

/* RENDER PRODUCTS */
let activeCategory = "all";

function renderProducts() {
    // Render category pills
    const filterBar = document.getElementById("category-filter");
    filterBar.innerHTML = categories.map(c => `
  <button class="cat-pill ${activeCategory === c.id ? 'active' : ''}"
          onclick="filterCategory('${c.id}')">
    <i class="${c.icon}"></i> ${c.name}
  </button>
`).join("");

    // Filter products
    const filtered = activeCategory === "all"
        ? products
        : products.filter(p => p.category === activeCategory);

    // Result count
    document.getElementById("result-count").textContent =
        `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;

    // Render product cards
    const grid = document.getElementById("product-grid");
    if (filtered.length === 0) {
        grid.innerHTML = `<p style="text-align:center;grid-column:1/-1;padding:40px;color:#888">No products in this category yet.</p>`;
        return;
    }
    grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}" data-view="${p.id}"/>
      <div class="info">
        <h3 data-view="${p.id}">${p.name}</h3>
        <div class="price">$${p.price}</div>
        <button data-add="${p.id}"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
      </div>
    </div>
  `).join("");
}

function filterCategory(id) {
    activeCategory = id;
    renderProducts();
}

/* PRODUCT PREVIEW */
function viewProduct(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    document.getElementById("preview-content").innerHTML = `
    <div class="preview-wrap">
      <img src="${p.img}"/>
      <div class="preview-info">
        <h2>${p.name}</h2>
        <div class="price">$${p.price}</div>
        <p>${p.desc}</p>
        <p><i class="fa-solid fa-circle-check" style="color:#4caf50"></i> Dermatologist Tested</p>
        <p><i class="fa-solid fa-circle-check" style="color:#4caf50"></i> Cruelty Free</p>
        <button class="btn-primary" data-add-go="${p.id}"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
        <button class="btn-secondary" data-back="1"><i class="fa-solid fa-arrow-left"></i> Back</button>
      </div>
    </div>`;
    showPage("preview");
}

/* CART OPS */
function addToCart(id) {
    id = Number(id);
    const existing = cart.find(x => x.id === id);
    if (existing) {
        existing.qty++;
    } else {
        const p = products.find(x => x.id === id);
        if (!p) return;
        cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 });
    }
    saveCart();
    alert("Added to cart!");
}

function removeFromCart(id) {
    id = Number(id);
    cart = cart.filter(x => x.id !== id);
    saveCart();
    renderCart();
}

function changeQty(id, delta) {
    id = Number(id);
    const item = cart.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(x => x.id !== id);
    }
    saveCart();
    renderCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    const countEl = document.getElementById("cart-count");
    if (!countEl) return;

    const total = cart.reduce((s, x) => s + x.qty, 0);
    countEl.textContent = total;

    // Toggle empty state
    countEl.classList.toggle("empty", total === 0);

    // Trigger bump animation
    countEl.classList.remove("bump");
    void countEl.offsetWidth; // force reflow so animation re-triggers
    countEl.classList.add("bump");
}

function renderCart() {
    const wrap = document.getElementById("cart-items");
    const summary = document.getElementById("cart-summary");
    if (!cart.length) {
        wrap.innerHTML = "<p style='text-align:center;padding:30px'>Your cart is empty.</p>";
        summary.innerHTML = "";
        return;
    }
    wrap.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.img}" alt="${c.name}"/>
      <div class="details">
        <h4>${c.name}</h4>
        <p>$${c.price} × ${c.qty} = <b>$${c.price * c.qty}</b></p>
        <div class="qty-controls">
         <button class="qty-btn" data-dec="${c.id}"><i class="fa-solid fa-minus"></i></button>
        <span class="qty-num">${c.qty}</span>
        <button class="qty-btn" data-inc="${c.id}"><i class="fa-solid fa-plus"></i></button>
        <button class="remove-btn" data-remove="${c.id}"><i class="fa-solid fa-trash"></i> Remove</button>
      </div>
      </div>
    </div>`).join("");

    const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
    summary.innerHTML = `
    <h3>Total: $${total}</h3>
    <button class="btn-primary" data-checkout="1">Proceed to Checkout</button>`;
}

/* CHECKOUT */
function renderCheckout() {
    if (!cart.length) {
        alert("Cart is empty!");
        showPage("products");
        return;
    }
    const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
    document.getElementById("checkout-total").textContent = total;
}

/* GEOLOCATION */
function detectLocation() {
    const status = document.getElementById("location-status");
    status.textContent = "Detecting...";
    if (!navigator.geolocation) {
        status.textContent = "Not supported";
        return;
    }
    navigator.geolocation.getCurrentPosition(
        pos => {
            status.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> Located: ${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)}`;
            status.style.color = "green";
        },
        () => {
            status.innerHTML = `<i class="fa-solid fa-exclamation-triangle"></i> Permission denied`;
            status.style.color = "red";
        }
    );
}

/* PAYMENT */
function processPayment(e) {
    e.preventDefault();
    setTimeout(() => {
        cart = [];
        saveCart();
        showPage("success");
    }, 800);
}

/* GLOBAL EVENT DELEGATION — handles all clicks reliably */
document.addEventListener("click", function (e) {
  // Walk up to the nearest element with a data attribute (handles clicks on <i> icons inside buttons)
  const t = e.target.closest("[data-view],[data-add],[data-add-go],[data-back],[data-inc],[data-dec],[data-remove],[data-checkout]");
  if (!t) return;

  if (t.dataset.view)      viewProduct(Number(t.dataset.view));
  if (t.dataset.add)       addToCart(Number(t.dataset.add));
  if (t.dataset.addGo)   { addToCart(Number(t.dataset.addGo)); showPage("cart"); }
  if (t.dataset.back)       showPage("products");
  if (t.dataset.inc)        changeQty(Number(t.dataset.inc), 1);
  if (t.dataset.dec)        changeQty(Number(t.dataset.dec), -1);
  if (t.dataset.remove)     removeFromCart(Number(t.dataset.remove));
  if (t.dataset.checkout)   showPage("checkout");
});

/* ===== HAMBURGER MENU ===== */
function toggleMenu() {
    document.getElementById("nav-menu").classList.toggle("active");
    document.getElementById("hamburger").classList.toggle("active");
}

function navClick(page) {
    showPage(page);
    // Auto-close mobile menu after click
    document.getElementById("nav-menu").classList.remove("active");
    document.getElementById("hamburger").classList.remove("active");
}

/* ===== SEARCH ===== */
function handleSearch(e) {
    const query = document.getElementById("search-input").value.trim().toLowerCase();
    const results = document.getElementById("search-results");

    if (!query) {
        results.classList.remove("active");
        results.innerHTML = "";
        return;
    }

    const matches = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
        results.innerHTML = `<div class="no-results">No products found for "${query}"</div>`;
    } else {
        results.innerHTML = matches.map(p => `
      <div class="search-result-item" onclick="selectSearchResult(${p.id})">
        <img src="${p.img}" alt="${p.name}"/>
        <div class="sr-info">
          <h4>${p.name}</h4>
          <p>$${p.price}</p>
        </div>
      </div>
    `).join("");
    }
    results.classList.add("active");
}

function selectSearchResult(id) {
    document.getElementById("search-input").value = "";
    document.getElementById("search-results").classList.remove("active");
    viewProduct(id);
}

// Close search dropdown when clicking outside
document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-box")) {
        const results = document.getElementById("search-results");
        if (results) results.classList.remove("active");
    }
});

/* INIT */
saveCart();
renderProducts();