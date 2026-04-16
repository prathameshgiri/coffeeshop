/* =============================================
   CART.JS — Shopping Cart with localStorage
   Espresso Emporium Coffee Shop
   ============================================= */

const CART_KEY = 'espresso_cart';

let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

/* ===== SAVE & LOAD ===== */
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function loadCart() {
  cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

/* ===== ADD TO CART ===== */
function addToCart(item) {
  loadCart();
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  updateCartUI();
  bounceCartIcon();
  showToast(`🛒 "${item.name}" added to cart!`, 'success');
}

/* ===== REMOVE FROM CART ===== */
function removeFromCart(id) {
  loadCart();
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

/* ===== UPDATE QTY ===== */
function updateQty(id, delta) {
  loadCart();
  const item = cart.find(c => c.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(c => c.id !== id);
    }
  }
  saveCart();
  updateCartUI();
  renderCartItems();
}

/* ===== GET CART TOTAL ===== */
function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

/* ===== GET CART COUNT ===== */
function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/* ===== UPDATE CART UI ===== */
function updateCartUI() {
  loadCart();
  const count = getCartCount();
  
  document.querySelectorAll('#cart-count').forEach(el => {
    el.textContent = count;
  });
  
  const totalEl = document.getElementById('cart-total-amount');
  if (totalEl) totalEl.textContent = `₹${getCartTotal().toFixed(2)}`;
}

/* ===== RENDER CART ITEMS ===== */
function renderCartItems() {
  const container = document.getElementById('cart-items');
  if (!container) return;
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-bag"></i>
        <p>Your cart is empty</p>
        <a href="menu.html" class="btn btn-primary" onclick="closeCart()" style="margin-top:1rem;">
          <i class="fas fa-utensils"></i> Browse Menu
        </a>
      </div>
    `;
    return;
  }
  
  container.innerHTML = cart.map(item => `
    <div class="cart-item fade-up" data-id="${item.id}">
      <img src="${item.image || 'https://via.placeholder.com/60x60?text=☕'}" 
           alt="${item.name}" class="cart-item-img"
           onerror="this.src='https://via.placeholder.com/60x60?text=☕'">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${(item.price * item.qty).toFixed(2)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty('${item.id}', -1)">
            <i class="fas fa-minus"></i>
          </button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty('${item.id}', 1)">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart('${item.id}')" title="Remove">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `).join('');
}

/* ===== OPEN/CLOSE CART ===== */
function openCart() {
  loadCart();
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  if (sidebar) sidebar.classList.add('open');
  if (overlay) overlay.classList.add('active');
  renderCartItems();
  updateCartUI();
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ===== BOUNCE ANIMATION ===== */
function bounceCartIcon() {
  const icons = document.querySelectorAll('.cart-icon');
  icons.forEach(icon => {
    icon.classList.remove('cart-bounce');
    void icon.offsetWidth; // Reflow
    icon.classList.add('cart-bounce');
    setTimeout(() => icon.classList.remove('cart-bounce'), 500);
  });
}

/* ===== CLEAR CART ===== */
function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
}

/* ===== CHECKOUT (redirect to order page) ===== */
function proceedToCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty!', 'warning');
    return;
  }
  closeCart();
  window.location.href = 'order.html';
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  updateCartUI();
  
  // Cart icon click
  document.querySelectorAll('.cart-icon').forEach(icon => {
    icon.addEventListener('click', openCart);
  });
  
  // Overlay click to close
  const overlay = document.getElementById('cart-overlay');
  if (overlay) overlay.addEventListener('click', closeCart);
  
  // Close button
  const closeBtn = document.querySelector('.close-cart');
  if (closeBtn) closeBtn.addEventListener('click', closeCart);
});
