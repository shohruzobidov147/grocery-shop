const products = [
  { id: 1, name: "Apples", category: "Fruits", price: 1.99, image: "https://images.unsplash.com/photo-1560434356-bd49314084b9?w=400&h=300&fit=crop&auto=format" },
  { id: 2, name: "Bananas", category: "Fruits", price: 0.79, sale: true, image: "https://images.unsplash.com/photo-1593280443077-ae46e0100ad1?w=400&h=300&fit=crop&auto=format" },
  { id: 3, name: "Oranges", category: "Fruits", price: 2.49, sale: true, image: "images/orange.jpg" },
  { id: 4, name: "Strawberries", category: "Fruits", price: 3.99, image: "https://images.unsplash.com/photo-1690578223262-00dd40bff984?w=400&h=300&fit=crop&auto=format" },
  { id: 5, name: "Grapes", category: "Fruits", price: 2.99, image: "https://images.unsplash.com/photo-1416432969026-7e41a751ee1e?w=400&h=300&fit=crop&auto=format" },
  { id: 6, name: "Broccoli", category: "Vegetables", price: 1.49, sale: true, image: "https://images.unsplash.com/photo-1770351927282-41f6c54f1ac6?w=400&h=300&fit=crop&auto=format" },
  { id: 7, name: "Carrots", category: "Vegetables", price: 1.29, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=300&fit=crop&auto=format" },
  { id: 8, name: "Tomatoes", category: "Vegetables", price: 2.19, image: "https://images.unsplash.com/photo-1779466992566-33adcf0ed351?w=400&h=300&fit=crop&auto=format" },
  { id: 9, name: "Corn", category: "Vegetables", price: 1.79, image: "https://images.unsplash.com/photo-1719229200950-4033763edf3d?w=400&h=300&fit=crop&auto=format" },
  { id: 10, name: "Lettuce", category: "Vegetables", price: 1.59, image: "https://images.unsplash.com/photo-1739633833966-bcdb08751925?w=400&h=300&fit=crop&auto=format" },
  { id: 11, name: "Milk", category: "Dairy", price: 3.49, image: "https://images.unsplash.com/photo-1576186726188-c9d70843790f?w=400&h=300&fit=crop&auto=format" },
  { id: 12, name: "Cheese", category: "Dairy", price: 4.99, image: "https://images.unsplash.com/photo-1655662844300-e59c3d2e7587?w=400&h=300&fit=crop&auto=format" },
  { id: 13, name: "Butter", category: "Dairy", price: 3.29, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=300&fit=crop&auto=format" },
  { id: 14, name: "Eggs", category: "Dairy", price: 2.99, image: "https://images.unsplash.com/photo-1639194335563-d56b83f0060c?w=400&h=300&fit=crop&auto=format" },
  { id: 15, name: "Yogurt", category: "Dairy", price: 1.49, image: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=300&fit=crop&auto=format" },
  { id: 16, name: "Bread", category: "Bakery", price: 2.79, image: "https://images.unsplash.com/photo-1655662844344-ddfa82992c4d?w=400&h=300&fit=crop&auto=format" },
  { id: 17, name: "Bagels", category: "Bakery", price: 3.49, image: "https://images.unsplash.com/photo-1749104514390-06cdbb2a7a98?w=400&h=300&fit=crop&auto=format" },
  { id: 18, name: "Chicken Breast", category: "Meat", price: 6.99, image: "https://images.unsplash.com/photo-1633096013004-e2cb4023b560?w=400&h=300&fit=crop&auto=format" },
  { id: 19, name: "Ground Beef", category: "Meat", price: 5.99, image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop&auto=format" },
  { id: 20, name: "Salmon", category: "Meat", price: 8.99, image: "https://images.unsplash.com/photo-1763062550082-2c9f94096abb?w=400&h=300&fit=crop&auto=format" },
  { id: 21, name: "Pasta", category: "Pantry", price: 1.29, image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400&h=300&fit=crop&auto=format" },
  { id: 22, name: "Rice", category: "Pantry", price: 2.49, image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&h=300&fit=crop&auto=format" },
  { id: 23, name: "Olive Oil", category: "Pantry", price: 5.99, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=300&fit=crop&auto=format" },
  { id: 24, name: "Chips", category: "Snacks", price: 3.49, image: "https://images.unsplash.com/photo-1741520149946-d2e652514b5a?w=400&h=300&fit=crop&auto=format" },
  { id: 25, name: "Chocolate", category: "Snacks", price: 2.99, image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=300&fit=crop&auto=format" },
  { id: 26, name: "Cookies", category: "Snacks", price: 3.29, image: "https://images.unsplash.com/photo-1531262560270-f9e59c908896?w=400&h=300&fit=crop&auto=format" },
];

let cart = [];
let activeCategory = "All";

const productGrid = document.getElementById("productGrid");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartToggle = document.getElementById("cartToggle");
const cartSection = document.getElementById("cartSection");
const catalogSection = document.getElementById("catalogSection");
const checkoutSection = document.getElementById("checkoutSection");
const confirmationSection = document.getElementById("confirmationSection");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const backToCartBtn = document.getElementById("backToCartBtn");
const checkoutForm = document.getElementById("checkoutForm");
const continueShoppingBtn = document.getElementById("continueShoppingBtn");

function getCategories() {
  const cats = [...new Set(products.map((p) => p.category))];
  return ["All", ...cats];
}

function renderCategories() {
  categoryFilter.innerHTML = getCategories()
    .map(
      (cat) =>
        `<button class="category-btn ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>`
    )
    .join("");

  categoryFilter.querySelectorAll(".category-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderCategories();
      renderProducts();
    });
  });
}

function renderProducts() {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter((p) => {
    const matchesCat = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = '<div class="no-results">No products found.</div>';
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (p) => {
        const salePrice = p.sale ? (p.price * 0.85).toFixed(2) : null;
        return `
    <div class="product-card">
      ${p.sale ? '<span class="sale-badge">15% OFF</span>' : ''}
      <img class="product-img" src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="info">
        <span class="category-tag">${p.category}</span>
        <h3>${p.name}</h3>
        ${p.sale
          ? `<span class="price-old">$${p.price.toFixed(2)}</span> <span class="price">$${salePrice}</span>`
          : `<span class="price">$${p.price.toFixed(2)}</span>`
        }
      </div>
      <button class="add-btn" data-id="${p.id}">Add to Cart</button>
    </div>`;
      }
    )
    .join("");

  productGrid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.id)));
  });
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }
  updateCartCount();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartCount();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find((item) => item.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  renderCart();
}

function updateCartCount() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="no-results">Your cart is empty.</div>';
    cartTotal.textContent = "0.00";
    return;
  }

  cartItems.innerHTML = cart
    .map((item) => {
      const p = products.find((p) => p.id === item.id);
      const itemPrice = p.sale ? p.price * 0.85 : p.price;
      return `
      <div class="cart-item">
        <img class="item-img" src="${p.image}" alt="${p.name}">
        <div class="item-info">
          <h4>${p.name}${p.sale ? ' <span class="sale-tag">SALE</span>' : ''}</h4>
          <span class="item-price">$${(itemPrice * item.qty).toFixed(2)}</span>
        </div>
        <div class="qty-controls">
          <button onclick="changeQty(${p.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${p.id}, 1)">+</button>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${p.id})">Remove</button>
      </div>`;
    })
    .join("");

  const total = cart.reduce((sum, item) => {
    const p = products.find((p) => p.id === item.id);
    const itemPrice = p.sale ? p.price * 0.85 : p.price;
    return sum + itemPrice * item.qty;
  }, 0);
  cartTotal.textContent = total.toFixed(2);
}

function showSection(section) {
  [catalogSection, cartSection, checkoutSection, confirmationSection].forEach(
    (s) => s.classList.add("hidden")
  );
  section.classList.remove("hidden");
}

cartToggle.addEventListener("click", () => {
  const isHidden = cartSection.classList.contains("hidden");
  if (isHidden) {
    renderCart();
    showSection(cartSection);
  } else {
    showSection(catalogSection);
  }
});

checkoutBtn.addEventListener("click", () => {
  showSection(checkoutSection);
});

backToCartBtn.addEventListener("click", () => {
  renderCart();
  showSection(cartSection);
});

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  cart = [];
  updateCartCount();
  showSection(confirmationSection);
});

continueShoppingBtn.addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "All";
  renderCategories();
  renderProducts();
  showSection(catalogSection);
});

searchInput.addEventListener("input", renderProducts);

document.querySelector("header h1").addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "All";
  renderCategories();
  renderProducts();
  showSection(catalogSection);
});

renderCategories();
renderProducts();
