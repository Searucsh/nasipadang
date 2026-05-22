import './style.css';
import { initCustomBox } from './components/customBox.js';
import { initMoods } from './components/moods.js';
import { initQuiz } from './components/quiz.js';
import { initCart, addToCart } from './components/cart.js';
import { PRESET_COMBOS, LAUK_ITEMS, getFoodIconHtml } from './data.js';

// ─── Bootstrap ────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initCart();
  renderCombos();
  initCustomBox('custom-box-app-root', addToCart);
  initMoods('mood-app-root', addToCart);
  initQuiz('quiz-app-root');
  setupMobileMenu();
  setupScrollReveal();
  setupSmoothNavLinks();
});

// ─── Preset Combos Grid ───────────────────────────────────────────────────────

function renderCombos() {
  const grid = document.getElementById('combos-grid');
  if (!grid) return;

  const BADGE_COLORS = [
    'bg-brand-yellow text-brand-dark',
    'bg-brand-green text-white',
    'bg-brand-red text-white',
  ];

  const BADGE_CONFIGS = {
    'paket-kos': { text: 'Best Value', icon: 'fa-solid fa-tags' },
    'paket-kantor': { text: 'Overtime Fuel', icon: 'fa-solid fa-briefcase' },
    'paket-sultan': { text: 'Masterclass Combo', icon: 'fa-solid fa-crown' }
  };

  grid.innerHTML = PRESET_COMBOS.map((combo, idx) => {
    const comboItems = combo.items
      .map(id => LAUK_ITEMS.find(i => i.id === id))
      .filter(Boolean);

    const config = BADGE_CONFIGS[combo.id] || { text: combo.badge, icon: 'fa-solid fa-star' };

    return `
      <div class="hand-drawn-card bg-white border-brand-dark flex flex-col p-6 space-y-4 h-full">

        <!-- Badge & Name -->
        <div class="space-y-2">
          <span class="sketch-badge ${BADGE_COLORS[idx % BADGE_COLORS.length]} text-xs font-display font-black px-3 py-1 uppercase tracking-wider inline-block">
            <i class="${config.icon} mr-1.5"></i>${config.text}
          </span>
          <h3 class="text-xl font-black uppercase leading-tight">${combo.name}</h3>
        </div>

        <!-- Lauk chips -->
        <div class="flex flex-wrap gap-1.5 flex-1">
          ${comboItems.map(item => `
            <span class="bg-brand-cream border border-brand-dark/30 text-[11px] font-semibold pl-1 pr-2.5 py-0.5 rounded-full flex items-center gap-1.5">
              ${getFoodIconHtml(item.id, 'w-5 h-5 text-[9px] border')}
              <span>${item.name}</span>
            </span>
          `).join('')}
        </div>

        <!-- Desc -->
        <p class="text-sm text-brand-dark/70 font-medium leading-relaxed">${combo.desc}</p>

        <!-- Tagline (handwritten feel) -->
        <p class="font-handwritten text-lg text-brand-red font-bold">"${combo.tagline}"</p>

        <!-- Price + CTA -->
        <div class="border-t-2 border-brand-dark/10 pt-4 flex items-center justify-between">
          <div>
            <span class="text-2xl font-display font-black text-brand-dark">Rp ${combo.price.toLocaleString()}</span>
          </div>
          <button
            data-combo-id="${combo.id}"
            class="add-combo-btn hand-drawn-button bg-brand-red text-white px-5 py-2.5 font-display font-black text-sm uppercase tracking-wide"
          >
            Ambil! <i class="fa-solid fa-bag-shopping ml-1"></i>
          </button>
        </div>

      </div>
    `;
  }).join('');

  // Wire up add-to-cart
  grid.querySelectorAll('.add-combo-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const comboId = e.currentTarget.getAttribute('data-combo-id');
      const combo = PRESET_COMBOS.find(c => c.id === comboId);
      if (!combo) return;

      const comboItems = combo.items
        .map(id => LAUK_ITEMS.find(i => i.id === id))
        .filter(Boolean);

      addToCart({
        id: `preset-${combo.id}`,
        name: combo.name,
        price: combo.price,
        type: 'preset',
        items: comboItems,
        spiceLevel: null,
        quantity: 1,
      });

      // Visual feedback on button
      const original = e.currentTarget.innerHTML;
      e.currentTarget.innerHTML = 'Masuk Box! ✅';
      e.currentTarget.disabled = true;
      setTimeout(() => {
        e.currentTarget.innerHTML = original;
        e.currentTarget.disabled = false;
      }, 1800);
    });
  });
}

// ─── Mobile Menu Toggle ───────────────────────────────────────────────────────

function setupMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = !menu.classList.contains('hidden');
    menu.classList.toggle('hidden', isOpen);
    btn.querySelector('i').className = isOpen
      ? 'fa-solid fa-bars'
      : 'fa-solid fa-xmark';
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      btn.querySelector('i').className = 'fa-solid fa-bars';
    });
  });
}

// ─── Smooth-scroll for anchor links ──────────────────────────────────────────

function setupSmoothNavLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// ─── Scroll Reveal (Intersection Observer) ────────────────────────────────────

function setupScrollReveal() {
  // Add initial hidden state via JS so non-JS users still see content
  const revealTargets = document.querySelectorAll(
    'section, .hand-drawn-card, footer'
  );

  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.55s ease-out, transform 0.55s ease-out';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  revealTargets.forEach(el => observer.observe(el));
}
