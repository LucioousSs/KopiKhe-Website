// ===========================
// PRODUCT PAGE JS
// ===========================

import { getCart, addToCart, removeFromCart, clearCart, getTotal } from "../cart.js";

// Product data
const products = [
  {
    id: 1,
    title: "Arabika",
    category: "Arabika",
    subtitle: "Biji kopi Arabika populer karena rasa lembut, kaya nuansa, dan tingkat keasaman nyaman.",
    price: 27500,
    rating: 4.8,
    image: "https://media.istockphoto.com/id/1195093553/id/foto/biji-kopi-arabika-panggang-coklat-dan-hitam-biji-kopi-panggang-tumbuk-adalah-bahan-espresso.jpg?s=170667a&w=0&k=20&c=5GH5I41U0VLfqIZMCqflsqA3_KtQAaVOm29aguM_aU8=",
  },
  {
    id: 2,
    title: "Robusta",
    category: "Robusta",
    subtitle: "Profil rasa kuat, berani, serta kadar kafein lebih tinggi. Cocok untuk espresso.",
    price: 37500,
    rating: 4.9,
    image: "https://1.bp.blogspot.com/-fG9GhClhfw4/XqnS40ad3RI/AAAAAAAAGW4/KghoGqPAcswPRejRzbEeFzzf6I57LllkQCLcBGAsYHQ/s1600/89439593_110288100592772_7966673711375843328_o.jpg",
  },
  {
    id: 3,
    title: "Liberika",
    category: "Specialty",
    subtitle: "Aroma nangka khas dan rasa 'smoky'. Pilihan unik bagi petualang rasa.",
    price: 45000,
    rating: 4.5,
    image: "https://nakny.id/wp-content/uploads/2025/11/Liberica-Coffee.webp",
  },
  {
    id: 4,
    title: "Excelsa",
    category: "Specialty",
    subtitle: "Rasa asam buah segar dan kompleks. Memberikan dimensi baru pada blend kopi.",
    price: 52500,
    rating: 4.7,
    image: "https://nakny.id/wp-content/uploads/2025/11/Excelsa-Coffee.webp",
  },
  {
    id: 5,
    title: "Typica",
    category: "Arabika",
    subtitle: "Leluhur kopi Arabika dengan rasa bersih, manis, dan body yang sangat baik.",
    price: 65000,
    rating: 4.9,
    image: "https://tse3.mm.bing.net/th/id/OIP.cn5NQLNYnsbaLqKVR-gEQgHaFh?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 6,
    title: "Bourbon",
    category: "Arabika",
    subtitle: "Rasa manis seperti karamel dan buah-buahan. Salah satu varietas Arabika terbaik.",
    price: 72500,
    rating: 4.6,
    image: "https://akcdn.detik.net.id/community/media/visual/2023/12/08/menggiling-biji-kopi.jpeg?w=700&q=90",
  },
  {
    id: 7,
    title: "Gayo",
    category: "Arabika",
    subtitle: "Kopi Gayo varietas Arabika unggulan dari Aceh dengan profil seimbang antara manis dan asam.",
    price: 77500,
    rating: 4.5,
    image: "https://azakopigayo.co.id/wp-content/uploads/2019/01/IMG_6066-e1555311834182.jpg",
  },
  {
    id: 8,
    title: "Lintong",
    category: "Arabika",
    subtitle: "Kopi Lintong menawarkan karakteristik body tebal dan profil rasa kaya dengan sentuhan rempah.",
    price: 82500,
    rating: 4.8,
    image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//101/MTA-52364567/sutoyo-coffee_kopi-arabika-lintong-250-gram-biji-dan-bubuk_full02.jpg",
  },
  {
    id: 9,
    title: "Kintamani",
    category: "Specialty",
    subtitle: "Kopi Kintamani menawarkan profil rasa cerah dan ringan dengan keasaman segar buah sitrus.",
    price: 87500,
    rating: 5.0,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTgBzoufMPubhBrsVXmAIDsHBVAeMELUG4Kg&s",
  },
  {
    id: 10,
    title: "Toraja",
    category: "Arabika",
    subtitle: "Kopi Toraja dikenal dengan profil rasa kompleks, body penuh, dan sentuhan aroma rempah.",
    price: 95000,
    rating: 4.7,
    image: "https://kopikita.id/wp-content/uploads/2024/10/unnamed-72.jpg",
  },
  {
    id: 11,
    title: "Mandailing",
    category: "Arabika",
    subtitle: "Kopi Mandailing dikenal dengan karakteristik body tebal serta aroma rempah yang kuat.",
    price: 112500,
    rating: 4.9,
    image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/110/MTA-175586744/magys_kopi-arabica-mandailing-mandheling-100-gr-biji-bubuk_full03.jpg",
  },
  {
    id: 12,
    title: "Luwak",
    category: "Specialty",
    subtitle: "Kopi Luwak diproses fermentasi alami, menghasilkan rasa halus, rendah asam, dan nuansa cokelat.",
    price: 225000,
    rating: 4.7,
    image: "https://richcreme.com/wp-content/uploads/2025/05/Header.webp",
  },
];

// DOM
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filterContainer = document.getElementById("filterContainer");
const cartToggle = document.getElementById("cartToggle");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cartItems");
const cartFooter = document.getElementById("cartFooter");

let currentFilter = "all";
let searchQuery = "";

// SVG icons
const icons = {
  plus: '<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  star: '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor" stroke="none"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  emptyCart: '<svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
};

function formatPrice(price) {
  return `Rp ${price.toLocaleString("id-ID")}`;
}

function getFilteredProducts() {
  return products.filter((p) => {
    const matchFilter = currentFilter === "all" || p.category === currentFilter;
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchFilter && matchSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="product__empty">
        ${icons.emptyCart}
        <p>Produk tidak ditemukan.</p>
      </div>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (item) => `
    <div class="product-card">
      <div class="product-card__image">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="product-card__rating">
          ${icons.star}
          <span>${item.rating}</span>
        </div>
      </div>
      <div class="product-card__body">
        <h3 class="product-card__title">${item.title}</h3>
        <p class="product-card__desc">${item.subtitle}</p>
        <div class="product-card__footer">
          <span class="product-card__price">${formatPrice(item.price)}/g</span>
          <button class="product-card__add" data-id="${item.id}" aria-label="Tambah ${item.title} ke keranjang">
            ${icons.plus}
          </button>
        </div>
      </div>
    </div>`
    )
    .join("");

  // Attach add to cart listeners
  productGrid.querySelectorAll(".product-card__add").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      const product = products.find((p) => p.id === id);
      if (product) addToCart(product);
    });
  });
}

// Search
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });
}

// Filter
if (filterContainer) {
  filterContainer.querySelectorAll(".product__filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterContainer.querySelector(".active").classList.remove("active");
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderProducts();
    });
  });
}

// Cart sidebar
function openCart() {
  renderCartSidebar();
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

function renderCartSidebar() {
  const cart = getCart();

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-sidebar__empty">
        ${icons.emptyCart}
        <p>Keranjang masih kosong</p>
      </div>`;
    cartFooter.innerHTML = "";
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item, i) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" class="cart-item__img" />
      <div class="cart-item__info">
        <div class="cart-item__title">${item.title}</div>
        <div class="cart-item__price">${formatPrice(item.price)}</div>
      </div>
      <button class="cart-item__remove" data-index="${i}" aria-label="Hapus ${item.title}">
        ${icons.trash}
      </button>
    </div>`
    )
    .join("");

  const total = getTotal();

  cartFooter.innerHTML = `
    <div class="cart-sidebar__total">
      <span>Total</span>
      <span>${formatPrice(total)}</span>
    </div>
    <button class="cart-sidebar__checkout" id="checkoutBtn">Pesan via WhatsApp</button>`;

  // Remove listeners
  cartItems.querySelectorAll(".cart-item__remove").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      removeFromCart(index);
      renderCartSidebar();
    });
  });

  // Checkout via WhatsApp
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const cart = getCart();
      let message = "Halo KopiKhe! Saya ingin pesan:\n\n";
      cart.forEach((item) => {
        message += `- ${item.title} = ${formatPrice(item.price)}\n`;
      });
      message += `\nTotal: ${formatPrice(total)}`;
      message += "\n\nTerima kasih!";

      const encoded = encodeURIComponent(message);
      window.open(`https://wa.me/6289767676969?text=${encoded}`, "_blank");

      clearCart();
      renderCartSidebar();
      closeCart();
      window.showToast("Pesanan berhasil dikirim ke WhatsApp!");
    });
  }
}

if (cartToggle) {
  cartToggle.addEventListener("click", openCart);
}
if (cartClose) {
  cartClose.addEventListener("click", closeCart);
}
if (cartOverlay) {
  cartOverlay.addEventListener("click", closeCart);
}

// Init
renderProducts();
