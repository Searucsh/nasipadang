import { MOODS, LAUK_ITEMS, getFoodIconHtml, getMoodIconHtml } from '../data.js';

let activeMoodId = 'laper-gila'; // Default active mood
let onAddToCartCallback = null;

export function initMoods(elementId, addToCartCallback) {
  const container = document.getElementById(elementId);
  if (!container) return;
  onAddToCartCallback = addToCartCallback;

  render(container);
}

function render(container) {
  const activeMood = MOODS.find(m => m.id === activeMoodId);
  
  // Resolve items in this mood combo
  const comboItems = activeMood.combo.map(id => LAUK_ITEMS.find(item => item.id === id)).filter(Boolean);
  const totalPrice = comboItems.reduce((sum, item) => sum + item.price, 0);

  container.innerHTML = `
    <div class="space-y-8">
      
      <!-- Mood Selection Buttons Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        ${MOODS.map(mood => {
          const isActive = mood.id === activeMoodId;
          return `
            <button data-mood-id="${mood.id}" class="mood-btn p-4 border-2 border-brand-dark rounded-2xl transition-all duration-200 flex flex-col items-center justify-center space-y-3 select-none ${
              isActive 
                ? 'bg-brand-yellow translate-y-[-4px] shadow-neo border-brand-dark' 
                : 'bg-white hover:bg-neutral-50 shadow-sm'
            }">
              ${getMoodIconHtml(mood.id, 'w-16 h-16 text-3xl animate-pulse')}
              <span class="font-display font-black text-sm sm:text-base text-center leading-tight pt-1">${mood.title}</span>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Recommendation Display Card -->
      <div class="hand-drawn-card bg-white p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 border-brand-dark items-center animate-[fadeIn_0.3s_ease-out]">
        
        <!-- Details Column -->
        <div class="md:col-span-8 space-y-4">
          <div class="flex items-center space-x-3">
            ${getMoodIconHtml(activeMood.id, 'w-12 h-12 text-2xl')}
            <span class="font-display font-black text-brand-red text-sm uppercase tracking-wide">Rekomendasi Ter-Gokil</span>
          </div>

          <h3 class="text-2xl sm:text-3xl font-black uppercase leading-tight">${activeMood.title} Combo</h3>
          <p class="text-brand-dark/70 font-medium text-sm sm:text-base">${activeMood.subtitle}</p>

          <!-- Combo Items List -->
          <div class="flex flex-wrap gap-2 pt-2">
            ${comboItems.map(item => `
              <span class="bg-brand-cream border-2 border-brand-dark pl-1.5 pr-3.5 py-1 rounded-full text-xs font-bold flex items-center gap-2 shadow-[2px_2px_0px_0px_rgba(26,18,11,1)]">
                ${getFoodIconHtml(item.id, 'w-6 h-6 text-xs')}
                <span>${item.name}</span>
              </span>
            `).join('')}
          </div>

          <!-- Humorous warning / Note -->
          <div class="bg-brand-green/10 border-2 border-brand-green/20 p-4 rounded-xl text-brand-green font-handwritten text-lg font-bold">
            💡 Catatan Koki: "${activeMood.note}"
          </div>
        </div>

        <!-- Call to Action Column -->
        <div class="md:col-span-4 border-t-2 md:border-t-0 md:border-l-2 border-brand-dark/10 pt-6 md:pt-0 md:pl-8 text-center md:text-left space-y-4 flex flex-col justify-center">
          
          <div class="space-y-1">
            <span class="text-xs font-bold uppercase text-brand-dark/50">Total Hemat Combo:</span>
            <div class="text-3xl font-display font-black text-brand-red">
              Rp ${totalPrice.toLocaleString()}
            </div>
          </div>

          <button id="add-mood-combo-btn" class="w-full hand-drawn-button bg-brand-red text-white py-3.5 font-display font-black uppercase text-base tracking-wide flex items-center justify-center space-x-2 animate-[pulse_2s_infinite]">
            <span>Sikat Combo Ini!</span>
            <i class="fa-solid fa-cart-shopping"></i>
          </button>

        </div>

      </div>

    </div>
  `;

  attachEvents(container);
}

function attachEvents(container) {
  // Mood buttons
  container.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      activeMoodId = e.currentTarget.getAttribute('data-mood-id');
      render(container);
    });
  });

  // Add Combo to Cart
  const addBtn = container.querySelector('#add-mood-combo-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const activeMood = MOODS.find(m => m.id === activeMoodId);
      const comboItems = activeMood.combo.map(id => LAUK_ITEMS.find(item => item.id === id)).filter(Boolean);
      const totalPrice = comboItems.reduce((sum, item) => sum + item.price, 0);

      const itemToCart = {
        id: `mood-${activeMood.id}-${Date.now()}`,
        name: `Combo ${activeMood.title}`,
        price: totalPrice,
        type: 'mood',
        items: comboItems,
        spiceLevel: activeMood.id === 'laper-gila' ? 4 : 2, // default level for theme
        quantity: 1
      };

      if (onAddToCartCallback) {
        onAddToCartCallback(itemToCart);
        alert(`Bungkus! Combo ${activeMood.title} berhasil masuk ke box lo 🍱`);
      }
    });
  }
}
