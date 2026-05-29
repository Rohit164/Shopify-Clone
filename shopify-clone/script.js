// ===== PRODUCT DATA =====
const products = {
  watches: [
    {
      id: 'w1', name: 'Smart Watch X Pro', tag: 'Best Seller',
      price: 3999, original: 6999,
      desc: 'Heart rate, GPS, sleep tracking, 7-day battery. Android & iOS.',
      img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
      thumbs: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&q=80',
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=150&q=80',
        'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=150&q=80',
      ],
      colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Silver', hex: '#c0c0c0' }, { name: 'Blue', hex: '#1e3a8a' }],
      badge: 'sale', badgeText: 'Sale'
    },
    {
      id: 'w2', name: 'FitBand Ultra', tag: 'New Arrival',
      price: 2499, original: 3999,
      desc: 'Slim fitness band with AMOLED display, SpO2 & stress monitor.',
      img: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=150&q=80'],
      colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Rose', hex: '#f43f5e' }],
      badge: 'new', badgeText: 'New'
    },
    {
      id: 'w3', name: 'Luxe Watch S2', tag: 'Premium',
      price: 7999, original: 11999,
      desc: 'Stainless steel case, sapphire glass, always-on display.',
      img: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=150&q=80'],
      colors: [{ name: 'Gold', hex: '#d97706' }, { name: 'Silver', hex: '#c0c0c0' }],
      badge: null
    },
    {
      id: 'w4', name: 'Sport Watch GT', tag: 'Rugged',
      price: 4999, original: 7499,
      desc: 'Military-grade durability, 14-day battery, built-in GPS.',
      img: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=150&q=80'],
      colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Green', hex: '#166534' }],
      badge: 'sale', badgeText: 'Sale'
    },
  ],
  earbuds: [
    {
      id: 'e1', name: 'AirPods Pro Max', tag: 'Top Rated',
      price: 5999, original: 9999,
      desc: 'Active noise cancellation, 30hr battery, wireless charging.',
      img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=150&q=80'],
      colors: [{ name: 'White', hex: '#f5f5f5' }, { name: 'Black', hex: '#1a1a1a' }],
      badge: 'sale', badgeText: 'Sale'
    },
    {
      id: 'e2', name: 'BassX Buds', tag: 'New',
      price: 1999, original: 3499,
      desc: 'Deep bass, IPX5 waterproof, 24hr total playback.',
      img: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=150&q=80'],
      colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Blue', hex: '#1e3a8a' }, { name: 'Red', hex: '#dc2626' }],
      badge: 'new', badgeText: 'New'
    },
    {
      id: 'e3', name: 'NeckBand Pro', tag: 'Comfort Fit',
      price: 1499, original: 2499,
      desc: 'Magnetic earbuds, 20hr battery, fast charge in 10 min.',
      img: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1484704849700-f032a568e944?w=150&q=80'],
      colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Blue', hex: '#1e3a8a' }],
      badge: null
    },
    {
      id: 'e4', name: 'Studio Buds Z', tag: 'Studio Quality',
      price: 8999, original: 13999,
      desc: 'Hi-Res audio, adaptive ANC, 6-mic call clarity.',
      img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&q=80'],
      colors: [{ name: 'White', hex: '#f5f5f5' }, { name: 'Black', hex: '#1a1a1a' }],
      badge: null
    },
  ],
  phones: [
    {
      id: 'p1', name: 'Nova X15 Pro', tag: 'Flagship',
      price: 49999, original: 64999,
      desc: '6.7" AMOLED, 200MP camera, Snapdragon 8 Gen 3, 5000mAh.',
      img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&q=80'],
      colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Purple', hex: '#7c3aed' }, { name: 'White', hex: '#f5f5f5' }],
      badge: 'sale', badgeText: 'Sale'
    },
    {
      id: 'p2', name: 'Pixel Lite 9', tag: 'Best Value',
      price: 24999, original: 32999,
      desc: 'Pure Android, 7 years updates, 50MP camera, 4700mAh.',
      img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=150&q=80'],
      colors: [{ name: 'Sage', hex: '#6b7280' }, { name: 'Black', hex: '#1a1a1a' }],
      badge: 'new', badgeText: 'New'
    },
    {
      id: 'p3', name: 'ZenPhone Ultra', tag: 'Gaming',
      price: 39999, original: 54999,
      desc: '165Hz display, 6000mAh, 65W fast charge, gaming triggers.',
      img: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=150&q=80'],
      colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Red', hex: '#dc2626' }],
      badge: null
    },
    {
      id: 'p4', name: 'MiniPhone S', tag: 'Compact',
      price: 17999, original: 22999,
      desc: '5.4" compact design, 48MP, all-day battery, lightweight.',
      img: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=150&q=80'],
      colors: [{ name: 'Pink', hex: '#f472b6' }, { name: 'Blue', hex: '#1e3a8a' }, { name: 'White', hex: '#f5f5f5' }],
      badge: null
    },
  ],
  accessories: [
    {
      id: 'a1', name: '65W GaN Charger', tag: 'Fast Charge',
      price: 1299, original: 2199,
      desc: 'Charges phone to 50% in 20 min. 3-port USB-C & USB-A.',
      img: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=150&q=80'],
      colors: [{ name: 'White', hex: '#f5f5f5' }, { name: 'Black', hex: '#1a1a1a' }],
      badge: 'sale', badgeText: 'Sale'
    },
    {
      id: 'a2', name: 'MagSafe Power Bank', tag: 'Wireless',
      price: 2999, original: 4499,
      desc: '10000mAh, 15W wireless + 20W wired, slim & lightweight.',
      img: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=150&q=80'],
      colors: [{ name: 'White', hex: '#f5f5f5' }, { name: 'Black', hex: '#1a1a1a' }],
      badge: 'new', badgeText: 'New'
    },
    {
      id: 'a3', name: 'Braided USB-C Cable', tag: 'Durable',
      price: 399, original: 699,
      desc: '240W, 2m braided nylon, USB 3.2 Gen 2 data transfer.',
      img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&q=80'],
      colors: [{ name: 'Black', hex: '#1a1a1a' }, { name: 'Blue', hex: '#1e3a8a' }, { name: 'Red', hex: '#dc2626' }],
      badge: null
    },
    {
      id: 'a4', name: 'Phone Stand Pro', tag: 'Desk Essential',
      price: 799, original: 1299,
      desc: 'Adjustable aluminum stand, 360° rotation, cable management.',
      img: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&q=80',
      thumbs: ['https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=150&q=80'],
      colors: [{ name: 'Silver', hex: '#c0c0c0' }, { name: 'Black', hex: '#1a1a1a' }],
      badge: null
    },
  ]
};

// ===== STATE =====
let cart = [];
let currentCategory = 'watches';
let modalProduct = null;
let modalQty = 1;
let modalColor = '';

// ===== FORMAT PRICE =====
const fmt = n => '₹' + n.toLocaleString('en-IN');
const discount = (p, o) => Math.round((1 - p / o) * 100) + '% OFF';

// ===== RENDER PRODUCTS =====
function renderProducts(category) {
  const grid = document.getElementById('productsGrid');
  const list = products[category];
  grid.innerHTML = list.map(p => `
    <div class="product-card" onclick="openModal('${p.id}')">
      <div class="card-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<span class="card-badge ${p.badge}">${p.badgeText}</span>` : ''}
      </div>
      <div class="card-body">
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-price-row">
          <span class="card-price">${fmt(p.price)}</span>
          <span class="card-original">${fmt(p.original)}</span>
          <span class="card-discount">${discount(p.price, p.original)}</span>
        </div>
        <div class="card-actions" onclick="event.stopPropagation()">
          <button class="card-add-btn" onclick="quickAddToCart('${p.id}')">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <button class="card-view-btn" onclick="openModal('${p.id}')">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== CATEGORY SWITCH =====
function switchCategory(category, btn) {
  currentCategory = category;
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');

  const grid = document.getElementById('productsGrid');
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(10px)';
  setTimeout(() => {
    renderProducts(category);
    grid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 150);
}

// ===== QUICK ADD (from card) =====
function quickAddToCart(id) {
  const p = findProduct(id);
  if (!p) return;
  const color = p.colors[0].name;
  addItemToCart(p, color, 1);
  showToast(`<i class="fas fa-check"></i> ${p.name} added to cart`);
}

function findProduct(id) {
  for (const cat of Object.values(products)) {
    const found = cat.find(p => p.id === id);
    if (found) return found;
  }
  return null;
}

// ===== MODAL =====
function openModal(id) {
  const p = findProduct(id);
  if (!p) return;
  modalProduct = p;
  modalQty = 1;
  modalColor = p.colors[0].name;

  document.getElementById('modalBody').innerHTML = `
    <div class="modal-gallery">
      <img class="modal-main-img" id="modalMainImg" src="${p.img}" alt="${p.name}" />
      ${p.thumbs.length > 1 ? `
        <div class="modal-thumbs">
          ${p.thumbs.map((t, i) => `
            <img class="modal-thumb ${i === 0 ? 'active' : ''}" src="${t}" onclick="modalChangeImg(this)" alt="View ${i + 1}" />
          `).join('')}
        </div>` : ''}
    </div>
    <div class="modal-details">
      <p class="modal-tag">${p.tag}</p>
      <h2 class="modal-name">${p.name}</h2>
      <div class="modal-price-row">
        <span class="modal-price">${fmt(p.price)}</span>
        <span class="modal-original">${fmt(p.original)}</span>
        <span class="modal-discount">${discount(p.price, p.original)}</span>
      </div>
      <p class="modal-desc">${p.desc}</p>

      <div class="selector-group">
        <label>Color: <strong id="modalSelectedColor">${p.colors[0].name}</strong></label>
        <div class="color-options">
          ${p.colors.map((c, i) => `
            <button class="color-btn ${i === 0 ? 'active' : ''}"
              style="background:${c.hex}"
              data-color="${c.name}"
              onclick="modalSelectColor(this)"
              aria-label="${c.name}">
            </button>
          `).join('')}
        </div>
      </div>

      <div class="selector-group">
        <label>Quantity:</label>
        <div class="qty-selector">
          <button onclick="modalDecQty()">−</button>
          <span id="modalQtyDisplay">1</span>
          <button onclick="modalIncQty()">+</button>
        </div>
      </div>

      <div class="modal-cta">
        <button class="btn-primary" onclick="modalAddToCart()">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
        <button class="btn-secondary" onclick="closeModal()">Continue Shopping</button>
      </div>

      <div class="modal-features">
        <span>✅ Free Shipping</span>
        <span>✅ 1 Year Warranty</span>
        <span>✅ 30-Day Returns</span>
      </div>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('active');
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

function modalChangeImg(thumb) {
  document.getElementById('modalMainImg').src = thumb.src.replace('w=150', 'w=500');
  document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function modalSelectColor(btn) {
  document.querySelectorAll('.modal-details .color-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  modalColor = btn.dataset.color;
  document.getElementById('modalSelectedColor').textContent = modalColor;
}

function modalIncQty() {
  modalQty = Math.min(modalQty + 1, 10);
  document.getElementById('modalQtyDisplay').textContent = modalQty;
}

function modalDecQty() {
  modalQty = Math.max(modalQty - 1, 1);
  document.getElementById('modalQtyDisplay').textContent = modalQty;
}

function modalAddToCart() {
  if (!modalProduct) return;
  addItemToCart(modalProduct, modalColor, modalQty);
  showToast(`<i class="fas fa-check"></i> ${modalProduct.name} added to cart`);
  closeModal();
  openCart();
}

// ===== CART CORE =====
function addItemToCart(product, color, quantity) {
  const key = product.id + '-' + color;
  const existing = cart.find(i => i.key === key);
  if (existing) {
    existing.qty = Math.min(existing.qty + quantity, 10);
  } else {
    cart.push({ key, id: product.id, name: product.name, color, price: product.price, qty: quantity, img: product.img });
  }
  updateCartUI();
}

function removeFromCart(key) {
  cart = cart.filter(i => i.key !== key);
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('cartTotal').textContent = fmt(totalPrice);

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    footerEl.style.display = 'none';
    return;
  }

  footerEl.style.display = 'block';
  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">${item.color} · Qty: ${item.qty}</div>
        <div class="cart-item-price">${fmt(item.price * item.qty)}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.key}')" aria-label="Remove">✕</button>
    </div>
  `).join('');
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// ===== FAQ =====
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = answer.classList.contains('open');
  document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-question').forEach(b => b.classList.remove('open'));
  if (!isOpen) { answer.classList.add('open'); btn.classList.add('open'); }
}

// ===== TOAST =====
function showToast(html) {
  const toast = document.getElementById('toast');
  toast.innerHTML = html;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('mobile-open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

function closeMenu() {
  navLinks.classList.remove('mobile-open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}

// ===== NAVBAR SCROLL SHADOW =====
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.boxShadow =
    window.scrollY > 10 ? '0 2px 16px rgba(0,0,0,0.1)' : '0 1px 8px rgba(0,0,0,0.04)';
});

// ===== CHECKOUT =====
function goToCheckout() {
  if (cart.length === 0) return;
  localStorage.setItem('watchx_cart', JSON.stringify(cart));
  window.location.href = 'checkout.html';
}

// ===== CART BUTTON =====
document.getElementById('cartBtn').addEventListener('click', openCart);

// ===== INIT =====
renderProducts('watches');
