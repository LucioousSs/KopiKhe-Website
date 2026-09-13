// ===========================
// CART MODULE (localStorage)
// ===========================

const STORAGE_KEY = "kopikhe_cart";

function getCart() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  window.updateCartBadge();
}

function addToCart(product) {
  const cart = getCart();
  cart.push(product);
  saveCart(cart);
  window.showToast(`${product.title} berhasil ditambahkan!`);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  window.showToast("Item dihapus dari keranjang.");
}

function clearCart() {
  saveCart([]);
}

function getTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.price, 0);
}

// Export for module use
export { getCart, addToCart, removeFromCart, clearCart, getTotal };

// Also expose globally for inline onclick
window.kopikheCart = { addToCart, removeFromCart, clearCart, getTotal, getCart };
