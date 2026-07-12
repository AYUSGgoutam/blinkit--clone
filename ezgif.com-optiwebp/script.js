// ----------------------------------------------------
// BLINKIT CLONE JAVASCRIPT STATE & CONTROLLER
// ----------------------------------------------------

// 1. PRODUCT MOCK DATABASE WITH CUSTOM VECTOR DESIGN STRINGS
const PRODUCTS = [
  {
    id: 1,
    name: "Fresh Organic Bananas (Robusta)",
    category: "Fruits & Vegetables",
    weight: "1 kg (approx. 5-6 units)",
    price: 58,
    oldPrice: 75,
    deliveryTime: "8 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Banana bunch -->
      <path d="M25 65 C 22 55, 30 35, 60 25 C 70 20, 75 22, 75 25 C 70 35, 45 45, 32 65 Z" fill="#FFEB3B" stroke="#F57F17" stroke-width="1.5"/>
      <path d="M35 70 C 32 60, 40 40, 70 30 C 80 25, 85 27, 85 30 C 80 40, 55 50, 42 70 Z" fill="#FFE082" stroke="#F57F17" stroke-width="1.5"/>
      <path d="M25 65 L 35 70 L 30 75 Z" fill="#5D4037" />
      <path d="M75 25 L 85 30 M 80 27 L 78 22" stroke="#5D4037" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 35 C 55 38, 52 45, 45 42" stroke="#AFB42B" stroke-width="1" fill="none"/>
    </svg>`
  },
  {
    id: 2,
    name: "Hybrid Red Tomatoes",
    category: "Fruits & Vegetables",
    weight: "500 g",
    price: 34,
    oldPrice: 48,
    deliveryTime: "8 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Tomato -->
      <circle cx="50" cy="55" r="32" fill="#E53935" stroke="#B71C1C" stroke-width="1.5"/>
      <circle cx="48" cy="53" r="30" fill="#EF5350" />
      <!-- Shine -->
      <ellipse cx="38" cy="42" rx="6" ry="3" fill="#FFF" opacity="0.4" transform="rotate(-30 38 42)"/>
      <!-- Stem -->
      <path d="M50 23 L 50 15 M 50 23 L 42 20 M 50 23 L 58 20 M 50 23 L 46 28 M 50 23 L 54 28" stroke="#2E7D32" stroke-width="3" stroke-linecap="round"/>
      <circle cx="50" cy="23" r="4" fill="#2E7D32" />
    </svg>`
  },
  {
    id: 3,
    name: "Fresh Potato (Aloo)",
    category: "Fruits & Vegetables",
    weight: "1 kg",
    price: 42,
    oldPrice: 55,
    deliveryTime: "9 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Potato -->
      <path d="M25 50 C 25 35, 45 25, 70 30 C 85 35, 88 55, 75 70 C 60 85, 25 75, 25 50 Z" fill="#D7CCC8" stroke="#8D6E63" stroke-width="1.5"/>
      <!-- Spots -->
      <circle cx="40" cy="40" r="2" fill="#8D6E63"/>
      <circle cx="65" cy="45" r="1.5" fill="#8D6E63"/>
      <circle cx="45" cy="65" r="2" fill="#8D6E63"/>
      <circle cx="55" cy="55" r="2.5" fill="#8D6E63" opacity="0.5"/>
    </svg>`
  },
  {
    id: 4,
    name: "Amul Taaza Toned Fresh Milk",
    category: "Dairy, Bread & Eggs",
    weight: "500 ml",
    price: 28,
    oldPrice: 28,
    deliveryTime: "8 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Milk Carton/Packet -->
      <rect x="25" y="20" width="50" height="65" rx="4" fill="#E3F2FD" stroke="#1565C0" stroke-width="2"/>
      <path d="M25 45 L 75 45 L 75 55 L 25 65 Z" fill="#90CAF9" opacity="0.7"/>
      <!-- Brand Text Box -->
      <rect x="35" y="30" width="30" height="20" rx="2" fill="#1E88E5" />
      <text x="50" y="42" font-family="'Outfit', sans-serif" font-weight="800" font-size="8" fill="#FFF" text-anchor="middle">MILK</text>
      <!-- Cow spots -->
      <path d="M 30 75 Q 35 70 42 78 Q 38 82 30 75 Z" fill="#1565C0" opacity="0.3"/>
      <path d="M 65 72 Q 72 68 70 78 Q 62 80 65 72 Z" fill="#1565C0" opacity="0.3"/>
    </svg>`
  },
  {
    id: 5,
    name: "Britannia 100% Whole Wheat Bread",
    category: "Dairy, Bread & Eggs",
    weight: "400 g",
    price: 50,
    oldPrice: 55,
    deliveryTime: "8 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Bread pack -->
      <rect x="25" y="30" width="50" height="50" rx="8" fill="#FFA726" stroke="#E65100" stroke-width="2"/>
      <path d="M 25 38 L 75 38 M 25 72 L 75 72" stroke="#FB8C00" stroke-width="1.5" stroke-dasharray="3 3"/>
      <rect x="35" y="45" width="30" height="20" rx="3" fill="#FFF" stroke="#E65100" stroke-width="1" />
      <text x="50" y="58" font-family="'Outfit', sans-serif" font-weight="800" font-size="7" fill="#E65100" text-anchor="middle">BREAD</text>
      <!-- Twisted Tie -->
      <circle cx="50" cy="27" r="5" fill="#1E88E5"/>
      <path d="M 45 27 Q 50 20 55 27" fill="none" stroke="#1E88E5" stroke-width="2"/>
    </svg>`
  },
  {
    id: 6,
    name: "Amul Butter (Salted)",
    category: "Dairy, Bread & Eggs",
    weight: "100 g",
    price: 56,
    oldPrice: 58,
    deliveryTime: "10 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Butter box -->
      <rect x="20" y="30" width="60" height="40" rx="3" fill="#FFEB3B" stroke="#F57C00" stroke-width="2"/>
      <rect x="25" y="35" width="50" height="30" fill="#FFFDE7" />
      <text x="50" y="54" font-family="'Outfit', sans-serif" font-weight="800" font-size="10" fill="#E65100" text-anchor="middle">BUTTER</text>
      <path d="M20 30 L 40 18 L 80 18 L 80 30 Z" fill="#FFE082" stroke="#F57C00" stroke-width="1.5" opacity="0.8"/>
      <path d="M80 18 L 80 58 L 60 70 L 20 70" fill="none" stroke="#F57C00" stroke-width="1.5"/>
    </svg>`
  },
  {
    id: 7,
    name: "Lay's Classic Salted Chips",
    category: "Munchies & Chips",
    weight: "50 g",
    price: 20,
    oldPrice: 20,
    deliveryTime: "7 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Yellow Lays Pack -->
      <path d="M22 25 L 30 20 L 70 20 L 78 25 L 74 80 L 70 85 L 30 85 L 26 80 Z" fill="#FFD54F" stroke="#F57F17" stroke-width="2"/>
      <!-- Sun logo -->
      <circle cx="50" cy="50" r="14" fill="#FF6D00" />
      <circle cx="50" cy="50" r="10" fill="#FFD54F" />
      <!-- Red ribbon -->
      <path d="M 32 55 Q 50 48 68 55" stroke="#D50000" stroke-width="6" fill="none"/>
      <text x="50" y="54" font-family="'Outfit', sans-serif" font-weight="800" font-size="7" fill="#FFF" text-anchor="middle">Lay's</text>
    </svg>`
  },
  {
    id: 8,
    name: "Oreo Chocolate Sandwich Biscuits",
    category: "Munchies & Chips",
    weight: "120 g",
    price: 30,
    oldPrice: 35,
    deliveryTime: "8 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Biscuit Pack Blue -->
      <rect x="20" y="32" width="60" height="36" rx="6" fill="#1565C0" stroke="#0D47A1" stroke-width="2"/>
      <ellipse cx="40" cy="50" rx="14" ry="10" fill="#0D47A1" />
      <ellipse cx="60" cy="50" rx="14" ry="10" fill="#0D47A1" />
      <!-- Brand Text -->
      <text x="50" y="54" font-family="'Outfit', sans-serif" font-weight="800" font-size="9" fill="#FFF" text-anchor="middle" letter-spacing="1">OREO</text>
      <!-- Cookies floating -->
      <circle cx="75" cy="38" r="8" fill="#3E2723" />
      <circle cx="75" cy="38" r="6" fill="#FFF" />
      <circle cx="75" cy="38" r="5" fill="#3E2723" />
    </svg>`
  },
  {
    id: 9,
    name: "Coca Cola Zero Sugar Soda Can",
    category: "Cold Drinks & Juices",
    weight: "330 ml",
    price: 40,
    oldPrice: 45,
    deliveryTime: "7 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Soda Can -->
      <rect x="32" y="22" width="36" height="58" rx="5" fill="#212121" stroke="#000" stroke-width="2"/>
      <!-- Can Rim Top -->
      <ellipse cx="50" cy="22" rx="18" ry="4" fill="#B0BEC5" stroke="#37474F" stroke-width="1.5"/>
      <ellipse cx="50" cy="80" rx="18" ry="4" fill="#B0BEC5" stroke="#37474F" stroke-width="1.5"/>
      <!-- Red Stripe label -->
      <path d="M 32 45 Q 50 35 68 45 L 68 55 Q 50 45 32 55 Z" fill="#D50000" />
      <!-- Brand name text -->
      <text x="50" y="52" font-family="'Outfit', sans-serif" font-weight="800" font-size="7" fill="#FFF" text-anchor="middle" transform="rotate(-15 50 52)">Coke</text>
    </svg>`
  },
  {
    id: 10,
    name: "Real Fruit Power Mixed Fruit Juice",
    category: "Cold Drinks & Juices",
    weight: "1 L",
    price: 110,
    oldPrice: 130,
    deliveryTime: "10 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Carton Juice -->
      <rect x="30" y="18" width="40" height="68" rx="3" fill="#FFF9C4" stroke="#F57F17" stroke-width="2"/>
      <path d="M30 18 L 40 10 L 60 10 L 70 18 Z" fill="#FFE082" stroke="#F57F17" stroke-width="1.5"/>
      <!-- Spout -->
      <rect x="46" y="6" width="8" height="6" fill="#F57C00" rx="1"/>
      <!-- Fruits graphic -->
      <circle cx="50" cy="55" r="10" fill="#D50000"/>
      <circle cx="56" cy="50" r="9" fill="#FFC107"/>
      <ellipse cx="44" cy="58" rx="8" ry="6" fill="#4CAF50"/>
      <!-- Label -->
      <rect x="35" y="28" width="30" height="12" rx="2" fill="#E65100" />
      <text x="50" y="37" font-family="'Outfit', sans-serif" font-weight="700" font-size="7" fill="#FFF" text-anchor="middle">REAL</text>
    </svg>`
  },
  {
    id: 11,
    name: "Cadbury Dairy Milk Silk Chocolate",
    category: "Sweet Tooth & Bakery",
    weight: "60 g",
    price: 80,
    oldPrice: 85,
    deliveryTime: "8 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Chocolate pack purple -->
      <rect x="25" y="22" width="50" height="60" rx="6" fill="#4A148C" stroke="#311B92" stroke-width="2"/>
      <!-- Golden ribbon -->
      <path d="M 25 45 C 35 35, 65 55, 75 45 L 75 52 C 65 62, 35 42, 25 52 Z" fill="#FFD54F" />
      <!-- Brand Text -->
      <text x="50" y="38" font-family="'Outfit', sans-serif" font-weight="800" font-size="8" fill="#FFF" text-anchor="middle">Cadbury</text>
      <text x="50" y="60" font-family="'Outfit', sans-serif" font-weight="700" font-size="6" fill="#E040FB" text-anchor="middle">SILK</text>
    </svg>`
  },
  {
    id: 12,
    name: "Maggi 2-Minute Masala Noodles",
    category: "Instant Food & Noodles",
    weight: "70 g",
    price: 14,
    oldPrice: 14,
    deliveryTime: "8 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Yellow Maggi packet -->
      <rect x="20" y="24" width="60" height="52" rx="4" fill="#FFEB3B" stroke="#D50000" stroke-width="2.5"/>
      <!-- Red slash brand -->
      <path d="M 20 24 L 55 24 L 40 45 L 20 45 Z" fill="#D50000" />
      <text x="32" y="36" font-family="'Outfit', sans-serif" font-weight="800" font-size="8" fill="#FFEB3B" text-anchor="middle">Maggi</text>
      <!-- Bowl graphic -->
      <path d="M35 60 C 35 72, 65 72, 65 60 Z" fill="#FF8F00"/>
      <!-- Noodle wavy lines -->
      <path d="M38 58 Q 42 55 45 58 Q 48 61 51 58 Q 54 55 57 58 Q 60 61 62 58" stroke="#FFE082" stroke-width="2" fill="none"/>
    </svg>`
  },
  {
    id: 13,
    name: "Nescafe Classic Instant Coffee",
    category: "Tea, Coffee & Health Drinks",
    weight: "100 g Jar",
    price: 320,
    oldPrice: 350,
    deliveryTime: "9 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Coffee Jar -->
      <rect x="32" y="25" width="36" height="52" rx="6" fill="#8D6E63" stroke="#5D4037" stroke-width="2"/>
      <!-- Glass reflection -->
      <rect x="36" y="29" width="4" height="44" fill="#FFF" opacity="0.25"/>
      <!-- Cap -->
      <rect x="38" y="16" width="24" height="10" rx="2" fill="#D50000" stroke="#3e2723" stroke-width="1.5"/>
      <!-- Label -->
      <rect x="32" y="42" width="36" height="20" fill="#D50000"/>
      <text x="50" y="54" font-family="'Outfit', sans-serif" font-weight="800" font-size="7" fill="#FFF" text-anchor="middle">NESCAFE</text>
    </svg>`
  },
  {
    id: 14,
    name: "Pampers Fresh Clean Baby Wipes",
    category: "Baby Care",
    weight: "80 wipes",
    price: 180,
    oldPrice: 199,
    deliveryTime: "10 mins",
    svg: `<svg viewBox="0 0 100 100">
      <!-- Wipes package -->
      <rect x="20" y="30" width="60" height="40" rx="8" fill="#4DB6AC" stroke="#004D40" stroke-width="2"/>
      <!-- Plastic lid opening -->
      <rect x="38" y="42" width="24" height="16" rx="4" fill="#FFF" stroke="#004D40" stroke-width="1.5" />
      <circle cx="50" cy="50" r="3" fill="#4DB6AC"/>
      <!-- Brand Text -->
      <text x="50" y="38" font-family="'Outfit', sans-serif" font-weight="800" font-size="7" fill="#FFF" text-anchor="middle">Pampers</text>
    </svg>`
  }
];

// 2. STATE VARIABLE HOLDER
let state = {
  cart: {},               // productId -> quantity
  selectedCategory: "all",
  searchQuery: "",
  promoCode: "",
  discountRate: 0,       // percentage discount
  riderTip: 0,           // Tip in INR
  currentAddress: "Home - Sector 62, Noida, UP...",
  isLoggedIn: false,
  phoneNumber: "",
  activeSlide: 0
};

// 3. ON INIT LOAD
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProducts();
  renderSidebar();
  setupTypingPlaceholder();
  startPromoCarousel();
  
  // Check if saved state exists in localStorage (optional)
  loadStateFromStorage();
  updateCartUI();
});

// 4. STORAGE SYNCING
function saveStateToStorage() {
  localStorage.setItem("blinkit_cart", JSON.stringify(state.cart));
  localStorage.setItem("blinkit_address", state.currentAddress);
}

function loadStateFromStorage() {
  const savedCart = localStorage.getItem("blinkit_cart");
  const savedAddress = localStorage.getItem("blinkit_address");
  if (savedCart) {
    state.cart = JSON.parse(savedCart);
  }
  if (savedAddress) {
    state.currentAddress = savedAddress;
    document.getElementById("current-address").textContent = savedAddress;
  }
}

// 5. CAROUSEL BANNER CONTROLLER
function startPromoCarousel() {
  setInterval(() => {
    state.activeSlide = (state.activeSlide + 1) % 3;
    updateCarouselPosition();
  }, 5000);
}

function goToSlide(slideIndex) {
  state.activeSlide = slideIndex;
  updateCarouselPosition();
}

function updateCarouselPosition() {
  const track = document.getElementById("carousel-track");
  if (track) {
    track.style.transform = `translateX(-${state.activeSlide * 100}%)`;
  }
  // Update indicators
  const indicators = document.querySelectorAll(".carousel-indicators .indicator");
  indicators.forEach((indicator, idx) => {
    if (idx === state.activeSlide) {
      indicator.classList.add("active");
    } else {
      indicator.classList.remove("active");
    }
  });
}

// 6. CATEGORIES LIST GENERATION
function renderCategories() {
  const categories = ["Fruits & Vegetables", "Dairy, Bread & Eggs", "Cold Drinks & Juices", "Munchies & Chips", "Sweet Tooth & Bakery", "Instant Food & Noodles", "Tea, Coffee & Health Drinks", "Baby Care"];
  
  // SVGs for circular categories
  const categorySVGs = {
    "Fruits & Vegetables": `<svg viewBox="0 0 100 100"><circle cx="45" cy="55" r="22" fill="#E53935"/><circle cx="60" cy="50" r="20" fill="#FFCA28"/><path d="M45 33 Q 48 20 60 25 M 60 30 Q 55 22 68 28" stroke="#4CAF50" stroke-width="3" fill="none"/></svg>`,
    "Dairy, Bread & Eggs": `<svg viewBox="0 0 100 100"><rect x="25" y="25" width="30" height="50" rx="3" fill="#E3F2FD" stroke="#1E88E5" stroke-width="2"/><ellipse cx="68" cy="60" rx="12" ry="15" fill="#FFF" stroke="#FFA726" stroke-width="2"/><circle cx="68" cy="60" r="6" fill="#FFB300"/></svg>`,
    "Cold Drinks & Juices": `<svg viewBox="0 0 100 100"><rect x="38" y="20" width="24" height="60" rx="4" fill="#E53935"/><ellipse cx="50" cy="20" rx="12" ry="3" fill="#B0BEC5"/><path d="M 38 40 Q 50 35 62 40 L 62 50 Q 50 45 38 50 Z" fill="#FFF"/></svg>`,
    "Munchies & Chips": `<svg viewBox="0 0 100 100"><path d="M 25 30 L 75 20 L 65 80 L 35 80 Z" fill="#FFB300" stroke="#FF6F00" stroke-width="2"/><circle cx="45" cy="50" r="6" fill="#D50000"/><text x="45" y="52" font-size="5" fill="#FFF" font-weight="900">POP</text></svg>`,
    "Sweet Tooth & Bakery": `<svg viewBox="0 0 100 100"><rect x="30" y="30" width="40" height="40" rx="5" fill="#7B1FA2"/><path d="M35 50 Q 50 40 65 50" stroke="#FFD54F" stroke-width="4" fill="none"/></svg>`,
    "Instant Food & Noodles": `<svg viewBox="0 0 100 100"><path d="M 20 40 C 20 70, 80 70, 80 40 Z" fill="#FF8F00"/><path d="M 28 36 Q 34 32 40 36 Q 46 40 52 36 Q 58 32 64 36" stroke="#FFD54F" stroke-width="3" fill="none"/></svg>`,
    "Tea, Coffee & Health Drinks": `<svg viewBox="0 0 100 100"><rect x="30" y="35" width="40" height="45" rx="5" fill="#8D6E63"/><ellipse cx="50" cy="35" rx="20" ry="5" fill="#D50000"/><path d="M 70 45 C 80 45, 80 60, 70 60" stroke="#8D6E63" stroke-width="4" fill="none"/></svg>`,
    "Baby Care": `<svg viewBox="0 0 100 100"><rect x="25" y="30" width="50" height="45" rx="5" fill="#4DB6AC"/><circle cx="50" cy="52" r="10" fill="#FFF"/></svg>`
  };

  const container = document.getElementById("categories-container");
  if (!container) return;

  container.innerHTML = categories.map(cat => `
    <div class="category-item" onclick="filterByCategory('${cat}')">
      <div class="category-icon-wrapper">
        ${categorySVGs[cat] || ""}
      </div>
      <span class="category-name">${cat}</span>
    </div>
  `).join("");
}

// 7. PRODUCT RENDERING & CARD GENERATION
function renderProducts() {
  const container = document.getElementById("products-grid");
  if (!container) return;

  // Filter products by selected category and search input
  let filtered = PRODUCTS.filter(p => {
    const matchesCategory = state.selectedCategory === "all" || p.category === state.selectedCategory;
    const matchesSearch = state.searchQuery === "" || p.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || p.category.toLowerCase().includes(state.searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const feedback = document.getElementById("search-feedback");
  if (filtered.length === 0) {
    feedback.style.display = "block";
    document.getElementById("search-query-text").textContent = state.searchQuery;
    container.innerHTML = "";
    return;
  } else {
    feedback.style.display = "none";
  }

  container.innerHTML = filtered.map(p => {
    const qty = state.cart[p.id] || 0;
    
    let btnHTML = "";
    if (qty > 0) {
      btnHTML = `
        <div class="add-btn-active">
          <button onclick="decrementCartItem(${p.id})">-</button>
          <span>${qty}</span>
          <button onclick="incrementCartItem(${p.id})">+</button>
        </div>
      `;
    } else {
      btnHTML = `
        <button class="add-btn-inactive" onclick="addToCart(${p.id})">ADD</button>
      `;
    }

    return `
      <div class="product-card" data-id="${p.id}">
        <div class="time-badge">
          ⚡ <span>${p.deliveryTime}</span>
        </div>
        <div class="product-image-container">
          ${p.svg}
        </div>
        <div class="product-title" title="${p.name}">${p.name}</div>
        <div class="product-weight">${p.weight}</div>
        <div class="product-footer">
          <div class="price-box">
            <span class="current-price">₹${p.price}</span>
            ${p.oldPrice > p.price ? `<span class="old-price">₹${p.oldPrice}</span>` : ""}
          </div>
          <div class="add-btn-wrapper" id="btn-wrapper-${p.id}">
            ${btnHTML}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// 8. SIDEBAR CATEGORIES LIST (DESKTOP)
function renderSidebar() {
  const categories = ["Fruits & Vegetables", "Dairy, Bread & Eggs", "Cold Drinks & Juices", "Munchies & Chips", "Sweet Tooth & Bakery", "Instant Food & Noodles", "Tea, Coffee & Health Drinks", "Baby Care"];
  const listContainer = document.getElementById("sidebar-list-container");
  if (!listContainer) return;

  listContainer.innerHTML = `
    <li class="sidebar-list-item ${state.selectedCategory === 'all' ? 'active' : ''}" onclick="filterByCategory('all')">
      <span>All Categories</span>
      <span class="item-count-tag">${PRODUCTS.length}</span>
    </li>
  ` + categories.map(cat => {
    const count = PRODUCTS.filter(p => p.category === cat).length;
    return `
      <li class="sidebar-list-item ${state.selectedCategory === cat ? 'active' : ''}" onclick="filterByCategory('${cat}')">
        <span>${cat}</span>
        <span class="item-count-tag">${count}</span>
      </li>
    `;
  }).join("");
}

// Chips above results
function updateCategoryChips() {
  const categories = ["Fruits & Vegetables", "Dairy, Bread & Eggs", "Cold Drinks & Juices", "Munchies & Chips", "Sweet Tooth & Bakery", "Instant Food & Noodles", "Tea, Coffee & Health Drinks", "Baby Care"];
  const chipsWrapper = document.getElementById("dynamic-category-chips");
  if (!chipsWrapper) return;

  chipsWrapper.innerHTML = categories.map(cat => `
    <button class="filter-chip ${state.selectedCategory === cat ? 'active' : ''}" onclick="filterByCategory('${cat}')">${cat}</button>
  `).join("");

  // Update All items chip
  const allChip = document.getElementById("filter-all");
  if (allChip) {
    if (state.selectedCategory === "all") {
      allChip.classList.add("active");
    } else {
      allChip.classList.remove("active");
    }
  }
}

// 9. CATEGORY NAVIGATION
function filterByCategory(category) {
  state.selectedCategory = category;
  
  // Set heading
  const heading = document.getElementById("products-heading");
  if (heading) {
    heading.textContent = category === "all" ? "Trending Items" : category;
  }

  // Smooth scroll to products section
  const section = document.querySelector(".products-section");
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  renderProducts();
  renderSidebar();
  updateCategoryChips();
}

function resetFilters() {
  state.selectedCategory = "all";
  state.searchQuery = "";
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = "";
  const clearBtn = document.getElementById("clear-search");
  if (clearBtn) clearBtn.style.display = "none";
  
  renderProducts();
  renderSidebar();
  updateCategoryChips();
}

// 10. TYPING ANIMATED SEARCH PLACEHOLDER
function setupTypingPlaceholder() {
  const searchInput = document.getElementById("search-input");
  if (!searchInput) return;

  const placeholders = [
    'Search "milk"',
    'Search "fresh bananas"',
    'Search "chips"',
    'Search "coca cola"',
    'Search "maggi"',
    'Search "butter"',
    'Search "tomatoes"'
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let currentPlaceholder = "";

  function type() {
    const fullPhrase = placeholders[phraseIdx];

    if (isDeleting) {
      currentPlaceholder = fullPhrase.substring(0, charIdx - 1);
      charIdx--;
    } else {
      currentPlaceholder = fullPhrase.substring(0, charIdx + 1);
      charIdx++;
    }

    searchInput.setAttribute("placeholder", currentPlaceholder);

    let typingSpeed = 100;
    if (isDeleting) typingSpeed = 50;

    if (!isDeleting && charIdx === fullPhrase.length) {
      // Pause at full phrase
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % placeholders.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

// 11. SEARCH OPERATION
function handleSearch(event) {
  const val = event.target.value;
  state.searchQuery = val;
  
  const clearBtn = document.getElementById("clear-search");
  if (clearBtn) {
    clearBtn.style.display = val.length > 0 ? "flex" : "none";
  }

  renderProducts();
}

function clearSearch() {
  state.searchQuery = "";
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.value = "";
  const clearBtn = document.getElementById("clear-search");
  if (clearBtn) clearBtn.style.display = "none";
  renderProducts();
}

// 12. CART DRAWER ANIMATIONS
function toggleCartDrawer(open) {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");
  
  if (open) {
    drawer.classList.add("open");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent scrolling main page
  } else {
    drawer.classList.remove("open");
    overlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

// 13. ADD TO CART OPERATIONS
function addToCart(productId) {
  state.cart[productId] = 1;
  saveStateToStorage();
  updateCartUI();
  renderProducts(); // Refresh list to show counter
}

function incrementCartItem(productId) {
  state.cart[productId] = (state.cart[productId] || 0) + 1;
  saveStateToStorage();
  updateCartUI();
  renderProducts();
}

function decrementCartItem(productId) {
  if (state.cart[productId] > 1) {
    state.cart[productId]--;
  } else {
    delete state.cart[productId];
  }
  saveStateToStorage();
  updateCartUI();
  renderProducts();
}

// 14. SELECT RIDER TIP
function selectTip(amount) {
  if (state.riderTip === amount) {
    state.riderTip = 0; // Toggle off if clicked again
  } else {
    state.riderTip = amount;
  }
  updateCartUI();
}

// 15. APPLY COUPON CODES
function applyPromoCode() {
  const input = document.getElementById("promo-input");
  const feedback = document.getElementById("promo-feedback");
  if (!input || !feedback) return;

  const code = input.value.trim().toUpperCase();

  if (code === "BLINKIT20") {
    state.promoCode = "BLINKIT20";
    state.discountRate = 0.20; // 20% off
    feedback.textContent = "Coupon BLINKIT20 applied! 20% discount on cart items.";
    feedback.className = "promo-feedback success";
  } else if (code === "BLINKIT10") {
    state.promoCode = "BLINKIT10";
    state.discountRate = 0.10; // 10% off
    feedback.textContent = "Coupon BLINKIT10 applied! 10% discount on cart items.";
    feedback.className = "promo-feedback success";
  } else {
    feedback.textContent = "Invalid coupon code. Try 'BLINKIT20' or 'BLINKIT10'.";
    feedback.className = "promo-feedback error";
    state.promoCode = "";
    state.discountRate = 0;
  }
  updateCartUI();
}

// 16. CALCULATE TOTALS AND REDRAW CART DRAWER
function updateCartUI() {
  const emptyState = document.getElementById("empty-cart-state");
  const filledState = document.getElementById("filled-cart-state");
  const drawerFooter = document.getElementById("cart-drawer-footer");
  const itemsList = document.getElementById("cart-items-list");
  
  const productIdsInCart = Object.keys(state.cart);
  const totalItemCount = productIdsInCart.reduce((sum, id) => sum + state.cart[id], 0);

  // Update Navbar Cart CTA badge and text
  const badge = document.getElementById("cart-badge-qty");
  const ctaLabel = document.getElementById("cart-btn-label");
  const ctaButton = document.getElementById("cart-cta");

  if (totalItemCount > 0) {
    badge.textContent = totalItemCount;
    badge.style.display = "flex";
    
    // Calculate total price of item values
    let cartItemTotal = 0;
    productIdsInCart.forEach(id => {
      const p = PRODUCTS.find(prod => prod.id === parseInt(id));
      if (p) {
        cartItemTotal += (p.price * state.cart[id]);
      }
    });

    ctaLabel.textContent = `₹${cartItemTotal}`;
    ctaButton.style.backgroundColor = "#0C831F";
    ctaButton.style.color = "#FFF";
  } else {
    badge.style.display = "none";
    ctaLabel.textContent = "My Cart";
    ctaButton.style.backgroundColor = "";
    ctaButton.style.color = "";
  }

  // Draw header quantities in drawer
  document.getElementById("cart-items-qty-header").textContent = `(${totalItemCount} items)`;

  if (totalItemCount === 0) {
    emptyState.style.display = "flex";
    filledState.style.display = "none";
    drawerFooter.style.display = "none";
    return;
  }

  emptyState.style.display = "none";
  filledState.style.display = "block";
  drawerFooter.style.display = "block";

  // Render items in list
  itemsList.innerHTML = productIdsInCart.map(id => {
    const p = PRODUCTS.find(prod => prod.id === parseInt(id));
    if (!p) return "";
    const qty = state.cart[id];
    
    return `
      <div class="cart-item-row">
        <div style="width: 40px; height: 40px; background-color: var(--bg-gray); border-radius: 4px; display: flex; align-items: center; justify-content: center; margin-right: 12px; flex-shrink:0;">
          <div style="width: 32px; height:32px;">${p.svg}</div>
        </div>
        <div class="cart-item-info">
          <span class="cart-item-name">${p.name}</span>
          <span class="cart-item-weight">${p.weight}</span>
          <span class="cart-item-price">₹${p.price}</span>
        </div>
        <!-- Increment controllers -->
        <div class="add-btn-wrapper">
          <div class="add-btn-active">
            <button onclick="decrementCartItem(${p.id})">-</button>
            <span>${qty}</span>
            <button onclick="incrementCartItem(${p.id})">+</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Calculations
  let subtotal = 0;
  productIdsInCart.forEach(id => {
    const p = PRODUCTS.find(prod => prod.id === parseInt(id));
    if (p) {
      subtotal += (p.price * state.cart[id]);
    }
  });

  // Delivery partner fee
  let deliveryFee = 15;
  if (subtotal >= 99) {
    deliveryFee = 0; // Free above ₹99
  }

  // Handling charge
  let handlingCharge = 2;

  // Coupon discount
  let discount = Math.round(subtotal * state.discountRate);
  // Cap coupon discount at ₹100
  if (discount > 100) discount = 100;

  // Bill Rows Sync
  document.getElementById("bill-item-total").textContent = `₹${subtotal}`;
  document.getElementById("bill-delivery-charge").textContent = deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`;
  
  if (deliveryFee === 0) {
    document.getElementById("bill-delivery-charge").classList.add("discount-text");
  } else {
    document.getElementById("bill-delivery-charge").classList.remove("discount-text");
  }

  const discountRow = document.getElementById("bill-discount-row");
  if (discount > 0) {
    discountRow.style.display = "flex";
    document.getElementById("bill-discount-amount").textContent = `-₹${discount}`;
  } else {
    discountRow.style.display = "none";
  }

  // Tips Row Sync
  const tipRow = document.getElementById("bill-tip-row");
  if (state.riderTip > 0) {
    tipRow.style.display = "flex";
    document.getElementById("bill-tip-amount").textContent = `₹${state.riderTip}`;
  } else {
    tipRow.style.display = "none";
  }

  // Select appropriate active tip chip
  const tipChips = document.querySelectorAll(".tip-options .tip-chip");
  tipChips.forEach(chip => {
    const val = parseInt(chip.textContent.replace("₹", ""));
    if (val === state.riderTip) {
      chip.classList.add("selected");
    } else {
      chip.classList.remove("selected");
    }
  });

  // Grand Total calculation
  let grandTotal = subtotal + deliveryFee + handlingCharge + state.riderTip - discount;
  if (grandTotal < 0) grandTotal = 0;

  document.getElementById("bill-grand-total").textContent = `₹${grandTotal}`;
  document.getElementById("footer-total-price").textContent = `₹${grandTotal}`;
}

// 17. LOGIN CONTROLLERS
function openLoginModal() {
  toggleModal("login-modal-overlay", true);
}

function handleSimulatedLogin() {
  const phoneInput = document.getElementById("login-phone");
  if (!phoneInput) return;

  const phone = phoneInput.value.trim();
  if (phone.length !== 10 || isNaN(phone)) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  state.isLoggedIn = true;
  state.phoneNumber = phone;

  // Update Login Button to profile logout button
  const loginBtn = document.querySelector(".login-btn");
  if (loginBtn) {
    loginBtn.textContent = `Logout (${phone.substring(0, 3)}...)`;
    loginBtn.onclick = handleLogout;
  }

  toggleModal("login-modal-overlay", false);
  alert("Logged in successfully! 🚀 Welcome to Blinkit Clone.");
}

function handleLogout() {
  state.isLoggedIn = false;
  state.phoneNumber = "";

  const loginBtn = document.querySelector(".login-btn");
  if (loginBtn) {
    loginBtn.textContent = "Login";
    loginBtn.onclick = openLoginModal;
  }

  alert("Logged out successfully.");
}

// 18. LOCATION SELECTION MODALS
function openLocationModal() {
  toggleModal("location-modal-overlay", true);
}

function selectAddress(addressText) {
  state.currentAddress = addressText;
  document.getElementById("current-address").textContent = addressText;
  saveStateToStorage();
  
  // Highlight active
  const items = document.querySelectorAll(".address-option-item");
  items.forEach(item => {
    const title = item.querySelector("strong").textContent;
    if (addressText.startsWith(title)) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  toggleModal("location-modal-overlay", false);
}

function saveCustomAddress() {
  const input = document.getElementById("custom-address-field");
  if (!input) return;

  const address = input.value.trim();
  if (address.length < 5) {
    alert("Please enter a realistic delivery address.");
    return;
  }

  selectAddress("Custom - " + address);
}

// Helper modal toggle
function toggleModal(modalId, open) {
  const overlay = document.getElementById(modalId);
  if (!overlay) return;

  if (open) {
    overlay.classList.add("active");
  } else {
    overlay.classList.remove("active");
  }
}

// 19. CHECKOUT SIMULATED LIVE TRACKING FLOW
let trackingInterval = null;
let countdownInterval = null;

function proceedToCheckout() {
  // If user is not logged in, prompt them to login first
  if (!state.isLoggedIn) {
    toggleCartDrawer(false);
    openLoginModal();
    return;
  }

  // Get total
  const footerPrice = document.getElementById("footer-total-price").textContent;
  document.getElementById("processing-amount").textContent = footerPrice;

  // Open Checkout Status Overlay
  const overlay = document.getElementById("checkout-overlay");
  overlay.classList.add("active");

  // Show Payment phase, hide others
  document.getElementById("phase-payment").style.display = "flex";
  document.getElementById("phase-tracking").style.display = "none";
  document.getElementById("phase-success").style.display = "none";

  // Close cart drawer
  toggleCartDrawer(false);

  // Phase 1: Simulate Payment Processing for 2 seconds
  setTimeout(() => {
    startOrderTrackingPhase();
  }, 2200);
}

function startOrderTrackingPhase() {
  document.getElementById("phase-payment").style.display = "none";
  document.getElementById("phase-tracking").style.display = "block";

  // Pick a rider name dynamically
  const riders = ["Amit Kumar", "Ramesh Verma", "Deepak Singh", "Sanjay Yadav", "Rahul Sharma"];
  const selectedRider = riders[Math.floor(Math.random() * riders.length)];
  document.getElementById("rider-name").textContent = selectedRider;

  // Reset steps
  const steps = ["step-placed", "step-packing", "step-dispatched", "step-arrived"];
  steps.forEach((step, idx) => {
    const el = document.getElementById(step);
    if (idx === 0) {
      el.className = "step-item active";
      el.querySelector(".step-bullet").textContent = "✓";
    } else {
      el.className = "step-item";
      el.querySelector(".step-bullet").textContent = idx + 1;
    }
  });

  document.getElementById("status-packing").textContent = "Waiting...";
  document.getElementById("status-dispatched").textContent = "Rider will pick up soon";
  document.getElementById("status-arrived").textContent = "Delivering in 10 mins";

  // Reset tracking rider position on the map path
  const riderMarker = document.getElementById("map-rider");
  riderMarker.setAttribute("transform", "translate(50, 250)");

  // Start 10-Minute Countdown Clock Simulation (speeds up to complete in 20 seconds for demonstration!)
  let totalSeconds = 600; // 10 minutes
  const timerLabel = document.getElementById("tracking-timer");
  timerLabel.textContent = "10:00";
  timerLabel.style.color = "var(--accent-color)";

  countdownInterval = setInterval(() => {
    totalSeconds -= 30; // Speed up countdown (dec by 30s every half-second)
    if (totalSeconds < 0) totalSeconds = 0;

    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    timerLabel.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    if (totalSeconds <= 0) {
      clearInterval(countdownInterval);
    }
  }, 500);

  // Map route segment path details: M 50 250 L 50 150 L 250 150 L 250 50 L 350 50
  // Coordinates mapping path lengths:
  // 0% -> (50, 250)
  // 20% -> (50, 150)
  // 60% -> (250, 150)
  // 80% -> (250, 50)
  // 100% -> (350, 50)
  
  let progressPercent = 0;
  const feedContent = document.getElementById("ticker-feed-content");
  
  feedContent.textContent = "Payment approved! Store partner has received your order.";

  trackingInterval = setInterval(() => {
    progressPercent += 2.5; // Complete in 40 steps (20 seconds)

    if (progressPercent > 100) progressPercent = 100;

    // 1. Move rider along SVG coordinates path
    let rx = 50;
    let ry = 250;

    if (progressPercent <= 20) {
      // Segment 1: M 50 250 L 50 150
      const ratio = progressPercent / 20;
      rx = 50;
      ry = 250 - (ratio * 100);
    } else if (progressPercent <= 60) {
      // Segment 2: L 50 150 L 250 150
      const ratio = (progressPercent - 20) / 40;
      rx = 50 + (ratio * 200);
      ry = 150;
    } else if (progressPercent <= 80) {
      // Segment 3: L 250 150 L 250 50
      const ratio = (progressPercent - 60) / 20;
      rx = 250;
      ry = 150 - (ratio * 100);
    } else {
      // Segment 4: L 250 50 L 350 50
      const ratio = (progressPercent - 80) / 20;
      rx = 250 + (ratio * 100);
      ry = 50;
    }

    riderMarker.setAttribute("transform", `translate(${rx}, ${ry})`);

    // 2. Synchronize Status steps lighting up
    if (progressPercent >= 15 && progressPercent < 45) {
      // Packing status active
      document.getElementById("step-placed").className = "step-item completed";
      document.getElementById("step-packing").className = "step-item active";
      document.getElementById("status-packing").textContent = "Packing is in progress...";
      feedContent.textContent = `${selectedRider} is verifying the quality of your fresh items at the store.`;
    } 
    else if (progressPercent >= 45 && progressPercent < 85) {
      // Dispatched status active
      document.getElementById("step-packing").className = "step-item completed";
      document.getElementById("step-dispatched").className = "step-item active";
      document.getElementById("status-packing").textContent = "Packed and Sealed! (2 mins ago)";
      document.getElementById("status-dispatched").textContent = "Out for delivery! Rider heading to location";
      feedContent.textContent = `Rider ${selectedRider} picked up your bag and is speeding towards Sector 62!`;
    }
    else if (progressPercent >= 85 && progressPercent < 100) {
      // Arrived doorstep active
      document.getElementById("step-dispatched").className = "step-item completed";
      document.getElementById("step-arrived").className = "step-item active";
      document.getElementById("status-dispatched").textContent = "Completed";
      document.getElementById("status-arrived").textContent = "Rider arrived at your building entrance";
      timerLabel.style.color = "#E53935"; // Alert color
      feedContent.textContent = `${selectedRider} has arrived! Please collect your items at the door.`;
    }
    else if (progressPercent === 100) {
      // Completed successfully
      clearInterval(trackingInterval);
      clearInterval(countdownInterval);
      setTimeout(() => {
        showSuccessCompletedScreen(selectedRider);
      }, 1000);
    }

  }, 500); // 500ms intervals
}

function cancelOrderSim() {
  if (confirm("Are you sure you want to cancel? Simulated packing has started!")) {
    clearInterval(trackingInterval);
    clearInterval(countdownInterval);
    document.getElementById("checkout-overlay").classList.remove("active");
    alert("Order cancelled successfully. No charges were made.");
  }
}

// 20. ORDER SUCCESS PAGE & CONFETTI ANIMATION
function showSuccessCompletedScreen(riderName) {
  document.getElementById("phase-tracking").style.display = "none";
  document.getElementById("phase-success").style.display = "flex";
  document.getElementById("success-rider-name").textContent = riderName;

  // Set paid total
  const footerPrice = document.getElementById("footer-total-price").textContent;
  document.getElementById("success-paid-total").textContent = footerPrice;

  // Display summary of delivered items
  const successItemsList = document.getElementById("success-items-list");
  if (successItemsList) {
    const productIdsInCart = Object.keys(state.cart);
    successItemsList.innerHTML = productIdsInCart.map(id => {
      const p = PRODUCTS.find(prod => prod.id === parseInt(id));
      if (!p) return "";
      return `
        <li>
          <span>${p.name} x ${state.cart[id]}</span>
          <span>₹${p.price * state.cart[id]}</span>
        </li>
      `;
    }).join("");
  }

  // Fire confetti
  createConfettiAnimation();
}

function createConfettiAnimation() {
  const container = document.getElementById("confetti-container");
  if (!container) return;

  container.innerHTML = "";
  const colors = ["#ffc107", "#4caf50", "#2196f3", "#e91e63", "#ff5722", "#9c27b0"];

  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "confetti-particle";
    
    // Random position and delay
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 2}s`;
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Random sizes
    const size = Math.random() * 6 + 6;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Append
    container.appendChild(particle);
  }
}

function finishCheckoutProcess() {
  // Empty state cart
  state.cart = {};
  state.promoCode = "";
  state.discountRate = 0;
  state.riderTip = 0;
  
  saveStateToStorage();
  updateCartUI();
  renderProducts();

  // Hide Checkout Modal overlay
  document.getElementById("checkout-overlay").classList.remove("active");
  
  // Return to homepage view
  window.scrollTo({ top: 0, behavior: "smooth" });
}
