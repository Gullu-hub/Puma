/* ---------------------------------------------------
   GLOBAL CART SYSTEM (same on all pages)
--------------------------------------------------- */

window.state = {
  cart: JSON.parse(localStorage.getItem("cart")) || {}
};

window.syncCart = function () {
  localStorage.setItem("cart", JSON.stringify(state.cart));

  // Update cart badge if exists
  const badge = document.getElementById("cart-count");
  if (badge) {
    let total = Object.values(state.cart)
      .reduce((t, item) => t + Number(item.qty), 0);
    badge.textContent = total;
  }
};

/* ---------------------------------------------------
   ADD TO CART (single unified function)
--------------------------------------------------- */
window.addToCart = function (product, qty = 1, showToast = true) {

  const key = product.name;

  if (!state.cart[key]) {
    state.cart[key] = {
      name: product.name,
      price: product.price,
      img: product.img,
      brand: product.brand,
      material: product.material,
      qty: 0
    };
  }

  state.cart[key].qty += qty;

  syncCart();

  if (showToast) {
    const t = document.createElement("div");
    t.textContent = `${product.name} added to cart`;
    t.style.position = "fixed";
    t.style.bottom = "20px";
    t.style.left = "50%";
    t.style.transform = "translateX(-50%)";
    t.style.background = "#000";
    t.style.color = "#fff";
    t.style.padding = "10px 16px";
    t.style.borderRadius = "6px";
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 1800);
  }
};

// INITIAL SYNC
syncCart();
