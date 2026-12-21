// 1. Khai báo mảng lưu giỏ hàng
let cart = [];

// 2. Lấy các phần tử trên HTML
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCart");

function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + " ₫";
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartCountEl) cartCountEl.textContent = totalItems;
  if (cartTotalEl) cartTotalEl.textContent = formatVND(totalPrice);
}

function addToCart(id, name, price) {
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }

  updateCartUI();
}

// Khớp với class="add-to-cart" trong HTML của bạn
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-to-cart, .btn-add-cart");
  if (!btn) return;

  const id = btn.dataset.id;
  const name = btn.dataset.name;
  const price = Number(btn.dataset.price);

  addToCart(id, name, price);
});

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", () => {
    cart = [];
    updateCartUI();
  });
}