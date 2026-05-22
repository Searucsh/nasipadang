import { LAUK_ITEMS, getFoodIconHtml } from '../data.js';

// ─── State ────────────────────────────────────────────────────────────────────

let currentBox = {
  rice: null,
  main: null,
  side: null,
  veggies: [],
  sambal: null,
  spiceLevel: 3,
};

const STEPS = ['rice', 'main', 'side', 'veggie', 'sambal'];

const SPICE_LEVELS = [
  { level: 1, name: 'Cupu (Gen Z Level) <i class="fa-solid fa-egg ml-1 text-xs"></i>', desc: 'Aman buat lambung sensitif, ga bikin keringetan.', color: 'bg-green-50 text-green-700' },
  { level: 2, name: 'Pedas Manis Manja <i class="fa-solid fa-heart ml-1 text-xs text-brand-red"></i>', desc: 'Ada sengatannya dikit, kayak chat didelete doi.', color: 'bg-yellow-50 text-yellow-700' },
  { level: 3, name: 'Berkeringat Sehat <i class="fa-solid fa-fire ml-1 text-xs text-brand-red"></i>', desc: 'Porsi pedas standar Uda Minang. Pas & mantap!', color: 'bg-orange-50 text-orange-700' },
  { level: 4, name: 'Nangis Estetik <i class="fa-solid fa-face-sad-tear ml-1 text-xs"></i>', desc: 'Air mata netes tapi tetep kunyah terus demi gengsi.', color: 'bg-red-50 text-red-600' },
  { level: 5, name: 'UGD Ready / Menghadap Yang Kuasa <i class="fa-solid fa-skull-crossbones ml-1 text-xs text-brand-red"></i>', desc: 'Cabai setan rawit merah fullpower. Risiko tanggung sendiri!', color: 'bg-red-100 text-red-800' },
];

let activeTab = 'rice';
let onAddToCartCallback = null;

// ─── Public Init ──────────────────────────────────────────────────────────────

export function initCustomBox(elementId, addToCartCallback) {
  const container = document.getElementById(elementId);
  if (!container) return;
  onAddToCartCallback = addToCartCallback;

  // Sensible defaults so the preview isn't empty on load
  currentBox.rice = LAUK_ITEMS.find(i => i.id === 'nasi-putih');
  currentBox.veggies = [LAUK_ITEMS.find(i => i.id === 'kuah-trio')];

  render(container);
}

// ─── Render ───────────────────────────────────────────────────────────────────

function render(container) {
  const total = calculateTotal();
  const progressPct = ((STEPS.indexOf(activeTab) + 1) / STEPS.length) * 100;

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

      <!-- ── Left: Selector ── -->
      <div class="lg:col-span-8 space-y-6">

        <!-- Tab Buttons -->
        <div class="flex overflow-x-auto pb-2 border-b-2 border-brand-dark/10 gap-2">
          ${STEPS.map((step, i) => {
            const labels = [
              '<i class="fa-solid fa-bowl-rice mr-1.5 text-brand-green"></i> 1. Nasi',
              '<i class="fa-solid fa-meat-slice mr-1.5 text-brand-brown"></i> 2. Lauk',
              '<i class="fa-solid fa-egg mr-1.5 text-brand-yellow"></i> 3. Pendamping',
              '<i class="fa-solid fa-utensils mr-1.5 text-brand-green"></i> 4. Sayur',
              '<i class="fa-solid fa-pepper-hot mr-1.5 text-brand-red"></i> 5. Sambal'
            ];
            const active = activeTab === step;
            return `<button data-tab="${step}"
              class="tab-btn shrink-0 font-display font-bold px-4 py-2 border-2 border-brand-dark rounded-xl transition-all duration-150
                ${active ? 'bg-brand-dark text-brand-cream -translate-y-0.5 shadow-neo' : 'bg-white text-brand-dark hover:bg-neutral-50'}">
              ${labels[i]}
            </button>`;
          }).join('')}
        </div>

        <!-- Progress Bar -->
        <div class="w-full bg-neutral-200 border-2 border-brand-dark h-3 rounded-full overflow-hidden">
          <div class="bg-brand-green h-full transition-all duration-300" style="width:${progressPct}%"></div>
        </div>

        <!-- Item Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2 pb-4">
          ${renderItemCards()}
          ${activeTab === 'sambal' ? renderSpiceSelector() : ''}
        </div>

        <!-- Prev / Next Navigation -->
        <div class="flex justify-between items-center pt-4 border-t-2 border-brand-dark/10">
          <button id="box-prev-btn"
            class="hand-drawn-button bg-white text-brand-dark font-display font-bold py-2.5 px-6
              ${activeTab === 'rice' ? 'opacity-40 pointer-events-none' : ''}">
            <i class="fa-solid fa-chevron-left mr-2"></i>Kembali
          </button>
          ${activeTab !== 'sambal'
            ? `<button id="box-next-btn" class="hand-drawn-button bg-brand-yellow text-brand-dark font-display font-black py-2.5 px-6">
                Lanjut <i class="fa-solid fa-chevron-right ml-2"></i>
              </button>`
            : `<button id="box-add-footer-btn" class="hand-drawn-button bg-brand-red text-white font-display font-black py-2.5 px-6">
                Masukkan ke Box! 🍱
              </button>`
          }
        </div>
      </div>

      <!-- ── Right: Live Preview ── -->
      <div class="lg:col-span-4 bg-white hand-drawn-card border-brand-dark shadow-neo p-6 space-y-5">

        <div class="text-center border-b-2 border-brand-dark/10 pb-4">
          <h3 class="font-display font-black text-xl uppercase">Preview Box Lo 🍱</h3>
          <span class="font-handwritten text-brand-red text-lg font-bold">Custom Padang Box</span>
        </div>

        <!-- Visual Stack -->
        <div class="h-56 bg-brand-cream/40 border-2 border-dashed border-brand-dark rounded-xl relative flex flex-col justify-end items-center overflow-hidden p-4">
          <div class="w-full flex flex-col items-center justify-end z-10 space-y-2">
            ${buildVisualStack()}
          </div>
          ${isBoxEmpty() ? `
            <div class="absolute inset-0 flex flex-col items-center justify-center text-brand-dark/40 font-display font-bold text-center p-4">
              <i class="fa-solid fa-utensils text-4xl mb-2"></i><span>Box masih kosong!</span>
            </div>` : ''}
        </div>

        <!-- Item List -->
        <div class="space-y-1.5 text-sm font-semibold max-h-36 overflow-y-auto">
          <div class="text-[10px] uppercase text-brand-dark/40 border-b border-brand-dark/5 pb-1">Detail Isi:</div>
          ${currentBox.rice       ? `<div class="flex justify-between items-center py-1 border-b border-brand-dark/5">
              <span class="flex items-center gap-2">
                ${getFoodIconHtml(currentBox.rice.id, 'w-6 h-6 text-[10px]')}
                <span>${currentBox.rice.name}</span>
              </span>
              <span class="text-brand-dark/50">Rp ${currentBox.rice.price.toLocaleString()}</span>
            </div>` : ''}
          ${currentBox.main       ? `<div class="flex justify-between items-center py-1 border-b border-brand-dark/5">
              <span class="flex items-center gap-2">
                ${getFoodIconHtml(currentBox.main.id, 'w-6 h-6 text-[10px]')}
                <span>${currentBox.main.name}</span>
              </span>
              <span class="text-brand-dark/50">Rp ${currentBox.main.price.toLocaleString()}</span>
            </div>` : ''}
          ${currentBox.side       ? `<div class="flex justify-between items-center py-1 border-b border-brand-dark/5">
              <span class="flex items-center gap-2">
                ${getFoodIconHtml(currentBox.side.id, 'w-6 h-6 text-[10px]')}
                <span>${currentBox.side.name}</span>
              </span>
              <span class="text-brand-dark/50">Rp ${currentBox.side.price.toLocaleString()}</span>
            </div>` : ''}
          ${currentBox.veggies.map(v => `<div class="flex justify-between items-center py-1 border-b border-brand-dark/5">
              <span class="flex items-center gap-2">
                ${getFoodIconHtml(v.id, 'w-6 h-6 text-[10px]')}
                <span>${v.name}</span>
              </span>
              <span class="text-brand-dark/50">Rp ${v.price.toLocaleString()}</span>
            </div>`).join('')}
          ${currentBox.sambal     ? `<div class="flex justify-between items-center py-1">
              <span class="flex items-center gap-2">
                ${getFoodIconHtml(currentBox.sambal.id, 'w-6 h-6 text-[10px]')}
                <span>${currentBox.sambal.name} (Lvl ${currentBox.spiceLevel})</span>
              </span>
              <span class="text-brand-dark/50">Rp ${currentBox.sambal.price.toLocaleString()}</span>
            </div>` : ''}
        </div>

        <!-- Total & CTA -->
        <div class="border-t-2 border-brand-dark/10 pt-4 space-y-3">
          <div class="flex justify-between font-display font-black text-xl">
            <span>Total:</span>
            <span class="text-brand-red">Rp ${total.toLocaleString()}</span>
          </div>
          <button id="box-add-direct-btn"
            class="w-full hand-drawn-button bg-brand-green text-white py-3.5 font-display font-black uppercase text-base tracking-wide flex items-center justify-center gap-2">
            <span>Masukkan ke Box!</span>
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>

      </div>
    </div>
  `;

  attachEvents(container);
}

// ─── Item Cards ───────────────────────────────────────────────────────────────

function renderItemCards() {
  const catMap = { rice: 'rice', main: 'main', side: 'side', veggie: 'veggie', sambal: 'sambal' };
  const items = LAUK_ITEMS.filter(i => i.category === catMap[activeTab]);

  return items.map(item => {
    const isSelected =
      activeTab === 'rice'   ? currentBox.rice?.id   === item.id :
      activeTab === 'main'   ? currentBox.main?.id   === item.id :
      activeTab === 'side'   ? currentBox.side?.id   === item.id :
      activeTab === 'veggie' ? currentBox.veggies.some(v => v.id === item.id) :
      activeTab === 'sambal' ? currentBox.sambal?.id === item.id : false;

    return `
      <div data-item-id="${item.id}"
        class="item-card bg-white border-2 border-brand-dark p-4 rounded-2xl flex flex-col justify-between cursor-pointer transition-all duration-150 hover:border-brand-red
          ${isSelected ? 'ring-4 ring-brand-yellow/50 bg-brand-yellow/5 border-brand-yellow' : ''}">
        <div class="space-y-1.5">
          <div class="flex justify-between items-start">
            ${getFoodIconHtml(item.id, 'w-10 h-10 text-lg')}
            <span class="font-display font-black text-brand-red text-sm">Rp ${item.price.toLocaleString()}</span>
          </div>
          <h4 class="font-display font-extrabold text-base leading-tight">${item.name}</h4>
          <p class="text-xs text-brand-dark/70 font-medium leading-relaxed">${item.desc}</p>
        </div>
        <div class="flex flex-wrap gap-1 mt-2">
          ${item.spicy > 0 ? `<span class="bg-brand-red/10 text-brand-red text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><i class="fa-solid fa-pepper-hot"></i> Pedas Lvl ${item.spicy}</span>` : ''}
          ${(item.facts || []).slice(0,1).map(f => `<span class="bg-brand-green/10 text-brand-green text-[10px] font-bold px-2 py-0.5 rounded-full">✓ ${f}</span>`).join('')}
        </div>
      </div>`;
  }).join('');
}

// ─── Spice Selector (shown when tab === sambal) ───────────────────────────────

function renderSpiceSelector() {
  const lvl = SPICE_LEVELS.find(l => l.level === currentBox.spiceLevel) || SPICE_LEVELS[2];
  return `
    <div class="col-span-1 sm:col-span-2 bg-white border-2 border-brand-dark p-6 rounded-2xl space-y-5">
      <div class="text-center">
        <h4 class="font-display font-black text-lg uppercase">🔥 Seberapa Berani Level Pedas Lo?</h4>
        <p class="text-sm text-brand-dark/60">Sesuaikan dengan ketahanan perut lo hari ini.</p>
      </div>
      <div class="space-y-2">
        <div class="flex justify-between text-xs font-display font-black text-brand-dark/50 px-1">
          <span>Level 1 <i class="fa-solid fa-face-smile text-green-500"></i></span>
          <span>Level 3 <i class="fa-solid fa-face-surprise text-amber-500"></i></span>
          <span>Level 5 <i class="fa-solid fa-skull text-brand-red"></i></span>
        </div>
        <input type="range" id="spice-slider" min="1" max="5" value="${currentBox.spiceLevel}"
          class="w-full h-4 bg-neutral-200 border-2 border-brand-dark rounded-lg appearance-none cursor-pointer accent-brand-red outline-none" />
      </div>
      <div id="spice-info" class="border-2 border-brand-dark p-4 rounded-xl text-center ${lvl.color} transition-all duration-300">
        <span class="font-display font-black text-xl block">${lvl.name}</span>
        <p class="text-xs font-semibold mt-1 opacity-80">${lvl.desc}</p>
      </div>
    </div>`;
}

// ─── Visual Stack ─────────────────────────────────────────────────────────────

function buildVisualStack() {
  const layers = [];
  if (currentBox.rice)             layers.push({ itemId: currentBox.rice.id, label: currentBox.rice.name, color: 'bg-white', w: 'w-48' });
  currentBox.veggies.forEach(v => layers.push({ itemId: v.id, label: v.name, color: 'bg-brand-green/20', w: 'w-44' }));
  if (currentBox.side)             layers.push({ itemId: currentBox.side.id, label: currentBox.side.name, color: 'bg-brand-yellow/30', w: 'w-40' });
  if (currentBox.main)             layers.push({ itemId: currentBox.main.id, label: currentBox.main.name, color: 'bg-brand-red/10', w: 'w-36' });
  if (currentBox.sambal)           layers.push({ itemId: currentBox.sambal.id, label: `Sambal Lvl ${currentBox.spiceLevel}`, color: currentBox.sambal.id === 'sambal-ijo' ? 'bg-brand-green/40' : 'bg-brand-red/30', w: 'w-28' });

  return layers.map((l, i) => `
    <div class="${l.w} h-8 ${l.color} border-2 border-brand-dark rounded-full flex items-center justify-center gap-1.5 text-[11px] font-bold shadow-sm relative group"
      style="z-index:${(i+1)*5}">
      ${getFoodIconHtml(l.itemId, 'w-5 h-5 text-[9px] border')}
      <span class="truncate max-w-[90px]">${l.label}</span>
    </div>`).join('');
}

function isBoxEmpty() {
  return !currentBox.rice && !currentBox.main && !currentBox.side && currentBox.veggies.length === 0 && !currentBox.sambal;
}

function calculateTotal() {
  return [currentBox.rice, currentBox.main, currentBox.side, ...currentBox.veggies, currentBox.sambal]
    .filter(Boolean)
    .reduce((sum, item) => sum + item.price, 0);
}

// ─── Add to Cart Logic ────────────────────────────────────────────────────────

function handleAddToCart(container) {
  if (!currentBox.rice) {
    alert('Pilih nasi dulu bro! Masa makan lauknya doang 😂'); activeTab = 'rice'; render(container); return;
  }
  if (!currentBox.main) {
    alert('Pilih lauk utama dulu ya (Rendang, Ayam Gulai, dll)!'); activeTab = 'main'; render(container); return;
  }

  const items = [currentBox.rice, currentBox.main, currentBox.side, ...currentBox.veggies, currentBox.sambal].filter(Boolean);

  onAddToCartCallback?.({
    id: `custom-${Date.now()}`,
    name: `Padang Box Kustom (Lvl ${currentBox.spiceLevel})`,
    price: calculateTotal(),
    type: 'custom',
    spiceLevel: currentBox.spiceLevel,
    items,
    quantity: 1,
  });

  // Reset to defaults
  currentBox = {
    rice: LAUK_ITEMS.find(i => i.id === 'nasi-putih'),
    main: null, side: null,
    veggies: [LAUK_ITEMS.find(i => i.id === 'kuah-trio')],
    sambal: null, spiceLevel: 3,
  };
  activeTab = 'rice';
  render(container);
  alert('Mantap! Custom Box berhasil masuk ke belanjaan lo 🍱🔥');
}

// ─── Event Wiring ─────────────────────────────────────────────────────────────

function attachEvents(container) {
  // Tabs
  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', e => { activeTab = e.currentTarget.dataset.tab; render(container); });
  });

  // Item cards
  container.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', e => {
      const item = LAUK_ITEMS.find(i => i.id === e.currentTarget.dataset.itemId);
      if (!item) return;
      if      (activeTab === 'rice')   currentBox.rice   = currentBox.rice?.id   === item.id ? null : item;
      else if (activeTab === 'main')   currentBox.main   = currentBox.main?.id   === item.id ? null : item;
      else if (activeTab === 'side')   currentBox.side   = currentBox.side?.id   === item.id ? null : item;
      else if (activeTab === 'sambal') currentBox.sambal = currentBox.sambal?.id === item.id ? null : item;
      else if (activeTab === 'veggie') {
        const idx = currentBox.veggies.findIndex(v => v.id === item.id);
        idx >= 0 ? currentBox.veggies.splice(idx, 1) : currentBox.veggies.push(item);
      }
      render(container);
    });
  });

  // Prev / Next
  container.querySelector('#box-prev-btn')?.addEventListener('click', () => {
    const idx = STEPS.indexOf(activeTab);
    if (idx > 0) { activeTab = STEPS[idx - 1]; render(container); }
  });
  container.querySelector('#box-next-btn')?.addEventListener('click', () => {
    const idx = STEPS.indexOf(activeTab);
    if (idx < STEPS.length - 1) { activeTab = STEPS[idx + 1]; render(container); }
  });

  // Add to cart (two buttons)
  container.querySelector('#box-add-footer-btn')?.addEventListener('click', () => handleAddToCart(container));
  container.querySelector('#box-add-direct-btn')?.addEventListener('click', () => handleAddToCart(container));

  // Spice slider (live update without full re-render)
  container.querySelector('#spice-slider')?.addEventListener('input', e => {
    currentBox.spiceLevel = parseInt(e.target.value);
    const lvl = SPICE_LEVELS.find(l => l.level === currentBox.spiceLevel) || SPICE_LEVELS[2];
    const infoEl = container.querySelector('#spice-info');
    if (infoEl) {
      infoEl.className = `border-2 border-brand-dark p-4 rounded-xl text-center ${lvl.color} transition-all duration-300`;
      infoEl.innerHTML = `<span class="font-display font-black text-xl block">${lvl.name}</span>
                          <p class="text-xs font-semibold mt-1 opacity-80">${lvl.desc}</p>`;
    }
    // Update right-side preview
    const previewStack = container.querySelector('.lg\\:col-span-4');
    if (previewStack) {
      const sambalLine = previewStack.querySelector('[data-sambal-preview]');
      if (sambalLine) sambalLine.textContent = currentBox.sambal
        ? `🌶️ ${currentBox.sambal.name} (Lvl ${currentBox.spiceLevel})`
        : '';
    }
  });
}
