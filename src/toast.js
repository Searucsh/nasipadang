// src/toast.js
export const toastContainerId = 'toast-container';

function ensureContainer() {
  let container = document.getElementById(toastContainerId);
  if (!container) {
    container = document.createElement('div');
    container.id = toastContainerId;
    container.className = 'fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none';
    document.body.appendChild(container);
  }
  return container;
}

/**
 * Show a custom toast notification.
 * @param {string} message - Message text.
 * @param {'info'|'success'|'error'} type - Visual style.
 * @param {number} duration - Milliseconds before auto‑hide.
 */
export function showToast(message, type = 'info', duration = 3000) {
  const container = ensureContainer();
  const toast = document.createElement('div');
  toast.className = `hand-drawn-card px-4 py-2 shadow-neo border-2 border-brand-dark bg-white text-brand-dark font-display font-medium pointer-events-auto transition-opacity duration-300 ${type === 'success' ? 'bg-brand-green text-white' : ''} ${type === 'error' ? 'bg-brand-red text-white' : ''} ${type === 'info' ? 'bg-brand-yellow text-black' : ''}`.trim();
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}
