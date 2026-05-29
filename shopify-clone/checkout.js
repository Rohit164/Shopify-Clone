// ===== LOAD CART =====
const cart = JSON.parse(localStorage.getItem('watchx_cart') || '[]');
const fmt = n => '₹' + n.toLocaleString('en-IN');

let promoDiscount = 0;
const PROMOS = { 'WATCHX10': 10, 'SAVE20': 20, 'FIRST15': 15 };

// ===== RENDER SUMMARY =====
function renderSummary() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const total = subtotal - promoDiscount;

  document.getElementById('summaryItems').innerHTML = cart.map(item => `
    <div class="summary-item">
      <img class="summary-item-img" src="${item.img}" alt="${item.name}" />
      <div class="summary-item-info">
        <div class="summary-item-name">${item.name}</div>
        <div class="summary-item-meta">${item.color} · Qty ${item.qty}</div>
      </div>
      <div class="summary-item-price">${fmt(item.price * item.qty)}</div>
    </div>
  `).join('') || '<p style="color:#aaa;font-size:13px">No items in cart.</p>';

  document.getElementById('summarySubtotal').textContent = fmt(subtotal);
  document.getElementById('summaryTotal').textContent = fmt(Math.max(total, 0));

  const discRow = document.getElementById('discountRow');
  if (promoDiscount > 0) {
    discRow.style.display = 'flex';
    document.getElementById('summaryDiscount').textContent = '−' + fmt(promoDiscount);
  } else {
    discRow.style.display = 'none';
  }
}

// ===== PAYMENT SWITCH =====
function switchPayment(type) {
  document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.payment-fields').forEach(el => el.classList.add('hidden'));
  document.getElementById('opt' + type.charAt(0).toUpperCase() + type.slice(1)).classList.add('active');
  document.getElementById('fields' + type.charAt(0).toUpperCase() + type.slice(1)).classList.remove('hidden');
}

// ===== CARD FORMATTING =====
function formatCard(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 3) v = v.substring(0, 2) + ' / ' + v.substring(2);
  input.value = v;
}

// ===== PROMO CODE =====
function applyPromo() {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  const msgEl = document.getElementById('promoMsg');
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (!code) { msgEl.textContent = 'Please enter a promo code.'; msgEl.className = 'promo-msg error'; return; }

  if (PROMOS[code]) {
    promoDiscount = Math.round(subtotal * PROMOS[code] / 100);
    msgEl.textContent = `✓ ${PROMOS[code]}% discount applied! You save ${fmt(promoDiscount)}`;
    msgEl.className = 'promo-msg success';
    renderSummary();
  } else {
    promoDiscount = 0;
    msgEl.textContent = 'Invalid promo code. Try WATCHX10';
    msgEl.className = 'promo-msg error';
    renderSummary();
  }
}

// ===== VALIDATION =====
function validate() {
  const required = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'pincode'];
  for (const id of required) {
    const el = document.getElementById(id);
    if (!el.value.trim()) {
      el.focus();
      el.style.borderColor = '#e53e3e';
      el.addEventListener('input', () => el.style.borderColor = '', { once: true });
      showFieldError(el, 'This field is required');
      return false;
    }
  }
  const email = document.getElementById('email').value;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('email').focus();
    showFieldError(document.getElementById('email'), 'Enter a valid email');
    return false;
  }
  const pin = document.getElementById('pincode').value;
  if (!/^\d{6}$/.test(pin)) {
    document.getElementById('pincode').focus();
    showFieldError(document.getElementById('pincode'), 'Enter a valid 6-digit PIN');
    return false;
  }
  return true;
}

function showFieldError(el, msg) {
  el.style.borderColor = '#e53e3e';
  let err = el.parentElement.querySelector('.field-error');
  if (!err) {
    err = document.createElement('span');
    err.className = 'field-error';
    err.style.cssText = 'color:#e53e3e;font-size:11px;margin-top:4px;display:block';
    el.parentElement.appendChild(err);
  }
  err.textContent = msg;
  setTimeout(() => { err.remove(); el.style.borderColor = ''; }, 3000);
}

// ===== PLACE ORDER =====
function placeOrder() {
  if (cart.length === 0) { alert('Your cart is empty!'); return; }
  if (!validate()) return;

  const btn = document.querySelector('.place-order-btn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
  btn.disabled = true;

  setTimeout(() => {
    const orderId = 'WX' + Date.now().toString().slice(-8).toUpperCase();
    showSuccessModal(orderId);
    localStorage.removeItem('watchx_cart');
    btn.innerHTML = '<i class="fas fa-lock"></i> Place Order Securely';
    btn.disabled = false;
  }, 1800);
}

// ===== SUCCESS MODAL =====
function showSuccessModal(orderId) {
  document.getElementById('orderId').textContent = orderId;
  document.getElementById('stepPayment').classList.add('active');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const total = Math.max(subtotal - promoDiscount, 0);
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  const payLabels = { card: 'Credit / Debit Card', upi: 'UPI', cod: 'Cash on Delivery' };

  const name = `${document.getElementById('firstName').value} ${document.getElementById('lastName').value}`;
  const addr = `${document.getElementById('address').value}, ${document.getElementById('city').value}, ${document.getElementById('state').value} - ${document.getElementById('pincode').value}`;
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  document.getElementById('billPreview').innerHTML = `
    <div class="bill-header">
      <h3>⌚ WatchX Store</h3>
      <p>Premium Tech for Everyday Life</p>
      <p style="margin-top:8px;font-size:11px">TAX INVOICE</p>
    </div>

    <div class="bill-customer">
      <p><strong>Order ID:</strong> ${orderId}</p>
      <p><strong>Date:</strong> ${dateStr} at ${timeStr}</p>
      <p><strong>Customer:</strong> ${name}</p>
      <p><strong>Email:</strong> ${document.getElementById('email').value}</p>
      <p><strong>Phone:</strong> ${document.getElementById('phone').value}</p>
      <p><strong>Delivery Address:</strong> ${addr}</p>
      <p><strong>Payment:</strong> ${payLabels[paymentMethod]}</p>
    </div>

    <table class="bill-items-table">
      <thead>
        <tr>
          <th>Item</th>
          <th>Variant</th>
          <th>Qty</th>
          <th>Price</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        ${cart.map(item => `
          <tr>
            <td>${item.name}</td>
            <td>${item.color}</td>
            <td>${item.qty}</td>
            <td>${fmt(item.price)}</td>
            <td>${fmt(item.price * item.qty)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="bill-totals">
      <div class="bill-total-row"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
      <div class="bill-total-row"><span>Shipping</span><span style="color:#16a34a">FREE</span></div>
      ${promoDiscount > 0 ? `<div class="bill-total-row"><span>Promo Discount</span><span style="color:#e53e3e">−${fmt(promoDiscount)}</span></div>` : ''}
      <div class="bill-total-row"><span>GST (18%)</span><span>${fmt(Math.round(total * 0.18))}</span></div>
      <div class="bill-total-row grand"><span>Grand Total</span><span>${fmt(Math.round(total * 1.18))}</span></div>
    </div>

    <div class="bill-footer">
      <p>Thank you for shopping with WatchX!</p>
      <p>For support: support@watchx.in | 1800-123-4567</p>
      <p style="margin-top:8px">This is a computer-generated invoice. No signature required.</p>
    </div>
  `;

  document.getElementById('successOverlay').classList.add('active');
  document.getElementById('successModal').classList.add('open');
}

// ===== PRINT =====
function printBill() {
  window.print();
}

// ===== INIT =====
renderSummary();
