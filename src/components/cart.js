// Cart State & UI Logic
import { getFoodIconHtml } from '../data.js';

let cartItems = [];

const SHIPPING_PRICES = {
  'ojol-kilat': 10000,
  'ojol-sabar': 5000,
  'teleport-santan': 25000,
};

const TRACKER_STATES = [
  { icon: 'fa-solid fa-kitchen-set text-brand-green', text: 'Pesanan diterima! Koki lagi pake apron dan nyalain kompor...', progress: 10 },
  { icon: 'fa-solid fa-mortar-pestle text-brand-red', text: 'Bumbu diulek manual. Cabe rawit lagi ngantri buat dihalusin...', progress: 25 },
  { icon: 'fa-solid fa-fire text-orange-600', text: 'Rendang dipanaskan lagi biar tambah hitam legit. Tunggu ya!', progress: 42 },
  { icon: 'fa-solid fa-box text-brand-yellow', text: 'Lagi dibungkus! Abang ojek nyari karet dua buat bungkusan lo...', progress: 58 },
  { icon: 'fa-solid fa-motorcycle text-brand-green', text: 'Kurir berangkat dengan kecepatan cahaya santan! ETA: 15 menit...', progress: 72 },
  { icon: 'fa-solid fa-map-location-dot text-brand-red', text: 'Pesanan lolos uji ketahanan santan & sudah dalam perjalanan...', progress: 85 },
  { icon: 'fa-solid fa-face-laugh-beam text-brand-yellow', text: 'Nyampe! Siap-siap cebok tangan ya, makan pake tangan wajib!', progress: 100 },
];

// --- Public API ---

export function addToCart(item) {
  const existing = cartItems.find(i => i.id === item.id);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cartItems.push({ ...item, quantity: 1 });
  }
  updateCartBadge();
  renderCartItems();
}

export function initCart() {
  updateCartBadge();
  renderCartItems();
  setupCartDrawer();
  setupCheckoutModal();
  setupTrackerModal();
}

// --- Cart Badge ---

function updateCartBadge() {
  const badge = document.getElementById('cart-badge-count');
  if (!badge) return;
  const count = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  badge.textContent = count;
  badge.classList.toggle('bg-brand-green', count > 0);
  badge.classList.toggle('bg-brand-red', count === 0);
}

// --- Cart Drawer ---

function setupCartDrawer() {
  const overlay = document.getElementById('cart-drawer-overlay');
  const drawer = document.getElementById('cart-drawer');
  const openBtn = document.getElementById('cart-toggle-btn');
  const closeBtn = document.getElementById('cart-close-btn');
  const clearBtn = document.getElementById('cart-clear-btn');

  const openDrawer = () => {
    overlay.classList.remove('hidden');
    requestAnimationFrame(() => {
      drawer.classList.remove('translate-x-full');
      overlay.classList.add('bg-brand-dark/50');
    });
  };

  const closeDrawer = () => {
    drawer.classList.add('translate-x-full');
    overlay.classList.remove('bg-brand-dark/50');
    setTimeout(() => overlay.classList.add('hidden'), 300);
  };

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeDrawer();
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (cartItems.length === 0) return;
      if (confirm('Yakin mau kosongkan box? Sayang banget rendangnya...')) {
        cartItems = [];
        updateCartBadge();
        renderCartItems();
      }
    });
  }
}

function renderCartItems() {
  const listEl = document.getElementById('cart-items-list');
  const totalEl = document.getElementById('cart-total-price');
  if (!listEl) return;

  if (cartItems.length === 0) {
    listEl.innerHTML = `
      <div class="flex flex-col items-center justify-center h-full text-center text-brand-dark/40 space-y-3 py-12">
        <span class="text-6xl text-brand-dark/25"><i class="fa-solid fa-box-open"></i></span>
        <p class="font-display font-bold text-lg">Box lo masih kosong!</p>
        <p class="text-sm font-medium">Pilih Combo atau buat Custom Box dulu ya.</p>
      </div>
    `;
    if (totalEl) totalEl.textContent = 'Rp 0';
    return;
  }

  const grandTotal = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  listEl.innerHTML = cartItems.map((item, idx) => `
    <div class="border-2 border-brand-dark/10 bg-white rounded-2xl p-4 space-y-3">
      <div class="flex justify-between items-start">
        <div class="flex-1 pr-2">
          <h4 class="font-display font-extrabold text-base leading-tight">${item.name}</h4>
          ${item.spiceLevel ? `<span class="text-xs font-bold text-brand-red flex items-center gap-1 mt-0.5"><i class="fa-solid fa-pepper-hot"></i> Level Pedas ${item.spiceLevel}</span>` : ''}
        </div>
        <button data-remove-idx="${idx}" class="remove-item-btn w-7 h-7 bg-neutral-100 border-2 border-brand-dark rounded-full text-xs flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors shrink-0">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      ${item.items ? `
        <div class="flex flex-wrap gap-1.5">
          ${item.items.map(i => `
            <span class="bg-brand-cream border border-brand-dark/20 pl-1 pr-2.5 py-0.5 rounded-full font-semibold text-[10px] flex items-center gap-1">
              ${getFoodIconHtml(i.id, 'w-4 h-4 text-[8px] border')}
              <span>${i.name}</span>
            </span>
          `).join('')}
        </div>
      ` : ''}

      <div class="flex items-center justify-between border-t border-brand-dark/5 pt-2">
        <div class="flex items-center space-x-2">
          <button data-qty-idx="${idx}" data-delta="-1" class="qty-btn w-7 h-7 border-2 border-brand-dark rounded-full font-bold text-sm flex items-center justify-center hover:bg-neutral-100">-</button>
          <span class="font-display font-black text-lg">${item.quantity || 1}</span>
          <button data-qty-idx="${idx}" data-delta="1" class="qty-btn w-7 h-7 border-2 border-brand-dark rounded-full font-bold text-sm flex items-center justify-center hover:bg-neutral-100">+</button>
        </div>
        <span class="font-display font-black text-brand-red text-base">Rp ${(item.price * (item.quantity || 1)).toLocaleString()}</span>
      </div>
    </div>
  `).join('');

  if (totalEl) totalEl.textContent = `Rp ${grandTotal.toLocaleString()}`;

  // Remove item
  listEl.querySelectorAll('.remove-item-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.currentTarget.getAttribute('data-remove-idx'));
      cartItems.splice(idx, 1);
      updateCartBadge();
      renderCartItems();
    });
  });

  // Qty buttons
  listEl.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.currentTarget.getAttribute('data-qty-idx'));
      const delta = parseInt(e.currentTarget.getAttribute('data-delta'));
      cartItems[idx].quantity = Math.max(1, (cartItems[idx].quantity || 1) + delta);
      updateCartBadge();
      renderCartItems();
    });
  });
}

// --- Checkout Modal ---

function setupCheckoutModal() {
  const openBtn = document.getElementById('checkout-open-btn');
  const modal = document.getElementById('checkout-modal-overlay');
  const closeBtn = document.getElementById('checkout-close-btn');
  const form = document.getElementById('checkout-form');
  const deliverySelect = document.getElementById('checkout-delivery');
  const waBtn = document.getElementById('checkout-wa-btn');

  const openModal = () => {
    if (cartItems.length === 0) {
      alert('Box lo masih kosong! Pilih lauk dulu baru checkout ya 😄');
      return;
    }
    updateCheckoutSummary();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  };

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  if (deliverySelect) {
    deliverySelect.addEventListener('change', () => updateCheckoutSummary());
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      openTracker();
    });
  }

  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const name = document.getElementById('checkout-name')?.value || 'Pelanggan';
      const address = document.getElementById('checkout-address')?.value || 'Alamat belum diisi';
      const itemList = cartItems.map(i => `- ${i.name} (x${i.quantity || 1})`).join('\n');
      const total = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
      const delivery = document.getElementById('checkout-delivery')?.value || 'ojol-kilat';
      const shipping = SHIPPING_PRICES[delivery] || 10000;

      const msg = encodeURIComponent(
        `Halo Padang Vibes! Saya mau pesan:\n\n${itemList}\n\nNama: ${name}\nAlamat: ${address}\n\nSubtotal: Rp ${total.toLocaleString()}\nOngkir: Rp ${shipping.toLocaleString()}\nTotal: Rp ${(total + shipping).toLocaleString()}\n\nTerima kasih! 🌶️`
      );
      window.open(`https://wa.me/628123456789?text=${msg}`, '_blank');
    });
  }
}

function updateCheckoutSummary() {
  const subtotalEl = document.getElementById('checkout-subtotal');
  const shippingEl = document.getElementById('checkout-shipping');
  const grandTotalEl = document.getElementById('checkout-grand-total');
  const deliverySelect = document.getElementById('checkout-delivery');

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const deliveryKey = deliverySelect?.value || 'ojol-kilat';
  const shipping = SHIPPING_PRICES[deliveryKey] || 10000;
  const grandTotal = subtotal + shipping;

  if (subtotalEl) subtotalEl.textContent = `Rp ${subtotal.toLocaleString()}`;
  if (shippingEl) shippingEl.textContent = `Rp ${shipping.toLocaleString()}`;
  if (grandTotalEl) grandTotalEl.textContent = `Rp ${grandTotal.toLocaleString()}`;
}

// --- Courier Live Tracker ---

function setupTrackerModal() {
  const doneBtn = document.getElementById('tracker-done-btn');
  if (doneBtn) {
    doneBtn.addEventListener('click', () => {
      const overlay = document.getElementById('tracker-modal-overlay');
      overlay.classList.add('hidden');
      overlay.classList.remove('flex');
      // Reset cart after "delivery"
      cartItems = [];
      updateCartBadge();
      renderCartItems();
    });
  }
}

function openTracker() {
  const overlay = document.getElementById('tracker-modal-overlay');
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');

  const logsEl = document.getElementById('tracker-logs');
  const iconEl = document.getElementById('tracker-animation-icon');
  const statusEl = document.getElementById('tracker-status-text');
  const progressEl = document.getElementById('tracker-progress');
  const doneBtn = document.getElementById('tracker-done-btn');

  if (logsEl) logsEl.innerHTML = '';
  if (doneBtn) doneBtn.classList.add('hidden');

  let step = 0;

  const advanceStep = () => {
    if (step >= TRACKER_STATES.length) {
      if (doneBtn) doneBtn.classList.remove('hidden');
      return;
    }

    const state = TRACKER_STATES[step];
    if (iconEl) {
      iconEl.innerHTML = `<span class="inline-flex items-center justify-center w-20 h-20 rounded-full border-4 border-brand-dark bg-white shadow-[4px_4px_0px_0px_rgba(26,18,11,1)]"><i class="${state.icon} text-3xl animate-bounce"></i></span>`;
    }
    if (statusEl) statusEl.textContent = state.text;
    if (progressEl) progressEl.style.width = `${state.progress}%`;

    if (logsEl) {
      const logLine = document.createElement('p');
      const now = new Date();
      logLine.className = 'text-brand-dark/80 text-xs border-l-2 border-brand-yellow pl-2';
      logLine.textContent = `[${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}] ${state.text}`;
      logsEl.appendChild(logLine);
      logsEl.scrollTop = logsEl.scrollHeight;
    }

    step++;
    if (step < TRACKER_STATES.length) {
      setTimeout(advanceStep, 2200);
    } else {
      if (doneBtn) doneBtn.classList.remove('hidden');
    }
  };

  advanceStep();
}
