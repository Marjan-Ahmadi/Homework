
const products = [
  { id: 1, name: "T-Shirt", price: 25, image: "https://i.pinimg.com/1200x/52/25/9a/52259a2fa12fa0d02e7814fe22567f65.jpg" },
  { id: 2, name: "Jeans", price: 50, image: "https://i.pinimg.com/1200x/c2/24/70/c2247051dfbe26fea23ef2295eb29ba3.jpg" },
  { id: 3, name: "Sneakers", price: 80, image: "https://i.pinimg.com/736x/53/7f/d4/537fd43e8922872c83d24612dfaf8f2b.jpg" },
  { id: 4, name: "Backpack", price: 40, image: "https://i.pinimg.com/736x/9e/e1/bd/9ee1bd62bc51cb1d3993900f1449052f.jpg" },
  { id: 5, name: "Sunglasses", price: 30, image: "https://i.pinimg.com/1200x/e8/e7/ae/e8e7aea2d38c6de6bb478825cce8b754.jpg" },
  { id: 6, name: "Watch", price: 120, image: "https://i.pinimg.com/736x/57/c5/37/57c537b79e8371f8d85ddcca6d122879.jpg" },
  { id: 7, name: "Hat", price: 20, image: "https://i.pinimg.com/736x/08/5d/fc/085dfcde105e9a3acf8450c98eefe85c.jpg" },
  { id: 8, name: "Jacket", price: 100, image: "https://i.pinimg.com/736x/e5/8b/a8/e58ba8e2709758c8405f03e4c43bac9c.jpg" }
];



let cart = JSON.parse(localStorage.getItem("cart")) || [];


const renderProducts = (filter = "") => {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  products
    .filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))
    .map(product => {
      const div = document.createElement("div");
      div.className = "product";
      div.innerHTML = `
        <img src="${product.image}" alt="${product.name}" width="100">
        <h3>${product.name}</h3>
        <p>Price: $${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      `;
      productList.appendChild(div);
    });
};


const addToCart = (id) => {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  existing ? existing.quantity++ : cart.push({ ...product, quantity: 1 });

  saveCart();
  renderCart();
  alert(`${product.name} added to cart ✅`);
};


const renderCart = () => {
  const cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = "";

  cart.map(item => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <h4>${item.name}</h4>
      <p>Price: $${item.price}</p>
      <p>Quantity: ${item.quantity}</p>
      <p>Subtotal: $${item.price * item.quantity}</p>
      <button onclick="updateQuantity(${item.id}, 1)">+</button>
      <button onclick="updateQuantity(${item.id}, -1)">-</button>
      <button onclick="removeFromCart(${item.id})">Remove</button>
    `;
    cartDiv.appendChild(div);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("total").innerText = total;
};


const updateQuantity = (id, change) => {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) removeFromCart(id);
  }
  saveCart();
  renderCart();
};


const removeFromCart = (id) => {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
};


const saveCart = () => localStorage.setItem("cart", JSON.stringify(cart));


document.getElementById("search").addEventListener("input", e => {
  renderProducts(e.target.value);
});


renderProducts();
renderCart();
