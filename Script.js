// --- Data Produk (Link Gambar Knit Polo Sudah Diperbaiki) ---
const products = [
  { id: 1, name: "Oversized Heavyweight Hoodie", price: 120, rating: 4.9, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80", category: "Hoodies" },
  { id: 2, name: "Tactical Cargo Pants", price: 95, rating: 4.8, img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80", category: "Pants & Jeans" },
  { id: 3, name: "Essential Boxy T-Shirt", price: 45, rating: 4.7, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80", category: "T-Shirts" },
  { id: 4, name: "Minimalist Bomber Jacket", price: 150, rating: 4.9, img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80", category: "Jackets" },
  { id: 5, name: "Streetwear Washed Jeans", price: 85, rating: 4.6, img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80", category: "Pants & Jeans" },
  { id: 6, name: "Futuristic Windbreaker", price: 110, rating: 4.8, img: "https://images.unsplash.com/photo-1509539662397-116cb90542f1?auto=format&fit=crop&w=500&q=80", category: "Jackets" },
  { id: 7, name: "Premium Knit Polo", price: 65, rating: 4.5, img: "https://images.unsplash.com/photo-1596755094514-f87e32f8522b?auto=format&fit=crop&w=500&q=80", category: "T-Shirts" } /* Link gambar diperbaiki */,
  { id: 8, name: "Reflective Jogger Pants", price: 75, rating: 4.7, img: "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=500&q=80", category: "Pants & Jeans" },
  { id: 9, name: "Graphic Tech Hoodie", price: 130, rating: 4.9, img: "https://images.unsplash.com/photo-1572495641004-28421ae52e52?auto=format&fit=crop&w=500&q=80", category: "Hoodies" },
  { id: 10, name: "Classic Denim Jacket", price: 140, rating: 4.8, img: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=500&q=80", category: "Jackets" },
  { id: 11, name: "Acid Wash Tee", price: 50, rating: 4.6, img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80", category: "T-Shirts" },
  { id: 12, name: "Utility Vest", price: 80, rating: 4.7, img: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=500&q=80", category: "Accessories" },
];

const categories = [
  { name: "Hoodies", link: "hoodies.html", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80" },
  { name: "T-Shirts", link: "t-shirts.html", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80" },
  { name: "Pants & Jeans", link: "pants.html", img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80" },
  { name: "Jackets", link: "jackets.html", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80" },
];

const reviews = [
  { name: "Alex R.", text: "The quality of the oversized hoodie is insane. Definitely wear beyond ordinary.", img: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Sarah K.", text: "Best streetwear brand I've found. The materials are premium and fits perfectly.", img: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Jordan M.", text: "Windbreaker jacket looks futuristic and elegant. Shipping was also fast.", img: "https://randomuser.me/api/portraits/men/85.jpg" },
  { name: "Emily W.", text: "I love the minimalist aesthetic. Cargo pants are very comfortable and stylish.", img: "https://randomuser.me/api/portraits/women/68.jpg" },
];

// --- State Management ---
let cart = JSON.parse(localStorage.getItem("nes_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("nes_wishlist")) || [];

function updateCounts() {
  const cartEl = document.getElementById("cartCount");
  const wishEl = document.getElementById("wishlistCount");
  if (cartEl) cartEl.textContent = cart.length;
  if (wishEl) wishEl.textContent = wishlist.length;
}

const toast = document.createElement("div");
toast.className = "toast";
toast.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> <span id="toastMsg">Item added to cart!</span>`;
document.body.appendChild(toast);

function showToast(message) {
  document.getElementById("toastMsg").textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function addToCart(id) {
  cart.push(id);
  localStorage.setItem("nes_cart", JSON.stringify(cart));
  updateCounts();
  showToast("Successfully added to your cart.");
}

function toggleWishlist(id) {
  const index = wishlist.indexOf(id);
  if (index > -1) wishlist.splice(index, 1);
  else wishlist.push(id);

  localStorage.setItem("nes_wishlist", JSON.stringify(wishlist));
  updateCounts();

  // Refresh grid jika ada
  if (document.getElementById("productGrid")) renderProducts();
  const catGrid = document.getElementById("categoryProductGrid");
  if (catGrid) renderCategoryPage(catGrid.getAttribute("data-category"));
}

// --- Dynamic Rendering ---
function renderStars(rating) {
  return "★".repeat(Math.floor(rating)) + (rating % 1 !== 0 ? "½" : "");
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  if (!grid) return;
  grid.innerHTML = categories
    .map(
      (cat) => `
        <a href="${cat.link}" class="cat-card animate-on-scroll">
            <img src="${cat.img}" alt="${cat.name}">
            <div class="cat-overlay"><h3>${cat.name}</h3></div>
        </a>
    `,
    )
    .join("");
}

function createProductCard(product) {
  return `
        <div class="product-card animate-on-scroll">
            <div class="product-img">
                <img src="${product.img}" alt="${product.name}">
                <div class="product-actions">
                    <button onclick="addToCart(${product.id})" title="Add to Cart">
                        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                    </button>
                    <button onclick="toggleWishlist(${product.id})" title="Wishlist">
                        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="${wishlist.includes(product.id) ? "currentColor" : "none"}"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                    <button onclick="openModal(${product.id})" title="Quick View">
                        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><circle cx="12" cy="12" r="3"></circle><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path></svg>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="rating">${renderStars(product.rating)} (${product.rating})</div>
                <div class="product-price">$${product.price}</div>
            </div>
        </div>
    `;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const track = document.getElementById("trendingTrack");
  if (grid) grid.innerHTML = products.map((p) => createProductCard(p)).join("");
  if (track)
    track.innerHTML = products
      .slice(0, 6)
      .map((p) => createProductCard(p))
      .join("");
}

function renderReviews() {
  const grid = document.getElementById("reviewGrid");
  if (grid)
    grid.innerHTML = reviews
      .map(
        (rev) => `
        <div class="review-card animate-on-scroll">
            <p class="review-text">"${rev.text}"</p>
            <div class="reviewer"><img src="${rev.img}" alt="${rev.name}"><h4>${rev.name}</h4></div>
        </div>
    `,
      )
      .join("");
}

// FUNGSI BARU UNTUK HALAMAN KATEGORI
function renderCategoryPage(categoryName) {
  const grid = document.getElementById("categoryProductGrid");
  if (!grid) return;

  const filteredProducts = products.filter((p) => p.category === categoryName);

  if (filteredProducts.length === 0) {
    grid.innerHTML = '<div style="text-align: center; grid-column: 1 / -1; padding: 50px; color: var(--text-light);"><p>New drop coming soon. Stay tuned!</p></div>';
    return;
  }
  grid.innerHTML = filteredProducts.map((p) => createProductCard(p)).join("");
}

// --- Dark Mode Logic ---
const darkModeBtn = document.getElementById("darkModeBtn");
let isDark = localStorage.getItem("nes_theme") === "dark";

function applyTheme() {
  if (isDark) {
    document.body.classList.add("dark-mode");
    if (document.getElementById("themeIcon"))
      document.getElementById("themeIcon").innerHTML =
        '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
  } else {
    document.body.classList.remove("dark-mode");
    if (document.getElementById("themeIcon")) document.getElementById("themeIcon").innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
  }
}

if (darkModeBtn) {
  darkModeBtn.addEventListener("click", () => {
    isDark = !isDark;
    localStorage.setItem("nes_theme", isDark ? "dark" : "light");
    applyTheme();
  });
}

// --- UI Interactions ---
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  if (window.scrollY > 50) {
    if (navbar) navbar.classList.add("scrolled");
  } else {
    if (navbar) navbar.classList.remove("scrolled");
  }
  if (window.scrollY > 500) {
    if (backToTop) backToTop.classList.add("show");
  } else {
    if (backToTop) backToTop.classList.remove("show");
  }
});

const backTopBtn = document.getElementById("backToTop");
if (backTopBtn) backTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const hamburger = document.getElementById("hamburger");
if (hamburger) hamburger.addEventListener("click", () => document.querySelector(".nav-links").classList.toggle("active"));

// Modal
const modal = document.getElementById("productModal");
const closeModalBtn = document.querySelector(".close-modal");

function openModal(id) {
  const product = products.find((p) => p.id === id);
  if (!modal) return;
  document.getElementById("modalBody").innerHTML = `
        <div style="display:flex; gap:30px; flex-wrap:wrap;">
            <img src="${product.img}" style="width:100%; max-width:400px; border-radius:8px; object-fit:cover;">
            <div>
                <h2 style="margin-bottom:15px; font-size:2rem;">${product.name}</h2>
                <p style="color:var(--primary-color); font-size:1.5rem; font-weight:bold; margin-bottom:20px;">$${product.price}</p>
                <p style="margin-bottom:30px; color:var(--text-light); line-height:1.6;">Premium quality material. Modern streetwear design meant for confidence and durability. Wear Beyond Ordinary.</p>
                <button class="btn btn-primary" onclick="addToCart(${product.id}); document.getElementById('productModal').classList.remove('active');">Add to Cart</button>
            </div>
        </div>
    `;
  modal.classList.add("active");
}

if (closeModalBtn) closeModalBtn.addEventListener("click", () => modal.classList.remove("active"));
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("active");
});

function startCountdown() {
  let time = 3 * 24 * 60 * 60;
  setInterval(() => {
    const d = Math.floor(time / (24 * 3600));
    const h = Math.floor((time % (24 * 3600)) / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = Math.floor(time % 60);

    const dEl = document.getElementById("days");
    if (dEl) {
      dEl.innerText = d.toString().padStart(2, "0");
      document.getElementById("hours").innerText = h.toString().padStart(2, "0");
      document.getElementById("minutes").innerText = m.toString().padStart(2, "0");
      document.getElementById("seconds").innerText = s.toString().padStart(2, "0");
    }
    if (time > 0) time--;
  }, 1000);
}

const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("scrolled-in");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

function initScrollAnimations() {
  document.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));
}

const newsForm = document.getElementById("newsletterForm");
if (newsForm) {
  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for subscribing to NesAvenue!");
    e.target.reset();
  });
}

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  updateCounts();
  renderCategories();
  renderProducts();
  renderReviews();
  if (document.getElementById("countdown")) startCountdown();

  // Deteksi halaman kategori dan render produk sesuai kategori
  const catGrid = document.getElementById("categoryProductGrid");
  if (catGrid) {
    const category = catGrid.getAttribute("data-category");
    renderCategoryPage(category);
  }

  setTimeout(initScrollAnimations, 100);
});
