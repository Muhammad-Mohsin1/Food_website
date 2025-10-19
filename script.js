// ===== DARK/LIGHT MODE TOGGLE =====
const toggleBtn = document.getElementById("modeToggle");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const mode = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("mode", mode);
    toggleBtn.textContent = mode === "dark" ? "☀️" : "🌙";
  });

  const savedMode = localStorage.getItem("mode");
  if (savedMode === "dark") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "☀️";
  }
}

// ===== CART SYSTEM =====
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
  let cart = getCart();
  cart.push({ name, price });
  saveCart(cart);
  alert(`${name} added to cart!`);
}

// ===== SHOW CART ITEMS =====
const cartContainer = document.getElementById("cartItems");
if (cartContainer) {
  const cart = getCart();
  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
  } else {
    cart.forEach((item) => {
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `<span>${item.name}</span><span>$${item.price}</span>`;
      cartContainer.appendChild(div);
    });
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("total").innerText = `Total: $${total}`;
}

// ===== GO TO CONFIRM PAGE =====
const confirmBtn = document.getElementById("confirmOrderBtn");
if (confirmBtn) {
  confirmBtn.addEventListener("click", () => {
    if (getCart().length === 0) {
      alert("Your cart is empty!");
    } else {
      window.location.href = "confirm.html";
    }
  });
}

// ===== SHOW ORDER SUMMARY =====
const orderSummary = document.getElementById("orderSummary");
if (orderSummary) {
  const cart = getCart();
  let html = "<h4>Order Summary:</h4><ul>";
  cart.forEach((item) => {
    html += `<li>${item.name} - $${item.price}</li>`;
  });
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  html += `</ul><p><strong>Total: $${total}</strong></p>`;
  orderSummary.innerHTML = html;
}

// ===== CONFIRM ORDER FORM =====
const orderForm = document.getElementById("orderForm");
if (orderForm) {
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    window.location.href = "success.html";
  });
}
