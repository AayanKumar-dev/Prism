const products = [
  { id: 1, name: "MacBook Pro 16", category: "laptop", price: 2499, image: "images/macbook.jpeg", description: "Powerful workstation.", link: "https://www.apple.com/in/macbook-pro/" },
  { id: 2, name: "Dell XPS 13", category: "laptop", price: 1399, image: "images/dellxps13.jpg", description: "Sleek and portable.", link:"https://www.dell.com/en-in/shop/laptop-notebook-computers/xps-13-laptop/spd/xps-13-9350-intel-laptop" },
  { id: 3, name: "iPhone 14", category: "phone", price: 999, image: "images/iphone14.jpg", description: "Latest smartphone.", link:"https://www.apple.com/in/iphone/" },
  { id: 4, name: "Samsung Galaxy S22", category: "phone", price: 899, image: "images/galaxys22.jpg", description: "Android flagship.", link:"https://www.samsung.com/sg/business/smartphones/galaxy-s/galaxy-s22-for-business-sm-s901-sm-s901ezwdxsp/" },
  { id: 5, name: "iPad Air", category: "tablet", price: 599, image: "images/ipadair.jpeg", description: "Versatile tablet.", link:"https://www.apple.com/in/ipad-air/" },
  { id: 6, name: "Apple Watch Series 7", category: "wearable", price: 399, image: "images/applewatch.jpeg", description: "Health and fitness tracker.", link:"https://support.apple.com/en-by/watch" },
  { id: 7, name: "Bluetooth Headphones", category: "accessory", price: 199, image: "images/noisecancellingheadphones.jpg", description: "Noise-canceling headphones.", link:"https://www.boat-lifestyle.com/collections/bluetooth-wireless-headphones" },
  { id: 8, name: "Kindle Paperwhite", category: "tablet", price: 129, image: "images/kindlepaperwhite.jpeg", description: "E-reader for books.", link:"https://www.amazon.in/All-new-Amazon-Kindle-Paperwhite/dp/B0DKTZ6592" },
  { id: 9, name: "Fitbit Charge 5", category: "wearable", price: 149, image: "images/fitbitcharge5.jpg", description: "Fitness band.", link:"https://www.amazon.in/Fitbit-Advanced-Management-Graphite-Included/dp/B09CSX5G3V "}
];

const productResults = document.querySelector(".product-results");
const categoryItems = document.querySelectorAll("#sidebar ul li");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const darkModeToggle = document.getElementById("darkModeToggle");
const refreshButton = document.getElementById("refreshButton");

const DARK_MODE_KEY = "prism_dark_mode";
function applyDarkMode(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  darkModeToggle?.setAttribute("aria-pressed", isDark);
  darkModeToggle.innerHTML = isDark
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';
}
function loadDarkMode() {
  const saved = localStorage.getItem(DARK_MODE_KEY);
  applyDarkMode(saved === "true");
}
function toggleDarkMode() {
  const isDark = !document.body.classList.contains("dark-mode");
  applyDarkMode(isDark);
  localStorage.setItem(DARK_MODE_KEY, String(isDark));
}

function getWishlist() {
  try { return JSON.parse(localStorage.getItem("wishlist")) || []; }
  catch { return []; }
}
function setWishlist(list) {
  localStorage.setItem("wishlist", JSON.stringify(list));
}
function updateWishlistCount() {
  const countEl = document.getElementById("wishlist-count");
  if (countEl) countEl.textContent = getWishlist().length;
}
function addToWishlist(item) {
  const list = getWishlist();
  if (!list.some(i => String(i.id) === String(item.id))) {
    list.push(item);
    setWishlist(list);
    updateWishlistCount();
  } else {
    alert(`${item.name} is already in your wishlist!`);
  }
}

function getCart() {
  try { return JSON.parse(localStorage.getItem("cart")) || []; }
  catch { return []; }
}
function setCart(list) {
  localStorage.setItem("cart", JSON.stringify(list));
}
function updateCartCount() {
  let cartEl = document.getElementById("cart-count");
  if (!cartEl) return;
  cartEl.textContent = getCart().length;
}
function addToCart(item) {
  const list = getCart();
  if (!list.some(i => String(i.id) === String(item.id))) {
    list.push(item);
    setCart(list);
    updateCartCount();
    alert(`${item.name} added to cart!`);
  } else {
    alert(`${item.name} is already in your cart!`);
  }
}

function cardHTML(product) {
  return `
    <div class="card h-100 shadow-sm border-0">
      <a href="${product.link}" target="_blank">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
      </a>
      <div class="card-body d-flex flex-column">
        <h5 class="card-title fw-bold">
          <a href="${product.link}" target="_blank" style="text-decoration:none; color:inherit;">${product.name}</a>
        </h5>
        <p class="card-text">${product.description}</p>
        <div class="d-flex justify-content-between align-items-center mt-auto">
          <p class="fw-bold mb-0">$${Number(product.price).toFixed(2)}</p>
          <div class="btn-group">
            <button
              class="btn btn-outline-danger btn-sm add-to-wishlist-btn"
              data-id="${product.id}"
              data-name="${product.name}"
              data-price="${product.price}"
              data-image="${product.image}"
              data-description="${product.description}">
              <i class="fa fa-heart"></i>
            </button>
            <button
              class="btn btn-primary btn-sm add-to-cart-btn"
              data-id="${product.id}"
              data-name="${product.name}"
              data-price="${product.price}"
              data-image="${product.image}"
              data-description="${product.description}">
              <i class="fas fa-cart-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}


function renderProducts(filterCategory = "all", searchTerm = "") {
  if (!productResults) return;
  const term = (searchTerm || "").toLowerCase();
  const filtered = products.filter(p =>
    (filterCategory === "all" || p.category === filterCategory) &&
    p.name.toLowerCase().includes(term)
  );
  productResults.innerHTML = filtered.length
    ? filtered.map(cardHTML).map(html => `<div class="col-md-4 mb-4">${html}</div>`).join("")
    : `<div class="col-12 text-center my-5"><h4>No products found.</h4></div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  loadDarkMode();
  renderProducts();
  updateWishlistCount();
  updateCartCount();
});

searchForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const activeCategory =
    document.querySelector("#sidebar ul li.active")?.getAttribute("data-category") || "all";
  renderProducts(activeCategory, searchInput?.value || "");
});
searchInput?.addEventListener("input", () => {
  const activeCategory =
    document.querySelector("#sidebar ul li.active")?.getAttribute("data-category") || "all";
  renderProducts(activeCategory, searchInput?.value || "");
});

categoryItems.forEach(item => {
  item.addEventListener("click", () => {
    categoryItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    const cat = item.getAttribute("data-category") || "all";
    renderProducts(cat, searchInput?.value || "");
  });
});

darkModeToggle?.addEventListener("click", toggleDarkMode);

refreshButton?.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  categoryItems.forEach(i => i.classList.remove("active"));
  if (categoryItems.length) categoryItems[0].classList.add("active");
  renderProducts();
});

document.addEventListener("click", (e) => {
  const wishlistBtn = e.target.closest(".add-to-wishlist-btn");
  const cartBtn = e.target.closest(".add-to-cart-btn");
  if (wishlistBtn) {
    const item = { ...wishlistBtn.dataset };
    addToWishlist(item);
  }
  if (cartBtn) {
    const item = { ...cartBtn.dataset };
    addToCart(item);
  }
});
