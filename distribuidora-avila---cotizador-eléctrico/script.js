/**
 * Distribuidora Avila - Lógica de Negocio (Vanilla JS)
 */

const PRODUCTS = [
  { id: 1, name: "Cable Cobre #12 AWG", price: 450, unit: "Rollo", image: "https://picsum.photos/seed/cable12/400/300", category: "Conductores" },
  { id: 2, name: "Interruptor Térmico 20A", price: 35, unit: "Unidad", image: "https://picsum.photos/seed/termico/400/300", category: "Protección" },
  { id: 3, name: "Panel LED 18W Redondo", price: 28, unit: "Unidad", image: "https://picsum.photos/seed/led18/400/300", category: "Iluminación" },
  { id: 4, name: "Caja de Paso 10x10", price: 12, unit: "Unidad", image: "https://picsum.photos/seed/caja/400/300", category: "Accesorios" },
  { id: 5, name: "Cable Cobre #14 AWG", price: 380, unit: "Rollo", image: "https://picsum.photos/seed/cable14/400/300", category: "Conductores" },
  { id: 6, name: "Diferencial 2x40A 30mA", price: 120, unit: "Unidad", image: "https://picsum.photos/seed/diferencial/400/300", category: "Protección" },
  { id: 7, name: "Reflector LED 50W", price: 85, unit: "Unidad", image: "https://picsum.photos/seed/reflector/400/300", category: "Iluminación" },
  { id: 8, name: "Tubo Corrugado 3/4\"", price: 85, unit: "Rollo 50m", image: "https://picsum.photos/seed/tubo/400/300", category: "Canalización" }
];

let cart = [];

// Icons as SVG strings
const ICONS = {
  chevronRight: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  shoppingCart: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>',
  trash: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>'
};

// DOM Elements
const navbar = document.getElementById('navbar');
const navLogoText = document.getElementById('nav-logo-text');
const navLinks = document.querySelectorAll('.nav-link');
const productsGrid = document.getElementById('products-grid');
const cartBadge = document.getElementById('cart-badge');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotal = document.getElementById('cart-total');
const openCartBtn = document.getElementById('open-cart-btn');
const mobileCartBtn = document.getElementById('mobile-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartOverlay = document.getElementById('cart-overlay');
const sendWhatsAppBtn = document.getElementById('send-whatsapp-btn');

// Initialize Products
function renderProducts() {
  if (!productsGrid) return;
  productsGrid.innerHTML = PRODUCTS.map(product => `
    <div class="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group transition-all hover:-translate-y-2">
      <div class="relative h-56 overflow-hidden">
        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div class="absolute top-4 left-4">
          <span class="bg-white/90 backdrop-blur-sm text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
            ${product.category}
          </span>
        </div>
      </div>
      <div class="p-6">
        <h3 class="font-bold text-lg mb-2 text-slate-800">${product.name}</h3>
        <div class="flex items-baseline space-x-1 mb-6">
          <span class="text-2xl font-black text-blue-600">Bs. ${product.price}</span>
          <span class="text-slate-400 text-sm">/ ${product.unit}</span>
        </div>
        <button data-add-id="${product.id}" class="add-to-cart-btn w-full bg-slate-50 text-slate-900 py-3 rounded-2xl font-bold hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center group/btn">
          Agregar a Lista
          <span class="ml-1 group-hover:translate-x-1 transition-transform">${ICONS.chevronRight}</span>
        </button>
      </div>
    </div>
  `).join('');
}

// Cart Logic
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === parseInt(id));
  if (product) {
    cart.push(product);
    updateCartUI();
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  // Badge
  if (cart.length > 0) {
    cartBadge.classList.remove('hidden');
    cartBadge.innerText = cart.length;
  } else {
    cartBadge.classList.add('hidden');
  }

  // Items
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="text-center py-12">
        <div class="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <span class="text-slate-300">${ICONS.shoppingCart}</span>
        </div>
        <p class="text-slate-500 font-medium italic">Tu lista está vacía.</p>
      </div>
    `;
    sendWhatsAppBtn.setAttribute('disabled', 'true');
    sendWhatsAppBtn.classList.add('opacity-50', 'cursor-not-allowed');
  } else {
    cartItemsContainer.innerHTML = cart.map((item, index) => `
      <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl mb-4">
        <div class="flex items-center space-x-4">
          <img src="${item.image}" alt="${item.name}" class="w-12 h-12 rounded-xl object-cover" />
          <div>
            <p class="font-bold text-slate-800">${item.name}</p>
            <p class="text-xs text-slate-400">Bs. ${item.price} / ${item.unit}</p>
          </div>
        </div>
        <button data-remove-index="${index}" class="remove-from-cart-btn p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
          ${ICONS.trash}
        </button>
      </div>
    `).join('');
    sendWhatsAppBtn.removeAttribute('disabled');
    sendWhatsAppBtn.classList.remove('opacity-50', 'cursor-not-allowed');
  }

  // Total
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.innerText = `Bs. ${total}`;
}

// Event Delegation for Cart Actions
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('.add-to-cart-btn');
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
    return;
  }

  const removeBtn = e.target.closest('.remove-from-cart-btn');
  if (removeBtn) {
    removeFromCart(parseInt(removeBtn.dataset.removeIndex));
    return;
  }
});

// Scroll Effects
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('bg-white/80', 'backdrop-blur-md', 'shadow-sm', 'py-3');
    navbar.classList.remove('bg-transparent', 'py-5');
    navLogoText.classList.add('text-slate-900');
    navLogoText.classList.remove('text-blue-900', 'md:text-white');
    navLinks.forEach(link => {
      link.classList.add('text-slate-600', 'hover:text-blue-600');
      link.classList.remove('text-white/80', 'hover:text-white');
    });
  } else {
    navbar.classList.remove('bg-white/80', 'backdrop-blur-md', 'shadow-sm', 'py-3');
    navbar.classList.add('bg-transparent', 'py-5');
    navLogoText.classList.remove('text-slate-900');
    navLogoText.classList.add('text-blue-900', 'md:text-white');
    navLinks.forEach(link => {
      link.classList.remove('text-slate-600', 'hover:text-blue-600');
      link.classList.add('text-white/80', 'hover:text-white');
    });
  }
});

// Modal Handlers
function toggleCart(show) {
  if (show) {
    cartModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  } else {
    cartModal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }
}

if (openCartBtn) openCartBtn.addEventListener('click', () => toggleCart(true));
if (mobileCartBtn) mobileCartBtn.addEventListener('click', () => toggleCart(true));
if (closeCartBtn) closeCartBtn.addEventListener('click', () => toggleCart(false));
if (cartOverlay) cartOverlay.addEventListener('click', () => toggleCart(false));

// WhatsApp Handler
if (sendWhatsAppBtn) {
  sendWhatsAppBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    
    let message = "Hola Distribuidora Avila, quisiera una cotización por los siguientes productos:\n\n";
    
    const counts = cart.reduce((acc, item) => {
      acc[item.name] = (acc[item.name] || 0) + 1;
      return acc;
    }, {});

    Object.entries(counts).forEach(([name, count]) => {
      const product = cart.find(p => p.name === name);
      message += `• ${count}x ${name} (Bs. ${product.price} c/u)\n`;
    });
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `\n*TOTAL ESTIMADO: Bs. ${total}*`;
    message += "\n\n¿Tienen stock disponible? ¿Pueden hacerme un descuento por volumen?";
    
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/59162398527?text=${encoded}`, '_blank');
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
});
