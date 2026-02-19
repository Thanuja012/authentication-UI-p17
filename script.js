// Authentication
function showRegister() {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("registerForm").classList.remove("hidden");
}
function showLogin() {
  document.getElementById("registerForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
}

function register() {
  const user = document.getElementById("regUser").value;
  const pass = document.getElementById("regPass").value;
  if (user && pass) {
    localStorage.setItem("user", JSON.stringify({ user, pass }));
    alert("Registration successful!");
    showLogin();
  } else {
    alert("Please fill all fields.");
  }
}

function login() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;
  const stored = JSON.parse(localStorage.getItem("user"));
  if (stored && stored.user === user && stored.pass === pass) {
    alert("Login successful!");
    document.querySelector(".auth-container").classList.add("hidden");
    document.getElementById("store").classList.remove("hidden");
    renderProducts();
    renderCart();
  } else {
    alert("Invalid credentials.");
  }
}

// Products
const products = [
  { id: 1, name: "Laptop", category: "electronics" },
  { id: 2, name: "Headphones", category: "electronics" },
  { id: 3, name: "T-Shirt", category: "clothing" },
  { id: 4, name: "Jeans", category: "clothing" }
];

function renderProducts(filter = "") {
  const container = document.getElementById("products");
  container.innerHTML = "";
  products
    .filter(p => !filter || p.category === filter)
    .forEach(p => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <h3>${p.name}</h3>
        <p>Category: ${p.category}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      `;
      container.appendChild(card);
    });
}

function filterProducts() {
  const filter = document.getElementById("categoryFilter").value;
  renderProducts(filter);
}

// Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart");
  container.innerHTML = "";
  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.innerHTML = `${item.name} <button onclick="removeFromCart(${index})">Remove</button>`;
    container.appendChild(div);
  });
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  renderCart();
}
