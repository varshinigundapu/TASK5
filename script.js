const products = [
  { id: 1, name: "Wireless Headphones", price: 89.99, category: "electronics", img: "https://picsum.photos/id/20/300/200" },
  { id: 2, name: "Smart Watch", price: 129.99, category: "electronics", img: "https://picsum.photos/id/201/300/200" },
  { id: 3, name: "Denim Jacket", price: 59.99, category: "fashion", img: "https://picsum.photos/id/64/300/200" },
  { id: 4, name: "Minimal Desk Lamp", price: 45.50, category: "home", img: "https://picsum.photos/id/251/300/200" },
  { id: 5, name: "Laptop Backpack", price: 39.99, category: "fashion", img: "https://picsum.photos/id/201/300/200" },
  { id: 6, name: "4K Webcam", price: 79.99, category: "electronics", img: "https://picsum.photos/id/180/300/200" }
];

let cart = [];

function renderProducts(filteredProducts) {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';

  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="price">$${product.price}</p>
        <button class="add-to-cart" onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  updateCartCount();
  alert(`${product.name} added to cart!`);
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cartCount').textContent = count;
}

function toggleCart() {
  const modal = document.getElementById('cartModal');
  const itemsDiv = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  
  itemsDiv.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    itemsDiv.innerHTML += `
      <div class="cart-item">
        <p>${item.name} × ${item.quantity}</p>
        <p>$${(item.price * item.quantity).toFixed(2)}</p>
      </div>
    `;
  });

  totalEl.textContent = total.toFixed(2);
  modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

function checkout() {
  if (cart.length === 0) return;
  alert("Thank you for shopping at ApexStore! 🎉 (Demo Checkout)");
  cart = [];
  updateCartCount();
  toggleCart();
}

function searchProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(query)
  );
  renderProducts(filtered);
}

function filterCategory(category) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  if (category === 'all') {
    renderProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    renderProducts(filtered);
  }
}

// Initialize
renderProducts(products);
showSection('home');

function showSection(section) {
  document.querySelectorAll('section').forEach(s => s.style.display = 'none');
  document.getElementById(section).style.display = 'block';
}